const express = require("express");
const router = express.Router();
const multer = require("multer");

const youtubeController = require("../controllers/youtube.controller");

const videosFolder = multer({
  dest: "videos/",
});

router.get("/auth", youtubeController.YoutubeAuthRedirect);
router.get("/oauth2callback", youtubeController.OAuthCallBackController);
router.get("/get_channel_info", youtubeController.GetChannelInfo);

// ==========================================
// Upload Video
// ==========================================

router.post(
  "/upload",
  videosFolder.single("file"),
  youtubeController.UploadVideoController,
);

module.exports = router;
