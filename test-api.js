import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyDjij8V1HLIdvWdBUJA8ykcSyMMnLSDV2k';

async function testGeminiAPI() {
  console.log('🔍 Testing Gemini API connection...');

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    console.log('📡 Making test API call...');
    const result = await model.generateContent('Say "Hello World" in exactly 2 words.');
    const response = await result.response;
    const text = response.text();

    console.log('✅ API call successful!');
    console.log('📝 Response:', text);
    console.log('🎉 Gemini API is working correctly!');

  } catch (error) {
    console.error('❌ API call failed!');
    console.error('Error details:', error);

    // Check for specific error types
    const errorMessage = error.message || error.toString();

    if (errorMessage.includes('API_KEY_INVALID')) {
      console.error('🔑 API key is invalid or not properly configured');
    } else if (errorMessage.includes('quota') || errorMessage.includes('429')) {
      console.error('📊 Quota exceeded - free tier limit reached');
      console.error('💡 Solution: Upgrade to paid plan or wait for quota reset');
    } else if (errorMessage.includes('PERMISSION_DENIED')) {
      console.error('🚫 API key does not have permission for this operation');
    } else if (errorMessage.includes('NOT_FOUND')) {
      console.error('🔍 Model not found - check model name');
    } else {
      console.error('❓ Unknown error - check API key and network connection');
    }

    console.log('\n🔧 Troubleshooting steps:');
    console.log('1. Check API key at: https://makersuite.google.com/app/apikey');
    console.log('2. Verify billing/quota at: https://ai.google.dev/aistudio');
    console.log('3. Ensure API key has correct permissions');
    console.log('4. Check network connectivity');
  }
}

testGeminiAPI();