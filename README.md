# ApnoAI-final-ShreyaMohanty

**Turn your resume into a stronger application with AI-powered insights.**

AI Career Copilot analyzes your resume against a target job description and helps you understand how well your profile matches the role. It uses Google Gemini to generate an ATS-style score, identify skill gaps, highlight relevant keywords, and suggest improvements.

<p align="center">
  <a href="https://ai-career-copilot-7k3z55qld-shreya24ms-projects.vercel.app">Live Demo</a> ·
  <a href="https://github.com/shreya24m/ai-career-copilot">Source Code</a>
</p>

---

## What it does

- Upload a resume in PDF format.
- Paste the job description you're targeting.
- Get an AI-generated ATS-style compatibility score.
- Identify missing skills and keywords.
- Receive actionable suggestions to improve your resume.
- View previous analyses and export results as PDF.

## How it works

```text
Resume (PDF) + Job Description
             |
             v
       PDF Text Extraction
             |
             v
       Backend API (Vercel)
             |
             v
        Google Gemini
             |
             v
      Structured JSON Output
             |
             v
  Score + Skill Gaps + Suggestions
```

The application uses a structured prompt with role, task, output format, and evaluation rules to guide Gemini and return consistent JSON responses.

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| AI | Google Gemini API |
| Backend | Vercel Serverless Functions |
| PDF Processing | PDF.js |
| PDF Export | jsPDF |
| Browser Storage | LocalStorage |
| Deployment | Vercel |

## Resume Evaluation

The ATS-style score is calculated using five weighted categories:

| Criteria | Weight |
|---|---:|
| Technical Skills | 30% |
| Projects & Experience | 25% |
| Technologies & Tools | 20% |
| Education | 15% |
| Achievements | 10% |

*The score is an AI-generated estimate, not a result from an actual company's ATS software.*

## Testing & Experiments

To test whether the application could distinguish between different levels of job-description alignment, five synthetic resumes were evaluated against the same **TechNova Software Development Intern** job description.

| Test Case | Candidate | Score |
|---|---|---:|
| 01 | Rahul Sharma | 74/100 |
| 02 | Priya Das | 42/100 |
| 03 | Arjun Mehta | 92/100 |
| 04 | Neha Verma | 53/100 |
| 05 | Karan Patel | 74/100 |

**Average score: 67/100**

### Key observations

- Stronger alignment with the required technical skills resulted in higher scores.
- Missing job-specific skills and technologies were reflected in the evaluation.
- The generated feedback highlighted gaps and suggested areas for improvement.
- Different candidate profiles produced different results against the same job description.

These trials demonstrate basic functional behaviour; they do not establish the accuracy of the scoring against real ATS systems.

## Run Locally

```bash
git clone https://github.com/shreya24m/ai-career-copilot.git
cd ai-career-copilot
npm install -g vercel
vercel dev
```

Configure `GEMINI_API_KEY` in your local environment before running the application. Never expose the API key in frontend code or commit it to GitHub.

## Security

Gemini API requests are handled through the backend. The API key is stored as an environment variable in Vercel rather than being exposed to the browser.

## Future Scope

- More detailed resume section analysis.
- Improved consistency through larger evaluation datasets.
- Resume comparison across multiple job descriptions.
- Integration with job discovery platforms.

---

**Built by [Shreya Mohanty](https://github.com/shreya24m)**

[GitHub](https://github.com/shreya24m/ai-career-copilot) · [Live Application](https://ai-career-copilot-7k3z55qld-shreya24ms-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/shreyamohanty194209300/)
