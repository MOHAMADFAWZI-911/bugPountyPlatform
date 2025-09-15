const fetch = require('node-fetch');
const config = require('../config/config');

module.exports = {
  estimateSeverity: async (reportText) => {
    // MVP: simple heuristic + optional OpenAI call if API key موجود
    const keywords = ['rce','remote code execution','sql injection','xss','critical'];
    let score = 0;
    const text = reportText.toLowerCase();
    keywords.forEach((k, i) => { if (text.includes(k)) score += (i+1); });
    const normalized = Math.min(1, score / 6);
    if (config.openai.apiKey) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${config.openai.apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: "You are an assistant that estimates vulnerability severity and returns a score 0-1."},
              { role: "user", content: `Estimate severity of this report and return JSON: {score:0-1, severity: low|medium|high|critical}. Report: ${reportText}` }
            ],
            max_tokens: 200
          })
        });
        const data = await res.json();
        const content = data?.choices?.[0]?.message?.content || '';
        const matchScore = content.match(/"score"\s*:\s*([0-9.]+)/);
        if (matchScore) return { score: parseFloat(matchScore[1]), source: 'openai' };
      } catch (e) {
        console.warn("OpenAI call failed:", e.message);
      }
    }
    return { score: normalized, source: 'heuristic' };
  },

  duplicateCheck: async (text, existingReports) => {
    const FuzzySet = require('fuzzyset.js');
    const fs = FuzzySet(existingReports.map(r => r.description || r.title));
    const matches = fs.get(text);
    if (!matches) return { isDuplicate: false, confidence: 0 };
    const [confidence, matchedText] = matches[0];
    return { isDuplicate: confidence > 0.6, confidence, matchedText };
  }
};
