# TubeFlow - YouTube Manager

TubeFlow is a simple web-based YouTube video management application built with **Node.js, Express.js, HTML, CSS, and JavaScript**.

It allows you to:

- Connect your YouTube account using OAuth 2.0
- View your connected YouTube channel
- Upload multiple videos
- Configure video title and description
- Select video visibility
- Upload videos sequentially
- Track upload progress
- View successful and failed uploads
- Open uploaded videos directly on YouTube

---

## Features

### YouTube OAuth Authentication

TubeFlow uses Google's YouTube Data API with OAuth 2.0 to securely connect to a user's YouTube channel.

The application requests permissions to:

- Manage YouTube videos
- Read YouTube account/channel information

No YouTube password is stored by the application.

---

### Multiple Video Upload

You can select multiple video files at once.

Videos can be added by:

- Clicking the upload area
- Selecting multiple files
- Dragging and dropping video files

Each video can be configured independently before uploading.

---

### Video Configuration

For every selected video, you can configure:

| Setting | Description |
|---|---|
| Title | YouTube video title |
| Description | Video description |
| Visibility | Private, Unlisted, or Public |

The title is limited to 100 characters and the description is limited to 5000 characters in the current UI.

---

### Upload Queue

TubeFlow uploads videos **one at a time**.

The upload queue displays:

- Waiting
- Uploading
- Success
- Failed
- Upload percentage

This makes it easier to monitor multiple video uploads.

---

### Dashboard

The dashboard displays:

- Total uploads
- Successful uploads
- Failed uploads
- YouTube connection status
- Recent upload activity

After a successful upload, the application provides a **Watch on YouTube** link.

---

# Screenshots

## Dashboard

The dashboard provides an overview of the YouTube connection and upload activity.

<img width="773" height="425" alt="Screenshot 2026-08-25 223303" src="https://github.com/user-attachments/assets/f994276c-522f-4f99-b502-a6f2f322e353" />

---

## YouTube Configuration

The configuration section is used to connect or reauthorize the YouTube account.

<img width="749" height="427" alt="Screenshot 2026-08-25 223337" src="https://github.com/user-attachments/assets/27f5dd37-65ce-404c-802a-bbda637eaa12" />

---

## Upload Videos

Select one or more video files and configure their metadata before uploading.

<img width="762" height="425" alt="Screenshot 2026-08-25 223351" src="https://github.com/user-attachments/assets/e8e3e04e-73db-4b2c-9c36-24efe72e1b9a" />

---

## Upload Queue / After Upload

After starting the upload, TubeFlow displays the upload queue and the status of each video.

<img width="743" height="425" alt="Screenshot 2026-08-25 223436" src="https://github.com/user-attachments/assets/3e01b2b9-4c6e-48d5-8d22-5e4341980ae3" />

> Replace the screenshot paths above with the actual paths of your screenshots if your filenames are different.

---

# Technology Stack

## Frontend

- HTML5
- CSS3
- JavaScript
- Tailwind CSS
- Material Symbols

## Backend

- Node.js
- Express.js

## API

- YouTube Data API v3
- Google OAuth 2.0

## Browser Storage

The current frontend stores upload activity in: localStorage
