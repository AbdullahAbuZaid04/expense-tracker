export default function History({ transactions, onDelete }) {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold border-b-2 pb-2 mb-4">History</h3>
      <ul className="space-y-3">
        {transactions.map((t) => (
          <li
            key={t.id}
            className="group relative bg-white flex justify-between items-center p-3 rounded shadow-sm border-r-4 border-gray-100 hover:shadow-md transition-shadow"
            style={{ borderRightColor: t.amount > 0 ? "#22c55e" : "#ef4444" }}
          >
            <button
              onClick={() => onDelete(t.id)}
              className="absolute -left-8 bg-red-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            >
              x
            </button>
            <span>{t.text}</span>
            <span className="font-medium">
              {t.amount > 0 ? "+" : "-"}
              {Math.abs(t.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
