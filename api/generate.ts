import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.includes('MY_GEMINI_API_KEY')) {
    return res.status(400).json({
      success: false,
      error: 'API_KEY_MISSING',
      message: 'GEMINI_API_KEY is not configured in Vercel environment variables. Please add GEMINI_API_KEY in Project Settings > Environment Variables.'
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const { mode, content, topic, subject, unit, language = 'english' } = req.body || {};

    const languageInstruction = language === 'tanglish' 
      ? 'Explain key concepts using simple English mixed with clear Tamil (Tanglish - Latin script Tamil) so students can easily grasp, but keep the technical terms and standard exam answer headings in formal English for exam writing.'
      : 'Use crisp, high-scoring academic English suitable for university semester exams.';

    const systemInstruction = `You are StudyMate AI, an expert college academic coach and university exam evaluator specializing in helping students master engineering, science, and arts curriculum for semester examinations. Your outputs must be strictly accurate, exam-oriented, structured, and easy to memorize. ${languageInstruction}`;
    let prompt = '';

    if (mode === '2-mark') {
      prompt = `Generate a comprehensive set of 2-mark university exam questions and high-scoring model answers based on:
Subject: ${subject || 'General'}
Unit: ${unit || 'General'}
Topic: ${topic || 'Core Concept'}
Content: ${content || topic}

Provide JSON:
{
  "topic": "${topic || subject || 'Study Topic'}",
  "questions": [
    {
      "question": "Question text here?",
      "answer": "Direct 2-3 sentence answer with [keywords highlighted].",
      "keywords": ["keyword1", "keyword2"],
      "example": "Brief technical example if applicable",
      "tanglishExplanation": "Quick Tamil/Tanglish explanation"
    }
  ]
}`;
    } else if (mode === '16-mark') {
      prompt = `Generate an exhaustive, university-standard 16-mark semester exam answer based on:
Subject: ${subject || 'Academic Course'}
Unit: ${unit || 'Unit'}
Topic: ${topic || 'Key Topic'}
Content: ${content || topic}

MANDATORY 16-MARK STRUCTURE (all 8 parts required):
1. Introduction
2. Definition
3. Main Headings
4. Detailed Explanation
5. Relevant Diagrams or Flowcharts (clean ASCII flowchart)
6. Examples
7. Advantages and Disadvantages
8. Conclusion

Return strict JSON:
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
  "diagramFlowchart": "[Component A] ---> [Component B]\\n       v\\n [Component C]",
  "examples": ["Example 1 with details", "Example 2"],
  "advantages": ["Advantage 1", "Advantage 2"],
  "disadvantages": ["Disadvantage 1", "Disadvantage 2"],
  "conclusion": "...",
  "tanglishSummary": "Tanglish summary"
}`;
    } else if (mode === 'important-points') {
      prompt = `Extract high-yield important study points from this content:
Topic/Subject: ${topic || subject || 'Academic Notes'}
Content: ${content || topic}

Provide JSON with keyConcepts, definitions, importantKeywords, formulas, shortSummary.`;
    } else if (mode === 'smart-revision') {
      prompt = `Create a smart revision pack for:
Topic: ${topic || 'Study Topic'}
Content: ${content || topic}

Provide JSON with flashcards, mnemonics, oneMinuteRevision, glossary, formulaSheet.`;
    } else if (mode === 'quiz') {
      prompt = `Create an interactive practice exam quiz of 6 MCQs with 4 options, correctIndex, explanation based on:
Topic: ${topic || 'Subject Topic'}
Content: ${content || topic}`;
    } else if (mode === 'question-bank-analysis') {
      prompt = `Analyze this previous-year question paper content: ${content}. Provide frequentlyRepeated, unitWiseTrends, recommendations in JSON.`;
    } else if (mode === 'syllabus-organizer') {
      prompt = `Organize this syllabus: ${content}. Provide courseName, courseCode, and units (1 to 5) with key2MarkTopics and key16MarkTopics.`;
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
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
      parsedData = JSON.parse(cleaned);
    }

    res.status(200).json({
      success: true,
      mode,
      data: parsedData,
      generatedAt: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Vercel serverless Gemini generation error:', error);
    res.status(500).json({
      success: false,
      error: 'GENERATION_FAILED',
      message: error?.message || 'Failed to generate study content.'
    });
  }
}
