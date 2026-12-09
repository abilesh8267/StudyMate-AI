export interface GenerateRequestParams {
  mode: '2-mark' | '16-mark' | 'important-points' | 'smart-revision' | 'quiz' | 'question-bank-analysis' | 'syllabus-organizer';
  content?: string;
  topic?: string;
  subject?: string;
  unit?: string;
  language?: 'english' | 'tanglish';
}

export interface ApiStatusResponse {
  aiAvailable: boolean;
  model: string;
  version: string;
  app: string;
}

export const ApiService = {
  checkStatus: async (): Promise<ApiStatusResponse> => {
    try {
      const res = await fetch('/api/status');
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('API status check error:', e);
    }
    return {
      aiAvailable: false,
      model: 'gemini-3.8-flash',
      version: '1.0.0',
      app: 'StudyMate AI'
    };
  },

  generate: async (params: GenerateRequestParams): Promise<{ success: boolean; data?: any; error?: string; message?: string }> => {
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      const json = await res.json();
      return json;
    } catch (err: any) {
      console.error('API call failed:', err);
      return {
        success: false,
        error: 'NETWORK_ERROR',
        message: err.message || 'Unable to connect to StudyMate AI backend server.'
      };
    }
  }
};
