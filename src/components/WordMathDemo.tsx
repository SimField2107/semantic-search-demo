"use client";

import React, { useState } from "react";

export default function WordMathDemo() {
  // State for the equation inputs
  const [pos1, setPos1] = useState("king");
  const [neg1, setNeg1] = useState("man");
  const [pos2, setPos2] = useState("woman");

  const [result, setResult] = useState<{ word: string; score: number } | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCalculate = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Calling our local Python Backend
      const response = await fetch(
        `http://localhost:5000/calculate?pos1=${pos1}&neg1=${neg1}&pos2=${pos2}`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Is the Python server running? (Check terminal)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow mb-5">
      <div className="card-header bg-dark text-white">
        <h3 className="mb-0">GloVe Vector Arithmetic</h3>
      </div>
      <div className="card-body">
        <p className="text-muted mb-4">
          Using <strong>50-dimensional vectors</strong> (GloVe) to perform
          algebra on concepts.
          <br />
          <small>Formula: Vector(A) - Vector(B) + Vector(C) = ?</small>
        </p>

        {/* THE EQUATION UI */}
        <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mb-4 text-center">
          {/* INPUT 1 (King) */}
          <div style={{ width: "120px" }}>
            <input
              className="form-control text-center fw-bold border-success"
              value={pos1}
              onChange={(e) => setPos1(e.target.value)}
            />
            <div className="text-muted small mt-1">Start</div>
          </div>

          <span className="h4 text-muted mb-0">-</span>

          {/* INPUT 2 (Man) */}
          <div style={{ width: "120px" }}>
            <input
              className="form-control text-center fw-bold border-danger"
              value={neg1}
              onChange={(e) => setNeg1(e.target.value)}
            />
            <div className="text-muted small mt-1">Remove</div>
          </div>

          <span className="h4 text-muted mb-0">+</span>

          {/* INPUT 3 (Woman) */}
          <div style={{ width: "120px" }}>
            <input
              className="form-control text-center fw-bold border-success"
              value={pos2}
              onChange={(e) => setPos2(e.target.value)}
            />
            <div className="text-muted small mt-1">Add</div>
          </div>

          <span className="h4 text-muted mb-0">=</span>

          {/* RESULT BUTTON */}
          <button
            onClick={handleCalculate}
            disabled={loading}
            className="btn btn-primary fw-bold px-4"
          >
            {loading ? "..." : "?"}
          </button>
        </div>

        {/* RESULT DISPLAY */}
        {result && (
          <div className="alert alert-success text-center">
            <h2 className="display-4 fw-bold text-capitalize mb-0">
              {result.word}
            </h2>
            <p className="mb-0 text-muted">
              Confidence: {(result.score * 100).toFixed(1)}%
            </p>
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {/* SUGGESTIONS */}
        <div className="mt-4 p-3 bg-light rounded border">
          <h6 className="fw-bold">Try these combinations:</h6>
          <ul className="mb-0 small text-muted">
            <li>
              King - Man + Woman = <strong>Queen</strong>
            </li>
            <li>
              Paris - France + Japan = <strong>Tokyo</strong>
            </li>
            <li>
              Sushi - Japan + Italy = <strong>Pizza</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
