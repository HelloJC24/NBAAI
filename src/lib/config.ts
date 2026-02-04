// API Configuration from environment variables
export const config = {
  // AI API
  ai: {
    apiUrl: import.meta.env.VITE_AI_API_URL || 'https://ai.bluepeacock.online/ask',
    defaultUserId: import.meta.env.VITE_AI_DEFAULT_USER_ID || 'user_12345',
    maxContextChars: parseInt(import.meta.env.VITE_AI_MAX_CONTEXT_CHARS || '4000'),
    topK: parseInt(import.meta.env.VITE_AI_TOP_K || '5'),
  },
  
  // Fruitask API
  fruitask: {
    baseUrl: import.meta.env.VITE_FRUITASK_API_URL || 'https://api.fruitask.com/v3/tables',
    apiKey: import.meta.env.VITE_FRUITASK_API_KEY || '',
    tables: {
      attorneys: import.meta.env.VITE_ATTORNEYS_TABLE_ID || '',
      practiceAreas: import.meta.env.VITE_PRACTICE_AREAS_TABLE_ID || '',
      contactInfo: import.meta.env.VITE_CONTACT_INFO_TABLE_ID || '',
    },
  },
  
  // App Configuration
  app: {
    name: import.meta.env.VITE_APP_NAME || 'NBA Law Consulting',
    company: import.meta.env.VITE_APP_COMPANY || 'BNGC',
  },
};

// Helper function to build Fruitask API URL
export const getFruitaskUrl = (tableId: string): string => {
  return `${config.fruitask.baseUrl}/${tableId}/rows/?api_key=${config.fruitask.apiKey}`;
};
