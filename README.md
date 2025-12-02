# NBA Accreditation Document Automation

A full-stack application for automating NBA (National Board of Accreditation) report generation with CRUD operations to save and manage reports.

## Project Overview

This application allows users to:

- Fill in institutional information for NBA accreditation
- Add criterion data (publications, student-faculty ratio)
- Manage multiple faculty members
- **Save reports to MongoDB database**
- **Load and edit previously saved reports**
- **Delete saved reports**
- Generate formatted PDF-ready reports

## Tech Stack

### Frontend

- React (Class Components)
- Vite
- Axios for API calls
- CSS for styling

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled
- RESTful API architecture

## Project Structure

```
vanilla-class-components/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js          # API configuration and endpoints
│   │   ├── App.jsx               # Main application component
│   │   ├── App.css               # Application styles
│   │   └── main.jsx              # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── backend/
    ├── src/
    │   ├── controllers/
    │   │   └── report.controller.js  # Business logic for reports
    │   ├── models/
    │   │   └── Report.js             # MongoDB schema
    │   ├── routes/
    │   │   └── report.routes.js      # API routes
    │   ├── lib/
    │   │   └── db.js                 # Database connection
    │   └── index.js                  # Express server setup
    ├── .env                          # Environment variables (create this)
    ├── .env.example                  # Example environment file
    ├── package.json
    └── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODBURI=mongodb://localhost:27017/nba-accreditation
```

**For MongoDB Atlas (Cloud):**

```env
PORT=5000
MONGODBURI=mongodb+srv://username:password@cluster.mongodb.net/nba-accreditation
```

4. Start the backend server:

```bash
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## Features

### CRUD Operations

1. **Create** - Save new NBA accreditation reports
2. **Read** - View all saved reports in a list
3. **Update** - Load a report, edit it, and save changes
4. **Delete** - Remove reports from the database

### Report Management

- **Dynamic Faculty Management**: Add or remove faculty members as needed
- **Form Validation**: Ensures all required fields are filled
- **Auto-save**: Reports are saved to MongoDB before generating the PDF
- **Load Existing Reports**: Click "Load" to populate the form with saved data
- **Visual Feedback**: Selected report is highlighted in green

### Report Generation

- Generates a formatted, print-ready report in a new window
- Includes all institutional information, criterion data, and faculty details
- Optimized for printing and PDF export

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint       | Description           |
| ------ | -------------- | --------------------- |
| POST   | `/reports`     | Create a new report   |
| GET    | `/reports`     | Get all reports       |
| GET    | `/reports/:id` | Get a specific report |
| PUT    | `/reports/:id` | Update a report       |
| DELETE | `/reports/:id` | Delete a report       |

## Usage Guide

### Creating a New Report

1. Fill in the institutional information (Institute Name, Department, Program)
2. Add criterion data (Publications, Student-Faculty Ratio)
3. Click "Add Faculty Member" to add faculty details
4. Fill in faculty information (Name, Designation, Qualification)
5. Click "Save & Generate Report"
6. The report will be saved to the database and displayed in a new window

### Editing an Existing Report

1. Find the report in the "Saved Reports" section
2. Click the "Load" button
3. The form will populate with the report data
4. Make your changes
5. Click "Update & Generate Report"

### Deleting a Report

1. Find the report in the "Saved Reports" section
2. Click the "Delete" button
3. Confirm the deletion

## Database Schema

```javascript
{
  instituteName: String,
  departmentName: String,
  programName: String,
  totalPublications: Number,
  studentFacultyRatio: String,
  faculty: [
    {
      name: String,
      designation: String,
      qualification: String
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

### Backend (.env)

```env
PORT=5000
MONGODBURI=mongodb://localhost:27017/nba-accreditation
```

## Troubleshooting

### Backend Issues

**MongoDB Connection Failed:**

- Ensure MongoDB is running locally (`mongod`)
- Or verify your MongoDB Atlas connection string is correct
- Check if the database allows connections from your IP

**Port Already in Use:**

- Change the PORT in `.env` file
- Kill the process using the port: `netstat -ano | findstr :5000` (Windows) or `lsof -ti:5000` (Mac/Linux)

### Frontend Issues

**Cannot Connect to Backend:**

- Ensure the backend is running on port 5000
- Check if CORS is properly configured
- Verify the API base URL in `frontend/src/api/axios.js`

**Module Not Found:**

- Run `npm install` in the frontend directory
- Ensure axios is installed

## Development

### Adding New Features

To add new fields to the report:

1. Update the MongoDB schema in `backend/src/models/Report.js`
2. Update the controller validation in `backend/src/controllers/report.controller.js`
3. Add form fields in `frontend/src/App.jsx`
4. Update the report generation HTML

## Scripts

### Backend

```bash
npm run dev     # Start with nodemon (auto-reload)
npm start       # Start in production mode
```

### Frontend

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

## License

MIT

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## Support

For issues or questions, please open an issue in the repository.
