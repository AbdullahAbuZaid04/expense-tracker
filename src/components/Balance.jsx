export default function Balance({ transactions }) {
  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(2);

  return (
    <div className="mb-6">
      <h2 className="text-sm uppercase text-gray-500 font-semibold tracking-wider">
        Your Balance
      </h2>
      <h1 className="text-4xl font-bold mb-4">${total}</h1>

      <div className="bg-white flex shadow-sm border border-gray-200 p-4 rounded-lg">
        <div className="flex-1 text-center border-r">
          <h3 className="text-xs font-bold uppercase">Income</h3>
          <p className="text-green-500 text-xl font-semibold">+${income}</p>
        </div>
        <div className="flex-1 text-center">
          <h3 className="text-xs font-bold uppercase">Expense</h3>
          <p className="text-red-500 text-xl font-semibold">-${expense}</p>
        </div>
      </div>
    </div>
  );
}
