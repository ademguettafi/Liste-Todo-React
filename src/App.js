import './App.css';
import TodoList from './components/TodoList';
import { TodoContext } from './contexts/todoContext';
import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const MyTodo = [
  {
    id: uuidv4(),
    titre: 'premier tache',
    details: 'detail 1',
    isDone: false
  },
  {
    id: uuidv4(),
    titre: 'deuxieme tache',
    details: 'detail 2',
    isDone: false
  },
  {
    id: uuidv4(),
    titre: 'troisieme tache',
    details: 'detail 3',
    isDone: false
  }
];

function App() {
  // Initialisation depuis localStorage si disponible
  const [todoss, setTodo] = useState(() => {
    const todoStorage = JSON.parse(localStorage.getItem("mytodo"));
    return Array.isArray(todoStorage) ? todoStorage : MyTodo;
  });

  // Sauvegarde automatique dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem("mytodo", JSON.stringify(todoss));
  }, [todoss]);

  return (
    <div className="App">
      <TodoContext.Provider value={{ todoss, setTodo }}>
        <TodoList />
      </TodoContext.Provider>
    </div>
  );
}

export default App;