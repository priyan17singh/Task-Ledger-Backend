# Task Ledger - Backend

This is the backend API for the **Task Ledger** web application – a full‑stack task tracker built with the MERN stack.  
It provides RESTful endpoints to **Create, Read, Update, and Delete** tasks, with built‑in validation, filtering, and sorting.

---

## 🛠️ Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – web framework
- **MongoDB** – NoSQL database (with Mongoose ODM)
- **dotenv** – environment variable management
- **cors** – cross‑origin resource sharing

---


## 🚀 Getting Started

### Installation

1. Clone the repository and navigate to the `backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/taskdb
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm start
   ```
   For development with auto‑restart:
   ```bash
   npm run dev
   ```
5. The API will be available at `http://localhost:5000`.

---

## 📡 API Endpoints

All endpoints are prefixed with `/api/tasks`.

### GET `/api/tasks`
Fetch all tasks with optional filters and sorting.

**Query Parameters** (all optional):
| Param     | Values                                    | Description                     |
|-----------|-------------------------------------------|---------------------------------|
| `status`  | `pending`, `in-progress`, `completed`     | Filter by status                |
| `priority`| `low`, `medium`, `high`                   | Filter by priority              |
| `sortBy`  | `title`, `dueDate`, `priority`, `createdAt`| Sort field (ascending)         |

**Example**:  
`GET /api/tasks?status=pending&sortBy=dueDate`

**Success Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "60f7c9d8e6b3a72d4c8e4f1a",
      "title": "Complete project report",
      "description": "Finalize the MERN stack report",
      "status": "pending",
      "priority": "high",
      "dueDate": "2026-07-10T00:00:00.000Z",
      "createdAt": "2026-07-01T10:30:00.000Z",
      "updatedAt": "2026-07-01T10:30:00.000Z"
    }
  ]
}
```

---

### POST `/api/tasks`
Create a new task.

**Request Body** (JSON):
| Field         | Type     | Required | Default  | Description                    |
|---------------|----------|----------|----------|--------------------------------|
| `title`       | string   | **Yes**  | –        | Task title (max 100 chars)     |
| `description` | string   | No       | `''`     | Optional description           |
| `status`      | string   | No       | `pending`| `pending`, `in-progress`, `completed` |
| `priority`    | string   | No       | `medium` | `low`, `medium`, `high`        |
| `dueDate`     | ISO date | No       | `null`   | Due date (ISO string)          |

**Example**:
```json
{
  "title": "Design landing page",
  "description": "Create a responsive landing page for the product launch",
  "priority": "high",
  "dueDate": "2026-07-15T18:30:00.000Z"
}
```

**Success Response (201)**:
```json
{
  "success": true,
  "data": {
    "_id": "60f7c9d8e6b3a72d4c8e4f1b",
    "title": "Design landing page",
    "description": "Create a responsive landing page for the product launch",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-07-15T18:30:00.000Z",
    "createdAt": "2026-07-01T10:35:00.000Z",
    "updatedAt": "2026-07-01T10:35:00.000Z"
  }
}
```

---

### PUT `/api/tasks/:id`
Update an existing task by its ID.

**Request Body** – send only the fields you want to update.

**Example**:
```json
{
  "status": "completed",
  "priority": "medium"
}
```

**Success Response (200)**:
```json
{
  "success": true,
  "data": { /* updated task object */ }
}
```

**Error Responses**:
- `404 Not Found` – if task does not exist
- `400 Bad Request` – if validation fails (e.g., invalid `dueDate`)

---

### DELETE `/api/tasks/:id`
Delete a task by its ID.

**Success Response (200)**:
```json
{
  "success": true,
  "message": "Task deleted successfully.",
  "data": { /* deleted task object */ }
}
```

**Error Response**:
- `404 Not Found` – if task does not exist

---

## 🔒 Validation

- **Title** is required and cannot exceed 100 characters.
- **Status** and **priority** must be one of the allowed enum values.
- **Due date** is validated to be a proper ISO date string when provided.

All validation is performed both at the Mongoose schema level and in the controller for early feedback.

---



## 🤝 Contributing

This project is part of a technical assignment. For any improvements or suggestions, feel free to open an issue or pull request.

---