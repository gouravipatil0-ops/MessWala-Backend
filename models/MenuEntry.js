
import mongoose from "mongoose";
import { randomUUID } from "crypto";

const menuEntrySchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            default: () => randomUUID()
        },
        messId: {
            type: String,
            ref: "Mess",
            required: true
        },
        date: {
            type: Date,
            required: true
        },
        mealType: {
            type: String,
            enum: ["BREAKFAST", "LUNCH", "DINNER", "TIFFIN"],
            required: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        time: {
            type: String,
            required: true,
            trim: true
        },
        items: {
            type: [String],
            required: true
        },
        special: {
            type: String,
            trim: true,
            default: ""
        },
        status: {
            type: String,
            enum: ["ACTIVE", "INACTIVE"],
            default: "ACTIVE",
            required: true
        }
    },
    { timestamps: true }
);

menuEntrySchema.index(
    { messId: 1, date: 1, mealType: 1 },
    { unique: true }
);

const MenuEntry = mongoose.model("MenuEntry", menuEntrySchema);

export default MenuEntry;
