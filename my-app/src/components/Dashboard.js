import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import BudgetSettings from "./BudgetSettings"; // Import the BudgetSettings component

// Register required components for both Pie & Bar charts
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = ({ transactions }) => {
  // Categorize expenses for Pie Chart
  const categories = {};
  transactions.forEach((tx) => {
    if (tx.category) {
      categories[tx.category] = (categories[tx.category] || 0) + tx.expense;
    }
  });

  const pieData = {
    labels: Object.keys(categories),
    datasets: [
      {
        data: Object.values(categories),
        backgroundColor: [
          "#ff6384",
          "#36a2eb",
          "#ffce56",
          "#4bc0c0",
          "#9966ff",
          "#ff9f40",
        ],
      },
    ],
  };

  // Prepare Monthly Data for Bar Chart
  const monthlyData = transactions.reduce((acc, tx) => {
    const month = new Date(tx.date).toLocaleString("default", { month: "short" });
    if (!acc[month]) acc[month] = { income: 0, expense: 0 };
    acc[month].income += tx.income;
    acc[month].expense += tx.expense;
    return acc;
  }, {});

  const months = Object.keys(monthlyData);
  const monthlyIncome = months.map((m) => monthlyData[m].income);
  const monthlyExpenses = months.map((m) => monthlyData[m].expense);

  const barData = {
    labels: months,
    datasets: [
      {
        label: "Income",
        data: monthlyIncome,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
      {
        label: "Expenses",
        data: monthlyExpenses,
        backgroundColor: "rgba(255, 99, 132, 0.6)",
      },
    ],
  };

  // Compute total expenses to pass to BudgetSettings
  const totalExpense = transactions.reduce((sum, tx) => sum + (tx.expense || 0), 0);

  return (
    <div className="mt-5 text-center">
      <h4>Income vs. Expenses (Monthly)</h4>
      <div style={{ width: "500px", margin: "0 auto" }}>
        <Bar data={barData} />
      </div>

      <h4 className="mt-4">Expense Breakdown</h4>
      <div style={{ width: "300px", margin: "0 auto" }}>
        <Pie data={pieData} />
      </div>

      {/* Add Budget Settings section */}
      <div className="mt-4">
        <BudgetSettings totalExpense={totalExpense} />
      </div>
    </div>
  );
};

export default Dashboard;
