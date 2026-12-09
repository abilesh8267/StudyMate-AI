export default function handler(req: any, res: any) {
  const apiKey = process.env.GEMINI_API_KEY;
  const hasKey = Boolean(apiKey && apiKey.trim().length > 0 && apiKey !== 'MY_GEMINI_API_KEY' && !apiKey.includes('MY_GEMINI_API_KEY'));
  
  res.status(200).json({
    aiAvailable: hasKey,
    model: 'gemini-3.8-flash',
    version: '1.0.0',
    app: 'StudyMate AI'
  });
}
