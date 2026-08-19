const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF files are allowed."));
        }
    }
});

router.post("/upload", upload.single("resume"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF resume."
            });
        }

        const result = await pdfParse(req.file.buffer);

        const resumeText = result.text || "";

        if (!resumeText.trim()) {
            return res.status(400).json({
                success: false,
                message: "Could not extract text from the PDF."
            });
        }

        res.status(200).json({
            success: true,
            message: "Resume uploaded successfully.",
            fileName: req.file.originalname,
            text: resumeText
        });

    } catch (error) {
        console.error("PDF extraction error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to upload or read the PDF.",
            error: error.message
        });
    }
});

module.exports = router;