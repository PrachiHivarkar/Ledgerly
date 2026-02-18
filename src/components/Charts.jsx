import { Pie } from "react-chartjs-2";
import { useExpense } from "../context/ExpenseContext";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Charts = () => {
  const { expenses } = useExpense();

  const categories = ["Food", "Travel", "Bills", "Shopping", "Others"];

  const data = {
    labels: categories,
    datasets: [
      {
        data: categories.map((cat) =>
          expenses
            .filter(
              (e) => e.category === cat && e.type === "expense"
            )
            .reduce((sum, e) => sum + e.amount, 0)
        ),
        backgroundColor: [
          "#f87171",
          "#60a5fa",
          "#facc15",
          "#a78bfa",
          "#34d399",
        ],
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right", // right or bottom
        labels: {
          boxWidth: 12,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h2 className="text-xl font-semibold mb-3 text-center">
        Expense Breakdown
      </h2>

      {/* ✅ SIZE CONTROL */}
      <div className="flex justify-center">
        <div className="w-[220px] h-[220px]">
          <Pie data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Charts;
