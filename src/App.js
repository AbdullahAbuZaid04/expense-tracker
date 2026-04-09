import Balance from "./components/Balance";
import History from "./components/History";
import AddTransaction from "./components/AddTransaction";
import { useState } from "react";

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, text: "Cash", amount: 500 },
    { id: 2, text: "Book", amount: -40 },
    { id: 3, text: "Camera", amount: -200 },
  ]);

  const handleDelete = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id),
    );
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-white">
      <div className="w-full max-w-md p-6 rounded shadow bg-gray-100">
        <h1 className="my-5 text-3xl font-bold">Expense Tracker</h1>
        <Balance transactions={transactions} />
        <History transactions={transactions} onDelete={handleDelete} />
        <AddTransaction
          transactions={transactions}
          setTransactions={setTransactions}
        />
      </div>
    </div>
  );
}

export default App;
