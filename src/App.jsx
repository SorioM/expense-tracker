
import './App.css'
import Auth from "./components/Auth"
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "./components/dashboard/Dashboard"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { db } from './config/firebase'
import { getDocs, collection } from "firebase/firestore"

function App() {
  const [expenses, setExpenses] = useState([]);

  const expensesCollectionRef = collection(db, "expenses");

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const data = await getDocs(expensesCollectionRef);
        const filteredData = data.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }))
        setExpenses(filteredData);
      } catch (error) {
        console.error("Error fetching expenses: ", error);
      }
    };

    fetchExpenses();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/dashboard"  element={<ProtectedRoute><Dashboard expenses={expenses} /></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
