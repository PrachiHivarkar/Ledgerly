import { useExpense } from "../context/ExpenseContext";

const SummaryCards = () => {
  const { expenses } = useExpense();

  const income = expenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const expense = expenses
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 shadow-md">
        <h3 className="font-semibold">Total Income</h3>
        <p className="text-xl font-bold">₹{income}</p>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 shadow-md">
        <h3 className="font-semibold">Total Expense</h3>
        <p className="text-xl font-bold">₹{expense}</p>
      </div>

      <div class="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 shadow-md">

        <h3 className="font-semibold">Balance</h3>
        <p className="text-xl font-bold">₹{income - expense}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
