const express = require("express");
const { cors } = require("./config");
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(cookieParser());
app.set('trust proxy', true);
app.use(cors);
app.use("/api/auth", require("./routes/auth.route"));

module.exports = app;
