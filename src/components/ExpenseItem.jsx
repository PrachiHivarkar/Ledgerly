import { useExpense } from "../context/ExpenseContext";

const ExpenseItem = ({ expense }) => {
  const { deleteExpense } = useExpense();

  return (
    <div className="flex justify-between items-center border-b py-2">
      <div>
        <p className="font-semibold">{expense.title}</p>
        <p className="text-sm text-gray-500">{expense.category}</p>
      </div>

      <div className="flex items-center gap-4">
        <span
          className={
            expense.type === "income"
              ? "text-green-600 font-bold"
              : "text-red-600 font-bold"
          }
        >
          ₹{expense.amount}
        </span>

        <button
          onClick={() => deleteExpense(expense.id)}
          className="text-red-500 font-bold"
        >
          ✖
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
