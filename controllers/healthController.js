import mongoose from "mongoose";

// GET health status of the application
const getHealth = (req, res) => {
    return res.status(200).json({
        success: true,
        status: "OK",
        message: "Messwala is running smoothly!",
        database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
        timestamp: new Date().toISOString(),
        requestId: req.id || null, // Optional: Include a request ID for tracing
    });
};

// GET ready of server and database
const getReadiness = async (req, res) => {
    try {
        await mongoose.connection.db.admin().ping();

        return res.status(200).json({
            success: true,
            status: "Ready",
            message: "Server and database are ready!",
            database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
            timestamp: new Date().toISOString(),
            requestId: req.id || null,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            status: "Not Ready",
            message: "Server or database is not ready!",
            database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
            timestamp: new Date().toISOString(),
            requestId: req.id || null,
        });
    }
};

export { getHealth, getReadiness };