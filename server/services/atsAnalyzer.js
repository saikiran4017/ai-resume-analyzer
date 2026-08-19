const commonSkills = [
    "html",
    "css",
    "javascript",
    "react",
    "react.js",
    "node",
    "node.js",
    "express",
    "express.js",
    "mongodb",
    "mysql",
    "python",
    "java",
    "c++",
    "git",
    "github",
    "typescript",
    "next.js",
    "angular",
    "vue",
    "django",
    "spring boot",
    "rest api",
    "api",
    "sql",
    "aws",
    "docker",
    "machine learning",
    "data analysis",
    "figma",
    "bootstrap",
    "tailwind",
    "redux"
];

const importantKeywords = [
    "developer",
    "software",
    "application",
    "web",
    "development",
    "frontend",
    "backend",
    "full stack",
    "database",
    "api",
    "testing",
    "debugging",
    "deployment",
    "responsive",
    "version control",
    "team",
    "project"
];

function normalizeText(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s.+#-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function calculateSkillScore(resume, job) {
    const jobSkills = commonSkills.filter(skill =>
        job.includes(skill)
    );

    const matchedSkills = jobSkills.filter(skill =>
        resume.includes(skill)
    );

    const missingSkills = jobSkills.filter(skill =>
        !resume.includes(skill)
    );

    const score =
        jobSkills.length === 0
            ? 0
            : (matchedSkills.length / jobSkills.length) * 100;

    return {
        score,
        matchedSkills,
        missingSkills
    };
}

function calculateKeywordScore(resume, job) {
    const jobKeywords = importantKeywords.filter(keyword =>
        job.includes(keyword)
    );

    const matchedKeywords = jobKeywords.filter(keyword =>
        resume.includes(keyword)
    );

    const score =
        jobKeywords.length === 0
            ? 0
            : (matchedKeywords.length / jobKeywords.length) * 100;

    return {
        score,
        matchedKeywords
    };
}

function calculateRelevanceScore(resume, job) {
    const jobWords = job
        .split(/\s+/)
        .filter(word => word.length > 4);

    const uniqueWords = [...new Set(jobWords)];

    if (uniqueWords.length === 0) {
        return 0;
    }

    let matches = 0;

    uniqueWords.forEach(word => {
        if (resume.includes(word)) {
            matches++;
        }
    });

    return (matches / uniqueWords.length) * 100;
}

function calculateSectionScore(resume) {
    const sections = [
        "education",
        "experience",
        "internship",
        "projects",
        "skills",
        "certifications",
        "summary"
    ];

    let found = 0;

    sections.forEach(section => {
        if (resume.includes(section)) {
            found++;
        }
    });

    return (found / sections.length) * 100;
}

function analyzeResume(resumeText, jobDescription) {
    const resume = normalizeText(resumeText);
    const job = normalizeText(jobDescription);

    const skillResult = calculateSkillScore(resume, job);

    const keywordResult = calculateKeywordScore(resume, job);

    const relevanceScore = calculateRelevanceScore(
        resume,
        job
    );

    const sectionScore = calculateSectionScore(resume);

    /*
        Weighted ATS Score

        Skills       = 40%
        Keywords     = 25%
        Relevance    = 20%
        Sections     = 15%
    */

    const finalScore = Math.round(
        skillResult.score * 0.40 +
        keywordResult.score * 0.25 +
        relevanceScore * 0.20 +
        sectionScore * 0.15
    );

    let recommendation = "";

    if (finalScore >= 80) {
    recommendation =
        "Excellent ATS compatibility. Your resume strongly matches the job requirements. Focus on adding measurable achievements and keeping the resume concise.";
}   else if (finalScore >= 65) {
    recommendation =
        "Good ATS compatibility. Add the missing technical skills and important job keywords listed below. Also strengthen your project and internship descriptions with measurable results.";
}   else if (finalScore >= 50) {
    recommendation =
        "Moderate ATS compatibility. Your resume needs better alignment with the job description. Add missing skills, improve keyword usage, and strengthen relevant projects and experience.";
}   else {
    recommendation =
        "Low ATS compatibility. Your resume should be significantly customized for this job. Add relevant technical skills, keywords, projects, experience and job-specific terminology.";
}
    const aiSuggestions = [];

if (skillResult.missingSkills.length > 0) {
    aiSuggestions.push(
        `Consider adding these relevant skills if you genuinely have experience with them: ${skillResult.missingSkills.join(", ")}.`
    );
}

if (keywordResult.matchedKeywords.length < 5) {
    aiSuggestions.push(
        "Use more terminology from the job description naturally throughout your resume, especially in the skills and project sections."
    );
}

if (sectionScore < 70) {
    aiSuggestions.push(
        "Improve your resume structure by including clear sections such as Summary, Skills, Education, Experience, Projects and Certifications."
    );
}

if (relevanceScore < 60) {
    aiSuggestions.push(
        "Make your project and internship descriptions more relevant to the responsibilities mentioned in the job description."
    );
}

if (finalScore >= 80) {
    aiSuggestions.push(
        "Your resume has strong alignment. Add measurable achievements such as percentages, performance improvements, user counts or project outcomes where possible."
    );
}

if (aiSuggestions.length === 0) {
    aiSuggestions.push(
        "Your resume is well aligned with this job description. Continue using clear, concise and achievement-focused descriptions."
    );
}

    return {
        score: finalScore,
        
        aiSuggestions: aiSuggestions,

        matchedSkills: skillResult.matchedSkills,

        missingSkills: skillResult.missingSkills,

        matchedKeywords: keywordResult.matchedKeywords,

        scores: {
            skills: Math.round(skillResult.score),
            keywords: Math.round(keywordResult.score),
            relevance: Math.round(relevanceScore),
            sections: Math.round(sectionScore)
        },

        recommendation
    };
}

module.exports = analyzeResume;