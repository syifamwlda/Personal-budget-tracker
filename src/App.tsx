import React, { useState } from 'react';
import './App.css'

interface Expense {
  id: string,
  description: string,
  amount: number,
  category: string,
}

function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const totalExpense = expenses.reduce((total, expense) => total + expense.amount, 0);

  const addExpense = (expense: Expense) => {
    setExpenses([...expenses, expense]);
  };

  return {
    expenses,
    totalExpense,
    addExpense,
  }
}
function App() {
  const { expenses, addExpense, totalExpense } = useExpenses();
  const [description, setDescription] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      description,
      amount,
      category,
    };

    addExpense(newExpense);
    setDescription("");
    setAmount(0);
    setCategory("");
  }
  console.log(expenses);

  return (
    <div className='container'>
      <h1 className='title'>Personal Budget Tracker</h1>

      <div className='total'>
        Total Expense: Rp {totalExpense}
      </div>

      <div className='card'>
        <form className='form' onSubmit={handleSubmit}>
          <input type='text' value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Expense Name: eg, Transport" />
          <input type="number" min={0} value={amount} onChange={(e) => setAmount(Number(e.target.value))} placeholder="amount: eg, 100" />
          <input type='text' value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category: eg, food" />
          <button className='primary-btn'>Add Expense</button>
        </form>
      </div>

      <div>
        <h2 className='history-title'>Expense History</h2>
        <ul className='expense-list'>
          {expenses.map((expense) => (
            <li key={expense.id} className='list-item'>
              <span>{expense.description}</span>
              <span>Rp {expense.amount}</span>
              <span>{expense.category}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
