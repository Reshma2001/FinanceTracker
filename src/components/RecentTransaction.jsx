export default function RecentTransaction({ transaction, onDelete }) {
    function handleDelete() {
        const shouldDelete = window.confirm(
            `Delete "${transaction.title}" transaction?`
        );

        if (shouldDelete) {
            onDelete(transaction.id);
        }
    }

    return (
        <div className="transactionItem">
            <div className="transacationType">
                {transaction.category}
            </div>

            <div
                className={`transactionAmount ${
                    transaction.transactionType === "Income"
                        ? "income"
                        : "expense"
                }`}
            >
                {transaction.transactionType === "Income" ? "+" : "-"}{" "}
                {transaction.amount}
            </div>

            <button
                type="button"
                className="deleteTransactionButton"
                aria-label={`Delete ${transaction.title} transaction`}
                onClick={handleDelete}
            >
                Delete
            </button>
        </div>
    );
}