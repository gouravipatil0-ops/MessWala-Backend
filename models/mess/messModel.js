import mongoose from "mongoose";

const messSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Mess name is required"],
            uppercase: true
        },
        address: {
            type: String,
            required: [true, "Mess address is required"],
            maxlength: 100,
            minlength: 10
        },
        city: {
            type: String,
            required: [true, "Mess city is required"],
            uppercase: true
        },
        phone: {
            type: String,
            required: [true, "Mess phone number is required"],
            validate: {
                validator: function (v) {
                    return /^\d{10}$/.test(v); // Validate that phone number is exactly 10 digits       
                }
            }
        }
    },{
        timestamps: true
    }
);

const Mess = mongoose.model("Mess", messSchema);

export default Mess;