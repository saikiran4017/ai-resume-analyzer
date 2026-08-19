# AI Resume Analyzer

A full-stack web application that analyzes resumes against job descriptions and provides an ATS (Applicant Tracking System) score, skill matching, keyword analysis, and improvement suggestions.

## Features

* Upload resume in PDF format
* Extract text from PDF resumes
* Paste resume text manually
* Enter a job description
* Generate ATS compatibility score
* Identify matched skills
* Identify missing skills
* Analyze important keywords
* Provide resume improvement suggestions
* React-based user interface
* Node.js and Express.js backend
* MongoDB integration for storing analysis data

## Technologies Used

### Frontend

* React.js
* JavaScript
* HTML
* CSS

### Backend

* Node.js
* Express.js
* PDF parsing
* REST API

### Database

* MongoDB
* Mongoose

## Project Structure

```text
ai-resume-analyzer/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── routes/
│   ├── models/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/saikiran4017/ai-resume-analyzer.git
cd ai-resume-analyzer
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

## Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Do not upload the `.env` file to GitHub.

## Running the Application

### Start the backend

From the `server` folder:

```bash
npm run dev
```

Backend:

```text
http://localhost:5000
```

### Start the frontend

From the `client` folder:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## How It Works

1. User uploads a resume PDF or pastes resume text.
2. The application extracts and processes the resume content.
3. User enters the target job description.
4. The ATS analyzer compares the resume with the job description.
5. The system calculates an ATS compatibility score.
6. Matched and missing skills and keywords are displayed.
7. Suggestions are provided to improve the resume.

## Future Enhancements

* User authentication
* Resume analysis history
* Multiple resume comparison
* AI-powered resume recommendations
* Resume optimization based on specific job roles
* Dashboard with analysis statistics

## Author

**Saikiran Reddy**

GitHub: https://github.com/saikiran4017

LinkedIn: https://www.linkedin.com/in/sai-kiran-9ab403311
