import React, { Component } from "react";
import "./App.css";
import { reportAPI } from "./api/axios";

// Faculty Entry Component
class FacultyEntry extends Component {
  handleInputChange = (field, value) => {
    this.props.onUpdate(this.props.faculty.id, field, value);
  };

  handleRemove = () => {
    this.props.onRemove(this.props.faculty.id);
  };

  render() {
    const { faculty, index } = this.props;

    return (
      <div className="faculty-entry">
        <input
          type="text"
          placeholder="👤 Faculty Name"
          value={faculty.name}
          onChange={(e) => this.handleInputChange("name", e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="💼 Designation"
          value={faculty.designation}
          onChange={(e) =>
            this.handleInputChange("designation", e.target.value)
          }
          required
        />
        <input
          type="text"
          placeholder="🎓 Highest Qualification"
          value={faculty.qualification}
          onChange={(e) =>
            this.handleInputChange("qualification", e.target.value)
          }
          required
        />
        <button
          type="button"
          className="btn-danger"
          onClick={this.handleRemove}
          title="Remove this faculty member"
        >
          🗑️ Remove
        </button>
      </div>
    );
  }
}

// NBA Form Component
class NBAForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        instituteName: "",
        departmentName: "",
        programName: "",
        totalPublications: "",
        studentFacultyRatio: "",
      },
      facultyList: [],
      savedReports: [],
      isLoading: false,
      selectedReportId: null,
    };
  }

  componentDidMount() {
    this.fetchAllReports();
  }

  // Fetch all saved reports
  fetchAllReports = async () => {
    try {
      this.setState({ isLoading: true });
      const response = await reportAPI.getAllReports();
      if (response.data.success) {
        this.setState({ savedReports: response.data.data });
      }
    } catch (error) {
      console.error("Error fetching reports:", error);
      alert("Failed to fetch saved reports");
    } finally {
      this.setState({ isLoading: false });
    }
  };

  // Load a saved report into the form
  loadReport = async (reportId) => {
    try {
      this.setState({ isLoading: true });
      const response = await reportAPI.getReportById(reportId);
      if (response.data.success) {
        const report = response.data.data;
        // Map faculty data to include local IDs for editing
        const facultyWithIds = report.faculty.map((f, index) => ({
          id: Date.now() + index,
          name: f.name,
          designation: f.designation,
          qualification: f.qualification,
        }));

        this.setState({
          formData: {
            instituteName: report.instituteName,
            departmentName: report.departmentName,
            programName: report.programName,
            totalPublications: report.totalPublications.toString(),
            studentFacultyRatio: report.studentFacultyRatio,
          },
          facultyList: facultyWithIds,
          selectedReportId: reportId,
        });
        alert("Report loaded successfully!");
      }
    } catch (error) {
      console.error("Error loading report:", error);
      alert("Failed to load report");
    } finally {
      this.setState({ isLoading: false });
    }
  };

  // Delete a saved report
  deleteReport = async (reportId) => {
    if (!confirm("Are you sure you want to delete this report?")) {
      return;
    }

    try {
      this.setState({ isLoading: true });
      const response = await reportAPI.deleteReport(reportId);
      if (response.data.success) {
        alert("Report deleted successfully!");
        this.fetchAllReports();
        // Clear form if the deleted report was loaded
        if (this.state.selectedReportId === reportId) {
          this.clearForm();
        }
      }
    } catch (error) {
      console.error("Error deleting report:", error);
      alert("Failed to delete report");
    } finally {
      this.setState({ isLoading: false });
    }
  };

  // Clear the form
  clearForm = () => {
    this.setState({
      formData: {
        instituteName: "",
        departmentName: "",
        programName: "",
        totalPublications: "",
        studentFacultyRatio: "",
      },
      facultyList: [],
      selectedReportId: null,
    });
  };

  // Handle input changes for basic form fields
  handleInputChange = (e) => {
    const { id, value } = e.target;
    this.setState((prevState) => ({
      formData: {
        ...prevState.formData,
        [id]: value,
      },
    }));
  };

  // Add new faculty member
  addFacultyMember = () => {
    const newFaculty = {
      id: Date.now(),
      name: "",
      designation: "",
      qualification: "",
    };
    this.setState((prevState) => ({
      facultyList: [...prevState.facultyList, newFaculty],
    }));
  };

  // Remove faculty member
  removeFacultyMember = (facultyId) => {
    this.setState((prevState) => ({
      facultyList: prevState.facultyList.filter(
        (faculty) => faculty.id !== facultyId
      ),
    }));
  };

  // Update faculty member data
  updateFacultyMember = (facultyId, field, value) => {
    this.setState((prevState) => ({
      facultyList: prevState.facultyList.map((faculty) =>
        faculty.id === facultyId ? { ...faculty, [field]: value } : faculty
      ),
    }));
  };

  // Generate report function
  generateReport = (reportData) => {
    // Create the HTML content for the new window
    let reportHTML = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <title>NBA Accreditation Report - ${reportData.programName}</title>
          <style>
              body { 
                  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
                  background-color: #fff; 
                  color: #333;
                  line-height: 1.6;
                  margin: 0;
                  padding: 0;
              }
              .container {
                  max-width: 800px;
                  margin: 0 auto;
                  background-color: #ffffff;
                  padding: 40px;
                  box-shadow: none;
              }
              .report-header {
                  text-align: center;
                  margin-bottom: 40px;
                  border-bottom: 2px solid #000;
                  padding-bottom: 20px;
              }
              .report-header h1 {
                  margin: 0;
                  color: #0056b3;
              }
              .report-section {
                  margin-bottom: 30px;
              }
              .report-section h2 {
                  font-size: 1.5em;
                  color: #333;
                  border-bottom: 1px solid #eee;
                  padding-bottom: 5px;
                  margin-bottom: 15px;
              }
              .report-table {
                  width: 100%;
                  border-collapse: collapse;
                  margin-top: 15px;
              }
              .report-table th, .report-table td {
                  border: 1px solid #ddd;
                  padding: 10px;
                  text-align: left;
              }
              .report-table th {
                  background-color: #f2f2f2;
                  font-weight: bold;
              }
              @media print {
                  body { -webkit-print-color-adjust: exact; }
              }
          </style>
      </head>
      <body>
          <div class="container report-container">
              <div class="report-header">
                  <h1>Self-Assessment Report (SAR)</h1>
                  <p><strong>Institute:</strong> ${reportData.instituteName}</p>
                  <p><strong>Department:</strong> ${
                    reportData.departmentName
                  } | <strong>Program:</strong> ${reportData.programName}</p>
              </div>

              <div class="report-section">
                  <h2>Criterion 3: Course Outcomes & Program Outcomes</h2>
                  <p><strong>Total Publications (Last 3 Years):</strong> ${
                    reportData.totalPublications
                  }</p>
                  <p><strong>Student-Faculty Ratio (SFR):</strong> ${
                    reportData.studentFacultyRatio
                  }</p>
              </div>

              <div class="report-section">
                  <h2>Faculty Information</h2>
                  <table class="report-table">
                      <thead>
                          <tr>
                              <th>#</th>
                              <th>Faculty Name</th>
                              <th>Designation</th>
                              <th>Highest Qualification</th>
                          </tr>
                      </thead>
                      <tbody>
                          ${reportData.faculty
                            .map(
                              (f, index) => `
                              <tr>
                                  <td>${index + 1}</td>
                                  <td>${f.name}</td>
                                  <td>${f.designation}</td>
                                  <td>${f.qualification}</td>
                              </tr>
                          `
                            )
                            .join("")}
                      </tbody>
                  </table>
              </div>
          </div>
      </body>
      </html>
    `;

    // Open a new window and write the HTML to it
    const reportWindow = window.open("", "_blank");
    reportWindow.document.open();
    reportWindow.document.write(reportHTML);
    reportWindow.document.close();
    reportWindow.print(); // Optional: automatically trigger the print dialog
  };

  // Handle form submission
  handleSubmit = async (e) => {
    e.preventDefault();

    // Validate that all faculty members have complete information
    const incompleteFaculty = this.state.facultyList.some(
      (faculty) =>
        !faculty.name.trim() ||
        !faculty.designation.trim() ||
        !faculty.qualification.trim()
    );

    if (incompleteFaculty) {
      alert(
        "Please fill in all faculty member details before generating the report."
      );
      return;
    }

    // Prepare report data
    const reportData = {
      instituteName: this.state.formData.instituteName,
      departmentName: this.state.formData.departmentName,
      programName: this.state.formData.programName,
      totalPublications: parseInt(this.state.formData.totalPublications),
      studentFacultyRatio: this.state.formData.studentFacultyRatio,
      faculty: this.state.facultyList.map((faculty) => ({
        name: faculty.name,
        designation: faculty.designation,
        qualification: faculty.qualification,
      })),
    };

    try {
      this.setState({ isLoading: true });

      // Save or update the report
      let response;
      if (this.state.selectedReportId) {
        response = await reportAPI.updateReport(
          this.state.selectedReportId,
          reportData
        );
        alert("Report updated successfully!");
      } else {
        response = await reportAPI.createReport(reportData);
        alert("Report saved successfully!");
      }

      if (response.data.success) {
        // Refresh the list of saved reports
        this.fetchAllReports();

        // Generate the report
        this.generateReport(reportData);
      }
    } catch (error) {
      console.error("Error saving report:", error);
      alert("Failed to save report. Please try again.");
    } finally {
      this.setState({ isLoading: false });
    }
  };

  render() {
    const { formData, facultyList, savedReports, isLoading, selectedReportId } =
      this.state;

    return (
      <div>
        {/* Saved Reports Section */}
        <div className="saved-reports-section">
          <h2>Saved Reports</h2>
          {isLoading && savedReports.length === 0 ? (
            <p>⏳ Loading reports...</p>
          ) : savedReports.length === 0 ? (
            <p>📝 No saved reports yet. Create your first report below!</p>
          ) : (
            <div className="reports-list">
              {savedReports.map((report) => (
                <div
                  key={report._id}
                  className={`report-item ${
                    selectedReportId === report._id ? "selected" : ""
                  }`}
                >
                  <div className="report-info">
                    <h3>{report.instituteName}</h3>
                    <p>
                      {report.departmentName} - {report.programName}
                    </p>
                    <small>
                      Created: {new Date(report.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  <div className="report-actions">
                    <button
                      type="button"
                      className="btn-info"
                      onClick={() => this.loadReport(report._id)}
                      title="Load this report for editing"
                    >
                      📂 Load
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => this.deleteReport(report._id)}
                      title="Delete this report permanently"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Form Section */}
        <form onSubmit={this.handleSubmit}>
          <div className="form-header">
            <h2>
              {selectedReportId ? "✏️ Edit Report" : "➕ Create New Report"}
            </h2>
            {selectedReportId && (
              <button
                type="button"
                className="btn-secondary"
                onClick={this.clearForm}
                title="Clear form and create new report"
              >
                🔄 Clear Form
              </button>
            )}
          </div>

          <fieldset>
            <legend>🏛️ Part A: Institutional Information</legend>
            <label htmlFor="instituteName">Institute Name:</label>
            <input
              type="text"
              id="instituteName"
              placeholder="Enter institute name..."
              value={formData.instituteName}
              onChange={this.handleInputChange}
              required
            />

            <label htmlFor="departmentName">Department Name:</label>
            <input
              type="text"
              id="departmentName"
              placeholder="Enter department name..."
              value={formData.departmentName}
              onChange={this.handleInputChange}
              required
            />

            <label htmlFor="programName">Program Name (UG/PG):</label>
            <input
              type="text"
              id="programName"
              placeholder="e.g., B.Tech CSE, M.Tech AI..."
              value={formData.programName}
              onChange={this.handleInputChange}
              required
            />
          </fieldset>

          <fieldset>
            <legend>📊 Criterion 3: Course Outcomes & Program Outcomes</legend>
            <label htmlFor="totalPublications">
              Total Publications (Last 3 Years):
            </label>
            <input
              type="number"
              id="totalPublications"
              placeholder="Enter number of publications..."
              min="0"
              value={formData.totalPublications}
              onChange={this.handleInputChange}
              required
            />

            <label htmlFor="studentFacultyRatio">
              Student-Faculty Ratio (SFR):
            </label>
            <input
              type="text"
              id="studentFacultyRatio"
              placeholder="e.g., 15:1"
              value={formData.studentFacultyRatio}
              onChange={this.handleInputChange}
              required
            />
          </fieldset>

          <fieldset>
            <legend>👨‍🏫 Faculty Information</legend>
            <div id="faculty-list">
              {facultyList.map((faculty, index) => (
                <FacultyEntry
                  key={faculty.id}
                  faculty={faculty}
                  index={index}
                  onUpdate={this.updateFacultyMember}
                  onRemove={this.removeFacultyMember}
                />
              ))}
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={this.addFacultyMember}
              title="Add a new faculty member"
            >
              ➕ Add Faculty Member
            </button>
          </fieldset>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="loading-spinner"></span>
                Saving...
              </>
            ) : selectedReportId ? (
              "💾 Update & Generate Report"
            ) : (
              "💾 Save & Generate Report"
            )}
          </button>
        </form>
      </div>
    );
  }
}

// Main App Component
class App extends Component {
  render() {
    return (
      <div className="container">
        <header>
          <h1>🎓 NBA Accreditation Document Automation</h1>
          <p>
            Professional Report Generation System - Create, Manage & Generate
            Accreditation Reports
          </p>
        </header>
        <NBAForm />
      </div>
    );
  }
}

export default App;
