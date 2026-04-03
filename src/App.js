import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import Charts from "./components/Charts";
import { transactions as data } from "./components/data/data";

function App() {

  // ✅ Transactions state (with localStorage)
  const [transactions, setTransactions] = useState(() => {
   try {
    const saved = localStorage.getItem("transactions");
    const parsed = saved ? JSON.parse(saved) : null;

    return Array.isArray(parsed) ? parsed : data;
  } catch {
    return data;
  }
  });

  // ✅ Role state
  const [role, setRole] = useState("viewer");

  // ✅ Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className={darkMode ? "bg-black text-white min-h-screen" : ""}>
      
      {/* ✅ Correct Navbar */}
      <Navbar
        role={role}
        setRole={setRole}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* ✅ ALWAYS use transactions (NOT data) */}
      <SummaryCards transactions={transactions} />

      <Transactions
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
      />

      <Insights transactions={transactions} />

      <Charts transactions={transactions} />

    </div>
  );
}

export default App;