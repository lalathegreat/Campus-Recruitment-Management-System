const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// Initialize Gemini if key is provided
let genAI = null;
if (process.env.GEMINI_API_KEY) {
  try {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log('Gemini AI Engine initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize Gemini AI Engine:', err.message);
  }
}

/**
 * Normalizes list of skills from text/arrays for comparisons
 */
const parseSkillsList = (skillsStringOrArray) => {
  if (Array.isArray(skillsStringOrArray)) return skillsStringOrArray.map(s => s.toLowerCase().trim());
  if (typeof skillsStringOrArray === 'string') {
    return skillsStringOrArray.split(/[\s,;|]+/).map(s => s.toLowerCase().trim().replace(/[^a-z0-9+#.-]/g, '')).filter(Boolean);
  }
  return [];
};

/**
 * Fallback local parser for resume ATS scoring and recommendations
 */
const localAnalyzeResume = (resumeText, jobDescription, studentSkills) => {
  const normalizedDesc = (jobDescription || '').toLowerCase();
  const normalizedResume = (resumeText || '').toLowerCase();

  // Look for skills in text
  const commonTechSkills = [
    'javascript', 'python', 'java', 'c++', 'html', 'css', 'react', 'node.js', 'express',
    'mysql', 'mongodb', 'postgresql', 'aws', 'docker', 'kubernetes', 'git', 'machine learning',
    'deep learning', 'data structures', 'algorithms', 'devops', 'typescript', 'angular', 'vue'
  ];

  const foundSkills = [];
  const missingSkills = [];

  // Union of resume text and explicit profile skills
  const allStudentSkills = new Set([
    ...parseSkillsList(studentSkills || []),
    ...commonTechSkills.filter(skill => normalizedResume.includes(skill))
  ]);

  const targetSkills = commonTechSkills.filter(skill => normalizedDesc.includes(skill));
  if (targetSkills.length === 0) {
    // If no target skills identified, check description words
    const words = normalizedDesc.split(/[\s,./()]+/).filter(w => w.length > 3);
    targetSkills.push(...[...new Set(words)].slice(0, 5));
  }

  targetSkills.forEach(skill => {
    if (allStudentSkills.has(skill)) {
      foundSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  // Calculate score
  let score = 65; // baseline
  if (targetSkills.length > 0) {
    const matchRatio = foundSkills.length / targetSkills.length;
    score = Math.round(50 + (matchRatio * 40));
  }

  // Adjust score based on formatting characteristics
  if (normalizedResume.includes('project') || normalizedResume.includes('experience')) score += 5;
  if (normalizedResume.includes('education') || normalizedResume.includes('cgpa')) score += 5;
  score = Math.min(Math.max(score, 20), 98);

  const improvements = [];
  if (missingSkills.length > 0) {
    improvements.push(`Incorporate target technical keywords: ${missingSkills.slice(0, 3).join(', ')}.`);
  }
  improvements.push('Add quantitative impact metrics to your project descriptions (e.g., "improved loading speed by 25%").');
  improvements.push('Ensure your education details include your CGPA and graduation dates explicitly.');

  return {
    atsScore: score,
    keySkillsFound: foundSkills,
    missingSkills: missingSkills,
    feedback: `Your resume matches approximately ${foundSkills.length} out of ${targetSkills.length} key skills listed in the job. Overall fit is strong, but adding specific keywords and rewriting project highlights with metrics will boost your matching index.`,
    suggestions: improvements
  };
};

/**
 * Analyze Resume with Gemini API (or local fallback)
 */
async function analyzeResume(resumeText, jobDescription, studentSkills = []) {
  if (!genAI) {
    return localAnalyzeResume(resumeText, jobDescription, studentSkills);
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `
      You are an expert ATS (Applicant Tracking System) optimizer. Analyze the following resume content against the job description.
      Also factor in the student's explicit skills: ${JSON.stringify(studentSkills)}.
      
      Resume Content:
      ${resumeText}
      
      Job Description:
      ${jobDescription}
      
      Provide your analysis in EXACT JSON format with the following keys:
      {
        "atsScore": 85 (an integer between 0 and 100 representing the match level),
        "keySkillsFound": ["skill1", "skill2"],
        "missingSkills": ["skill3", "skill4"],
        "feedback": "A summary paragraph evaluating the fit...",
        "suggestions": ["Improvement suggestion 1", "Improvement suggestion 2"]
      }
      Do not return any extra markdown styling around the JSON.
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    // Clean potential markdown JSON syntax
    const cleanJSON = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJSON);
  } catch (err) {
    console.error('Gemini Resume Analysis failed, falling back to local analyzer:', err.message);
    return localAnalyzeResume(resumeText, jobDescription, studentSkills);
  }
}

/**
 * Skill Gap Analysis
 */
async function getSkillGapAnalysis(studentSkills, targetJobTitle, targetJobSkills) {
  const parsedStudent = parseSkillsList(studentSkills);
  const parsedTarget = parseSkillsList(targetJobSkills);

  const missing = parsedTarget.filter(s => !parsedStudent.includes(s));
  const gapPercentage = parsedTarget.length > 0 
    ? Math.round((missing.length / parsedTarget.length) * 100) 
    : 0;

  const localFeedback = {
    gapPercentage,
    missingSkills: missing.length > 0 ? missing : ['Soft skills', 'System Design basics'],
    recommendations: missing.map(skill => `Complete a crash course or build a project using ${skill} to bridge the gap.`)
  };

  if (!genAI) {
    if (localFeedback.recommendations.length === 0) {
      localFeedback.recommendations.push('Your profile matches all target job skills! Consider learning advanced architectural patterns next.');
    }
    return localFeedback;
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `
      Compare the student's current skills: ${JSON.stringify(studentSkills)}
      against the target Job Profile: "${targetJobTitle}" requiring skills: "${targetJobSkills}".
      
      Provide a highly professional skills gap analysis in EXACT JSON format:
      {
        "gapPercentage": 40, (integer percentage of mismatch)
        "missingSkills": ["skill1", "skill2"],
        "recommendations": [
          "Take X course to learn skill1",
          "Build a project incorporating skill2"
        ]
      }
    `;
    const result = await model.generateContent(prompt);
    const cleanJSON = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJSON);
  } catch (err) {
    console.error('Gemini Skill Gap failed, returning local logic:', err.message);
    return localFeedback;
  }
}

/**
 * Interview Feedback Analysis
 */
async function getInterviewFeedback(rating, technicalFeedback, behavioralFeedback) {
  const localAnalysis = {
    strengths: ['Clear project explanations', 'Accurate logical breakdown'],
    weaknesses: ['Could improve system scaling knowledge', 'Be more concise during behavioral answers'],
    scoreSummary: `Rating is ${rating}/5. Technical evaluation showed strong problem solving. Behavioral answers were aligned with core values but could be structured better using the STAR method.`
  };

  if (!genAI) {
    return localAnalysis;
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `
      Review the recruiter's raw interview inputs:
      Technical notes: ${technicalFeedback}
      Behavioral notes: ${behavioralFeedback}
      Numeric rating: ${rating}/5
      
      Provide structured feedback for the candidate in EXACT JSON format:
      {
        "strengths": ["Strength 1", "Strength 2"],
        "weaknesses": ["Area for growth 1", "Area for growth 2"],
        "scoreSummary": "A concise paragraph summarizing performance and overall trajectory."
      }
    `;
    const result = await model.generateContent(prompt);
    const cleanJSON = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJSON);
  } catch (err) {
    console.error('Gemini Interview Feedback failed, returning local logic:', err.message);
    return localAnalysis;
  }
}

module.exports = {
  analyzeResume,
  getSkillGapAnalysis,
  getInterviewFeedback
};
