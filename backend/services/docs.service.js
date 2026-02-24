const fs = require("fs");
const path = require("path");

let DOCS = [];

function loadDocs() {

  try {

    const filePath = path.join(
      __dirname,
      "../docs.json"
    );

    console.log("Loading docs from:", filePath);

    const raw = fs.readFileSync(
      filePath,
      "utf-8"
    );

    DOCS = JSON.parse(raw);

    console.log("Docs loaded:", DOCS.length);

  }
  catch (error) {

    console.error(
      "Failed to load docs.json",
      error
    );

    DOCS = [];

  }

}

function getRelevantDocs(query, limit = 5) {

  if (!query) return [];

  const q = query.toLowerCase();

  return DOCS.filter(doc =>

    doc.question.toLowerCase().includes(q) ||
    doc.title.toLowerCase().includes(q) ||
    doc.content.toLowerCase().includes(q) ||
    doc.tags.some(tag =>
      q.includes(tag.toLowerCase())
    )

  ).slice(0, limit);

}

module.exports = {
  loadDocs,
  getRelevantDocs
};