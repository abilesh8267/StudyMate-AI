import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '25mb' }));

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Check API status
app.get('/api/status', (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const hasKey = Boolean(apiKey && apiKey.trim().length > 0 && apiKey !== 'MY_GEMINI_API_KEY' && !apiKey.includes('MY_GEMINI_API_KEY'));
  res.json({
    aiAvailable: hasKey,
    model: 'gemini-3.8-flash',
    version: '1.0.0',
    app: 'StudyMate AI'
  });
});

// Primary generation endpoint
app.post('/api/generate', async (req, res) => {
  try {
    const { mode, content, topic, subject, unit, language = 'english' } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(400).json({
        success: false,
        error: 'API_KEY_MISSING',
        message: 'GEMINI_API_KEY is not configured in your environment secrets. Please set your key in Settings > Secrets.'
      });
    }

    if (!mode) {
      return res.status(400).json({ success: false, error: 'Mode is required.' });
    }

    const languageInstruction = language === 'tanglish' 
      ? 'Explain key concepts using simple English mixed with clear Tamil (Tanglish - Latin script Tamil, e.g., "Ithu romba important concept: ...") so South Indian college students can easily grasp and remember faster, but keep the technical terms and standard exam answer headings in formal English for exam writing.'
      : 'Use crisp, high-scoring academic English suitable for university semester exams.';

    let systemInstruction = `You are StudyMate AI, an expert college academic coach and university exam evaluator specializing in helping students master engineering, science, and arts curriculum for semester examinations. Your outputs must be strictly accurate, exam-oriented, structured, and easy to memorize. ${languageInstruction}`;
    let prompt = '';
    let responseMimeType = 'application/json';

    if (mode === '2-mark') {
      prompt = `Generate a comprehensive set of 2-mark university exam questions and high-scoring model answers based on the following input:
Subject: ${subject || 'General'}
Unit: ${unit || 'General'}
Topic: ${topic || 'Core Concept'}
Material Context: ${content || topic || 'Core concepts in the topic'}

Requirements for 2-mark answers:
1. Provide 4 to 8 high-yield 2-mark questions and answers that frequently appear in college university exams.
2. Each answer must be short, direct, accurate (2 to 4 sentences).
3. Highlight critical keywords (using [KEYWORD] or bold).
4. Include clear mini formulas, diagrams cues, or real-world technical examples where necessary.
5. Provide a JSON response matching the structure:
{
  "topic": "${topic || subject || 'Study Topic'}",
  "questions": [
    {
      "question": "Question text here?",
      "answer": "Direct 2-3 sentence answer with [keywords highlighted].",
      "keywords": ["keyword1", "keyword2"],
      "example": "Brief technical or everyday example if applicable"
    }
  ]
}`;
    } else if (mode === '16-mark') {
      prompt = `Generate an exhaustive, university-standard 16-mark semester exam answer based on:
Subject: ${subject || 'Engineering / Academic Course'}
Unit: ${unit || 'Unit'}
Topic: ${topic || 'Key Topic'}
Content provided: ${content || topic}

MANDATORY 16-MARK UNIVERSITY EXAM STRUCTURE:
The answer MUST follow this exact 8-part sequence:
1. Introduction: Background, scope, and significance.
2. Definition: Precise formal definition and standard terminology.
3. Main Headings: Clear structured headings breaking down the architecture/components/principles.
4. Detailed Explanation: In-depth theoretical explanation with mathematical/logical backing.
5. Relevant Diagrams or Flowcharts: A clean, clear ASCII flowchart or structured text diagram showing data/process flow step-by-step.
6. Examples: Realistic industry or technical worked example.
7. Advantages and Disadvantages: Explicit comparative breakdown with pros and cons.
8. Conclusion: Summary and real-world exam conclusion.

Return strict JSON in this structure:
{
  "topic": "${topic || '16-Mark Question'}",
  "question": "Explain ${topic || 'the topic'} in detail with architecture, diagrams, advantages, and applications.",
  "introduction": "...",
  "definition": "...",
  "mainHeadings": [
    {
      "heading": "Heading Title",
      "explanation": "Detailed explanation...",
      "keyPoints": ["bullet 1", "bullet 2"]
    }
  ],
  "detailedExplanation": "...",
  "diagramDescription": "Description of what diagram to draw in exam",
  "diagramFlowchart": "[Component A] ---> [Component B] ---> [Component C]\\n       |\\n       v\\n [Component D]",
  "examples": ["Example 1 with details", "Example 2"],
  "advantages": ["Advantage 1", "Advantage 2", "Advantage 3"],
  "disadvantages": ["Disadvantage 1", "Disadvantage 2"],
  "conclusion": "..."
}`;
    } else if (mode === 'important-points') {
      prompt = `Extract high-yield important study points from this content:
Topic/Subject: ${topic || subject || 'Academic Notes'}
Content: ${content || topic}

Provide a JSON output containing:
1. "keyConcepts": Array of 4-8 core concepts with brief explanation.
2. "definitions": Array of { "term": "...", "definition": "..." }.
3. "importantKeywords": Array of crucial keywords with their exam significance.
4. "formulas": Array of { "name": "...", "formula": "...", "explanation": "..." }.
5. "shortSummary": A 3-4 sentence comprehensive revision summary.

Return pure JSON.`;
    } else if (mode === 'smart-revision') {
      prompt = `Create a smart high-retention revision pack for:
Topic: ${topic || 'Study Topic'}
Content: ${content || topic}

Return JSON with:
1. "flashcards": Array of 5-8 flashcards { "id": "1", "front": "Question/Prompt", "back": "Crisp answer/concept" }
2. "mnemonics": Array of 2-4 memory tricks { "concept": "...", "acronym": "...", "phrase": "...", "explanation": "..." }
3. "oneMinuteRevision": Array of 5-8 ultra-fast high-density bullet points.
4. "glossary": Array of { "term": "...", "meaning": "..." }
5. "formulaSheet": Array of { "formula": "...", "where": "...", "unit": "..." }

Return pure JSON.`;
    } else if (mode === 'quiz') {
      prompt = `Create an interactive practice exam quiz of 6 multiple choice questions based on:
Topic: ${topic || 'Subject Topic'}
Content: ${content || topic}

Return JSON with:
{
  "quizTitle": "Practice Quiz: ${topic || 'Topic'}",
  "questions": [
    {
      "id": 1,
      "question": "Question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Why this option is correct and why other options are wrong."
    }
  ]
}`;
    } else if (mode === 'question-bank-analysis') {
      prompt = `Analyze this previous-year question paper text or question bank:
Content: ${content}

Identify:
1. All detected 2-mark questions and 16-mark questions.
2. Repeated or frequently asked questions with estimated frequency count and pattern analysis (e.g. repeated in multiple exam cycles).
3. High priority topics (Mark as "High", "Medium", "Low" probability).
4. Exam tips for this subject.

Return JSON matching:
{
  "analyzedQuestionsCount": 12,
  "frequentlyRepeated": [
    {
      "question": "...",
      "type": "16-mark" or "2-mark",
      "frequency": 3,
      "yearsAppeared": ["May 2023", "Nov 2022", "May 2021"],
      "importance": "High Probability",
      "tips": "Must draw neat block diagram for full 16 marks."
    }
  ],
  "unitWiseTrends": [
    { "unit": "Unit 1", "keyTopics": ["Topic A", "Topic B"], "weightage": "Approx 20 marks" }
  ],
  "recommendations": ["Tip 1", "Tip 2"]
}`;
    } else if (mode === 'syllabus-organizer') {
      prompt = `Organize the following syllabus text into structured units, subjects, and study milestones:
Content: ${content}

Return JSON with:
{
  "courseName": "Course Name",
  "courseCode": "Course Code if present",
  "units": [
    {
      "unitNumber": 1,
      "title": "Unit Title",
      "topics": ["Topic 1", "Topic 2", "Topic 3"],
      "key2MarkTopics": ["Topic 1", "Topic 2"],
      "key16MarkTopics": ["Comprehensive Topic"]
    }
  ]
}`;
    } else {
      return res.status(400).json({ success: false, error: 'Invalid mode.' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const rawText = response.text || '{}';
    let parsedData;
    try {
      parsedData = JSON.parse(rawText);
    } catch {
      // Clean potential backticks or markdown fences if model returned them
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
      parsedData = JSON.parse(cleaned);
    }

    res.json({
      success: true,
      mode,
      data: parsedData,
      generatedAt: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Gemini generation error:', error?.status, error?.message);
    const isPermissionError = error?.status === 403 || error?.message?.includes('PERMISSION_DENIED') || error?.message?.includes('API key');
    
    res.status(isPermissionError ? 403 : 500).json({
      success: false,
      error: isPermissionError ? 'PERMISSION_DENIED' : 'GENERATION_FAILED',
      message: isPermissionError
        ? 'Gemini API key is missing or requires proper scopes. Please verify or configure your GEMINI_API_KEY in the Settings > Secrets panel.'
        : (error?.message || 'Failed to generate study materials with Gemini API.')
    });
  }
});

// Setup Vite middleware in development or static in production
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`StudyMate AI server running on port ${PORT}`);
  });
}

startServer();
