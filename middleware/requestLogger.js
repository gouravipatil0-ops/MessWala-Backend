import pinoHttp from "pino-http";
import crypto from "crypto";

const requestLogger = pinoHttp({
    genReqId: (req) => {
        return crypto.randomUUID(); // Generate a unique request ID for each request
    },

    redact: [
        "req.headers.authorization", // Redact Authorization header
        "req.headers.cookie", // Redact Cookie header
        "req.headers.password", // Redact Password header
        "req.body.token", // Redact token field in request body
    ],

    transport: process.env.NODE_ENV === "production" ? undefined : {
        target: "pino-pretty",
        options: {
            colorize: true, // Colorize the output for better readability
            translateTime: "SYS:standard", // Translate timestamps to a human-readable format
            ignore: "pid,hostname", // Ignore process ID and hostname in logs
        },
    }

});

export default requestLogger;