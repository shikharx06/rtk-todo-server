import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for todos (in production, use a database)
let todos = [
    {
        id: '1',
        title: 'Learn Express.js',
        description: 'Build a REST API with Express.js',
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '2',
        title: 'Implement CRUD operations',
        description: 'Create, Read, Update, Delete functionality for todos',
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Routes

// GET /api/todos - Get all todos
app.get('/api/todos', (req, res) => {
    try {
        res.json({
            success: true,
            data: todos,
            count: todos.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching todos',
            error: error.message
        });
    }
});

// GET /api/todos/:id - Get a specific todo
app.get('/api/todos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const todo = todos.find(t => t.id === id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        res.json({
            success: true,
            data: todo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching todo',
            error: error.message
        });
    }
});

// POST /api/todos - Create a new todo
app.post('/api/todos', (req, res) => {
    try {
        const { title, description, completed = false } = req.body;

        // Validation
        if (!title || title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Title is required'
            });
        }

        const newTodo = {
            id: uuidv4(),
            title: title.trim(),
            description: description ? description.trim() : '',
            completed: Boolean(completed),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        todos.push(newTodo);

        res.status(201).json({
            success: true,
            message: 'Todo created successfully',
            data: newTodo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating todo',
            error: error.message
        });
    }
});

// PUT /api/todos/:id - Update a todo
app.put('/api/todos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, completed } = req.body;

        console.log('Updating todo...');
        await new Promise(resolve => setTimeout(() => resolve(), 10000));

        const todoIndex = todos.findIndex(t => t.id === id);

        if (todoIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        // Validation
        if (title !== undefined && (!title || title.trim() === '')) {
            return res.status(400).json({
                success: false,
                message: 'Title cannot be empty'
            });
        }

        // Update todo
        const updatedTodo = {
            ...todos[todoIndex],
            ...(title !== undefined && { title: title.trim() }),
            ...(description !== undefined && { description: description.trim() }),
            ...(completed !== undefined && { completed: Boolean(completed) }),
            updatedAt: new Date().toISOString()
        };

        todos[todoIndex] = updatedTodo;

        res.json({
            success: true,
            message: 'Todo updated successfully',
            data: updatedTodo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating todo',
            error: error.message
        });
    }
});

// PATCH /api/todos/:id - Partially update a todo (toggle completion)
app.patch('/api/todos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { completed } = req.body;

        await new Promise((resolve, reject) => setTimeout(() => resolve(
            "done"
        ), 5000));

        const todoIndex = todos.findIndex(t => t.id === id);

        if (todoIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        // Update only the completed status
        todos[todoIndex] = {
            ...todos[todoIndex],
            completed: Boolean(completed),
            updatedAt: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Todo updated successfully',
            data: todos[todoIndex]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating todo',
            error: error.message
        });
    }
});

// DELETE /api/todos/:id - Delete a todo
app.delete('/api/todos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const todoIndex = todos.findIndex(t => t.id === id);

        if (todoIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        const deletedTodo = todos.splice(todoIndex, 1)[0];

        res.json({
            success: true,
            message: 'Todo deleted successfully',
            data: deletedTodo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting todo',
            error: error.message
        });
    }
});

// DELETE /api/todos - Delete all todos
app.delete('/api/todos', (req, res) => {
    try {
        const deletedCount = todos.length;
        todos = [];

        res.json({
            success: true,
            message: `All ${deletedCount} todos deleted successfully`
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting all todos',
            error: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API is running',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Error:', error);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📋 API endpoints available at http://localhost:${PORT}/api/todos`);
    console.log(`🏥 Health check at http://localhost:${PORT}/api/health`);
});

export default app;
