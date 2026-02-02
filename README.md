# Course Management API

A minimal backend-only CRUD API for a Course Management System built with Node.js and Express. No database — data is stored in memory.

## Project Overview

- **Stack:** Node.js, Express (JavaScript only)
- **Architecture:** Layered (controllers → services → repositories)
- **Data:** In-memory array (no DB)
- **Focus:** Code quality, OOP, clear structure

## Folder Structure

```
src/
├── controllers/     # Request & response handling
│   └── CourseController.js
├── services/        # Business logic & validation orchestration
│   └── CourseService.js
├── repositories/    # Data access (in-memory)
│   └── CourseRepository.js
├── models/          # Domain entities
│   └── Course.js
├── routes/          # Route definitions
│   └── courseRoutes.js
├── middlewares/     # Express middlewares
│   └── errorHandler.js
├── utils/           # Helpers (e.g. validation)
│   └── validation.js
├── app.js           # Express app setup
└── server.js        # Server entry point
```

## How to Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the server**
   ```bash
   npm start
   ```
   Server runs at `http://localhost:3000`.

3. **Optional: run with auto-reload**
   ```bash
   npm run dev
   ```

## API Endpoints

Base URL: `http://localhost:3000/api/courses`

| Method | Endpoint       | Description          |
|--------|----------------|----------------------|
| POST   | `/api/courses` | Create a course      |
| GET    | `/api/courses` | Get all courses      |
| GET    | `/api/courses/:id` | Get course by id |
| PUT    | `/api/courses/:id` | Update course    |
| DELETE | `/api/courses/:id` | Delete course    |

### Create course

**POST** `/api/courses`

Request body (JSON):

```json
{
  "title": "Introduction to Node.js",
  "description": "Learn the basics of Node.js",
  "duration": 120,
  "price": 49.99
}
```

- `title` (required): string, non-empty  
- `description` (optional): string, defaults to `""`  
- `duration` (required): number, must be > 0 (e.g. minutes)  
- `price` (required): number, must be >= 0  

Response: `201` with the created course (includes `id`, `createdAt`, `updatedAt`).

### Get all courses

**GET** `/api/courses`

Query parameters (optional):

- `page` — page number (default: 1)
- `limit` — items per page (default: 10, max: 100)
- `sortBy` — `price` or `createdAt` (default: `createdAt`)
- `order` — `asc` or `desc` (default: `desc`)

Example: `GET /api/courses?page=1&limit=5&sortBy=price&order=asc`

Response: `200` with `{ items, total, page, limit, totalPages }`.

### Get course by id

**GET** `/api/courses/:id`

Response: `200` with the course, or `404` if not found.

### Update course

**PUT** `/api/courses/:id`

Request body (JSON): any subset of `title`, `description`, `duration`, `price` (same validation as create).

Response: `200` with the updated course, or `404` if not found.

### Delete course

**DELETE** `/api/courses/:id`

Response: `200` with `{ deleted: true, id }`, or `404` if not found.

## Error Responses

- **400** — Validation error: `{ "error": "message" }`
- **404** — Course not found: `{ "error": "message" }`
- **500** — Internal server error: `{ "error": "Internal server error" }`

## License

MIT
