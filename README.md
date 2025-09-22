# TODO API Server

A Node.js Express server providing CRUD operations for TODO items.

## Features

- ✅ Create new todos
- 📖 Read all todos or specific todo by ID
- ✏️ Update existing todos (full update with PUT)
- 🔄 Partially update todos (PATCH for toggling completion)
- 🗑️ Delete specific todo or all todos
- 🏥 Health check endpoint
- 🔒 Input validation and error handling
- 🌐 CORS enabled for cross-origin requests

## API Endpoints

### GET /api/todos

Get all todos

```bash
curl http://localhost:3001/api/todos
```

### GET /api/todos/:id

Get a specific todo by ID

```bash
curl http://localhost:3001/api/todos/1
```

### POST /api/todos

Create a new todo

```bash
curl -X POST http://localhost:3001/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "New Todo", "description": "Todo description", "completed": false}'
```

### PUT /api/todos/:id

Update a todo (full update)

```bash
curl -X PUT http://localhost:3001/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Todo", "description": "Updated description", "completed": true}'
```

### PATCH /api/todos/:id

Partially update a todo (toggle completion)

```bash
curl -X PATCH http://localhost:3001/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### DELETE /api/todos/:id

Delete a specific todo

```bash
curl -X DELETE http://localhost:3001/api/todos/1
```

### DELETE /api/todos

Delete all todos

```bash
curl -X DELETE http://localhost:3001/api/todos
```

### GET /api/health

Health check endpoint

```bash
curl http://localhost:3001/api/health
```

## Installation

1. Navigate to the nodejs directory:

```bash
cd nodejs
```

2. Install dependencies:

```bash
npm install
```

## Running the Server

### Development mode (with auto-restart):

```bash
npm run dev
```

### Production mode:

```bash
npm start
```

The server will start on `http://localhost:3001` by default.

## Data Structure

Each todo item has the following structure:

```json
{
  "id": "unique-uuid",
  "title": "Todo title",
  "description": "Todo description",
  "completed": false,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Operation message",
  "data": {
    /* response data */
  }
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

## Environment Variables

- `PORT`: Server port (default: 3001)
- `NODE_ENV`: Environment mode (development/production)
