export default function Insights({ transactions }) {

  const categoryTotals = {};

  transactions.forEach(t => {
    if(t.type === "expense"){
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.entries(categoryTotals).sort((a,b)=>b[1]-a[1])[0];

  return (
    <div className="p-4 bg-yellow-100 m-4 rounded">
      <h2 className="font-bold">Insights</h2>
      {highest ? (
        <p>Highest Spending: {highest[0]} (₹{highest[1]})</p>
      ) : (
        <p>No data</p>
      )}
    </div>
  );
}