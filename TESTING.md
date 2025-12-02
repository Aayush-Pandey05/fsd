# 🧪 Testing Guide

## Manual Testing Checklist

### ✅ Backend API Tests

#### 1. Test Server Health

```bash
curl http://localhost:5000
```

**Expected Response:**

```json
{
  "success": true,
  "message": "NBA Accreditation Backend API is running"
}
```

#### 2. Test Create Report

```powershell
# PowerShell
$body = @{
    instituteName = "MIT Test Institute"
    departmentName = "Computer Science"
    programName = "B.Tech CSE"
    totalPublications = 25
    studentFacultyRatio = "18:1"
    faculty = @(
        @{
            name = "Dr. John Smith"
            designation = "Professor"
            qualification = "Ph.D. in Computer Science"
        },
        @{
            name = "Dr. Jane Doe"
            designation = "Associate Professor"
            qualification = "Ph.D. in Software Engineering"
        }
    )
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/reports" -Method POST -Body $body -ContentType "application/json"
```

**Expected Response:** Status 201, report with `_id` field

#### 3. Test Get All Reports

```bash
curl http://localhost:5000/api/reports
```

**Expected Response:**

```json
{
  "success": true,
  "count": 1,
  "data": [...]
}
```

#### 4. Test Get Single Report

```bash
# Replace {id} with actual report ID
curl http://localhost:5000/api/reports/{id}
```

#### 5. Test Update Report

```powershell
# PowerShell - Replace {id} with actual ID
$updateBody = @{
    totalPublications = 30
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/reports/{id}" -Method PUT -Body $updateBody -ContentType "application/json"
```

#### 6. Test Delete Report

```bash
# Replace {id} with actual report ID
curl -X DELETE http://localhost:5000/api/reports/{id}
```

---

### ✅ Frontend Tests

#### 1. Page Load Test

1. Open `http://localhost:5173`
2. **Expected:**
   - Page loads without errors
   - "NBA Accreditation Document Automation" header visible
   - "Saved Reports" section visible (may be empty)
   - Form fields visible

#### 2. Create Report Test

1. Fill in institutional information:

   - Institute Name: "Test Institute"
   - Department Name: "Computer Science"
   - Program Name: "B.Tech CSE"

2. Fill in criterion data:

   - Total Publications: 20
   - Student-Faculty Ratio: "15:1"

3. Add a faculty member:

   - Click "+ Add Faculty Member"
   - Name: "Dr. Test Faculty"
   - Designation: "Professor"
   - Qualification: "Ph.D."

4. Click "Save & Generate Report"

**Expected Results:**

- Alert: "Report saved successfully!"
- New window opens with formatted report
- Report appears in "Saved Reports" section
- Form remains filled

#### 3. Load Report Test

1. In "Saved Reports" section, click "Load" on any report

**Expected Results:**

- Form populates with report data
- Report card has green border (selected state)
- Button changes to "Update & Generate Report"
- "Clear Form" button appears

#### 4. Update Report Test

1. Load a report (see above)
2. Change "Total Publications" to a different number
3. Click "Update & Generate Report"

**Expected Results:**

- Alert: "Report updated successfully!"
- Updated report window opens
- Changes persist in saved reports list
- Report still selected (green border)

#### 5. Delete Report Test

1. Click "Delete" on any saved report
2. Confirm deletion in dialog

**Expected Results:**

- Alert/Confirmation dialog appears
- After confirming, alert: "Report deleted successfully!"
- Report removed from list
- If that report was loaded, form clears

#### 6. Clear Form Test

1. Load any report
2. Click "Clear Form" button

**Expected Results:**

- All form fields reset to empty
- Faculty list clears
- Green selection border removed
- Button changes back to "Save & Generate Report"

#### 7. Form Validation Test

1. Try to submit form with empty fields

**Expected Results:**

- HTML5 validation prevents submission
- Required field messages appear

2. Add a faculty member but leave fields empty
3. Fill main form
4. Click "Save & Generate Report"

**Expected Results:**

- Alert: "Please fill in all faculty member details..."
- Form not submitted

#### 8. Multiple Faculty Test

1. Click "+ Add Faculty Member" multiple times
2. Fill in 3-4 faculty members
3. Submit form

**Expected Results:**

- All faculty members appear in generated report
- All faculty saved to database
- Remove button works for each faculty

---

### ✅ Integration Tests

#### 1. Persistence Test

1. Create a report
2. Refresh the page (F5)

**Expected Results:**

- Report still appears in "Saved Reports" section
- Can load and view the report

#### 2. CRUD Cycle Test

1. Create a new report
2. Load it
3. Update it
4. Verify changes
5. Delete it
6. Verify deletion

**Expected Results:**

- Each operation succeeds
- Data persists between operations
- UI updates correctly

#### 3. Multiple Reports Test

1. Create 5 different reports
2. Verify all appear in saved reports list
3. Load different reports
4. Verify correct data loads each time

**Expected Results:**

- All reports saved
- Sorting by date (newest first)
- No data mixing between reports

---

### ✅ Error Handling Tests

#### 1. Backend Offline Test

1. Stop the backend server
2. Try to create a report in frontend

**Expected Results:**

- Alert: "Failed to save report. Please try again."
- Report not saved
- Console shows network error

#### 2. Invalid Report ID Test

```bash
curl http://localhost:5000/api/reports/invalid-id-123
```

**Expected Results:**

- Status 500
- Error message about invalid ObjectId

#### 3. Missing Required Fields Test

```powershell
$invalidBody = @{
    instituteName = "Test"
    # Missing required fields
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/reports" -Method POST -Body $invalidBody -ContentType "application/json"
```

**Expected Results:**

- Status 400
- Error message about required fields

---

### ✅ Database Tests

#### 1. MongoDB Connection Test

**In backend terminal, should see:**

```
Server is running on port: 5000
Connection established with mongoDB: cluster0...
```

#### 2. Data Verification Test

Using MongoDB Compass or MongoDB Shell:

```javascript
use nba-accreditation
db.reports.find().pretty()
```

**Expected Results:**

- Database exists
- `reports` collection exists
- Documents match the schema
- Timestamps (createdAt, updatedAt) present

---

## 🐛 Common Issues & Solutions

### Issue: Cannot connect to MongoDB

**Solution:**

- Check `.env` file has correct `MONGODBURI`
- Verify MongoDB Atlas IP whitelist
- Check network connection

### Issue: Port 5000 already in use

**Solution:**

```powershell
# Windows - Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

### Issue: CORS error in browser

**Solution:**

- Ensure backend is running
- Check CORS is enabled in `backend/src/index.js`
- Verify API URL in `frontend/src/api/axios.js`

### Issue: Module not found

**Solution:**

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### Issue: Reports not appearing

**Solution:**

- Check browser console for errors
- Verify backend response with curl
- Check network tab in browser DevTools
- Ensure `componentDidMount` is called

---

## ✅ Automated Testing Setup (Optional)

### Backend Unit Tests (Jest + Supertest)

#### Install dependencies:

```bash
cd backend
npm install --save-dev jest supertest
```

#### Example test file:

**`backend/src/__tests__/report.test.js`**

```javascript
const request = require("supertest");
const app = require("../index");

describe("Report API", () => {
  it("should get all reports", async () => {
    const res = await request(app).get("/api/reports");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
```

### Frontend Tests (React Testing Library)

#### Install dependencies:

```bash
cd frontend
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

---

## 📊 Test Results Template

```
Date: _______________
Tester: _____________

Backend Tests:
[ ] Server starts without errors
[ ] MongoDB connection established
[ ] GET / returns health check
[ ] POST /api/reports creates report
[ ] GET /api/reports returns all reports
[ ] GET /api/reports/:id returns single report
[ ] PUT /api/reports/:id updates report
[ ] DELETE /api/reports/:id deletes report

Frontend Tests:
[ ] Page loads successfully
[ ] Can create new report
[ ] Can view saved reports
[ ] Can load existing report
[ ] Can update report
[ ] Can delete report
[ ] Can clear form
[ ] Form validation works
[ ] Loading states display
[ ] Error messages show

Integration Tests:
[ ] Data persists after refresh
[ ] Complete CRUD cycle works
[ ] Multiple reports handled correctly

Error Handling:
[ ] Handles backend offline
[ ] Validates required fields
[ ] Shows user-friendly errors

Notes:
_________________________________
_________________________________
_________________________________
```

---

## 🎯 Performance Testing

### Load Test (Basic)

1. Create 50 reports
2. Load page
3. Check response time

**Expected:** Page should load < 2 seconds

### Stress Test

1. Rapidly create/update/delete reports
2. Monitor backend logs
3. Check for memory leaks

---

## ✨ Test Coverage Goals

- **Backend:** 80%+ code coverage
- **Frontend:** 70%+ component coverage
- **Integration:** All user flows tested
- **E2E:** Critical paths automated

---

## 📝 Test Documentation

After testing, document:

1. Test results
2. Bugs found
3. Performance metrics
4. User experience feedback
5. Improvement suggestions

---

**Happy Testing! 🎉**
