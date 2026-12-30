import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function DataVisualization() {

  const data = {
    labels: [
      "Ram",
      "Sita",
      "Ravi",
      "Krishna"
    ],
    datasets: [
      {
        label: "Student Scores",
        data: [85, 90, 78, 95]
      }
    ]
  };

  return (
    <div>

      <h2>Data Visualization Dashboard 📈</h2>

      <div
        style={{
          width: "600px",
          margin: "auto"
        }}
      >
        <Bar data={data} />
      </div>

    </div>
  );
}

export default DataVisualization;