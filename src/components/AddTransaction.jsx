import { useState } from "react";

export default function AddTransaction({ transactions, setTransactions }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return alert("Please fill all fields");

    const newTransaction = {
      id: transactions.length + 1,
      text,
      amount: +amount,
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold border-b-2 pb-2 mb-4">
        Add Transaction
      </h3>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Text</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text..."
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Amount (e.g. -50, 100)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount..."
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
        <button className="w-full bg-indigo-600 text-white py-2 rounded font-bold hover:bg-indigo-700 transition-colors">
          Add Transaction
        </button>
      </form>
    </div>
  );
}
