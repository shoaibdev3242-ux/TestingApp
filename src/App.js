import React, { useState } from 'react';
import './App.css';
import Counter from './components/Counter';
import TodoList from './components/TodoList';
import UserProfile from './components/UserProfile';

function App() {
  const [activeTab, setActiveTab] = useState('counter');

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚀 React Demo App</h1>
        <p>Explore React Features & Components</p>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'counter' ? 'active' : ''}`}
          onClick={() => setActiveTab('counter')}
        >
          Counter
        </button>
        <button
          className={`nav-btn ${activeTab === 'todos' ? 'active' : ''}`}
          onClick={() => setActiveTab('todos')}
        >
          Todo List
        </button>
        <button
          className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          User Profile
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'counter' && <Counter />}
        {activeTab === 'todos' && <TodoList />}
        {activeTab === 'profile' && <UserProfile />}
      </main>
    </div>
  );
}

export default App;
