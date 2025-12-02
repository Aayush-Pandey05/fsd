# NBA Accreditation Backend API

A RESTful API for managing NBA (National Board of Accreditation) reports with full CRUD operations.

## Features

- Create, Read, Update, and Delete NBA accreditation reports
- MongoDB database integration
- Express.js backend
- CORS enabled for frontend integration
- Comprehensive error handling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODBURI=mongodb://localhost:27017/nba-accreditation
```

For MongoDB Atlas, use your connection string:

```env
MONGODBURI=mongodb+srv://username:password@cluster.mongodb.net/nba-accreditation
```

3. Start the server:

```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

## API Endpoints

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### 1. Create a Report

- **POST** `/reports`
- **Body:**

```json
{
  "instituteName": "XYZ Institute of Technology",
  "departmentName": "Computer Science",
  "programName": "B.Tech CSE",
  "totalPublications": 50,
  "studentFacultyRatio": "15:1",
  "faculty": [
    {
      "name": "Dr. John Doe",
      "designation": "Professor",
      "qualification": "Ph.D. in Computer Science"
    },
    {
      "name": "Dr. Jane Smith",
      "designation": "Associate Professor",
      "qualification": "Ph.D. in Software Engineering"
    }
  ]
}
```

- **Response:**

```json
{
  "success": true,
  "message": "Report created successfully",
  "data": {
    "_id": "64abc123...",
    "instituteName": "XYZ Institute of Technology",
    ...
  }
}
```

#### 2. Get All Reports

- **GET** `/reports`
- **Response:**

```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

#### 3. Get Report by ID

- **GET** `/reports/:id`
- **Response:**

```json
{
  "success": true,
  "data": {...}
}
```

#### 4. Update a Report

- **PUT** `/reports/:id`
- **Body:** (same as create, all fields or partial)
- **Response:**

```json
{
  "success": true,
  "message": "Report updated successfully",
  "data": {...}
}
```

#### 5. Delete a Report

- **DELETE** `/reports/:id`
- **Response:**

```json
{
  "success": true,
  "message": "Report deleted successfully"
}
```

#### 6. Health Check

- **GET** `/`
- **Response:**

```json
{
  "success": true,
  "message": "NBA Accreditation Backend API is running"
}
```

## Data Model

### Report Schema

```javascript
{
  instituteName: String (required),
  departmentName: String (required),
  programName: String (required),
  totalPublications: Number (required, min: 0),
  studentFacultyRatio: String (required),
  faculty: [
    {
      name: String (required),
      designation: String (required),
      qualification: String (required)
    }
  ],
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

Error response format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   └── report.controller.js
│   ├── models/
│   │   └── Report.js
│   ├── routes/
│   │   └── report.routes.js
│   ├── lib/
│   │   └── db.js
│   └── index.js
├── .env
├── .env.example
└── package.json
```

## Technologies Used

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

## Development

To run in development mode with auto-reload:

```bash
npm run dev
```

## Testing with curl

### Create a report:

```bash
curl -X POST http://localhost:5000/api/reports \
  -H "Content-Type: application/json" \
  -d '{
    "instituteName": "Test Institute",
    "departmentName": "CS",
    "programName": "B.Tech",
    "totalPublications": 10,
    "studentFacultyRatio": "20:1",
    "faculty": [
      {
        "name": "Dr. Test",
        "designation": "Professor",
        "qualification": "Ph.D."
      }
    ]
  }'
```

### Get all reports:

```bash
curl http://localhost:5000/api/reports
```

## License

MIT
