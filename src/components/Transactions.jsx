import { useState } from "react";

export default function Transactions({
  transactions,
  setTransactions,
  role,
}) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newTx, setNewTx] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  // 🔍 Filter
  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Add Transaction
  const handleAdd = () => {
    if (!newTx.date || !newTx.amount || !newTx.category) return;

    const newTransaction = {
      ...newTx,
      id: Date.now(),
    };

    setTransactions([...transactions, newTransaction]);

    setNewTx({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });

    setShowForm(false);
  };

  // ✏️ Edit Change
  const handleEditChange = (id, field, value) => {
    const updated = transactions.map((t) =>
      t.id === id ? { ...t, [field]: value } : t
    );
    setTransactions(updated);
  };

  // 🗑 Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      const updated = transactions.filter((t) => t.id !== id);
      setTransactions(updated);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Transactions</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-3 w-full"
      />

      {/* ➕ Add Button */}
      {role === "admin" && (
        <button
          onClick={() => setShowForm(!showForm)}
          className="mb-2 bg-blue-500 text-white px-3 py-1 rounded"
        >
          + Add Transaction
        </button>
      )}

      {/* ➕ Form */}
      {showForm && role === "admin" && (
        <div className="mb-4 border p-3 rounded">
          <input
            type="date"
            value={newTx.date}
            onChange={(e) =>
              setNewTx({ ...newTx, date: e.target.value })
            }
            className="border p-1 mr-2"
          />

          <input
            type="number"
            placeholder="Amount"
            value={newTx.amount}
            onChange={(e) =>
              setNewTx({ ...newTx, amount: e.target.value })
            }
            className="border p-1 mr-2"
          />

          <input
            type="text"
            placeholder="Category"
            value={newTx.category}
            onChange={(e) =>
              setNewTx({ ...newTx, category: e.target.value })
            }
            className="border p-1 mr-2"
          />

          <select
            value={newTx.type}
            onChange={(e) =>
              setNewTx({ ...newTx, type: e.target.value })
            }
            className="border p-1 mr-2"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button
            onClick={handleAdd}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Save
          </button>
        </div>
      )}

      {/* 📊 Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.length > 0 ? (
            filtered.map((t) => (
              <tr key={t.id} className="text-center border-t">
                {editingId === t.id ? (
                  <>
                    <td>
                      <input
                        value={t.date}
                        onChange={(e) =>
                          handleEditChange(t.id, "date", e.target.value)
                        }
                      />
                    </td>

                    <td>
                      <input
                        value={t.amount}
                        onChange={(e) =>
                          handleEditChange(t.id, "amount", e.target.value)
                        }
                      />
                    </td>

                    <td>
                      <input
                        value={t.category}
                        onChange={(e) =>
                          handleEditChange(t.id, "category", e.target.value)
                        }
                      />
                    </td>

                    <td>
                      <select
                        value={t.type}
                        onChange={(e) =>
                          handleEditChange(t.id, "type", e.target.value)
                        }
                      >
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                      </select>
                    </td>

                    <td className="flex gap-2 justify-center">
                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => handleDelete(t.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{t.date}</td>
                    <td>₹{t.amount}</td>
                    <td>{t.category}</td>
                    <td>{t.type}</td>

                    {role === "admin" && (
                      <td className="flex gap-2 justify-center">
                        <button
                          onClick={() => setEditingId(t.id)}
                          className="bg-yellow-400 px-2 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(t.id)}
                          className="bg-red-500 text-white px-2 py-1 rounded"
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}