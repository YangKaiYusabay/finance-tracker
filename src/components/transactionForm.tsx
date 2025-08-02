import React, {useState} from "react";
import type { Transaction } from "../App";

type Props = {
  onAdd: (transaction: Transaction) => void;
};

const TransactionFrom: React.FC<Props> = ({ onAdd}) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!text || !amount) {
      console.log("jjj");
      return;
    }

    const newTransactions: Transaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
    };
    console.log("dd", newTransactions);
    onAdd(newTransactions);
    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text"
      placeholder="Enter"
      value={text}
      onChange={(e) => setText(e.target.value)} />

      <input type="number"
      placeholder="Enter amount"
      value={amount}
      onChange={(e) => setAmount(e.target.value)} />

      <button type="submit">Add</button>
    </form>
  );
};

export default TransactionFrom;



    