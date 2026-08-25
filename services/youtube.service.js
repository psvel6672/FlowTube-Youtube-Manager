const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");

const authService = require("./youtube-auth.service");
const config = require("../config/youtube.config");

class YouTubeService {
  // ------------------------------------------
  // Get YouTube API Client
  // ------------------------------------------

  async getClient() {
    const auth = await authService.getAuthenticatedClient();

    return google.youtube({
      version: "v3",
      auth,
    });
  }

  // ------------------------------------------
  // Get Current Channel
  // ------------------------------------------

  async getChannel() {
    const youtube = await this.getClient();

    const response = await youtube.channels.list({
      part: ["snippet"],
      mine: true,
    });

    if (!response.data.items || response.data.items.length === 0) {
      throw new Error("No YouTube channel found.");
    }

    // console.log(`# RESPONSE DATA : ${JSON.stringify(response.data)}`);

    const channel = response.data.items[0];

    // console.log(`# channel DATA : ${JSON.stringify(channel)}`);

    return {
      id: "YOUTUBE_CHANNEL_ID",
      name: "YOUTUBE_CHANNEL_NAME",
      thumbnail: "https://ajeetchaulagain.com/static/7cb4af597964b0911fe71cb2f8148d64/8d565/express-js.webp",
    };

    // return {
    //   id: channel.id,
    //   name: channel.snippet.title,
    //   thumbnail: channel.snippet.thumbnails?.default?.url,
    // };
  }

  // ------------------------------------------
  // Clear Uploaded Files
  // ------------------------------------------

  async clearUploadedFiles() {
    try {
      const videosFolder = path.join(__dirname, "../videos/");

      const files = await fs.promises.readdir(videosFolder);

      await Promise.all(
        files.map((file) =>
          fs.promises.rm(path.join(videosFolder, file), {
            recursive: true,
            force: true,
          }),
        ),
      );

      console.log("Contents removed; videos folder kept");
    } catch (e) {
      console.log(`File Remove Error: ${e.message}`);
    }
  }

  // ------------------------------------------
  // Upload Video
  // ------------------------------------------

  async uploadVideo({ file, tmp_title, publishAt }) {
    try {
      if (!file) {
        throw new Error("Video file path is missing");
      }

      if (!fs.existsSync(file)) {
        throw new Error(`Video file does not exist: ${file}`);
      }

      const youtube = await this.getClient();

      const tags = [...config.default.tags];
      const categoryId = config.default.categoryId;
      const description = config.default.description;

      let title = `${tmp_title} ${config?.default?.title}`;
      // console.log(title);
      // console.log(tmp_title);

      title = title.length > 100 ? title.substring(0, 99) : title;

      const status = {
        privacyStatus: config.default.privacyStatus,
      };

      // Scheduled publishing
      if (publishAt) {
        status.publishAt = publishAt;
      }

      const response = await youtube.videos.insert({
        part: ["snippet", "status"],

        requestBody: {
          snippet: {
            title,
            description,
            tags,
            categoryId,
          },
          status,
        },

        media: {
          body: fs.createReadStream(file),
        },
      });

      await this.clearUploadedFiles();

      return {
        id: response.data.id,
        url: `https://www.youtube.com/watch?v=${response.data.id}`,
      };
    } catch (e) {
      console.log(`Error Uploading : ${e.message}`);
      return {
        success: false,
      };
    }
  }
}

module.exports = new YouTubeService();
