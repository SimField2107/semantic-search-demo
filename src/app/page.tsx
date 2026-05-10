import ColorSearchDemo from "@/components/ColorSearchDemo";
import WordMathDemo from "@/components/WordMathDemo";
import VectorGraph from "@/components/VectorGraph";

export default function Home() {
  return (
    <main className="min-vh-100 bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            {/* Header */}
            <div className="text-center mb-5">
              <h1 className="display-4 fw-bold mb-3">Engineering Demo</h1>
              <p className="lead text-secondary">
                From Vector Arithmetic to Semantic Search
              </p>
            </div>

            {/* PART 1: The Visual Math */}
            <div className="mb-5">
              <h5 className="text-muted text-uppercase fw-bold mb-3 small">
                Part 1: The Math (Visualized)
              </h5>
              <ColorSearchDemo />
            </div>

            {/* Divider */}
            <hr className="my-5 border-secondary opacity-25" />

            {/* PART 2: The Real AI */}
            <div>
              <h5 className="text-muted text-uppercase fw-bold mb-3 small">
                Part 2: The Application (GloVe Model)
              </h5>
              {/* This talks to your Python server */}
              <WordMathDemo />
            </div>

            <hr className="my-5 border-secondary opacity-25" />

            <div>
              <h5 className="text-muted text-uppercase fw-bold mb-3 small">
                Part 3: The 3Blue1Brown Visualization
              </h5>
              <VectorGraph />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
