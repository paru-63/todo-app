const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Board = require('../models/Board');
const Todo = require('../models/Todo');
const auth = require('../middleware/auth');

// @route   GET /api/boards
// @desc    Get all boards for logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const boards = await Board.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(boards);
  } catch (error) {
    console.error('Get boards error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/boards/:id
// @desc    Get single board by id
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const board = await Board.findOne({ _id: req.params.id, user: req.user._id });
    
    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    res.json(board);
  } catch (error) {
    console.error('Get board error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/boards
// @desc    Create a new board
// @access  Private
router.post('/', [
  auth,
  body('title').notEmpty().withMessage('Board title is required')
], async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, color } = req.body;

    const board = new Board({
      title,
      description: description || '',
      color: color || '#6366f1',
      user: req.user._id
    });

    await board.save();

    res.status(201).json(board);
  } catch (error) {
    console.error('Create board error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/boards/:id
// @desc    Update a board
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, color } = req.body;

    const board = await Board.findOne({ _id: req.params.id, user: req.user._id });

    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    // Update fields
    if (title !== undefined) board.title = title;
    if (description !== undefined) board.description = description;
    if (color !== undefined) board.color = color;

    await board.save();

    res.json(board);
  } catch (error) {
    console.error('Update board error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/boards/:id
// @desc    Delete a board and all its todos
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const board = await Board.findOne({ _id: req.params.id, user: req.user._id });

    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    // Delete all todos associated with this board
    await Todo.deleteMany({ board: req.params.id });

    // Delete the board
    await Board.deleteOne({ _id: req.params.id });

    res.json({ message: 'Board and associated todos deleted successfully' });
  } catch (error) {
    console.error('Delete board error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
