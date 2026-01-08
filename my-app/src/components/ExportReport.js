// src/components/ExportReport.js
import React from "react";
import { Button } from "react-bootstrap";
import { jsPDF } from "jspdf";
import { CSVLink } from "react-csv";

const ExportReport = ({ transactions }) => {
  // Function to export transactions to PDF using jsPDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Financial Report", 10, 10);
    let yPosition = 20;
    transactions.forEach((tx, index) => {
      const line = `${index + 1}. Date: ${tx.date} | Category: ${tx.category} | Income: ${tx.income} | Expense: ${tx.expense}`;
      doc.text(line, 10, yPosition);
      yPosition += 10;
    });
    doc.save("financial_report.pdf");
  };

  // Prepare CSV data for react-csv
  const csvData = transactions.map((tx) => ({
    Date: tx.date,
    Category: tx.category,
    Income: tx.income,
    Expense: tx.expense,
  }));

  return (
    <div className="my-3">
      <Button variant="primary" onClick={exportPDF} className="me-2">
        Export PDF
      </Button>
      <CSVLink data={csvData} filename="financial_report.csv" className="btn btn-secondary">
        Export CSV
      </CSVLink>
    </div>
  );
};

export default ExportReport;
