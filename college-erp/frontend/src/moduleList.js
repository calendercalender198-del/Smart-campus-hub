// Each module has:
//  - subTypes: the dropdown of feature categories (used for the "type" field)
//  - extraFields: module-specific inputs stored inside record.data {}
//    so every module gets its own relevant form instead of a generic one.

export const modules = [
  {
    key: "transport",
    label: "🚌 Transport",
    subTypes: ["LiveGPS","BusRoute","Driver","StudentBoarding","Attendance","TransportFee","RouteManagement","EmergencyAlert"],
    extraFields: [
      { name: "busNumber", label: "Bus Number", type: "text" },
      { name: "routeName", label: "Route", type: "text" },
      { name: "driverName", label: "Driver Name", type: "text" },
    ],
  },
  {
    key: "events",
    label: "🎉 Events",
    subTypes: ["CollegeEvent","Hackathon","Workshop","Seminar","Sports","CulturalFest","TechnicalSymposium","Registration","QREntryPass","WinnerAnnouncement","Certificate","PhotoGallery","Feedback"],
    extraFields: [
      { name: "eventDate", label: "Event Date", type: "date" },
      { name: "venue", label: "Venue", type: "text" },
      { name: "organizer", label: "Organizer / Club", type: "text" },
    ],
  },
  {
    key: "clubs",
    label: "🏆 Clubs",
    subTypes: ["CodingClub","AIClub","PhotographyClub","MusicClub","DanceClub","SportsClub","EntrepreneurshipClub","ClubEvent","Membership","Achievement","Certificate","Voting","Poll"],
    extraFields: [
      { name: "clubName", label: "Club Name", type: "text" },
      { name: "memberCount", label: "Members", type: "number" },
      { name: "coordinator", label: "Coordinator", type: "text" },
    ],
  },
  {
    key: "complaints",
    label: "📢 Complaints",
    subTypes: ["Hostel","Academic","Faculty","Infrastructure","Transport","Library","ITSupport"],
    extraFields: [
      { name: "raisedBy", label: "Raised By", type: "text" },
      { name: "priority", label: "Priority (Low/Medium/High)", type: "text" },
      { name: "location", label: "Location", type: "text" },
    ],
  },
  {
    key: "fees",
    label: "💳 Fees",
    subTypes: ["OnlinePayment","UPI","Card","NetBanking","PaymentHistory","Receipt","FeeReminder","LateFee","Installment","Scholarship"],
    extraFields: [
      { name: "amount", label: "Amount (₹)", type: "number" },
      { name: "dueDate", label: "Due Date", type: "date" },
      { name: "semester", label: "Semester", type: "text" },
    ],
  },
  {
    key: "examination",
    label: "📝 Examination",
    subTypes: ["ExamRegistration","HallTicket","ExamSchedule","Result","GradeCard","Revaluation","BacklogRegistration","InternalMarks","SemesterGPA","CGPA","Transcript"],
    extraFields: [
      { name: "subject", label: "Subject", type: "text" },
      { name: "marks", label: "Marks / GPA", type: "text" },
      { name: "examDate", label: "Exam Date", type: "date" },
    ],
  },
  {
    key: "ai-features",
    label: "🤖 AI Features",
    subTypes: ["Chatbot","StudyPlanner","ResumeBuilder","AttendancePrediction","PerformancePrediction","CareerGuidance","CodingAssistant","ProjectSuggestion","QuizGenerator","NotesGenerator","TimetableOptimizer","StudyRecommendation"],
    extraFields: [
      { name: "topic", label: "Topic / Subject", type: "text" },
      { name: "difficulty", label: "Difficulty", type: "text" },
    ],
  },
  {
    key: "notifications",
    label: "🔔 Notifications",
    subTypes: ["Push","SMS","Email","WhatsApp","InApp","Reminder","RealTimeAlert"],
    extraFields: [
      { name: "audience", label: "Audience (All/Students/Faculty)", type: "text" },
      { name: "scheduledAt", label: "Scheduled At", type: "datetime-local" },
    ],
  },
  {
    key: "communication",
    label: "💬 Communication",
    subTypes: ["Chat","VideoMeeting","DiscussionForum","Announcement","GroupChat","PrivateChat","FacultyChat","ParentChat"],
    extraFields: [
      { name: "participants", label: "Participants", type: "text" },
      { name: "channel", label: "Channel / Group Name", type: "text" },
    ],
  },
  {
    key: "parent-portal",
    label: "👨‍👩‍👧 Parent Portal",
    subTypes: ["StudentAttendance","Marks","FeeStatus","ProgressReport","TeacherCommunication","LeaveStatus","Notification"],
    extraFields: [
      { name: "studentName", label: "Student Name", type: "text" },
      { name: "class", label: "Class / Section", type: "text" },
    ],
  },
  {
    key: "analytics",
    label: "📊 Analytics",
    subTypes: ["StudentAnalytics","AttendanceAnalytics","PlacementAnalytics","FeeAnalytics","DepartmentAnalytics","PerformanceAnalytics","LibraryAnalytics","EventAnalytics","RevenueAnalytics","AdminAnalytics"],
    extraFields: [
      { name: "metricValue", label: "Metric Value", type: "text" },
      { name: "period", label: "Period (e.g. Q1 2026)", type: "text" },
    ],
  },
  {
    key: "academics",
    label: "🎓 Academics",
    subTypes: ["CourseCatalog","Department","Syllabus","Timetable","Curriculum","Classroom","ElectiveChoice"],
    extraFields: [
      { name: "courseCode", label: "Course Code", type: "text" },
      { name: "department", label: "Department", type: "text" },
      { name: "credits", label: "Credits", type: "number" },
    ],
  },
  {
    key: "attendance",
    label: "✅ Attendance Tracker",
    subTypes: ["DailyAttendance","SubjectWise","LeaveApplication","BiometricLog","DefaulterWarning","FacultyAttendance"],
    extraFields: [
      { name: "subject", label: "Subject", type: "text" },
      { name: "percentage", label: "Attendance %", type: "number" },
      { name: "status", label: "Status (Present/Absent)", type: "text" },
    ],
  },
  {
    key: "hostel",
    label: "🏢 Hostel",
    subTypes: ["RoomAllocation","HostelBlock","WardenDetails","GatePass","MessMenu","HostelComplaint"],
    extraFields: [
      { name: "blockName", label: "Hostel Block", type: "text" },
      { name: "roomNumber", label: "Room Number", type: "text" },
      { name: "wardenName", label: "Warden Name", type: "text" },
    ],
  },
  {
    key: "library",
    label: "📚 Library",
    subTypes: ["BookSearch","BorrowingHistory","EBook","FineManagement","JournalAccess","BookReservation"],
    extraFields: [
      { name: "bookTitle", label: "Book Title", type: "text" },
      { name: "author", label: "Author", type: "text" },
      { name: "isbn", label: "ISBN Number", type: "text" },
    ],
  },
  {
    key: "placement",
    label: "💼 Placements",
    subTypes: ["CampusDrive","JobOpening","StudentApplication","InterviewSchedule","OfferLetter","PlacementStats"],
    extraFields: [
      { name: "companyName", label: "Company Name", type: "text" },
      { name: "jobRole", label: "Job Role", type: "text" },
      { name: "ctc", label: "Package (CTC)", type: "text" },
    ],
  },
  {
    key: "admission",
    label: "📄 Admissions",
    subTypes: ["ApplicationForm","MeritList","DocumentVerification","SeatAllotment","EntranceScore"],
    extraFields: [
      { name: "applicantName", label: "Applicant Name", type: "text" },
      { name: "targetProgram", label: "Target Program", type: "text" },
      { name: "entranceScore", label: "Entrance Score", type: "number" },
    ],
  },
  {
    key: "faculty-staff",
    label: "👨‍🏫 Faculty & Staff",
    subTypes: ["FacultyProfile","Designation","Payroll","Workload","ResearchPaper","StaffLeave"],
    extraFields: [
      { name: "fullName", label: "Faculty Name", type: "text" },
      { name: "department", label: "Department", type: "text" },
      { name: "designation", label: "Designation", type: "text" },
    ],
  },
];
