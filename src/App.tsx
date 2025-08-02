import {  useState } from "react";
import Balance from "./components/Balance";
import TransactionForm from "./components/transactionForm";
import TransactionList from "./components/TransactionList";
import TransactionChart from "./components/TransactionChart";
import "./App.css";


export type Transaction = {
  id: number;
  text: string;
  amount: number;
};

function App() {
const [transactions, setTransactions] = useState<Transaction[]>(() => {
  const save = localStorage.getItem("transactions");
  if (save) {
    try {
      return JSON.parse(save);
    } catch (error) {
      console.error("Error", error);
      return [];
    }
  }
  return [];
});
const [minAmount, setMinAmount] = useState<number>(0);

const filteredTransactions = transactions.filter((t) => t.amount >= minAmount);

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [...prev, transaction]); // ✅ append
  const newTransactions = [...transactions, transaction];
  setTransactions(newTransactions);
  localStorage.setItem("transactions", JSON.stringify(newTransactions));
  };

  const deleteTransaction = (id: number) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleEdit = (updatedTx: Transaction) => {
    setTransactions((prev) => 
     prev.map((tx) => (tx.id === updatedTx.id ? updatedTx : tx))
    );
  };

  return (
    <div>
      <h1>Finance Tracker</h1>
      <Balance transactions={transactions} />
    <TransactionForm onAdd={addTransaction} />
      <TransactionList transactions={filteredTransactions} onDelete={deleteTransaction}
       onEdit={handleEdit} />
      <label>
      Min Amount: 
      <input type="number"
      value={minAmount}
      onChange={(e) => setMinAmount(Number(e.target.value))} />
    <TransactionChart transactions={transactions} 
    />

    </label>
    </div>
    
  );
}

export default App;
