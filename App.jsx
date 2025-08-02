import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos } from './features/todosSlice';
import { toggleTheme } from './features/themeSlice';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';

const App = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className={`app ${theme}`}>
      <h1>Redux Toolkit CRUD</h1>
      <button onClick={() => dispatch(toggleTheme())}>
        Toggle Theme ({theme})
      </button>
      <TodoForm />
      <TodoList />
    </div>
  );
};

export default App;