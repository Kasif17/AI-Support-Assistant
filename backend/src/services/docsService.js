const fs = require("fs");
const path = require("path");

let DOCS = [];

function loadDocs() {

  try {

    const filePath = path.join(
      __dirname,
      "../../docs.json"
    );

    const raw = fs.readFileSync(
      filePath,
      "utf-8"
    );

    DOCS = JSON.parse(raw);

    console.log(
      `Docs loaded: ${DOCS.length}`
    );

  }
  catch (err) {

    console.error(
      "Failed to load docs.json",
      err
    );

    DOCS = [];

  }

}


function normalize(text) {

  return (text || "")
    .toLowerCase()
    .trim();

}

function scoreDoc(doc, query) {

  let score = 0;

  const q = normalize(query);

  const question = normalize(doc.question);
  const title = normalize(doc.title);
  const content = normalize(doc.content);
  const tags = (doc.tags || [])
    .map(normalize);


  if (question.includes(q))
    score += 10;

  if (title.includes(q))
    score += 8;

  if (content.includes(q))
    score += 5;


  for (const tag of tags) {

    if (q.includes(tag))
      score += 3;

  }

  const words = q.split(" ");

  for (const word of words) {

    if (word.length < 3)
      continue;

    if (question.includes(word))
      score += 2;

    if (content.includes(word))
      score += 1;

  }


  return score;

}


function getRelevantDocs(
  query,
  limit = 5
) {

  if (!query || DOCS.length === 0)
    return [];


  const scored = DOCS
    .map(doc => ({
      doc,
      score: scoreDoc(doc, query)
    }))
    .filter(x => x.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score
    )
    .slice(0, limit)
    .map(x => x.doc);


  return scored;

}


module.exports = {

  loadDocs,

  getRelevantDocs

};