// Every feature you listed is grouped into these 11 core modules.
// Each module becomes one MongoDB collection + one generic CRUD API.
// "subTypes" are just a field on each record (type: subType) so you
// don't need 150 separate collections/controllers.

module.exports = [
  {
    key: "transport",
    label: "Transport",
    subTypes: ["LiveGPS", "BusRoute", "Driver", "StudentBoarding", "Attendance", "TransportFee", "RouteManagement", "EmergencyAlert"],
  },
  {
    key: "events",
    label: "Event Module",
    subTypes: ["CollegeEvent", "Hackathon", "Workshop", "Seminar", "Sports", "CulturalFest", "TechnicalSymposium", "Registration", "QREntryPass", "WinnerAnnouncement", "Certificate", "PhotoGallery", "Feedback"],
  },
  {
    key: "clubs",
    label: "Club Management",
    subTypes: ["CodingClub", "AIClub", "PhotographyClub", "MusicClub", "DanceClub", "SportsClub", "EntrepreneurshipClub", "ClubEvent", "Membership", "Achievement", "Certificate", "Voting", "Poll"],
  },
  {
    key: "complaints",
    label: "Complaint Portal",
    subTypes: ["Hostel", "Academic", "Faculty", "Infrastructure", "Transport", "Library", "ITSupport"],
    extraFields: { status: "String", statusTimeline: "Array" }, // Open/InProgress/Resolved + history
  },
  {
    key: "fees",
    label: "Fee Management",
    subTypes: ["OnlinePayment", "UPI", "Card", "NetBanking", "PaymentHistory", "Receipt", "FeeReminder", "LateFee", "Installment", "Scholarship"],
  },
  {
    key: "examination",
    label: "Examination Module",
    subTypes: ["ExamRegistration", "HallTicket", "ExamSchedule", "Result", "GradeCard", "Revaluation", "BacklogRegistration", "InternalMarks", "SemesterGPA", "CGPA", "Transcript"],
  },
  {
    key: "ai-features",
    label: "AI Features",
    subTypes: ["Chatbot", "StudyPlanner", "ResumeBuilder", "AttendancePrediction", "PerformancePrediction", "CareerGuidance", "CodingAssistant", "ProjectSuggestion", "QuizGenerator", "NotesGenerator", "TimetableOptimizer", "StudyRecommendation"],
  },
  {
    key: "notifications",
    label: "Notification System",
    subTypes: ["Push", "SMS", "Email", "WhatsApp", "InApp", "Reminder", "RealTimeAlert"],
  },
  {
    key: "communication",
    label: "Communication",
    subTypes: ["Chat", "VideoMeeting", "DiscussionForum", "Announcement", "GroupChat", "PrivateChat", "FacultyChat", "ParentChat"],
  },
  {
    key: "parent-portal",
    label: "Parent Portal",
    subTypes: ["StudentAttendance", "Marks", "FeeStatus", "ProgressReport", "TeacherCommunication", "LeaveStatus", "Notification"],
  },
  {
    key: "analytics",
    label: "Analytics Dashboard",
    subTypes: ["StudentAnalytics", "AttendanceAnalytics", "PlacementAnalytics", "FeeAnalytics", "DepartmentAnalytics", "PerformanceAnalytics", "LibraryAnalytics", "EventAnalytics", "RevenueAnalytics", "AdminAnalytics"],
  },
  {
    key: "academics",
    label: "Academic Management",
    subTypes: ["CourseCatalog", "Department", "Syllabus", "Timetable", "Curriculum", "Classroom", "ElectiveChoice"],
  },
  {
    key: "attendance",
    label: "Attendance Tracking",
    subTypes: ["DailyAttendance", "SubjectWise", "LeaveApplication", "BiometricLog", "DefaulterWarning", "FacultyAttendance"],
  },
  {
    key: "hostel",
    label: "Hostel Management",
    subTypes: ["RoomAllocation", "HostelBlock", "WardenDetails", "GatePass", "MessMenu", "HostelComplaint"],
  },
  {
    key: "library",
    label: "Library Catalog",
    subTypes: ["BookSearch", "BorrowingHistory", "EBook", "FineManagement", "JournalAccess", "BookReservation"],
  },
  {
    key: "placement",
    label: "Placement Portal",
    subTypes: ["CampusDrive", "JobOpening", "StudentApplication", "InterviewSchedule", "OfferLetter", "PlacementStats"],
  },
  {
    key: "admission",
    label: "Admission Portal",
    subTypes: ["ApplicationForm", "MeritList", "DocumentVerification", "SeatAllotment", "EntranceScore"],
  },
  {
    key: "faculty-staff",
    label: "Faculty & Staff",
    subTypes: ["FacultyProfile", "Designation", "Payroll", "Workload", "ResearchPaper", "StaffLeave"],
  },
];
