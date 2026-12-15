import mongoose from "mongoose";

const messSettingsSchema = new mongoose.Schema(
    {
        messId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Mess",
            required: [true, "Mess ID is required"],
            unique: true
        },
        settings: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
            ref: "Settings"
        }
    },{
        timestamps: true
    }
);

const MessSettings = mongoose.model("MessSettings", messSettingsSchema);

export default MessSettings;