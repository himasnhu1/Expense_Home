import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import * as XLSX from "xlsx";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString));
}

export const downloadExpensesAsExcel = (expenses) => {
  if (!expenses || expenses.length === 0) {
    alert("No expenses to download");
    return;
  }

  // const XLSX = require("xlsx");

  // Prepare data for Excel
  const data = expenses.map((exp) => ({
    Date: new Date(exp.date).toLocaleDateString(),
    Category: exp.category,
    Amount: exp.amount,
    Note: exp.note,
    "Created At": new Date(exp.createdAt).toLocaleString(),
  }));

  // Create workbook and worksheet
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Expenses");

  // Style the header row
  ws["!cols"] = [
    { wch: 15 }, // Date
    { wch: 15 }, // Category
    { wch: 12 }, // Amount
    { wch: 25 }, // Note
    { wch: 20 }, // Created At
  ];

  // Generate filename with current date
  const fileName = `SmartSpend_Expenses_${new Date().toISOString().split("T")[0]}.xlsx`;

  // Download the file
  XLSX.writeFile(wb, fileName);
};
