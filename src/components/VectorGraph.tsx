"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Plotly must be dynamically imported to avoid "window not found" errors in Next.js
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function VectorGraph() {
  // Default words to plot
  const [wordsInput, setWordsInput] = useState(
    "king, queen, man, woman, prince, princess, apple, banana, orange"
  );
  const [plotData, setPlotData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const wordArray = wordsInput.split(",").map((s) => s.trim());

    try {
      const res = await fetch("http://localhost:5000/visualize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ words: wordArray }),
      });
      const data = await res.json();

      if (data.error) {
        alert(data.error);
        return;
      }

      // Prepare Data for Plotly
      const x = data.map((d: any) => d.x);
      const y = data.map((d: any) => d.y);
      const z = data.map((d: any) => d.z);
      const text = data.map((d: any) => d.word);

      setPlotData([
        {
          x: x,
          y: y,
          z: z,
          mode: "text+markers",
          type: "scatter3d",
          text: text,
          textposition: "top center",
          marker: { size: 5, color: "#0d6efd" }, // Bootstrap Blue
          textfont: { size: 14, color: "black" },
        },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Load initial graph on mount
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="card shadow mt-5">
      <div className="card-header bg-white">
        <h3 className="mb-0">3D Vector Space Visualization</h3>
      </div>
      <div className="card-body">
        <p className="text-muted">
          Visualizing <strong>Dimensionality Reduction (PCA)</strong>. We squash
          50-dimensional vectors down to 3D coordinates so we can see the
          clusters.
        </p>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            value={wordsInput}
            onChange={(e) => setWordsInput(e.target.value)}
          />
          <button
            className="btn btn-primary"
            onClick={fetchData}
            disabled={loading}
          >
            {loading ? "Calculating PCA..." : "Update Graph"}
          </button>
        </div>

        <div className="border rounded bg-light" style={{ height: "500px" }}>
          {plotData.length > 0 && (
            <Plot
              data={plotData}
              layout={{
                autosize: true,
                height: 500,
                margin: { l: 0, r: 0, b: 0, t: 0 },
                scene: {
                  xaxis: { title: "PCA 1" },
                  yaxis: { title: "PCA 2" },
                  zaxis: { title: "PCA 3" },
                },
                paper_bgcolor: "rgba(0,0,0,0)",
                plot_bgcolor: "rgba(0,0,0,0)",
              }}
              useResizeHandler={true}
              style={{ width: "100%", height: "100%" }}
            />
          )}
        </div>
        <div className="text-muted small mt-2 text-center">
          Try adding clusters: "dog, cat, animal, car, truck, bus" to see them
          group together.
        </div>
      </div>
    </div>
  );
}
