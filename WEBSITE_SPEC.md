# WEBSITE_SPEC.md - Academy (Private Education Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Academy is an online learning platform with encrypted grades and progress. Teachers can analyze performance without accessing personal student data.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Academy" (click → home)
- Navigation:
  - "Courses" (click → /courses)
  - "My Courses" (click → /my-courses)
  - "Grades" (click → /grades)
  - "Dashboard" (click → /dashboard)
- Role selector: "Student" / "Teacher" / "Admin"
- "Connect Wallet" button

**Hero:**
- Title: "Private Learning Platform"
- Subtitle: "Learn and teach with encrypted grades and progress"
- Button "Browse Courses" (click → /courses)

**Features:**
- "Encrypted Grades" - grades stay private
- "Private Progress" - progress tracking encrypted
- "Confidential Analysis" - teachers analyze without seeing individual data
- "Student Privacy" - students control their data

### Page "Courses" (/courses)

**Course List:**
- Cards for each course:
  - Course Name
  - Instructor
  - Description
  - Duration
  - Enrollment Status
  - Average Grade (encrypted, shown as "***")
  - Button "Enroll" (if student)
  - Button "View Course" (if enrolled)
  - Button "Manage" (if teacher/instructor)

**Filters:**
- By Category
- By Instructor
- By Enrollment Status
- Search bar

### Page "My Courses" (/my-courses)

**Tabs:**
- "Enrolled" (courses you're taking)
- "Teaching" (courses you teach, if teacher)
- "Completed" (completed courses)

**Tab "Enrolled":**
- List of enrolled courses
- Progress indicator (encrypted percentage)
- Current grade (encrypted, button "Decrypt")
- Button "View Course"
- Button "Submit Assignment"

**Tab "Teaching":**
- List of courses you teach
- Student count
- Average performance (encrypted aggregate)
- Button "View Analytics"
- Button "Grade Assignments"

### Page "Course Details" (/course/[courseId])

**Course Info:**
- Course name, description
- Instructor info
- Syllabus
- Assignments list

**For Students:**
- Assignment submission form
- Progress tracker (encrypted)
- Grade display (encrypted, button "Decrypt")
- Button "Submit Assignment"

**For Teachers:**
- Student list (without grades visible)
- Assignment grading interface
- Analytics dashboard (aggregate data only)
- Button "Add Assignment"
- Button "View Class Statistics"

### Page "Grades" (/grades)

**Student View:**
- Table of all grades:
  - Columns: Course, Assignment, Grade (encrypted, button "Decrypt"), Date, Status
  - Button "Decrypt All" - decrypt all grades (requires confirmation)
  - Filters: by course, by date

**Teacher View:**
- Class statistics (aggregate, encrypted)
- Grade distribution (chart, encrypted)
- Button "Add Grade" - add encrypted grade for student
- Button "View Analytics" - view class performance (aggregate only)

### Page "Dashboard" (/dashboard)

**Student Dashboard:**
- Overall progress (encrypted percentage)
- Recent grades (encrypted)
- Upcoming assignments
- Course recommendations

**Teacher Dashboard:**
- Teaching courses count
- Total students
- Class average performance (encrypted aggregate)
- Pending assignments to grade
- Analytics charts (aggregate data)

## Common UI Elements

### Modals

**Modal "Submit Assignment":**
- Assignment details
- File upload
- Text submission field
- Button "Submit"
- Button "Cancel"

**Modal "Grade Assignment":**
- Student info (without personal data)
- Assignment submission
- Grade input (will be encrypted)
- Comments field
- Button "Encrypt & Submit Grade"
- Button "Cancel"

**Modal "Decrypt Grade":**
- Warning: "Decrypting will reveal your grade. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Assignment submitted" (green)
- "Grade received" (info)
- "Course enrolled" (green)
- "New assignment posted" (blue)

### Loading

- "Encrypting grade..."
- "Submitting assignment..."
- "Calculating progress..."
- "Decrypting grade..."

## Navigation

- `/` - Home
- `/courses` - Browse courses
- `/my-courses` - My courses
- `/course/[id]` - Course details
- `/grades` - Grades
- `/dashboard` - Dashboard

## Design

- Clean, educational design
- Blue/green color scheme
- Clear typography
- Encrypted data as "***" or lock icon
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for grade encryption
- Display encrypted grades as "***"
- Role-based access control
- File upload for assignments
- Decryption on student request
- Aggregate analytics for teachers

