const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");

const config = require("../config/youtube.config");

class YouTubeAuthService {
  constructor() {
    this.oauth2Client = null;
  }

  // ------------------------------------------
  // Create OAuth Client
  // ------------------------------------------

  createOAuthClient() {
    const credentials = JSON.parse(
      fs.readFileSync(config.credentialsPath, "utf8"),
    );

    const { client_secret, client_id } =
      credentials.installed || credentials.web;

    this.oauth2Client = new google.auth.OAuth2(
      client_id,
      client_secret,
      config.redirectUri,
    );

    return this.oauth2Client;
  }

  // ------------------------------------------
  // Get OAuth Client
  // ------------------------------------------

  getOAuthClient() {
    if (!this.oauth2Client) {
      this.createOAuthClient();
    }

    return this.oauth2Client;
  }

  // ------------------------------------------
  // Load Token
  // ------------------------------------------

  loadToken() {
    if (!fs.existsSync(config.tokenPath)) {
      return false;
    }

    try {
      const token = JSON.parse(fs.readFileSync(config.tokenPath, "utf8"));

      this.getOAuthClient().setCredentials(token);

      return true;
    } catch (error) {
      console.error("Unable to load token:", error.message);

      return false;
    }
  }

  // ------------------------------------------
  // Save Token
  // ------------------------------------------

  saveToken(tokens) {
    fs.mkdirSync(path.dirname(config.tokenPath), {
      recursive: true,
    });

    fs.writeFileSync(config.tokenPath, JSON.stringify(tokens, null, 2));

    console.log("YouTube token saved.");
  }

  // ------------------------------------------
  // Generate Authorization URL
  // ------------------------------------------

  getAuthorizationUrl() {
    const client = this.getOAuthClient();

    return client.generateAuthUrl({
      access_type: "offline",
      scope: config.scopes,
      prompt: "consent",
    });
  }

  // ------------------------------------------
  // Handle OAuth Callback
  // ------------------------------------------

  async handleCallback(code) {
    const client = this.getOAuthClient();

    const { tokens } = await client.getToken(code);

    client.setCredentials(tokens);

    this.saveToken(tokens);

    return client;
  }

  // ------------------------------------------
  // Get Authenticated Client
  // ------------------------------------------

  async getAuthenticatedClient() {
    const client = this.getOAuthClient();

    const tokenLoaded = this.loadToken();

    if (!tokenLoaded) {
      throw new Error("YOUTUBE_AUTH_REQUIRED");
    }

    try {
      /*
       * getAccessToken() allows the Google
       * OAuth client to refresh an expired
       * access token when a refresh_token exists.
       */

      await client.getAccessToken();

      return client;
    } catch (error) {
      console.error("YouTube authentication failed:", error.message);

      /*
       * Do NOT automatically delete the token
       * for every error.
       *
       * The caller can decide whether the user
       * needs to authorize again.
       */

      throw error;
    }
  }

  // ------------------------------------------
  // Remove Token
  // ------------------------------------------

  deleteToken() {
    if (fs.existsSync(config.tokenPath)) {
      fs.unlinkSync(config.tokenPath);

      console.log("YouTube token deleted.");
    }
  }
}

module.exports = new YouTubeAuthService();
