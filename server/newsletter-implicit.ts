import * as express from "express";
import { Request, Response as ExpressResponse } from "express";
import * as fs from "fs";
import * as dotenv from "dotenv";
import * as cors from "cors";

// Add type declaration for global state
declare global {
  var oauthState: string;
  var oauthNonce: string;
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

interface JWTClaims {
  cid: string; // client identifier (API key)
  platform_user_id: string;
  iss: string;
  aud: string;
  exp: number;
  iat: number;
  sub: string;
  scp: string[];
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

// Constants
const ISSUER = "https://identity.constantcontact.com/oauth2/aus1lm3ry9mF7x2Ja0h8";
const AUDIENCE = "https://api.cc.email/v3";

// Simple JWT validation without external dependencies
function decodeJWT(token: string): { header: any; payload: any } {
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Invalid JWT format');
  }
  
  const header = JSON.parse(Buffer.from(parts[0], 'base64').toString());
  const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
  
  return { header, payload };
}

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

const TOKEN_FILE = "./tokens-implicit.json";

// --- 🔹 Reading and writing tokens from the local file ---
function loadTokens(): { access_token: string | null; expires_at: number | null } {
  if (fs.existsSync(TOKEN_FILE)) {
    return JSON.parse(fs.readFileSync(TOKEN_FILE, "utf8"));
  }
  return { access_token: null, expires_at: null };
}

function saveTokens(data: { access_token: string | null; expires_at: number | null }): void {
  fs.writeFileSync(TOKEN_FILE, JSON.stringify(data, null, 2));
  console.log("💾 Access token saved!");
}

// --- 🔹 Validate JWT token ---
async function validateJWTToken(jwt: string): Promise<JWTClaims> {
  try {
    console.log("🔍 Validating JWT token...");
    
    const clientId = process.env.CONSTANT_CONTACT_CLIENT_ID;
    
    if (!clientId) {
      throw new Error("CONSTANT_CONTACT_CLIENT_ID environment variable is not set");
    }

    const { payload } = decodeJWT(jwt);

    // Validate required claims
    if (!payload.cid || payload.cid !== clientId) {
      throw new Error(`Invalid client ID in token. Expected: ${clientId}, Got: ${payload.cid}`);
    }

    if (!payload.platform_user_id) {
      throw new Error("Token is missing platform_user_id claim");
    }

    if (!payload.exp) {
      throw new Error("Token is missing expiration claim");
    }

    // Note: In production, you should validate the JWT signature using the JWKS endpoint
    // This implementation only validates the claims for demonstration purposes
    console.log("⚠️  JWT signature validation skipped - implement in production");
    console.log("✅ JWT token claims validated successfully");
    return payload as JWTClaims;
  } catch (error) {
    console.error("❌ JWT validation failed:", error);
    throw error;
  }
}

// --- 🔹 Check if token is expired ---
function isTokenExpired(exp: number): boolean {
  // Consider token expired 5 minutes before actual expiration for safety
  const safetyBuffer = 5 * 60 * 1000; // 5 minutes in milliseconds
  return Date.now() >= (exp * 1000 - safetyBuffer);
}

// --- 1️⃣ Route to redirect to Constant Contact for Implicit Flow ---
app.get("/oauth/authorize-implicit", (req: Request, res: ExpressResponse) => {
  const clientId = process.env.CONSTANT_CONTACT_CLIENT_ID;
  const redirectUri = process.env.CONSTANT_CONTACT_REDIRECT_URI;

  console.log(`Client ID: ${clientId}`);
  console.log(`Redirect URI: ${redirectUri}`);

  if (!clientId || !redirectUri) {
    return res.status(500).send("OAuth configuration missing");
  }

  // Generate random state and nonce values for security
  const state = Math.random().toString(36).substring(7);
  const nonce = Math.random().toString(36).substring(7);

  // Store the state and nonce in global variables (in production, use session storage)
  (global as any).oauthState = state;
  (global as any).oauthNonce = nonce;

  const authUrl = new URL(
    "https://authz.constantcontact.com/oauth2/default/v1/authorize",
  );
  authUrl.searchParams.append("client_id", clientId);
  authUrl.searchParams.append("response_type", "token"); // Implicit Flow uses 'token'
  authUrl.searchParams.append("redirect_uri", redirectUri);
  authUrl.searchParams.append(
    "scope",
    "contact_data campaign_data",
  );
  authUrl.searchParams.append("state", state);
  authUrl.searchParams.append("nonce", nonce); // Required for Implicit Flow

  console.log(`🔐 Redirecting to Implicit Flow auth URL: ${authUrl.toString()}`);
  res.redirect(authUrl.toString());
});

// --- 2️⃣ Implicit Flow callback to handle token in URL fragment ---
app.get("/oauth/implicit-callback", async (req: Request, res: ExpressResponse) => {
  console.log("📥 Implicit Flow callback received");
  
  // In Implicit Flow, tokens are in URL fragment, not query parameters
  // We need to parse the fragment from the request URL
  const url = new URL(req.url, `http://${req.headers.host}`);
  const fragment = url.hash.substring(1); // Remove the '#' character
  
  if (!fragment) {
    console.error("❌ No URL fragment found in callback");
    return res.status(400).send("No token data received");
  }

  // Parse the fragment parameters
  const params = new URLSearchParams(fragment);
  const accessToken = params.get("access_token");
  const tokenType = params.get("token_type");
  const expiresIn = params.get("expires_in");
  const scope = params.get("scope");
  const state = params.get("state");

  console.log("Token parameters received:");
  console.log(`- Token type: ${tokenType}`);
  console.log(`- Expires in: ${expiresIn} seconds`);
  console.log(`- Scope: ${scope}`);
  console.log(`- State: ${state}`);

  // Validate state to prevent CSRF attacks
  if (!state || state !== (global as any).oauthState) {
    console.error("❌ Invalid state parameter");
    return res.status(400).send("Invalid OAuth state");
  }

  if (!accessToken) {
    console.error("❌ No access token received in callback");
    return res.status(400).send("Access token missing");
  }

  if (tokenType !== "Bearer") {
    console.error("❌ Invalid token type:", tokenType);
    return res.status(400).send("Invalid token type");
  }

  try {
    // Validate the JWT token
    const claims = await validateJWTToken(accessToken);
    
    // Calculate expiration time (expires_in is in seconds)
    const expiresInMs = parseInt(expiresIn || "7200") * 1000; // Default to 2 hours if not provided
    const expiresAt = Date.now() + expiresInMs;

    // Save the validated token
    saveTokens({
      access_token: accessToken,
      expires_at: expiresAt,
    });

    console.log("✅ Implicit Flow completed successfully");
    res.send(`
      <html>
        <body>
          <h1>✅ Authentication Successful!</h1>
          <p>Your Constant Contact account has been connected successfully.</p>
          <p>You can now close this window and return to the application.</p>
          <script>
            // Optionally notify the parent window
            window.opener && window.opener.postMessage({ type: 'oauth_success' }, '*');
            setTimeout(() => window.close(), 2000);
          </script>
        </body>
      </html>
    `);
  } catch (error) {
    console.error("❌ Token validation failed:", error);
    res.status(400).send(`
      <html>
        <body>
          <h1>❌ Authentication Failed</h1>
          <p>There was an error validating your token: ${error instanceof Error ? error.message : 'Unknown error'}</p>
        </body>
      </html>
    `);
  }
});

// --- 3️⃣ Utility function to obtain a valid access_token ---
async function getValidAccessToken(): Promise<string | null> {
  const tokens = loadTokens();
  
  if (!tokens.access_token || !tokens.expires_at) {
    console.log("❌ No valid access token found");
    return null;
  }

  // Check if token is expired
  if (Date.now() >= tokens.expires_at) {
    console.log("❌ Access token has expired");
    // In Implicit Flow, we cannot refresh tokens - user must reauthorize
    return null;
  }

  return tokens.access_token;
}

// --- 4️⃣ Route to check authentication status ---
app.get("/oauth/status", (req: Request, res: ExpressResponse) => {
  const tokens = loadTokens();
  const isAuthenticated = !!(tokens.access_token && tokens.expires_at && Date.now() < tokens.expires_at);
  
  res.json({
    authenticated: isAuthenticated,
    expires_at: tokens.expires_at,
    expires_in: tokens.expires_at ? Math.max(0, tokens.expires_at - Date.now()) : 0,
  });
});

// --- 5️⃣ Route to add a contact ---
app.post("/api/newsletter", async (req: Request, res: ExpressResponse) => {
  try {
    const { email, firstName, lastName, phone }: ContactData = req.body;

    if (!email || !firstName || !lastName) {
      return res
        .status(400)
        .json({ error: "Email, first name, and last name are required" });
    }

    const accessToken = await getValidAccessToken();
    if (!accessToken) {
      return res
        .status(401)
        .json({ 
          error: "No valid access token available",
          action_required: "Please authenticate with Constant Contact first",
          auth_url: "/oauth/authorize-implicit"
        });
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
      if (!result.contact_id || !result.email_address?.address) {
        throw new Error("Invalid contact response format");
      }
    } catch (error) {
      console.error("❌ Failed to parse contact response:", { error });
      return res.status(500).json({ error: "Invalid server response" });
    }

    if (!response.ok) {
      console.error("❌ Constant Contact error:", result);
      return res
        .status(response.status)
        .json({ error: "Failed to add contact", details: result });
    }

    console.log("✅ Contact added:", result);
    res.json({ message: "Contact added successfully", result });
  } catch (err: unknown) {
    console.error("❌ Server error:", err);
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    console.log("Error message:", errorMessage);

    // Check if the error contains "Email already exists" anywhere in the message
    if (errorMessage.includes("Email already exists")) {
      console.log("Sending 'Email already exists' error to frontend");
      return res.status(409).json({ error: "Email already exists" });
    }

    // If the error contains a specific message from Constant Contact
    if (errorMessage.includes("message:")) {
      const specificMessage = errorMessage.split("message:")[1].trim();
      return res.status(500).json({ error: specificMessage });
    }

    res.status(500).json({ error: errorMessage });
  }
});

// --- 6️⃣ Route to get current tokens (for debugging) ---
app.get("/oauth/tokens", (req: Request, res: ExpressResponse) => {
  const tokens = loadTokens();
  res.json({
    has_token: !!tokens.access_token,
    expires_at: tokens.expires_at,
    is_expired: tokens.expires_at ? Date.now() >= tokens.expires_at : true,
  });
});

// --- 7️⃣ Route to clear tokens (logout) ---
app.post("/oauth/logout", (req: Request, res: ExpressResponse) => {
  saveTokens({ access_token: null, expires_at: null });
  res.json({ message: "Tokens cleared successfully" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Implicit Flow Server running on port ${PORT}`);
  console.log(`🔐 Authorization URL: http://localhost:${PORT}/oauth/authorize-implicit`);
  console.log(`📥 Callback URL: http://localhost:${PORT}/oauth/implicit-callback`);
  console.log(`📰 Newsletter API: http://localhost:${PORT}/api/newsletter`);
});

export default app;