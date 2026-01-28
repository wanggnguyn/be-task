const cors = require("cors");
const env = require("./env");

const corsOptions = {
    origin: env.FRONTEND_URL, // Allow all origins; adjust as needed for security
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // Allow cookies to be sent
};
module.exports = cors(corsOptions);