import { useState } from "react";
import axios from "axios";

function ATSAnalyzer() {
    const [resumeText, setResumeText] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [fileName, setFileName] = useState("");
    const [uploading, setUploading] = useState(false);

    const uploadResume = async (event) => {
        const file = event.target.files[0];

        if (!file) return;

        if (file.type !== "application/pdf") {
            setError("Please select a PDF file.");
            return;
        }

        setError("");
        setUploading(true);
        setResult(null);

        const formData = new FormData();
        formData.append("resume", file);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/resume/upload",
                formData
            );

            setResumeText(response.data.text);
            setFileName(response.data.fileName);

        } catch (err) {
            console.error(err);
            setError("Failed to upload or read the PDF.");
        } finally {
            setUploading(false);
        }
    };

    const analyzeResume = async () => {
        if (!resumeText.trim() || !jobDescription.trim()) {
            setError(
                "Please upload/paste your resume and enter a job description."
            );
            return;
        }

        setError("");
        setLoading(true);
        setResult(null);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/ats/analyze",
                {
                    resumeText,
                    jobDescription
                }
            );

            setResult(response.data.result);

        } catch (err) {
            console.error(err);
            setError(
                "Unable to analyze resume. Please check that the backend server is running."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>

            <h1 style={styles.title}>
                AI-Based ATS Resume Tracking System
            </h1>

            <p style={styles.subtitle}>
                Analyze your resume against a job description and improve
                your ATS compatibility score.
            </p>

            <div style={styles.inputSection}>

                {/* Resume */}
                <div style={styles.box}>

                    <h2>Resume</h2>

                    <label style={styles.uploadButton}>
                        {uploading
                            ? "Reading Resume..."
                            : "Upload Resume PDF"}

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={uploadResume}
                            style={{ display: "none" }}
                        />
                    </label>

                    {fileName && (
                        <p style={styles.fileName}>
                            Selected: {fileName}
                        </p>
                    )}

                    <textarea
                        placeholder="Or paste your resume text here..."
                        value={resumeText}
                        onChange={(e) =>
                            setResumeText(e.target.value)
                        }
                        style={styles.textarea}
                    />

                </div>

                {/* Job Description */}
                <div style={styles.box}>

                    <h2>Job Description</h2>

                    <textarea
                        placeholder="Paste the job description here..."
                        value={jobDescription}
                        onChange={(e) =>
                            setJobDescription(e.target.value)
                        }
                        style={styles.textarea}
                    />

                </div>

            </div>

            <button
                onClick={analyzeResume}
                disabled={loading || uploading}
                style={styles.button}
            >
                {loading ? "Analyzing..." : "Analyze Resume"}
            </button>

            {error && (
                <p style={styles.error}>
                    {error}
                </p>
            )}

            {result && (
                <div style={styles.result}>

                    <h2>ATS Analysis Result</h2>

                    {/* Main Score */}
                    <div style={styles.score}>
                        {result.score}%
                    </div>

                    <p style={styles.scoreLabel}>
                        Overall ATS Compatibility
                    </p>

                    {/* Score Breakdown */}
                    {result.scores && (
                        <div style={styles.scoreGrid}>

                            <div style={styles.scoreCard}>
                                <h3>Skills</h3>
                                <strong>
                                    {result.scores.skills}%
                                </strong>
                            </div>

                            <div style={styles.scoreCard}>
                                <h3>Keywords</h3>
                                <strong>
                                    {result.scores.keywords}%
                                </strong>
                            </div>

                            <div style={styles.scoreCard}>
                                <h3>Relevance</h3>
                                <strong>
                                    {result.scores.relevance}%
                                </strong>
                            </div>

                            <div style={styles.scoreCard}>
                                <h3>Sections</h3>
                                <strong>
                                    {result.scores.sections}%
                                </strong>
                            </div>

                        </div>
                    )}

                    {/* Matched Skills */}
                    <div style={styles.section}>

                        <h3>Matched Skills</h3>

                        {result.matchedSkills?.length > 0 ? (

                            <div style={styles.tags}>
                                {result.matchedSkills.map(
                                    (skill, index) => (
                                        <span
                                            key={index}
                                            style={styles.matchTag}
                                        >
                                            ✓ {skill}
                                        </span>
                                    )
                                )}
                            </div>

                        ) : (
                            <p>No matching skills found.</p>
                        )}

                    </div>

                    {/* Missing Skills */}
                    <div style={styles.section}>

                        <h3>Missing Skills</h3>

                        {result.missingSkills?.length > 0 ? (

                            <div style={styles.tags}>
                                {result.missingSkills.map(
                                    (skill, index) => (
                                        <span
                                            key={index}
                                            style={styles.missingTag}
                                        >
                                            ✗ {skill}
                                        </span>
                                    )
                                )}
                            </div>

                        ) : (
                            <p>
                                No major missing skills detected.
                            </p>
                        )}

                    </div>

                    {/* Matched Keywords */}
                    <div style={styles.section}>

                        <h3>Matched Job Keywords</h3>

                        {result.matchedKeywords?.length > 0 ? (

                            <div style={styles.tags}>
                                {result.matchedKeywords.map(
                                    (keyword, index) => (
                                        <span
                                            key={index}
                                            style={styles.keywordTag}
                                        >
                                            ✓ {keyword}
                                        </span>
                                    )
                                )}
                            </div>

                        ) : (
                            <p>
                                No important job keywords matched.
                            </p>
                        )}

                    </div>

                    {/* Recommendation */}
                    <div style={styles.recommendation}>

    <h3>🤖 AI Resume Recommendations</h3>

    <p>
        {result.recommendation}
    </p>

    {result.aiSuggestions &&
        result.aiSuggestions.length > 0 && (
            <ul style={styles.suggestionList}>
                {result.aiSuggestions.map(
                    (suggestion, index) => (
                        <li
                            key={index}
                            style={styles.suggestion}
                        >
                            {suggestion}
                        </li>
                    )
                )}
            </ul>
        )}

</div>

                </div>
            )}

        </div>
    );
}

const styles = {

    container: {
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif"
    },

    title: {
        textAlign: "center",
        marginBottom: "10px"
    },

    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: "40px"
    },

    inputSection: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "25px"
    },

    box: {
        background: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    },

    uploadButton: {
        display: "inline-block",
        padding: "10px 18px",
        background: "#2563eb",
        color: "white",
        borderRadius: "6px",
        cursor: "pointer",
        marginBottom: "15px"
    },

    fileName: {
        fontSize: "14px",
        color: "#555",
        marginBottom: "10px"
    },

    textarea: {
        width: "100%",
        minHeight: "300px",
        padding: "15px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        resize: "vertical",
        boxSizing: "border-box",
        fontSize: "15px"
    },

    button: {
        display: "block",
        margin: "30px auto",
        padding: "14px 30px",
        border: "none",
        borderRadius: "8px",
        background: "#2563eb",
        color: "white",
        fontSize: "16px",
        cursor: "pointer"
    },

    error: {
        textAlign: "center",
        color: "red",
        fontWeight: "bold"
    },

    result: {
        marginTop: "30px",
        padding: "30px",
        borderRadius: "12px",
        background: "#f8fafc",
        textAlign: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
    },

    score: {
        fontSize: "60px",
        fontWeight: "bold",
        margin: "20px"
    },

    scoreLabel: {
        color: "#555",
        marginBottom: "30px"
    },

    scoreGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "15px",
        marginBottom: "35px"
    },

    scoreCard: {
        background: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    },

    section: {
        textAlign: "left",
        marginTop: "30px"
    },

    tags: {
        display: "flex",
        flexWrap: "wrap",
        gap: "10px"
    },

    matchTag: {
        background: "#dcfce7",
        padding: "8px 12px",
        borderRadius: "20px"
    },

    missingTag: {
        background: "#fee2e2",
        padding: "8px 12px",
        borderRadius: "20px"
    },

    keywordTag: {
        background: "#dbeafe",
        padding: "8px 12px",
        borderRadius: "20px"
    },

    recommendation: {
        textAlign: "left",
        marginTop: "35px",
        padding: "20px",
        borderRadius: "8px",
        background: "#ffffff"
    },

    suggestionList: {
        paddingLeft: "20px",
        marginTop: "15px"
    },

    suggestion: {
        marginBottom: "12px",
        lineHeight: "1.6"
    }
};


export default ATSAnalyzer;