import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import { ExpenseProvider } from "./context/ExpenseContext";

function App() {
  return (
    <ExpenseProvider>
      <div className="min-h-screen   bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-slate-800 p-4">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-900">
          Ledgerly - Personal Expense Tracker

        </h1>

        <SummaryCards />
        <ExpenseForm />
        <Charts />
        <ExpenseList />
      </div>
    </ExpenseProvider>
  );
}

export default App;
