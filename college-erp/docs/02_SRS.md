# Software Requirements Specification (SRS)

## 1. Functional Requirements (FR)

### FR-001: Authentication & Security
- **FR-001.1**: The system shall support user registration with password strength indicators and OTP verification.
- **FR-001.2**: The system shall authenticate users using JWT Access Tokens (15m expiration) and Refresh Tokens (7d expiration).
- **FR-001.3**: The system shall enforce Role-Based Access Control (RBAC) across 11 distinct user roles.

### FR-002: Attendance Management
- **FR-002.1**: Faculty shall log daily attendance per course and subject session.
- **FR-002.2**: The system shall calculate student attendance percentages automatically.
- **FR-002.3**: The system shall predict attendance drop risk and send low-attendance warning notifications when attendance falls below 75%.

### FR-003: Academics & Examination
- **FR-003.1**: The system shall calculate SGPA and CGPA metrics based on course credit weightings.
- **FR-003.2**: Students shall view examination hall tickets, seat assignments, and downloadable digital marksheets.

### FR-004: Fees & Finance
- **FR-004.1**: Students and parents shall view fee breakdowns and pay via simulated UPI, NetBanking, and Credit Cards.
- **FR-004.2**: The system shall generate digital tax-compliant PDF payment receipts immediately upon transaction completion.

### FR-005: Corporate Placements
- **FR-005.1**: Placement Officers shall post upcoming recruitment drives with eligibility criteria and CTC details.
- **FR-005.2**: The system shall evaluate student resumes against job descriptions using an AI ATS scanner simulation.

---

## 2. Non-Functional Requirements (NFR)

### NFR-001: Performance
- Dashboard initial page load time shall be under 2 seconds.
- Standard CRUD API response times shall be under 300ms.
- The platform shall support up to 5,000 concurrent user sessions.

### NFR-002: Accessibility
- The UI shall comply with WCAG 2.1 AA guidelines.
- The interface shall support full keyboard navigation (`Tab`, `Enter`, `ESC`, `Ctrl + K`).

### NFR-003: Reliability & Caching
- The system shall implement client-side LocalStorage and Cache API fallback when offline.
- API requests shall automatically retry up to 3 times on transient network failures.
