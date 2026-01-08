import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const FinanceChart = ({ transactions }) => {
  // Group transactions by category
  const categoryData = transactions.reduce((acc, tx) => {
    if (tx.expense) {
      acc[tx.category] = (acc[tx.category] || 0) + tx.expense;
    }
    return acc;
  }, {});

  // Extract category names and values
  const categories = Object.keys(categoryData);
  const categoryValues = Object.values(categoryData);

  // Aggregate total income and expenses per month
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

  return (
    <div>
      <h4>Income vs. Expenses (Monthly)</h4>
      <Bar
        data={{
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
        }}
      />

      <h4 className="mt-4">Category-wise Spending</h4>
      <Pie
        data={{
          labels: categories,
          datasets: [
            {
              data: categoryValues,
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
                "#FF9F40",
              ],
            },
          ],
        }}
      />
    </div>
  );
};

export default FinanceChart;
