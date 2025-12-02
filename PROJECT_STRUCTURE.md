# 📁 Complete Project Structure

```
vanilla-class-components/
│
├── 📄 README.md                    # Main project documentation
├── 📄 QUICKSTART.md                # Quick start guide
├── 📄 IMPLEMENTATION.md            # Implementation details
├── 📄 TESTING.md                   # Testing guide
├── 📄 .gitignore                   # Git ignore rules
├── 🚀 start.bat                    # Windows batch launcher
├── 🚀 start.ps1                    # PowerShell launcher
│
├── 📁 backend/                     # Backend API Server
│   │
│   ├── 📁 src/
│   │   │
│   │   ├── 📁 controllers/
│   │   │   └── 📄 report.controller.js
│   │   │       ├── createReport()        → POST   /api/reports
│   │   │       ├── getAllReports()       → GET    /api/reports
│   │   │       ├── getReportById()       → GET    /api/reports/:id
│   │   │       ├── updateReport()        → PUT    /api/reports/:id
│   │   │       └── deleteReport()        → DELETE /api/reports/:id
│   │   │
│   │   ├── 📁 models/
│   │   │   └── 📄 Report.js
│   │   │       └── MongoDB Schema:
│   │   │           ├── instituteName
│   │   │           ├── departmentName
│   │   │           ├── programName
│   │   │           ├── totalPublications
│   │   │           ├── studentFacultyRatio
│   │   │           ├── faculty[]
│   │   │           │   ├── name
│   │   │           │   ├── designation
│   │   │           │   └── qualification
│   │   │           ├── createdAt
│   │   │           └── updatedAt
│   │   │
│   │   ├── 📁 routes/
│   │   │   └── 📄 report.routes.js
│   │   │       └── Express Router with all CRUD routes
│   │   │
│   │   ├── 📁 lib/
│   │   │   └── 📄 db.js
│   │   │       └── connectDB() → Mongoose connection to MongoDB
│   │   │
│   │   └── 📄 index.js
│   │       ├── Express app setup
│   │       ├── Middleware (CORS, JSON, URL-encoded)
│   │       ├── Routes (/api/reports)
│   │       ├── Error handling
│   │       └── Server listener (PORT 5000)
│   │
│   ├── 📄 package.json
│   │   ├── Dependencies:
│   │   │   ├── express
│   │   │   ├── mongoose
│   │   │   ├── cors
│   │   │   ├── dotenv
│   │   │   └── bcrypt, jsonwebtoken, validator (ready for auth)
│   │   └── Scripts:
│   │       ├── npm run dev   → nodemon (auto-reload)
│   │       └── npm start     → production
│   │
│   ├── 🔒 .env
│   │   ├── PORT=5000
│   │   └── MONGODBURI=mongodb+srv://...
│   │
│   ├── 📄 .env.example
│   │   └── Template for environment variables
│   │
│   └── 📄 README.md
│       └── API documentation and setup guide
│
├── 📁 frontend/                    # React Frontend
│   │
│   ├── 📁 src/
│   │   │
│   │   ├── 📁 api/
│   │   │   └── 📄 axios.js
│   │   │       ├── axios instance (baseURL: http://localhost:5000/api)
│   │   │       └── reportAPI methods:
│   │   │           ├── createReport(data)
│   │   │           ├── getAllReports()
│   │   │           ├── getReportById(id)
│   │   │           ├── updateReport(id, data)
│   │   │           └── deleteReport(id)
│   │   │
│   │   ├── 📄 App.jsx
│   │   │   │
│   │   │   ├── 🧩 FacultyEntry (Component)
│   │   │   │   ├── Props: faculty, onUpdate, onRemove
│   │   │   │   └── Renders input fields + remove button
│   │   │   │
│   │   │   ├── 🧩 NBAForm (Component)
│   │   │   │   │
│   │   │   │   ├── State:
│   │   │   │   │   ├── formData (institute, dept, program, etc.)
│   │   │   │   │   ├── facultyList[] (dynamic array)
│   │   │   │   │   ├── savedReports[] (from database)
│   │   │   │   │   ├── isLoading (boolean)
│   │   │   │   │   └── selectedReportId (string | null)
│   │   │   │   │
│   │   │   │   ├── Lifecycle:
│   │   │   │   │   └── componentDidMount() → fetchAllReports()
│   │   │   │   │
│   │   │   │   ├── Methods:
│   │   │   │   │   ├── fetchAllReports()      → GET all reports
│   │   │   │   │   ├── loadReport(id)         → Load into form
│   │   │   │   │   ├── deleteReport(id)       → Delete from DB
│   │   │   │   │   ├── clearForm()            → Reset all fields
│   │   │   │   │   ├── handleInputChange()    → Update formData
│   │   │   │   │   ├── addFacultyMember()     → Add to facultyList
│   │   │   │   │   ├── removeFacultyMember()  → Remove from list
│   │   │   │   │   ├── updateFacultyMember()  → Update faculty field
│   │   │   │   │   ├── generateReport()       → PDF window
│   │   │   │   │   └── handleSubmit()         → Save/Update + Generate
│   │   │   │   │
│   │   │   │   └── Render:
│   │   │   │       ├── Saved Reports Section
│   │   │   │       │   ├── List of saved reports
│   │   │   │       │   ├── Load button (per report)
│   │   │   │       │   └── Delete button (per report)
│   │   │   │       └── Form
│   │   │   │           ├── Institution fields
│   │   │   │           ├── Criterion fields
│   │   │   │           ├── Faculty list (dynamic)
│   │   │   │           └── Submit button (Save/Update)
│   │   │   │
│   │   │   └── 🧩 App (Component)
│   │   │       └── Renders header + NBAForm
│   │   │
│   │   ├── 📄 App.css
│   │   │   ├── General styles (body, container, header)
│   │   │   ├── Form styles (fieldset, legend, inputs)
│   │   │   ├── Faculty entry grid layout
│   │   │   ├── Button styles (primary, secondary, danger, info)
│   │   │   ├── Saved Reports Section styles
│   │   │   ├── Report cards with hover effects
│   │   │   ├── Selected report (green border)
│   │   │   └── Loading/disabled states
│   │   │
│   │   └── 📄 main.jsx
│   │       └── React root render
│   │
│   ├── 📄 index.html
│   │   └── HTML template with root div
│   │
│   ├── 📄 package.json
│   │   ├── Dependencies:
│   │   │   ├── react
│   │   │   ├── react-dom
│   │   │   └── axios
│   │   └── Scripts:
│   │       ├── npm run dev     → Vite dev server
│   │       ├── npm run build   → Production build
│   │       └── npm run preview → Preview build
│   │
│   ├── 📄 vite.config.js
│   │   └── Vite configuration
│   │
│   └── 📄 README.md
│       └── (Original project readme)
│
└── 📁 node_modules/               # Dependencies (not tracked in git)
```

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                       │
│                      (React Components)                      │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐  │
│  │  App.jsx                                             │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │  NBAForm Component                              │ │  │
│  │  │  ┌──────────────────┐  ┌──────────────────┐   │ │  │
│  │  │  │ Saved Reports    │  │ Form             │   │ │  │
│  │  │  │ - Load           │  │ - Input Fields   │   │ │  │
│  │  │  │ - Delete         │  │ - Faculty List   │   │ │  │
│  │  │  └──────────────────┘  └──────────────────┘   │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ↓ axios HTTP requests
┌─────────────────────────────────────────────────────────────┐
│                       API LAYER                              │
│                     (axios.js)                               │
├─────────────────────────────────────────────────────────────┤
│  reportAPI.createReport()    → POST   /api/reports          │
│  reportAPI.getAllReports()   → GET    /api/reports          │
│  reportAPI.getReportById()   → GET    /api/reports/:id      │
│  reportAPI.updateReport()    → PUT    /api/reports/:id      │
│  reportAPI.deleteReport()    → DELETE /api/reports/:id      │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ↓ HTTP/JSON
┌─────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER                            │
│                   (backend/src/index.js)                     │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────┐ │
│  │ CORS           │→ │ JSON Parser    │→ │ Routes       │ │
│  │ Middleware     │  │ Middleware     │  │ /api/reports │ │
│  └────────────────┘  └────────────────┘  └──────┬───────┘ │
└──────────────────────────────────────────────────┼─────────┘
                                                    │
                                                    ↓
┌─────────────────────────────────────────────────────────────┐
│                     ROUTER LAYER                             │
│              (backend/src/routes/report.routes.js)           │
├─────────────────────────────────────────────────────────────┤
│  Matches HTTP method + path to controller function          │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ↓
┌─────────────────────────────────────────────────────────────┐
│                  CONTROLLER LAYER                            │
│           (backend/src/controllers/report.controller.js)     │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Business Logic:                                      │  │
│  │  - Validate input                                    │  │
│  │  - Call Model methods                                │  │
│  │  - Format responses                                  │  │
│  │  - Error handling                                    │  │
│  └─────────────────────────┬────────────────────────────┘  │
└────────────────────────────┼───────────────────────────────┘
                             │
                             ↓ Mongoose methods
┌─────────────────────────────────────────────────────────────┐
│                     MODEL LAYER                              │
│              (backend/src/models/Report.js)                  │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Mongoose Schema & Model:                             │  │
│  │  - Define data structure                             │  │
│  │  - Validation rules                                  │  │
│  │  - Timestamps                                        │  │
│  └─────────────────────────┬────────────────────────────┘  │
└────────────────────────────┼───────────────────────────────┘
                             │
                             ↓ MongoDB queries
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER                            │
│                      MongoDB Atlas                           │
├─────────────────────────────────────────────────────────────┤
│  Database: nba-accreditation                                 │
│  Collection: reports                                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Document Structure:                                  │  │
│  │  {                                                   │  │
│  │    _id: ObjectId                                     │  │
│  │    instituteName: String                             │  │
│  │    departmentName: String                            │  │
│  │    programName: String                               │  │
│  │    totalPublications: Number                         │  │
│  │    studentFacultyRatio: String                       │  │
│  │    faculty: [                                        │  │
│  │      { name, designation, qualification }            │  │
│  │    ]                                                 │  │
│  │    createdAt: Date                                   │  │
│  │    updatedAt: Date                                   │  │
│  │  }                                                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Component Hierarchy

```
<App>
  └── <NBAForm>
       ├── Saved Reports Section
       │    └── {savedReports.map(report =>
       │         <div className="report-item">
       │           <report-info>
       │           <report-actions>
       │             <button onClick={loadReport}>Load</button>
       │             <button onClick={deleteReport}>Delete</button>
       │         </div>
       │        )}
       │
       └── <form onSubmit={handleSubmit}>
            ├── <fieldset> Institutional Information
            │    ├── <input> instituteName
            │    ├── <input> departmentName
            │    └── <input> programName
            │
            ├── <fieldset> Criterion Data
            │    ├── <input> totalPublications
            │    └── <input> studentFacultyRatio
            │
            ├── <fieldset> Faculty Information
            │    ├── {facultyList.map(faculty =>
            │    │     <FacultyEntry
            │    │       faculty={faculty}
            │    │       onUpdate={updateFacultyMember}
            │    │       onRemove={removeFacultyMember}
            │    │     />
            │    │   )}
            │    └── <button onClick={addFacultyMember}>
            │         + Add Faculty Member
            │
            └── <button type="submit">
                 Save & Generate Report / Update & Generate Report
```

---

## 📊 State Management

### NBAForm Component State:

```javascript
{
  formData: {
    instituteName: "",
    departmentName: "",
    programName: "",
    totalPublications: "",
    studentFacultyRatio: ""
  },

  facultyList: [
    {
      id: 1234567890,  // Date.now()
      name: "",
      designation: "",
      qualification: ""
    }
    // ... more faculty
  ],

  savedReports: [
    {
      _id: "507f1f77bcf86cd799439011",
      instituteName: "...",
      departmentName: "...",
      // ... full report data
      createdAt: "2025-11-05T...",
      updatedAt: "2025-11-05T..."
    }
    // ... more reports
  ],

  isLoading: false,

  selectedReportId: null  // or "507f1f77bcf86cd799439011"
}
```

---

## 🔐 Environment Variables

### Backend `.env`:

```env
PORT=5000
MONGODBURI=mongodb+srv://username:password@cluster0.qpnj7fy.mongodb.net/nba-accreditation
```

### Frontend (hardcoded in `axios.js`):

```javascript
const API_BASE_URL = "http://localhost:5000/api";
```

---

## 📦 Key Dependencies

| Package      | Version | Purpose               |
| ------------ | ------- | --------------------- |
| **Backend**  |
| express      | ^5.1.0  | Web framework         |
| mongoose     | ^8.19.3 | MongoDB ODM           |
| cors         | ^2.8.5  | Enable CORS           |
| dotenv       | ^17.2.3 | Environment variables |
| nodemon      | ^3.1.10 | Dev auto-reload       |
| **Frontend** |
| react        | ^18.2.0 | UI library            |
| react-dom    | ^18.2.0 | React DOM renderer    |
| axios        | latest  | HTTP client           |
| vite         | ^4.4.5  | Build tool            |

---

## 🚀 Available Scripts

### Backend:

```bash
npm run dev     # Start with nodemon (auto-restart)
npm start       # Start in production
```

### Frontend:

```bash
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run preview # Preview production build
```

### Root (project directory):

```bash
start.bat       # Windows: Start both servers
start.ps1       # PowerShell: Start both servers
```

---

**This structure provides a complete, production-ready full-stack application! 🎉**
