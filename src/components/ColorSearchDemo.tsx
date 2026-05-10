"use client";

import React, { useState, useEffect } from "react";

// --- Type Definitions ---
// defining the shape of our vector prevents data errors.
// in a real NLP engine, this tuple would be a much larger array (e.g. 768 dimensions-
// which for those who dont know is the industry standard "default" size for vector embeddings because of Google's BERT model.
type Vector3D = [number, number, number];

interface ColorDoc {
  name: string;
  hex: string;
}

interface RankedColor extends ColorDoc {
  score: number;
  vector: Vector3D;
}

//Database
// this list acts as our "document store."
// normally, this would be millions of patents indexed in a vector database.
// here, each color represents a distinct "concept" or document we want to be able to find.
const COLOR_DATABASE: ColorDoc[] = [
  { name: "Red", hex: "#FF0000" },
  { name: "Green", hex: "#008000" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Magenta", hex: "#FF00FF" },
  { name: "Yellow", hex: "#FFFF00" },
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Gray", hex: "#808080" },
  { name: "Purple", hex: "#800080" },
  { name: "Orange", hex: "#FFA500" },
  { name: "Pink", hex: "#FFC0CB" },
  { name: "Teal", hex: "#008080" },
  { name: "Navy", hex: "#000080" },
];

// The Math Engine (- fun Vector Calculus)

// step 1: embedding
// this function acts as our "embedding model" (like BERT or GPT).
// it transforms raw input (a hex string) into a mathematical vector [r, g, b].
// without this step, computers cant perform mathematical operations on the data.
const hexToVector = (hex: string): Vector3D => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
};

// step 2: dot product
// this calculates the sum of the products of the corresponding entries.
// it's a key component of checking how much two vectors "align" with each other.
const dotProduct = (vecA: Vector3D, vecB: Vector3D): number => {
  return vecA[0] * vecB[0] + vecA[1] * vecB[1] + vecA[2] * vecB[2];
};

// step 3: magnitude
// this calculates the length (or norm) of the vector from the origin (0,0,0).
// we need this to normalize our results so that magnitude (brightness) doesn't skew the similarity.
const magnitude = (vec: Vector3D): number => {
  return Math.sqrt(vec[0] ** 2 + vec[1] ** 2 + vec[2] ** 2);
};

// step 4: cosine similarity
// this is the industry-standard metric for semantic search.
// it measures the cosine of the angle between two vectors.
// if the result is 1, the vectors point in the exact same direction (perfect match).
// if the result is 0, they are orthogonal (completely unrelated).
const calculateCosineSimilarity = (vecA: Vector3D, vecB: Vector3D): number => {
  const dot = dotProduct(vecA, vecB);
  const magA = magnitude(vecA);
  const magB = magnitude(vecB);

  // prevent division by zero errors (e.g., if comparing against the color black)
  if (magA === 0 || magB === 0) return 0;

  return dot / (magA * magB);
};

//  The Component
const ColorSearchDemo: React.FC = () => {
  // default start state (bootstrap primary blue)
  const [queryHex, setQueryHex] = useState<string>("#0d6efd");
  const [results, setResults] = useState<RankedColor[]>([]);

  useEffect(() => {
    // 1. vectorize the user query
    // as the user picks a color, we instantly turn their intent into a vector.
    const queryVector = hexToVector(queryHex);

    // 2. semantic search simulation
    // we scan through every "document" (color) in our database.
    // we calculate the similarity score between the query vector and the document vector.
    const ranked = COLOR_DATABASE.map((doc) => {
      const docVector = hexToVector(doc.hex);
      const similarity = calculateCosineSimilarity(queryVector, docVector);

      // we return the document combined with its new relevance score.
      return { ...doc, score: similarity, vector: docVector };
    })
      // 3. ranking
      // sort the results so the most mathematically similar items appear at the top.
      .sort((a, b) => b.score - a.score);

    setResults(ranked);
  }, [queryHex]);

  return (
    <div className="card shadow">
      <div className="card-header bg-light">
        <h3 className="mb-0">
          Semantic Search: <span className="text-primary">Vector Logic</span>
        </h3>
      </div>

      <div className="card-body">
        <p className="card-text text-muted mb-4">
          A live visualization of how we convert items into vectors and
          calculate
          <strong> Cosine Similarity</strong> to find the nearest match.
        </p>

        {/* controls section */}
        <div className="row g-3 align-items-center mb-4 p-3 bg-light border rounded">
          <div className="col-auto">
            <label className="col-form-label fw-bold">Query Vector:</label>
          </div>
          <div className="col-auto">
            {/* this input represents the user typing a search query */}
            <input
              type="color"
              className="form-control form-control-color"
              value={queryHex}
              title="Choose your color"
              onChange={(e) => setQueryHex(e.target.value)}
            />
          </div>
          <div className="col">
            <div className="text-muted small">Raw Vector Representation</div>
            {/* visually showing the user that their input is now just an array of numbers */}
            <code className="fs-5 text-dark">
              [{hexToVector(queryHex).join(", ")}]
            </code>
          </div>
        </div>

        {/* results section */}
        <h5 className="mb-3">Nearest Neighbors (Search Results)</h5>
        <div className="list-group">
          {results.slice(0, 5).map((item, idx) => (
            <div
              key={item.name}
              className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
            >
              <div className="d-flex align-items-center">
                <span className="text-muted me-3 fw-light">#{idx + 1}</span>

                <div
                  className="rounded border me-3"
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: item.hex,
                  }}
                ></div>

                <div>
                  <div className="fw-bold">{item.name}</div>
                  {/* showing the vector of the result helps reinforce the math connection */}
                  <small
                    className="text-muted font-monospace"
                    style={{ fontSize: "0.75rem" }}
                  >
                    [{item.vector.join(", ")}]
                  </small>
                </div>
              </div>

              <div className="text-end">
                {/* the similarity score is the direct output of our cosine similarity function */}
                <span
                  className={`badge rounded-pill ${
                    item.score > 0.99 ? "bg-success" : "bg-primary"
                  }`}
                >
                  {(item.score * 100).toFixed(1)}% Match
                </span>
                <div
                  className="text-muted"
                  style={{ fontSize: "0.7rem", marginTop: "4px" }}
                >
                  Cosine Score: {item.score.toFixed(4)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorSearchDemo;
