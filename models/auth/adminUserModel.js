import mongoose from "mongoose";

const mobileRegex = /^\d{10}$/; // Regular expression to validate 10-digit mobile numbers
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regular expression to validate email format

const authAdminUserSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            uppercase: true
        },
        mobile: {
            type: String,
            required: [true, "Mobile number is required"],
            trim: true,
            validate: {
                validator: function (v) {
                    return mobileRegex.test(v); // Validate that mobile number is exactly 10 digits
                }
            }
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            trim: true,
            index: true, // Create an index on the email field for faster queries
            lowercase: true,
            validate: {
                validator: function (v) {
                    return emailRegex.test(v); // Validate that email is in correct format
                }
            }
        },
        passwordHash: {
            type: String,
            required: [true, "Password is required"],
            minlength: 6,
            select: false // Exclude passwordHash from query results by default for security
        },
        messId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Mess",
            required: [true, "Mess ID is required"]
        },
        role: {
            type: String,
            default: "admin",
            enum: ["admin"] // Restrict role to only "admin" for this schema
        }
    },{
        timestamps: true
    }
);

const AuthAdminUser = mongoose.model("AuthAdminUser", authAdminUserSchema);

export default AuthAdminUser;