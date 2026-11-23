import { useState } from "react";
import "./Transaction.css";
import { useFinance } from "../context/FinanceContext";

export default function Transaction() {
    const { transactions, deleteTransaction } = useFinance();
    const [searchText, setSearchText] = useState("");

    const filteredTransactions = transactions.filter(
        (item) =>
            item.title.toLowerCase().includes(searchText.toLowerCase()) ||
            item.category.toLowerCase().includes(searchText.toLowerCase())
    );

    function handleDelete(transaction) {
        const shouldDelete = window.confirm(
            `Delete "${transaction.title}" transaction?`
        );

        if (shouldDelete) {
            deleteTransaction(transaction.id);
        }
    }

    const transactionsItem = filteredTransactions.map((item) => (
        <tr key={item.id}>
            <td>{item.date}</td>
            <td>{item.title}</td>
            <td>{item.category}</td>
            <td>{item.transactionType}</td>
            <td>{item.amount}</td>
            <td>
                <button
                    type="button"
                    className="deleteTransactionButton"
                    aria-label={`Delete ${item.title} transaction`}
                    onClick={() => handleDelete(item)}
                >
                    Delete
                </button>
            </td>
        </tr>
    ));

    return (
        <section className="transactionSection sideSection">
            <div className="greetingsContainer">
                <div className="gestureLbl">Transactions 💳</div>
                <div className="greetingOverview">
                    Track and manage all your income and expenses
                </div>
            </div>

            <input
                className="searchInput"
                type="text"
                placeholder="Search by transactions or category"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
            />

            <div className="transactionGrid">
                <table className="transactionTable">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Transaction</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactionsItem.length > 0 ? (
                            transactionsItem
                        ) : (
                            <tr className="nillItem">
                                <td colSpan="6">No Data Found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}