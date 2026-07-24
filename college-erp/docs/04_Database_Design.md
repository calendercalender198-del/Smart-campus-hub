# Database Schema & Data Dictionary (27 Collections)

## Collections Overview & Relationships

1. **`Users`**: Primary user credential & authentication records.
2. **`Students`**: Student academic profiles (Ref: `Users`).
3. **`Faculty`**: Faculty staff directory (Ref: `Users`).
4. **`Departments`**: Academic departments & HoD details.
5. **`Courses`**: Degree programs & credit structures.
6. **`Subjects`**: Individual course subjects & credit values.
7. **`Attendance`**: Daily attendance logs per student and subject.
8. **`Assignments`**: Assignment details, deadlines, and file attachments.
9. **`Exams`**: Examination schedules, venues, and max marks.
10. **`Results`**: Student exam marks, grades, and SGPA values.
11. **`Fees`**: Student fee schedules and payment status.
12. **`Payments`**: Payment gateway transaction logs and receipt IDs.
13. **`Scholarships`**: Financial aid awards and subsidy grants.
14. **`Placements`**: Corporate recruitment drives and CTC details.
15. **`Companies`**: Corporate recruiting partner directory.
16. **`LibraryBooks`**: Print catalog & e-book repository.
17. **`BookTransactions`**: Book borrowing, return logs, and fine records.
18. **`HostelRooms`**: Residence block allocations & occupancy counts.
19. **`TransportRoutes`**: Campus bus routes, drivers, and GPS telemetry.
20. **`Complaints`**: Student/staff grievance tickets & status timelines.
21. **`Notifications`**: Real-time push alerts & unread states.
22. **`Events`**: Campus workshops, hackathons, and registrations.
23. **`Clubs`**: Campus societies, members, and achievements.
24. **`AIChats`**: AI copilot prompts, responses, and tool history.
25. **`AuditLogs`**: Administrative security & system action logs.
26. **`Settings`**: Platform global configuration tokens.
27. **`ActivityLogs`**: Student profile activity timeline events.
