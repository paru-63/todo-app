import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { boardAPI, todoAPI } from '../utils/api';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiPlus, FiTrash2, FiEdit2, FiCheck } from 'react-icons/fi';
import TodoModal from '../components/TodoModal';
import '../styles/Board.css';

const Board = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [board, setBoard] = useState(null);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    fetchBoardAndTodos();
  }, [id]);

  const fetchBoardAndTodos = async () => {
    try {
      const [boardRes, todosRes] = await Promise.all([
        boardAPI.getOne(id),
        todoAPI.getAll(id)
      ]);
      setBoard(boardRes.data);
      setTodos(todosRes.data);
    } catch (error) {
      toast.error('Failed to fetch board data');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (todoData) => {
    try {
      const response = await todoAPI.create({ ...todoData, boardId: id });
      setTodos([response.data, ...todos]);
      toast.success('Todo created successfully!');
      setShowModal(false);
    } catch (error) {
      toast.error('Failed to create todo');
    }
  };

  const handleUpdateTodo = async (todoData) => {
    try {
      const response = await todoAPI.update(editingTodo._id, todoData);
      setTodos(todos.map(t => t._id === editingTodo._id ? response.data : t));
      toast.success('Todo updated successfully!');
      setShowModal(false);
      setEditingTodo(null);
    } catch (error) {
      toast.error('Failed to update todo');
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      const response = await todoAPI.update(todo._id, { completed: !todo.completed });
      setTodos(todos.map(t => t._id === todo._id ? response.data : t));
    } catch (error) {
      toast.error('Failed to update todo');
    }
  };

  const handleDeleteTodo = async (todoId) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) {
      return;
    }

    try {
      await todoAPI.delete(todoId);
      setTodos(todos.filter(t => t._id !== todoId));
      toast.success('Todo deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete todo');
    }
  };

  const handleEditClick = (todo) => {
    setEditingTodo(todo);
    setShowModal(true);
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="board-page">
      <header className="board-header" style={{ borderBottom: `3px solid ${board?.color}` }}>
        <div className="header-content">
          <div className="header-left">
            <button className="back-btn" onClick={() => navigate('/dashboard')}>
              <FiArrowLeft /> Back
            </button>
            <div>
              <h1>{board?.title}</h1>
              {board?.description && <p className="board-desc">{board.description}</p>}
            </div>
          </div>
          <button className="add-todo-btn" onClick={() => setShowModal(true)}>
            <FiPlus /> Add Todo
          </button>
        </div>
      </header>

      <div className="board-content">
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>No todos yet. Create your first todo!</p>
          </div>
        ) : (
          <div className="todos-list">
            {todos.map((todo) => (
              <div key={todo._id} className={`todo-card ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-main">
                  <button
                    className="todo-checkbox"
                    onClick={() => handleToggleComplete(todo)}
                  >
                    {todo.completed && <FiCheck />}
                  </button>
                  <div className="todo-content">
                    <h3>{todo.title}</h3>
                    {todo.description && <p>{todo.description}</p>}
                    <div className="todo-meta">
                      <span className={`priority-badge ${getPriorityClass(todo.priority)}`}>
                        {todo.priority}
                      </span>
                      {todo.dueDate && (
                        <span className="due-date">
                          Due: {new Date(todo.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="todo-actions">
                  <button className="icon-btn" onClick={() => handleEditClick(todo)}>
                    <FiEdit2 />
                  </button>
                  <button className="icon-btn delete" onClick={() => handleDeleteTodo(todo._id)}>
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <TodoModal
          todo={editingTodo}
          onClose={() => {
            setShowModal(false);
            setEditingTodo(null);
          }}
          onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
        />
      )}
    </div>
  );
};

export default Board;
