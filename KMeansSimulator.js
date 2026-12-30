import { useState } from "react";
import "./KMeansSimulator.css";

const COLORS = [
"#4f46e5",
"#ef4444",
"#16a34a",
"#f59e0b",
"#9333ea"
];

const WIDTH = 600;
const HEIGHT = 350;

const initialPoints = [
{ x: 75, y: 70 },
{ x: 110, y: 110 },
{ x: 145, y: 80 },
{ x: 90, y: 145 },
{ x: 300, y: 75 },
{ x: 340, y: 115 },
{ x: 380, y: 85 },
{ x: 330, y: 150 },
{ x: 220, y: 260 },
{ x: 250, y: 290 },
{ x: 190, y: 300 }
];

function distance(a, b) {
return Math.sqrt(
(a.x - b.x) ** 2 + (a.y - b.y) ** 2
);
}

function assignClusters(points, centroids) {
return points.map(point => {
let nearest = 0;
let minDistance = Infinity;

centroids.forEach((centroid, index) => {
  const d = distance(point, centroid);

  if (d < minDistance) {
    minDistance = d;
    nearest = index;
  }
});

return { ...point, cluster: nearest };

});
}

function calculateCentroids(points, k, previousCentroids) {
return Array.from({ length: k }, (_, index) => {
const clusterPoints = points.filter(
point => point.cluster === index
);

if (clusterPoints.length === 0) {
  return previousCentroids[index];
}

return {
  x: clusterPoints.reduce((sum, p) => sum + p.x, 0) /
    clusterPoints.length,
  y: clusterPoints.reduce((sum, p) => sum + p.y, 0) /
    clusterPoints.length
};

});
}

function createRandomPoints() {
const centers = [
{ x: 110, y: 100 },
{ x: 450, y: 100 },
{ x: 280, y: 280 },
{ x: 100, y: 280 },
{ x: 450, y: 280 }
];

return Array.from({ length: 30 }, () => {
const center = centers[
Math.floor(Math.random() * centers.length)
];

return {
  x: Math.max(15, Math.min(WIDTH - 15,
    center.x + (Math.random() - 0.5) * 100)),
  y: Math.max(15, Math.min(HEIGHT - 15,
    center.y + (Math.random() - 0.5) * 80))
};

});
}

function KMeansSimulator() {
const [k, setK] = useState(2);
const [points, setPoints] = useState(initialPoints);
const [centroids, setCentroids] = useState([]);
const [clusters, setClusters] = useState([]);
const [iteration, setIteration] = useState(0);
const [running, setRunning] = useState(false);
const [message, setMessage] = useState(
"Choose K and click Start Clustering."
);

const initialize = (data, count) => {
const shuffled = [...data].sort(
() => Math.random() - 0.5
);

return shuffled.slice(0, count).map(point => ({
  x: point.x,
  y: point.y
}));

};

const startClustering = () => {
const initialCentroids = initialize(points, k);

const assigned = assignClusters(
  points,
  initialCentroids
);

setCentroids(initialCentroids);
setClusters(assigned);
setIteration(0);
setRunning(true);
setMessage("Initial centroids selected. Start iterating!");

};

const nextIteration = () => {
if (!running || centroids.length === 0) return;

const updatedCentroids = calculateCentroids(
  clusters,
  k,
  centroids
);

const updatedClusters = assignClusters(
  points,
  updatedCentroids
);

const converged = updatedCentroids.every(
  (c, index) =>
    distance(c, centroids[index]) < 0.1
);

setCentroids(updatedCentroids);
setClusters(updatedClusters);
setIteration(prev => prev + 1);

if (converged) {
  setRunning(false);
  setMessage("Clustering completed! 🎉");
} else {
  setMessage(
    "Clusters updated. Continue to the next iteration."
  );
}

};

const reset = () => {
setClusters([]);
setCentroids([]);
setIteration(0);
setRunning(false);
setMessage("Choose K and click Start Clustering.");
};

const generateNewData = () => {
const newPoints = createRandomPoints();

setPoints(newPoints);
setClusters([]);
setCentroids([]);
setIteration(0);
setRunning(false);
setMessage("New dataset generated! Start clustering.");

};

const clusterCounts = Array.from(
{ length: k },
(_, index) =>
clusters.filter(p => p.cluster === index).length
);

return (
<div className="kmeans-container">

  <div className="kmeans-header">
    <div>
      <span className="kmeans-label">
        INTERACTIVE AI LAB
      </span>

      <h2> K-Means Clustering Simulator 🧠</h2>

      <p>
        Discover how machine learning groups similar
        data points into clusters.
      </p>
    </div>

    <div className="kmeans-icon">📊</div>
  </div>

  {/* Controls */}
  <div className="kmeans-controls">

    <div className="kmeans-control-group">
      <label>Select Number of Clusters (K)</label>

      <select
        value={k}
        onChange={e => {
          setK(Number(e.target.value));
          reset();
        }}
      >
        {[2, 3, 4, 5].map(value => (
          <option key={value} value={value}>
            K = {value}
          </option>
        ))}
      </select>
    </div>

    <button
      className="kmeans-start"
      onClick={startClustering}
    >
      ▶ Start Clustering
    </button>

    <button
      className="kmeans-next"
      onClick={nextIteration}
      disabled={!running}
    >
      Next Iteration →
    </button>

    <button
      className="kmeans-reset"
      onClick={reset}
    >
      ↻ Reset
    </button>

    <button
      className="kmeans-generate"
      onClick={generateNewData}
    >
      🎲 New Dataset
    </button>

  </div>

  {/* Statistics */}
  <div className="kmeans-stats">

    <div className="kmeans-stat">
      <span>Total Data Points</span>
      <h3>{points.length}</h3>
    </div>

    <div className="kmeans-stat">
      <span>Clusters (K)</span>
      <h3>{k}</h3>
    </div>

    <div className="kmeans-stat">
      <span>Iterations</span>
      <h3>{iteration}</h3>
    </div>

    <div className="kmeans-stat">
      <span>Status</span>
      <h3>{running ? "Running" :
        clusters.length ? "Completed" : "Ready"}</h3>
    </div>

  </div>

  {/* Visualization */}
  <div className="kmeans-chart-section">

    <div className="kmeans-chart-heading">
      <h3>Cluster Visualization</h3>
      <span>Data Space</span>
    </div>

    <div className="kmeans-chart">

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
      >

        {/* Grid */}
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={i * 50}
            y1="0"
            x2={i * 50}
            y2={HEIGHT}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}

        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={`h${i}`}
            x1="0"
            y1={i * 50}
            x2={WIDTH}
            y2={i * 50}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}

        {/* Data points */}
        {points.map((point, index) => {

          const cluster = clusters[index];

          const color = cluster
            ? COLORS[cluster.cluster]
            : "#94a3b8";

          return (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="7"
              fill={color}
              stroke="white"
              strokeWidth="2"
            />
          );
        })}

        {/* Centroids */}
        {centroids.map((centroid, index) => (
          <g key={index}>
            <circle
              cx={centroid.x}
              cy={centroid.y}
              r="12"
              fill={COLORS[index]}
              stroke="#111827"
              strokeWidth="2"
            />

            <text
              x={centroid.x}
              y={centroid.y + 4}
              textAnchor="middle"
              fill="white"
              fontSize="11"
              fontWeight="bold"
            >
              C{index + 1}
            </text>
          </g>
        ))}

      </svg>

    </div>

    <p className="kmeans-message">{message}</p>

  </div>

  {/* Cluster Information */}
  <div className="kmeans-cluster-section">

    <h3>Cluster Distribution</h3>

    <div className="kmeans-cluster-grid">

      {Array.from({ length: k }, (_, index) => (

        <div className="kmeans-cluster-card" key={index}>

          <span
            className="cluster-dot"
            style={{ background: COLORS[index] }}
          />

          <div>
            <h4>Cluster {index + 1}</h4>

            <p>
              {clusters.length
                ? `${clusterCounts[index]} data points`
                : "Waiting for clustering"}
            </p>
          </div>

        </div>

      ))}

    </div>

  </div>

  {/* Explanation */}
  <div className="kmeans-explanation">

    <h3>📖 How K-Means Works</h3>

    <div className="kmeans-steps">

      <div>
        <strong>01. Select K</strong>
        <p>Choose how many clusters you want to create.</p>
      </div>

      <div>
        <strong>02. Initialize Centroids</strong>
        <p>Choose initial center points for each cluster.</p>
      </div>

      <div>
        <strong>03. Assign Points</strong>
        <p>Assign each point to its nearest centroid.</p>
      </div>

      <div>
        <strong>04. Update Centroids</strong>
        <p>Calculate the average position of each cluster.</p>
      </div>

      <div>
        <strong>05. Repeat</strong>
        <p>Continue until the centroids stop moving.</p>
      </div>

    </div>

  </div>

</div>

);
}

export default KMeansSimulator;