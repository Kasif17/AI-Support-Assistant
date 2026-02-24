const fetch = require('node-fetch');
const config = require('../config');

const FALLBACK =
  "Sorry, I don’t have information about that.";

const callOpenAI = async ({
  systemPrompt,
  history,
  question
}) => {

  try {

    if (!config.openAiApiKey) {

      console.warn("OPENAI_API_KEY not configured");

      return {
        reply: FALLBACK,
        tokensUsed: 0
      };

    }

    const messages = [

      {
        role: "system",
        content: systemPrompt
      },

      ...history.map(m => ({
        role: m.role,
        content: m.content
      })),

      {
        role: "user",
        content: question
      }

    ];


    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${config.openAiApiKey}`
        },

        body: JSON.stringify({

          model: config.openAiModel,

          messages,

          temperature: 0,

          max_tokens: 300

        })

      }
    );

    if (!response.ok) {

      const text = await response.text();

      console.error(
        `OpenAI API error: ${response.status}`,
        text
      );

      return {
        reply: FALLBACK,
        tokensUsed: 0
      };

    }


    const data = await response.json();


    const reply =
      data?.choices?.[0]?.message?.content?.trim()
      || FALLBACK;


    const tokensUsed =
      data?.usage?.total_tokens || 0;


    return {

      reply,

      tokensUsed

    };

  }
  catch (error) {

    console.error(
      "OpenAI call failed:",
      error.message
    );

    return {

      reply: FALLBACK,

      tokensUsed: 0

    };

  }

};

module.exports = {
  callOpenAI
};