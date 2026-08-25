const router = require('express').Router();
const path = require("path");

router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "/index.html"));
})

// Login Page

router.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "/login.html"));
})

router.get("/authsuccess", (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "/auth-success.html"));
})

router.get("/authfailed", (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "/auth-failed.html"));
})

module.exports = router