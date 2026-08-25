const path = require("path");

module.exports = {
  credentialsPath: path.join(
    __dirname,
    "../assets/credentials/credentials.json",
  ),
  tokenPath: path.join(__dirname, "../assets/tokens/token.json"),
  redirectUri:
    process.env.GOOGLE_REDIRECT_URI ||
    "http://localhost:3030/youtube/oauth2callback",
  scopes: [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.readonly",
  ],
  default: {
    description: "Express JS Uploader - Youtube",
    title: "Title - Express JS Uploader - Youtube",
    categoryId: 22,
    privacyStatus: "private",
    tags: [
      "express",
      "node",
      "react",
      "express js",
      "node js",
      "react js",
      "youtube uploader",
      "uploader",
      "programming",
    ],
  },
};
