import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Landing from './components/Landing';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import AddIdea from './components/AddIdea';
import EditIdea from './components/EditIdea';
import MyIdeas from './components/MyIdeas';
import './App.css';

const ProtectedRoute = ({ children }) => {
  return children;
};

function App() {
  useEffect(() => {
    if (!localStorage.getItem('userId')) {
      localStorage.setItem('userId', 'demo-user');
      localStorage.setItem('userName', 'Demo User');
    }
  }, []);

  return (
    <Router>
      <div className="App">
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route 
            path="/dashboard" 
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>} 
          />
          <Route 
            path="/add-idea" 
            element={<ProtectedRoute><AddIdea /></ProtectedRoute>} 
          />
          <Route 
            path="/edit-idea/:id" 
            element={<ProtectedRoute><EditIdea /></ProtectedRoute>} 
          />
          <Route 
            path="/my-ideas" 
            element={<ProtectedRoute><MyIdeas /></ProtectedRoute>} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;