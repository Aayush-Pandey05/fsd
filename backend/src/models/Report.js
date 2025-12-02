import mongoose from "mongoose";

const facultySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  designation: {
    type: String,
    required: true,
    trim: true,
  },
  qualification: {
    type: String,
    required: true,
    trim: true,
  },
});

const reportSchema = new mongoose.Schema(
  {
    instituteName: {
      type: String,
      required: true,
      trim: true,
    },
    departmentName: {
      type: String,
      required: true,
      trim: true,
    },
    programName: {
      type: String,
      required: true,
      trim: true,
    },
    totalPublications: {
      type: Number,
      required: true,
      min: 0,
    },
    studentFacultyRatio: {
      type: String,
      required: true,
      trim: true,
    },
    faculty: [facultySchema],
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model("Report", reportSchema);

export default Report;
