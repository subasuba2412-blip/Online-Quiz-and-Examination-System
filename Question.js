
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        enum: [
            "Programming",
            "Web Development",
            "Cyber Security"
        ]
    },

    question: {
        type: String,
        required: true
    },

    options: {
        type: [String],
        required: true,
        validate: {
            validator: function (value) {
                return value.length === 4;
            },
            message: "Each question must have 4 options"
        }
    },

    answer: {
        type: String,
        required: true
    },

    explanation: {
        type: String,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model(
    "Question",
    questionSchema
);
