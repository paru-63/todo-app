import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { boardAPI } from '../utils/api';
import { toast } from 'react-toastify';
import { FiPlus, FiLogOut, FiTrash2, FiEdit2 } from 'react-icons/fi';
import BoardModal from '../components/BoardModal';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBoard, setEditingBoard] = useState(null);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const response = await boardAPI.getAll();
      setBoards(response.data);
    } catch (error) {
      toast.error('Failed to fetch boards');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBoard = async (boardData) => {
    try {
      const response = await boardAPI.create(boardData);
      setBoards([response.data, ...boards]);
      toast.success('Board created successfully!');
      setShowModal(false);
    } catch (error) {
      toast.error('Failed to create board');
    }
  };

  const handleUpdateBoard = async (boardData) => {
    try {
      const response = await boardAPI.update(editingBoard._id, boardData);
      setBoards(boards.map(b => b._id === editingBoard._id ? response.data : b));
      toast.success('Board updated successfully!');
      setShowModal(false);
      setEditingBoard(null);
    } catch (error) {
      toast.error('Failed to update board');
    }
  };

  const handleDeleteBoard = async (boardId) => {
    if (!window.confirm('Are you sure? This will delete all todos in this board.')) {
      return;
    }

    try {
      await boardAPI.delete(boardId);
      setBoards(boards.filter(b => b._id !== boardId));
      toast.success('Board deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete board');
    }
  };

  const handleEditClick = (board, e) => {
    e.stopPropagation();
    setEditingBoard(board);
    setShowModal(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>My Boards</h1>
          <div className="header-actions">
            <span className="user-name">Hi, {user?.name}!</span>
            <button onClick={handleLogout} className="logout-btn">
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="boards-grid">
          <div className="board-card create-board" onClick={() => setShowModal(true)}>
            <FiPlus className="create-icon" />
            <p>Create New Board</p>
          </div>

          {boards.map((board) => (
            <div
              key={board._id}
              className="board-card"
              style={{ borderTop: `4px solid ${board.color}` }}
              onClick={() => navigate(`/board/${board._id}`)}
            >
              <div className="board-header">
                <h3>{board.title}</h3>
                <div className="board-actions">
                  <button
                    className="icon-btn"
                    onClick={(e) => handleEditClick(board, e)}
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    className="icon-btn delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteBoard(board._id);
                    }}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
              {board.description && (
                <p className="board-description">{board.description}</p>
              )}
              <div className="board-footer">
                <span className="board-date">
                  {new Date(board.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <BoardModal
          board={editingBoard}
          onClose={() => {
            setShowModal(false);
            setEditingBoard(null);
          }}
          onSubmit={editingBoard ? handleUpdateBoard : handleCreateBoard}
        />
      )}
    </div>
  );
};

export default Dashboard;
