export default function SummaryCards({ transactions }) {

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      <div className="bg-green-200 p-4 rounded">Income: ₹{income}</div>
      <div className="bg-red-200 p-4 rounded">Expense: ₹{expense}</div>
      <div className="bg-blue-200 p-4 rounded">Balance: ₹{balance}</div>
    </div>
  );
}