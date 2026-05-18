const axios = require('axios');

const generateRecommendation = async (employeeData) => {
  const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
  const apiBase = process.env.OPENAI_API_BASE || 'https://openrouter.ai/api/v1/chat/completions';

  if (!apiKey) {
    throw new Error('AI API Key not configured');
  }

  const prompt = `Analyze this employee data and provide:
1. Promotion eligibility
2. Skill improvement suggestions
3. Performance feedback
4. Ranking/overall evaluation among general standards

Employee Data:
Name: ${employeeData.name}
Department: ${employeeData.department}
Skills: ${employeeData.skills.join(', ')}
Performance Score: ${employeeData.performanceScore}/100
Experience: ${employeeData.experience} years

Provide the response in a structured Markdown format.`;

  try {
    const response = await axios.post(apiBase, {
      model: 'openai/gpt-3.5-turbo', // Or any openrouter supported model
      messages: [
        { role: 'system', content: 'You are an expert HR analyst and AI evaluator.' },
        { role: 'user', content: prompt }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI API Error:', error.response?.data || error.message);
    throw new Error('Failed to generate AI recommendation');
  }
};

module.exports = { generateRecommendation };
