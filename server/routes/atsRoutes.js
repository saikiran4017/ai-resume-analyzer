const express = require("express");
const analyzeResume = require("../services/atsAnalyzer");

const router = express.Router();

router.post("/analyze", (req, res) => {
    try {
        const { resumeText, jobDescription } = req.body;

        if (!resumeText || !jobDescription) {
            return res.status(400).json({
                success: false,
                message: "Resume text and job description are required."
            });
        }

        const result = analyzeResume(resumeText, jobDescription);

        res.json({
            success: true,
            result
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to analyze resume."
        });
    }
});

module.exports = router;