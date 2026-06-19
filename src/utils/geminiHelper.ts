import { GoogleGenerativeAI } from '@google/generative-ai';
import i18n from '../i18n';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

// Rate limiting and retry configuration
const RETRY_CONFIG = {
  maxRetries: 3,
  baseDelay: 1000, // 1 second
  maxDelay: 30000, // 30 seconds
};

// Helper function to check if error is quota-related
const isQuotaError = (error: any): boolean => {
  const errorMessage = error?.message || error?.toString() || '';
  return errorMessage.includes('quota') ||
         errorMessage.includes('429') ||
         errorMessage.includes('exceeded') ||
         errorMessage.includes('rate limit');
};

// Helper function to extract retry delay from error
const getRetryDelay = (error: any): number => {
  const errorMessage = error?.message || error?.toString() || '';
  const retryMatch = errorMessage.match(/retry.*in\s+(\d+(?:\.\d+)?)\s*s/i);
  if (retryMatch) {
    return Math.ceil(parseFloat(retryMatch[1]) * 1000); // Convert to milliseconds
  }
  return RETRY_CONFIG.baseDelay;
};

// Helper function to implement exponential backoff
const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

// Enhanced API call with retry logic
const callGeminiWithRetry = async (model: any, prompt: string, retryCount = 0): Promise<any> => {
  try {
    const result = await model.generateContent(prompt);
    return result;
  } catch (error) {
    console.error(`Gemini API call failed (attempt ${retryCount + 1}):`, error);

    if (isQuotaError(error) && retryCount < RETRY_CONFIG.maxRetries) {
      const retryDelay = Math.min(
        getRetryDelay(error) * Math.pow(2, retryCount),
        RETRY_CONFIG.maxDelay
      );

      console.log(`Retrying in ${retryDelay}ms due to quota limit...`);
      await delay(retryDelay);
      return callGeminiWithRetry(model, prompt, retryCount + 1);
    }

    throw error;
  }
};

// Check if Gemini API key is configured
export const checkGeminiAPIStatus = (): { isConfigured: boolean; message: string } => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    return {
      isConfigured: false,
      message: i18n.language === 'gu' ? 'Gemini API કી કન્ફિગર કરેલી નથી. .env ફાઇલમાં VITE_GEMINI_API_KEY સેટ કરો.' :
              i18n.language === 'hi' ? 'Gemini API कुंजी कॉन्फ़िगर नहीं की गई है। .env फ़ाइल में VITE_GEMINI_API_KEY सेट करें।' :
              i18n.language === 'mr' ? 'Gemini API की कॉन्फिगर केलेली नाही. .env फाइलमध्ये VITE_GEMINI_API_KEY सेट करा.' :
              'Gemini API key is not configured. Set VITE_GEMINI_API_KEY in your .env file.'
    };
  }

  if (apiKey.length < 20) {
    return {
      isConfigured: false,
      message: i18n.language === 'gu' ? 'Gemini API કી અમાન્ય લાગે છે. તેને https://makersuite.google.com/app/apikey પરથી ચકાસો.' :
              i18n.language === 'hi' ? 'Gemini API कुंजी अमान्य लगती है। इसे https://makersuite.google.com/app/apikey पर जांचें।' :
              i18n.language === 'mr' ? 'Gemini API की अवैध वाटते. त्याला https://makersuite.google.com/app/apikey वर तपासा.' :
              'Gemini API key appears invalid. Check it at https://makersuite.google.com/app/apikey.'
    };
  }

  return {
    isConfigured: true,
    message: i18n.language === 'gu' ? 'Gemini API કી કન્ફિગર કરેલી છે.' :
            i18n.language === 'hi' ? 'Gemini API कुंजी कॉन्फ़िगर की गई है।' :
            i18n.language === 'mr' ? 'Gemini API की कॉन्फिगर केली आहे.' :
            'Gemini API key is configured.'
  };
};

export const improveText = async (text: string): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    
    const prompt = `You are a helpful writing assistant. Please improve the following text by:
1. Fixing any grammar or spelling errors
2. Improving clarity and readability
3. Making the tone more professional and engaging
4. Maintaining the original meaning and intent
5. Keeping the length similar to the original

${i18n.language !== 'en' ? `Provide the response in ${
  i18n.language === 'hi' ? 'Hindi' :
  i18n.language === 'gu' ? 'Gujarati' :
  i18n.language === 'mr' ? 'Marathi' :
  'English'
} language.` : ''}

Original text:
"${text}"

Provide ONLY the improved text without any explanations or additional comments.`;

    const result = await callGeminiWithRetry(model, prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error('Text improvement failed:', error);
    if (isQuotaError(error)) {
      throw new Error(i18n.language === 'gu' ? 'Gemini API કોટા સીમા વટાવી ગઈ છે. મફત ટાયર કોટા સમાપ્ત થઈ ગયો છે.' : i18n.language === 'hi' ? 'Gemini API कोटा सीमा पार हो गई है। मुफ्त टियर कोटा समाप्त हो गया है।' : i18n.language === 'mr' ? 'Gemini API कोटा मर्यादा ओलांडली आहे. मोफत टियर कोटा संपला आहे.' : 'Gemini API quota limit exceeded. Free tier quota has been exhausted.');
    }
    throw new Error('Failed to improve text.');
  }
};

export const suggestReply = async (originalPost: string, previousComments: string[] = []): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `You are a helpful AI assistant. Please suggest a thoughtful and engaging reply to the following social media post. The reply should be:
1. Relevant to the original post
2. Constructive and positive in tone
3. Encouraging further discussion
4. Natural and conversational
5. Appropriate for social media

${i18n.language !== 'en' ? `Provide the response in ${
  i18n.language === 'hi' ? 'Hindi' :
  i18n.language === 'gu' ? 'Gujarati' :
  i18n.language === 'mr' ? 'Marathi' :
  'English'
} language.` : ''}

Original post:
"${originalPost}"

${previousComments.length > 0 ? `
Previous comments:
${previousComments.map(comment => `- "${comment}"`).join('\n')}
` : ''}

Provide ONLY the suggested reply without any explanations or additional comments.`;

    const result = await callGeminiWithRetry(model, prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error('Reply suggestion failed:', error);
    if (isQuotaError(error)) {
      throw new Error(i18n.language === 'gu' ? 'Gemini API કોટા સીમા વટાવી ગઈ છે. મફત ટાયર કોટા સમાપ્ત થઈ ગયો છે.' : i18n.language === 'hi' ? 'Gemini API कोटा सीमा पार हो गई है। मुफ्त टियर कोटा समाप्त हो गया है।' : i18n.language === 'mr' ? 'Gemini API कोटा मर्यादा ओलांडली आहे. मोफत टियर कोटा संपला आहे.' : 'Gemini API quota limit exceeded. Free tier quota has been exhausted.');
    }
    throw new Error('Failed to suggest reply.');
  }
};

export const moderateContent = async (text: string): Promise<{
  isAppropriate: boolean;
  reason?: string;
  suggestedRevision?: string;
}> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `You are a content moderator. Please analyze the following text for appropriateness and provide a JSON response with these fields:
- isAppropriate: boolean indicating if the content is suitable for a professional social platform
- reason: string explaining why the content is inappropriate (if applicable)
- suggestedRevision: string with a revised version that maintains the core message while removing inappropriate content (if applicable)

${i18n.language !== 'en' ? `Provide the response in ${
  i18n.language === 'hi' ? 'Hindi' :
  i18n.language === 'gu' ? 'Gujarati' :
  i18n.language === 'mr' ? 'Marathi' :
  'English'
} language.` : ''}

Text to analyze:
"${text}"

Response format:
{
  "isAppropriate": boolean,
  "reason": string (optional),
  "suggestedRevision": string (optional)
}`;

    const result = await model.generateContent(prompt);
    let responseText = result.response.text().trim();

    // Clean markdown code blocks and backticks
    responseText = responseText
      .replace(/```json\n|```/g, '')
      .replace(/`/g, '')
      .trim();

    // Validate JSON
    if (!responseText.startsWith('{') && !responseText.startsWith('[')) {
      throw new Error('Response is not valid JSON');
    }

    const parsedResponse = JSON.parse(responseText);

    // Validate response structure
    if (!parsedResponse.hasOwnProperty('isAppropriate')) {
      throw new Error('Invalid response structure');
    }

    return {
      isAppropriate: parsedResponse.isAppropriate,
      reason: parsedResponse.reason || '',
      suggestedRevision: parsedResponse.suggestedRevision || '',
    };
  } catch (error) {
    console.error('Content moderation failed:', error);
    throw new Error('Content moderation failed. Please try again.');
  }
};