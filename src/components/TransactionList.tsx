import React, {useState}from "react";
import type { Transaction } from "../App";


type Props = {
  transactions: Transaction[];
  onDelete: (id: number) => void;
  onEdit: (update: Transaction) => void;
};

const TransactionList: React.FC<Props> = ({ transactions, onDelete, onEdit}) => {

  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [editAmount, setEditAmount] = useState(0);

  const startEdit = (tx: Transaction) => {
    setEditId(tx.id);
    setEditText(tx.text);
    setEditAmount(tx.amount);
  };

  const savedEdit = () => {
    if (editId === null) return;
    onEdit({ id: editId, text: editText, amount: editAmount});
    setEditId(null);
    setEditText('');
    setEditAmount(0);
  };


  return (
    <ul>
    {transactions.map((tx) => (
      <li key={tx.id}
      style={{
        color: tx.amount >=0 ? "green" : "red",
        fontWeight: "bold",
      }}>
        {editId === tx.id ? (
          <>
          <input value={editText}
          onChange={(e) => setEditText(e.target.value)}
           />
           <input type="number"
           value={editAmount} 
           onChange={(e) => setEditAmount(Number(e.target.value))}
           />
           <button onClick={savedEdit}>💾 Save</button>
           <button onClick={() => setEditId(null)}>❌ Cancel</button>
          </>
        ) : (
          <>
          
        {tx.text} - {tx.amount > 0 ? "+" : ""}
        {tx.amount}$
        <button onClick={() => onDelete(tx.id)}>❌</button>
        <button onClick={() => startEdit(tx)}>✏️ Edit</button>
</>
   )}
      </li>
    ))}
    </ul>
  );
};

export default TransactionList;