const tokenize = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

const scoreSimilarity = (question, target) => {
  const qTokens = new Set(tokenize(question));
  const dTokens = new Set(tokenize(target));
  let score = 0;
  qTokens.forEach((t) => {
    if (dTokens.has(t)) score += 1;
  });
  return score;
};

module.exports = {
  tokenize,
  scoreSimilarity
};

