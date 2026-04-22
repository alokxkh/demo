import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [filterCategory, setFilterCategory] = useState('');
  const [formData, setFormData] = useState({ title: '', amount: '', category: 'Food', date: '' });
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || {};

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get('/expenses');
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      await api.post('/expense', formData);
      setFormData({ title: '', amount: '', category: 'Food', date: '' });
      fetchExpenses(); 
    } catch (err) {
      alert('Error adding expense');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const displayedExpenses = filterCategory 
    ? expenses.filter(exp => exp.category === filterCategory) 
    : expenses;

  const totalAmount = displayedExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="dashboard-container">
      <header className="header">
        <h2>Welcome, {user.name}</h2>
        <button onClick={handleLogout} className="btn-danger">Logout</button>
      </header>

      <div className="card add-expense">
        <h3>Add New Expense</h3>
        <form onSubmit={handleAddExpense} className="expense-form">
          <input type="text" placeholder="What did you buy?" value={formData.title} required onChange={(e) => setFormData({...formData, title: e.target.value})} />
          <input type="number" placeholder="Amount ($)" value={formData.amount} required onChange={(e) => setFormData({...formData, amount: e.target.value})} />
          <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
          </select>
          <input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
          <button type="submit" className="btn-primary">Add</button>
        </form>
      </div>

      <div className="card list-expense">
        <div className="list-header">
          <h3>Your Expenses</h3>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="">All Categories</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <h4 className="total-display">Total Spent: ${totalAmount.toFixed(2)}</h4>

        <ul className="expense-list">
          {displayedExpenses.map(exp => (
            <li key={exp._id} className="expense-item">
              <div className="expense-info">
                <strong>{exp.title}</strong>
                <span className="badge">{exp.category}</span>
                <small>{new Date(exp.date).toLocaleDateString()}</small>
              </div>
              <span className="expense-amount">${exp.amount.toFixed(2)}</span>
            </li>
          ))}
        </ul>
        {displayedExpenses.length === 0 && <p className="no-data">No expenses found.</p>}
      </div>
    </div>
  );
};
export default Dashboard;