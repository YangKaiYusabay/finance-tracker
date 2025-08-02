import React from "react";
import type { Transaction } from "../App";


type Props = {
    transactions: Transaction[];
};

const Balance: React.FC<Props> = ({ transactions }) => {
    const total = transactions.reduce((acdc, tx) => acdc + tx.amount, 0);
    return <h2
    style={{color: total >= 0 ? 'green' : 'red',
        fontSize: '24px',
        marginBottom: "20px",
    }}>Total Balance: 💰{total}฿</h2>;
};

export default Balance;