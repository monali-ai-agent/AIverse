import { useState } from "react";
import "./LinearRegressionSimulator.css";

const initialPoints = [
{ x: 1, y: 2 },
{ x: 2, y: 3 },
{ x: 3, y: 5 },
{ x: 4, y: 4 },
{ x: 5, y: 7 },
{ x: 6, y: 8 }
];

function calculateRegression(points) {
const n = points.length;

if (n < 2) {
return { slope: 0, intercept: 0, mse: 0 };
}

const meanX =
points.reduce((sum, p) => sum + p.x, 0) / n;

const meanY =
points.reduce((sum, p) => sum + p.y, 0) / n;

const numerator = points.reduce(
(sum, p) =>
sum + (p.x - meanX) * (p.y - meanY),
0
);

const denominator = points.reduce(
(sum, p) => sum + (p.x - meanX) ** 2,
0
);

const slope =
denominator === 0 ? 0 : numerator / denominator;

const intercept = meanY - slope * meanX;

const mse =
points.reduce((sum, p) => {
const prediction = slope * p.x + intercept;
return sum + (p.y - prediction) ** 2;
}, 0) / n;

return { slope, intercept, mse };
}

function LinearRegressionSimulator() {
const [points, setPoints] = useState(initialPoints);

const [newX, setNewX] = useState("");
const [newY, setNewY] = useState("");

const [showResiduals, setShowResiduals] = useState(true);

const { slope, intercept, mse } =
calculateRegression(points);

const WIDTH = 600;
const HEIGHT = 350;

const PADDING = 40;

const maxX = Math.max(10, ...points.map(p => p.x + 1));
const maxY = Math.max(10, ...points.map(p => p.y + 1));

const scaleX = x =>
PADDING + (x / maxX) * (WIDTH - 2 * PADDING);

const scaleY = y =>
HEIGHT - PADDING -
(y / maxY) * (HEIGHT - 2 * PADDING);

const predicted = x => slope * x + intercept;

const addPoint = () => {
const x = Number(newX);
const y = Number(newY);

if (
  newX.trim() === "" ||
  newY.trim() === "" ||
  !Number.isFinite(x) ||
  !Number.isFinite(y) ||
  x < 0 ||
  y < 0
) {
  return;
}

setPoints([...points, { x, y }]);

setNewX("");
setNewY("");

};

const removePoint = index => {
setPoints(points.filter((_, i) => i !== index));
};

const resetPoints = () => {
setPoints(initialPoints);
};

const generateData = () => {
const randomPoints = Array.from(
{ length: 10 },
(_, i) => {
const x = i + 1;
const y = 2 * x + 3 +
(Math.random() - 0.5) * 8;

    return {
      x,
      y: Math.max(0, Number(y.toFixed(2)))
    };
  }
);

setPoints(randomPoints);

};

const lineStart = {
x: scaleX(0),
y: scaleY(predicted(0))
};

const lineEnd = {
x: scaleX(maxX),
y: scaleY(predicted(maxX))
};

return (
<div className="regression-container">

  {/* Header */}
  <div className="regression-header">

    <div>
      <span className="regression-label">
        INTERACTIVE AI LAB
      </span>

      <h2>Linear Regression Simulator 📈</h2>

      <p>
        Explore how machine learning predicts values
        using the relationship between variables.
      </p>
    </div>

    <div className="regression-icon">
      📊
    </div>

  </div>

  {/* Statistics */}
  <div className="regression-stats">

    <div className="regression-stat">
      <span>Data Points</span>
      <h3>{points.length}</h3>
    </div>

    <div className="regression-stat">
      <span>Slope (m)</span>
      <h3>{slope.toFixed(2)}</h3>
    </div>

    <div className="regression-stat">
      <span>Intercept (b)</span>
      <h3>{intercept.toFixed(2)}</h3>
    </div>

    <div className="regression-stat">
      <span>Mean Squared Error</span>
      <h3>{mse.toFixed(3)}</h3>
    </div>

  </div>

  {/* Equation */}
  <div className="regression-equation">

    <span>Regression Equation</span>

    <h2>
      ŷ = {slope.toFixed(2)}x
      {intercept >= 0 ? " + " : " - "}
      {Math.abs(intercept).toFixed(2)}
    </h2>

    <p>
      The equation calculates the predicted Y value
      for any given X value.
    </p>

  </div>

  {/* Chart */}
  <div className="regression-chart-section">

    <div className="regression-chart-heading">

      <h3>Data Visualization</h3>

      <label className="residual-toggle">
        <input
          type="checkbox"
          checked={showResiduals}
          onChange={e =>
            setShowResiduals(e.target.checked)
          }
        />
        Show Residuals
      </label>

    </div>

    <div className="regression-chart">

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
      >

        {/* Grid */}
        {Array.from({ length: 6 }, (_, i) => {
          const y = PADDING +
            i * ((HEIGHT - 2 * PADDING) / 5);

          return (
            <line
              key={i}
              x1={PADDING}
              y1={y}
              x2={WIDTH - PADDING}
              y2={y}
              stroke="#e2e8f0"
              strokeDasharray="4 4"
            />
          );
        })}

        {/* Axes */}
        <line
          x1={PADDING}
          y1={PADDING}
          x2={PADDING}
          y2={HEIGHT - PADDING}
          stroke="#64748b"
          strokeWidth="2"
        />

        <line
          x1={PADDING}
          y1={HEIGHT - PADDING}
          x2={WIDTH - PADDING}
          y2={HEIGHT - PADDING}
          stroke="#64748b"
          strokeWidth="2"
        />

        {/* Residual Lines */}
        {showResiduals && points.map((point, index) => (
          <line
            key={`residual-${index}`}
            x1={scaleX(point.x)}
            y1={scaleY(point.y)}
            x2={scaleX(point.x)}
            y2={scaleY(predicted(point.x))}
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
        ))}

        {/* Regression Line */}
        <line
          x1={lineStart.x}
          y1={lineStart.y}
          x2={lineEnd.x}
          y2={lineEnd.y}
          stroke="#ef4444"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Data Points */}
        {points.map((point, index) => (
          <circle
            key={index}
            cx={scaleX(point.x)}
            cy={scaleY(point.y)}
            r="7"
            fill="#4f46e5"
            stroke="white"
            strokeWidth="2"
          />
        ))}

      </svg>

    </div>

    <div className="regression-legend">
      <span><i className="legend-point" /> Actual Data</span>
      <span><i className="legend-line" /> Best Fit Line</span>
      <span><i className="legend-residual" /> Residual Error</span>
    </div>

  </div>

  {/* Add Data */}
  <div className="regression-add-section">

    <h3>➕ Add Your Own Data Point</h3>

    <div className="regression-inputs">

      <input
        type="number"
        min="0"
        placeholder="Enter X value"
        value={newX}
        onChange={e => setNewX(e.target.value)}
      />

      <input
        type="number"
        min="0"
        placeholder="Enter Y value"
        value={newY}
        onChange={e => setNewY(e.target.value)}
      />

      <button onClick={addPoint}>
        Add Point
      </button>

    </div>

    <div className="regression-actions">

      <button onClick={generateData}>
        🎲 Generate Random Data
      </button>

      <button onClick={resetPoints}>
        ↻ Reset Dataset
      </button>

    </div>

  </div>

  {/* Predictions */}
  <div className="regression-prediction">

    <h3>🔮 Model Predictions</h3>

    <div className="prediction-grid">

      {[2, 4, 6, 8].map(x => (
        <div key={x}>
          <span>When X = {x}</span>
          <strong>
            Ŷ = {predicted(x).toFixed(2)}
          </strong>
        </div>
      ))}

    </div>

  </div>

  {/* Explanation */}
  <div className="regression-explanation">

    <h3>📖 How Linear Regression Works</h3>

    <div className="regression-steps">

      <div>
        <strong>01. Collect Data</strong>
        <p>Gather input and output values.</p>
      </div>

      <div>
        <strong>02. Find Relationship</strong>
        <p>Calculate the relationship between X and Y.</p>
      </div>

      <div>
        <strong>03. Fit a Line</strong>
        <p>Find the line that minimizes squared errors.</p>
      </div>

      <div>
        <strong>04. Make Predictions</strong>
        <p>Use the fitted line to predict new values.</p>
      </div>

    </div>

  </div>

  {/* Dataset Table */}
  <div className="regression-table-section">

    <h3>📋 Dataset</h3>

    <div className="regression-table-wrapper">

      <table className="regression-table">

        <thead>
          <tr>
            <th>Point</th>
            <th>X</th>
            <th>Actual Y</th>
            <th>Predicted Y</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {points.map((point, index) => (
            <tr key={index}>

              <td>{index + 1}</td>

              <td>{point.x}</td>

              <td>{point.y}</td>

              <td>{predicted(point.x).toFixed(2)}</td>

              <td>
                <button
                  className="remove-point"
                  disabled={points.length <= 2}
                  onClick={() => removePoint(index)}
                >
                  Remove
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

  </div>

</div>

);
}

export default LinearRegressionSimulator;