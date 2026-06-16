# SaaS Project Management API Documentation

This document outlines all available endpoints in the Serverless backend.

## 1. Authentication

### Register a new Tenant & User

- **Method:** `POST`
- **Endpoint:** `/api/auth/register`
- **Auth Required:** No
- **Body:**

```json
{
  "companyName": "Acme Corp",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### Login

- **Method:** `POST`
- **Endpoint:** `/api/auth/login`
- **Auth Required:** No
- **Body:**

```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### Get Current User

- **Method:** `GET`
- **Endpoint:** `/api/auth/me`
- **Auth Required:** Yes

### Refresh Token

- **Method:** `POST`
- **Endpoint:** `/api/auth/refresh`
- **Auth Required:** No
- **Body:**

```json
{
  "refreshToken": "<your_refresh_token_here>"
}
```

---

## 2. Projects

### Get All Projects

- **Method:** `GET`
- **Endpoint:** `/api/projects`
- **Auth Required:** Yes
- **Returns:** List of projects isolated to your `tenantId`, including member and task counts.

### Create Project

- **Method:** `POST`
- **Endpoint:** `/api/projects`
- **Auth Required:** Yes (Role: `OWNER` or `MANAGER`)
- **Body:**

```json
{
  "name": "Website Redesign",
  "description": "Overhaul the corporate website.",
  "startDate": "2024-01-01T00:00:00.000Z", // Optional
  "dueDate": "2024-12-31T00:00:00.000Z" // Optional
}
```

### Get Project by ID

- **Method:** `GET`
- **Endpoint:** `/api/projects/[id]`
- **Auth Required:** Yes

### Update Project

- **Method:** `PUT`
- **Endpoint:** `/api/projects/[id]`
- **Auth Required:** Yes (Role: `OWNER` or `MANAGER`)
- **Body:** (Any of the following fields are optional)

```json
{
  "name": "Updated Name",
  "status": "IN_PROGRESS" // 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'ARCHIVED'
}
```

### Delete Project

- **Method:** `DELETE`
- **Endpoint:** `/api/projects/[id]`
- **Auth Required:** Yes (Role: `OWNER`)

### Add Member to Project

- **Method:** `POST`
- **Endpoint:** `/api/projects/[id]/members`
- **Auth Required:** Yes (Role: `OWNER` or `MANAGER`)
- **Body:**

```json
{
  "userId": "uuid-of-user-to-add"
}
```

### Remove Member from Project

- **Method:** `DELETE`
- **Endpoint:** `/api/projects/[id]/members`
- **Auth Required:** Yes (Role: `OWNER` or `MANAGER`)
- **Body:**

```json
{
  "userId": "uuid-of-user-to-remove"
}
```

---

## 3. Tasks

### Get All Tasks (With Filtering & Pagination)

- **Method:** `GET`
- **Endpoint:** `/api/tasks`
- **Auth Required:** Yes
- **Query Parameters:** (All Optional)
  - `projectId`: uuid
  - `status`: 'TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE', 'CANCELLED'
  - `priority`: 'LOW', 'MEDIUM', 'HIGH', 'URGENT'
  - `assigneeId`: uuid
  - `page`: number (default: 1)
  - `limit`: number (default: 10)

### Create Task

- **Method:** `POST`
- **Endpoint:** `/api/tasks`
- **Auth Required:** Yes
- **Body:**

```json
{
  "projectId": "uuid-of-project",
  "title": "Design wireframes",
  "description": "Create Figma mockups", // Optional
  "priority": "HIGH", // Optional: 'LOW', 'MEDIUM', 'HIGH', 'URGENT'
  "assigneeId": "uuid-of-user", // Optional
  "dueDate": "2024-12-31T00:00:00.000Z" // Optional
}
```

### Get Task by ID

- **Method:** `GET`
- **Endpoint:** `/api/tasks/[id]`
- **Auth Required:** Yes
- **Returns:** The task details including Assignee data and Comments.

### Update Task

- **Method:** `PUT`
- **Endpoint:** `/api/tasks/[id]`
- **Auth Required:** Yes
- **Body:** (Any fields are optional)

```json
{
  "status": "IN_PROGRESS"
}
```

### Delete Task

- **Method:** `DELETE`
- **Endpoint:** `/api/tasks/[id]`
- **Auth Required:** Yes (Role: `OWNER` or `MANAGER`)

---

## 4. Comments

### Get Comments for a Task

- **Method:** `GET`
- **Endpoint:** `/api/comments?taskId=[task_uuid]`
- **Auth Required:** Yes

### Add Comment to Task

- **Method:** `POST`
- **Endpoint:** `/api/comments`
- **Auth Required:** Yes
- **Body:**

```json
{
  "taskId": "uuid-of-task",
  "content": "This looks great, nice work!"
}
```

---

## 5. Analytics

### Get Dashboard Stats

- **Method:** `GET`
- **Endpoint:** `/api/analytics/dashboard`
- **Auth Required:** Yes
- **Returns:**

```json
{
  "success": true,
  "data": {
    "totalProjects": 5,
    "totalTasks": 24,
    "completedTasks": 10,
    "pendingTasks": 14,
    "overdueTasks": 2
  }
}
```

---

## 6. AI Features

### Generate Tasks from Description

- **Method:** `POST`
- **Endpoint:** `/api/ai/generate-tasks`
- **Auth Required:** Yes (Role: `OWNER` or `MANAGER`)
- **Body:**

```json
{
  "projectDescription": "We need to build a new marketing landing page for the winter holiday sale."
}
```

- **Returns:** A mocked list of auto-generated tasks based on the description provided.
