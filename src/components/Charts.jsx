"use client";
import { Line, Bar, Bubble } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export function BubbleChart() {
  const data = {
    datasets: [{
      label: 'Clients',
      data: [{ x: 10, y: 20, r: 10 }, { x: 15, y: 10, r: 15 }],
      backgroundColor: 'rgba(54, 162, 235, 0.5)'
    }]
  };
  return <Bubble data={data} />;
}

export function BarLineChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      { type: "bar", label: "SIP Business", data: [10, 20, 30, 40], backgroundColor: "rgba(75, 192, 192, 0.5)" },
      { type: "line", label: "Growth", data: [5, 15, 25, 35], borderColor: "rgb(255, 99, 132)" }
    ]
  };
  return <Bar data={data} />;
}

export function MISMultiLineChart({ data }) {
  return <Line data={data} />;
}