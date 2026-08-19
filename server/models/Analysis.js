const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
    {
        resumeFileName: {
            type: String,
            default: "Pasted Resume"
        },

        jobDescription: {
            type: String,
            required: true
        },

        atsScore: {
            type: Number,
            required: true
        },

        matchedSkills: {
            type: [String],
            default: []
        },

        missingSkills: {
            type: [String],
            default: []
        },

        matchedKeywords: {
            type: [String],
            default: []
        },

        scores: {
            skills: Number,
            keywords: Number,
            relevance: Number,
            sections: Number
        },

        recommendation: {
            type: String,
            default: ""
        },

        aiSuggestions: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Analysis", analysisSchema);