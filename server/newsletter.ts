import express from "express";
import type { Request, Response as ExpressResponse } from "express";
import fs from "fs";
import dotenv from "dotenv";
import cors from "cors";

// Add type declaration for global state
declare global {
  var oauthState: string;
  // Add fetch type declarations for Node.js
  function fetch(input: string | URL, init?: FetchOptions): Promise<Response>;
}

// Fetch types
type FetchOptions = {
  method?: string;
  headers?: Record<string, string>;
  body?: string | URLSearchParams;
  signal?: AbortSignal;
};

// Add Response interface for fetch
interface Response {
  ok: boolean;
  status: number;
  statusText: string;
  text(): Promise<string>;
  json(): Promise<any>;
}

// Interfaces types
interface ContactResponse {
  contact_id: string;
  email_address: {
    address: string;
    permission_to_send: string;
  };
  first_name: string;
  last_name: string;
  create_source: string;
  phone_numbers?: Array<{
    phone_number: string;
    phone_number_id?: string;
    kind?: string;
    created_at?: string;
    updated_at?: string;
  }>;
}

interface OAuthResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

interface Tokens {
  access_token: string | null;
  refresh_token: string | null;
  expires_in?: number;
}

interface ContactData {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "http://localhost:4000",
    credentials: true,
  }),
);
app.use(express.json());

// --- 🔹 Utility function for fetch with timeout and retry logic ---
async function fetchWithRetry(
  url: string,
  options: FetchOptions,
  retries = 3,
  timeout = 30000,
): Promise<any> {
  // Special process for contacts
  if (url.includes("/contacts") && options.method === "POST") {
    try {
      console.log(`🌐 Contact creation attempt to ${url}`);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        controller.abort();
        console.error(`⏰ Request timeout after ${timeout}ms`);
      }, timeout);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Specifically handle 409 errors for contacts (email already exists)
      if (response.status === 409) {
        const errorText = await response.text();
        console.error(`❌ Contact creation failed with status 409`);

        try {
          const errorTextObj = JSON.parse(errorText);
          if (errorTextObj[0] && errorTextObj[0].error_message) {
            const errorMessage = errorTextObj[0].error_message;

            // Create a personalized response using existing email information
            const customResponse = {
              ok: false,
              status: 409,
              statusText: "Conflict",
              _emailExists: true, // Special property to indicate an existing email address
              json: () => Promise.resolve({ error: "Email already exists" }),
              text: () => Promise.resolve(errorText),
            };

            return customResponse;
          }
        } catch (parseError) {
          console.error("Failed to parse error response:", parseError);
        }
      }

      // For other cases, return the response as normal.
      return response;
    } catch (error) {
      console.error("❌ Contact creation error:", error);
      throw error;
    }
  }

  // For other requests, use standard retry logic.
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`🌐 Fetch attempt ${attempt}/${retries} to ${url}`);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        controller.abort();
        console.error(`⏰ Request timeout after ${timeout}ms`);
      }, timeout);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Log response status
      if (!response.ok) {
        console.error(`❌ Request failed with status ${response.status}`);
        const errorText = await response.text();
        console.error("Response error:", errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      console.error(`❌ Fetch attempt ${attempt} failed:`, errorMessage);

      if (attempt === retries) {
        // Keep the original error message if it contains "Email already exists."
        const errorMessage =
          error instanceof Error ? error.message : String(error);

        if (errorMessage.includes("Email already exists")) {
          throw new Error("Email already exists");
        } else {
          throw new Error(
            `Failed to fetch after ${retries} attempts: ${errorMessage}`,
          );
        }
      }

      // Wait before retrying (exponential backoff)
      const backoffTime = Math.min(1000 * Math.pow(2, attempt), 30000);
      console.log(`⏳ Waiting ${backoffTime}ms before retry...`);
      await new Promise((resolve) => setTimeout(resolve, backoffTime));
    }
  }

  throw new Error("Unexpected end of fetchWithRetry");
}

const TOKEN_FILE = "./tokens.json";
let tokens: Tokens = loadTokens();

// --- 🔹 Reading and writing tokens from the local file ---
function loadTokens(): Tokens {
  if (fs.existsSync(TOKEN_FILE)) {
    return JSON.parse(fs.readFileSync(TOKEN_FILE, "utf8"));
  }
  return { access_token: null, refresh_token: null };
}

function saveTokens(data: Tokens): void {
  fs.writeFileSync(TOKEN_FILE, JSON.stringify(data, null, 2));
  tokens = data;
  console.log("💾 Tokens sauvegardés !");
}

// --- 1️⃣ Route to redirect to Constant Contact ---
app.get("/oauth/authorize", (req: Request, res: ExpressResponse) => {
  const clientId = process.env.CONSTANT_CONTACT_CLIENT_ID;
  const redirectUri = process.env.CONSTANT_CONTACT_REDIRECT_URI;

  console.log(`Client ID: ${clientId}`);
  console.log(`Redirect URI: ${redirectUri}`);

  if (!clientId || !redirectUri) {
    return res.status(500).send("Configuration OAuth manquante");
  }

  // Generate a random state value for security
  const state = Math.random().toString(36).substring(7);

  // Store the state in the session or a temporary storage
  // This should be validated in the callback
  (global as any).oauthState = state;

  const authUrl = new URL(
    "https://authz.constantcontact.com/oauth2/default/v1/authorize",
  );
  authUrl.searchParams.append("client_id", clientId);
  authUrl.searchParams.append("response_type", "code");
  authUrl.searchParams.append("redirect_uri", redirectUri);
  authUrl.searchParams.append(
    "scope",
    "contact_data campaign_data offline_access",
  );
  authUrl.searchParams.append("state", state);

  console.log(`🔐 Redirecting to auth URL: ${authUrl.toString()}`);
  res.redirect(authUrl.toString());
});

// --- 2️⃣ OAuth callback to exchange the code for tokens ---
app.get("/oauth/callback", async (req: Request, res: ExpressResponse) => {
  console.log("📥 OAuth callback received");
  console.log("Query params:", req.query);

  const { code, state } = req.query;

  // Validate state to prevent CSRF attacks
  if (!state || state !== (global as any).oauthState) {
    console.error("❌ Invalid state parameter");
    return res.status(400).send("État OAuth invalide");
  }

  if (!code) {
    console.error("❌ No OAuth code received in callback");
    return res.status(400).send("Code OAuth manquant");
  }

  if (typeof code !== "string") {
    console.error("❌ Invalid OAuth code format:", code);
    return res.status(400).send("Format du code OAuth invalide");
  }

  console.log("✅ OAuth code received:", code);

  const clientId = process.env.CONSTANT_CONTACT_CLIENT_ID;
  const clientSecret = process.env.CONSTANT_CONTACT_CLIENT_SECRET;
  const redirectUri = process.env.CONSTANT_CONTACT_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    return res.status(500).send("Configuration OAuth manquante");
  }

  const response = await fetchWithRetry(
    "https://authz.constantcontact.com/oauth2/default/v1/token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization:
          "Basic " +
          Buffer.from(`${clientId}:${clientSecret}`).toString("base64"),
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
    },
    3, // retry attempts
    30000, // increased timeout to 30 seconds
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error("❌ Token exchange failed:", response.status, errorText);
    return res
      .status(response.status)
      .send(`Échec de l'échange de token: ${errorText}`);
  }

  let data: OAuthResponse;
  try {
    const responseData = await response.json();
    data = responseData as OAuthResponse;
    if (
      !data.access_token ||
      !data.refresh_token ||
      typeof data.expires_in !== "number"
    ) {
      throw new Error("Invalid OAuth response format");
    }
  } catch (error) {
    console.error("❌ Failed to parse token response:", error);
    return res
      .status(500)
      .send("Réponse invalide du serveur d'authentification");
  }
  console.log("OAuth tokens reçus :", data);

  if (data.access_token && data.refresh_token) {
    saveTokens({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_in: Date.now() + data.expires_in * 1000,
    });
    res.send("✅ Tokens OAuth reçus et sauvegardés !");
  } else {
    res.status(400).send("❌ Erreur OAuth : " + JSON.stringify(data));
  }
});

// --- 3️⃣ Function to automatically refresh tokens ---
async function refreshAccessToken(): Promise<string | null> {
  if (!tokens.refresh_token) {
    console.error("❌ Aucun refresh_token trouvé !");
    return null;
  }

  const clientId = process.env.CONSTANT_CONTACT_CLIENT_ID;
  const clientSecret = process.env.CONSTANT_CONTACT_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.error("❌ Configuration OAuth manquante");
    return null;
  }

  console.log("♻️ Rafraîchissement du access_token...");

  const response = await fetchWithRetry(
    "https://authz.constantcontact.com/oauth2/default/v1/token",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization:
          "Basic " +
          Buffer.from(`${clientId}:${clientSecret}`).toString("base64"),
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: tokens.refresh_token,
      }),
    },
    3, // retry attempts
    30000, // increased timeout to 30 seconds
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error("❌ Token refresh failed:", response.status, errorText);
    return null;
  }

  let data: OAuthResponse;
  try {
    const responseData = await response.json();
    data = responseData as OAuthResponse;
    if (!data.access_token || typeof data.expires_in !== "number") {
      throw new Error("Invalid OAuth response format");
    }
  } catch (error) {
    console.error("❌ Failed to parse refresh token response:", error);
    return null;
  }

  if (data.access_token) {
    saveTokens({
      access_token: data.access_token,
      refresh_token: data.refresh_token || tokens.refresh_token,
      expires_in: Date.now() + data.expires_in * 1000,
    });
    console.log("✅ Nouveau access_token obtenu !");
    return data.access_token;
  } else {
    console.error("❌ Erreur lors du refresh :", data);
    return null;
  }
}

// --- 4️⃣ Utility function to obtain a valid access_token ---
async function getValidAccessToken(): Promise<string | null> {
  if (
    !tokens.access_token ||
    !tokens.expires_in ||
    Date.now() > tokens.expires_in
  ) {
    return await refreshAccessToken();
  }
  return tokens.access_token;
}

// --- 5️⃣ Route to add a contact ---
app.post("/api/newsletter", async (req: Request, res: ExpressResponse) => {
  try {
    const { email, firstName, lastName, phone }: ContactData = req.body;

    if (!email || !firstName || !lastName) {
      return res
        .status(400)
        .json({ error: "Email, prénom et nom sont requis" });
    }

    const accessToken = await getValidAccessToken();
    if (!accessToken) {
      return res
        .status(401)
        .json({ error: "Impossible d'obtenir un access_token" });
    }

    const contactData = {
      email_address: { address: email, permission_to_send: "implicit" },
      first_name: firstName,
      last_name: lastName,
      create_source: "Contact",
      phone_numbers: phone ? [{ phone_number: phone, kind: "home" }] : [],
    };

    const response = await fetchWithRetry(
      "https://api.cc.email/v3/contacts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(contactData),
      },
      3, // retry attempts
      15000, // longer timeout for contact creation
    );

    // Check if it is a special response indicating an existing email address.
    if (response._emailExists) {
      console.log("Email already exists - sending specific error to frontend");
      return res.status(409).json({ error: "Email already exists" });
    }

    // For other cases, continue as before.
    let result: ContactResponse;
    try {
      const responseData = await response.json();
      result = responseData as ContactResponse;
      if (result[0].error_message === "Address format") {
        console.log(
          "Email format isn't allowed - sending specific error to frontend",
        );
        return res.status(409).json({ error: "Email format isn't valid" });
      }

      if (!result.contact_id || !result.email_address?.address) {
        throw new Error("Invalid contact response format");
      }
    } catch (error) {
      console.error("❌ Failed to parse contact response:", { error });
      return res.status(500).json({ error: "Réponse invalide du serveur" });
    }

    if (!response.ok) {
      console.error("❌ Erreur Constant Contact:", result);
      return res
        .status(response.status)
        .json({ error: "Échec de l'ajout du contact", details: result });
    }

    console.log("✅ Contact ajouté:", result);
    res.json({ message: "Contact ajouté avec succès", result });
  } catch (err: unknown) {
    console.error("❌ Erreur serveur:", err);
    const errorMessage = err instanceof Error ? err.message : "Erreur inconnue";
    console.log("Error message:", errorMessage);

    // Check if the error contains "Email already exists" anywhere in the message
    if (errorMessage.includes("Email already exists")) {
      console.log("Sending 'Email already exists' error to frontend");
      return res.status(409).json({ error: "Email already exists" });
    }

    // If the error contains a specific message from Constant Contact
    if (errorMessage.includes("message:")) {
      const specificMessage = errorMessage.split("message:")[1].trim();
      console.log("Sending specific error to frontend:", specificMessage);
      return res.status(409).json({ error: specificMessage });
    }

    console.log("Sending generic error to frontend:", errorMessage);
    res.status(500).json({ error: "Erreur interne", details: errorMessage });
  }
});

// --- 6️⃣ Server launch ---
app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000"),
);
