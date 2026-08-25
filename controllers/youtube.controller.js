const youtubeService = require("../services/youtube.service");
const authService = require("../services/youtube-auth.service");

module.exports.YoutubeAuthRedirect = async (req, res) => {
  const authUrl = authService.getAuthorizationUrl();
  res.redirect(authUrl);
};

module.exports.OAuthCallBackController = async (req, res) => {
  try {
    const code = req.query.code;

    if (!code) {
      return res.status(400).send("Authorization code missing.");
    }

    await authService.handleCallback(code);
    res.redirect('/authsuccess');

  } catch (error) {
    console.error("OAuth callback error:", error);
    res.redirect('/authfailed');
  }
};

module.exports.GetChannelInfo = async (req, res) => {
  try {
    const channel = await youtubeService.getChannel();
    res.json(channel);
  } catch (error) {
    if (error.message === "YOUTUBE_AUTH_REQUIRED") {
      return res.status(401).json({
        message: "YouTube authorization required.",
        authUrl: "/auth/youtube",
      });
    }

    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports.UploadVideoController = async (req, res) => {
  try {

    // console.log(`# REQ FILE : ${req.file}`)
    const { title, publishAt } = req.body;

    const getFile = req.file.path;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "Video file is required",
      });
    }

    if (!getFile) {
      return res.status(400).json({
        success: false,
        error: "Video file is required 2",
      });
    }

    const uploadPayload = { file: getFile, tmp_title: title, publishAt };

    const channel = await youtubeService.uploadVideo(uploadPayload);
    res.json(channel);

  } catch (error) {
    if (error.message === "YOUTUBE_AUTH_REQUIRED") {
      return res.status(401).json({
        message: "YouTube authorization required.",
        authUrl: "/auth/youtube",
      });
    }

    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
};
