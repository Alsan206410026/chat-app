const {rateLimit} = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 15, // Limit each IP to 15 requests per `window` (here, per 15 minutes)
    message: {
        message: "Too many requests. Please try again later."
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});

module.exports = limiter;