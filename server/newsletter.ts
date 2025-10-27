import express, { Request, Response } from "express";
import fetch from "node-fetch";
import fs from "fs";
import dotenv from "dotenv";

// Interfaces pour le typage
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
app.use(express.json());

const TOKEN_FILE = "./tokens.json";
let tokens: Tokens = loadTokens();

// --- 🔹 Lecture et écriture des tokens depuis le fichier local ---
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

// --- 1️⃣ Route pour rediriger vers Constant Contact ---
app.get("/oauth/authorize", (req: Request, res: Response) => {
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
  global.oauthState = state;
  
  const authUrl = new URL("https://authz.constantcontact.com/oauth2/default/v1/authorize");
  authUrl.searchParams.append("client_id", clientId);
  authUrl.searchParams.append("response_type", "code");
  authUrl.searchParams.append("redirect_uri", redirectUri);
  authUrl.searchParams.append("scope", "contact_data campaign_data offline_access");
  authUrl.searchParams.append("state", state);
  
  console.log(`🔐 Redirecting to auth URL: ${authUrl.toString()}`);
  res.redirect(authUrl.toString());
});

// --- 2️⃣ Callback OAuth pour échanger le code contre des tokens ---
app.get("/oauth/callback", async (req: Request, res: Response) => {
  console.log('📥 OAuth callback received');
  console.log('Query params:', req.query);
  
  const { code, state } = req.query;
  
  // Validate state to prevent CSRF attacks
  if (!state || state !== global.oauthState) {
    console.error('❌ Invalid state parameter');
    return res.status(400).send("État OAuth invalide");
  }
  
  if (!code) {
    console.error('❌ No OAuth code received in callback');
    return res.status(400).send("Code OAuth manquant");
  }
  
  if (typeof code !== 'string') {
    console.error('❌ Invalid OAuth code format:', code);
    return res.status(400).send("Format du code OAuth invalide");
  }

  console.log('✅ OAuth code received:', code);

  const clientId = process.env.CONSTANT_CONTACT_CLIENT_ID;
  const clientSecret = process.env.CONSTANT_CONTACT_CLIENT_SECRET;
  const redirectUri = process.env.CONSTANT_CONTACT_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    return res.status(500).send("Configuration OAuth manquante");
  }

  const response = await fetch(
    "https://idfed.constantcontact.com/as/token.oauth2",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization:
          "Basic " +
          Buffer.from(
            `${clientId}:${clientSecret}`,
          ).toString("base64"),
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
    },
  );

  const data = await response.json();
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

// --- 3️⃣ Fonction pour rafraîchir automatiquement les tokens ---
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

  const response = await fetch(
    "https://idfed.constantcontact.com/as/token.oauth2",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization:
          "Basic " +
          Buffer.from(
            `${clientId}:${clientSecret}`,
          ).toString("base64"),
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: tokens.refresh_token,
      }),
    },
  );

  const data = await response.json();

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

// --- 4️⃣ Fonction utilitaire pour obtenir un access_token valide ---
async function getValidAccessToken(): Promise<string | null> {
  if (!tokens.access_token || !tokens.expires_in || Date.now() > tokens.expires_in) {
    return await refreshAccessToken();
  }
  return tokens.access_token;
}

// --- 5️⃣ Route pour ajouter un contact ---
app.post("/api/newsletter", async (req: Request<{}, {}, ContactData>, res: Response) => {
  try {
    const { email, firstName, lastName, phone } = req.body;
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
      phone_numbers: phone ? [{ phone_number: phone }] : [],
    };

    const response = await fetch(
      "https://api.cc.email/v3/contacts/sign_up_form",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(contactData),
      },
    );

    const result = await response.json();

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
    res.status(500).json({ error: "Erreur interne", details: errorMessage });
  }
});

// --- 6️⃣ Lancement du serveur ---
app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000"),
);
