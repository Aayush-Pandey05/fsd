# Quick Start Guide

## 🚀 Getting Started

### Step 1: Start the Backend

Open a terminal in the backend folder and run:

```bash
cd backend
npm run dev
```

You should see:

```
Server is running on port: 5000
Connection established with mongoDB: cluster0...
```

### Step 2: Start the Frontend

Open another terminal in the frontend folder and run:

```bash
cd frontend
npm run dev
```

You should see:

```
  VITE v4.4.5  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

### Step 3: Open the Application

Open your browser and navigate to: `http://localhost:5173`

## ✅ What You Can Do

1. **Create a Report**

   - Fill in the institutional information
   - Add faculty members
   - Click "Save & Generate Report"
   - Report is saved to MongoDB and displayed

2. **View Saved Reports**

   - See all saved reports in the "Saved Reports" section
   - Reports show institute name, department, program, and creation date

3. **Edit a Report**

   - Click "Load" on any saved report
   - Form fills with the report data
   - Make changes
   - Click "Update & Generate Report"

4. **Delete a Report**
   - Click "Delete" on any saved report
   - Confirm deletion
   - Report is removed from database

## 🔧 API Testing (Optional)

You can test the API directly using curl or Postman:

### Test Health Check

```bash
curl http://localhost:5000/
```

### Get All Reports

```bash
curl http://localhost:5000/api/reports
```

### Create a Report

```bash
curl -X POST http://localhost:5000/api/reports ^
  -H "Content-Type: application/json" ^
  -d "{\"instituteName\":\"Test Institute\",\"departmentName\":\"CS\",\"programName\":\"B.Tech\",\"totalPublications\":10,\"studentFacultyRatio\":\"20:1\",\"faculty\":[{\"name\":\"Dr. Test\",\"designation\":\"Professor\",\"qualification\":\"Ph.D.\"}]}"
```

## 📝 API Endpoints Reference

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| GET    | `/`                | Health check        |
| POST   | `/api/reports`     | Create new report   |
| GET    | `/api/reports`     | Get all reports     |
| GET    | `/api/reports/:id` | Get specific report |
| PUT    | `/api/reports/:id` | Update report       |
| DELETE | `/api/reports/:id` | Delete report       |

## 🗄️ Database

Your MongoDB Atlas database is already configured!

- Database: Connected to MongoDB Atlas
- Connection String: Configured in `.env` file
- Collections: `reports` (auto-created on first save)

## 🐛 Troubleshooting

**Backend won't start:**

- Make sure you're in the `backend` folder
- Run `npm install` if you haven't already

**Frontend won't start:**

- Make sure you're in the `frontend` folder
- Run `npm install` if you haven't already

**Can't save reports:**

- Check if backend is running on port 5000
- Check browser console for errors
- Verify MongoDB connection in backend terminal

**CORS errors:**

- Backend already has CORS enabled
- Make sure backend is running before frontend

## 🎉 Success Indicators

✅ Backend: See "Connection established with mongoDB" message  
✅ Frontend: Page loads with "NBA Accreditation Document Automation" header  
✅ CRUD: Can create, view, edit, and delete reports  
✅ Database: Reports persist after page refresh

## 📚 Learn More

- See `README.md` for full documentation
- See `backend/README.md` for API details
- Check the code comments for implementation details
