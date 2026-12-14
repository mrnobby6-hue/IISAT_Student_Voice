// 1) Paste your Firebase settings here (see SETUP-GUIDE.md, step 1)
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};

// 2) Gmail address(es) allowed to open the admin dashboard (also put them in firestore.rules)
export const ADMIN_EMAILS = ["your-admin@gmail.com"];

// 3) Change these to match IISAT
export const DEPARTMENTS = ["Computer Science","Software Engineering","Information Technology","Business Administration","Arts & Design","English","Other"];
export const SEMESTERS = ["1","2","3","4","5","6","7","8"];

// Issue categories and the recommended way to resolve each one
export const ISSUES = {
  "Teaching & Classes": "Review the course plan with the HOD, collect mid-semester teacher feedback and arrange extra classes for difficult topics.",
  "Exams & Results": "Publish the date sheet and marking criteria early, set a result deadline and open a re-checking request window.",
  "Fees & Scholarships": "Share a clear fee schedule, offer instalments and announce scholarship criteria and deadlines.",
  "Computer Labs": "Audit every PC, repair or replace faulty systems, install required software and post lab timings.",
  "Wi-Fi & Internet": "Test signal in each block, add access points in weak areas and name an IT contact for complaints.",
  "Library": "Add the requested books and e-resources, extend opening hours and create a quiet study area.",
  "Classrooms & Facilities": "Inspect fans, lights, furniture and projectors monthly and keep a repair log with deadlines.",
  "Cleanliness & Water": "Set a cleaning checklist for washrooms and classrooms and test and service water filters regularly.",
  "Canteen & Food": "Check hygiene regularly, display a price list and add affordable options.",
  "Transport": "Survey routes and timings, adjust stops and share the bus schedule with students.",
  "Administration": "Set response times for applications and documents and provide a single help desk.",
  "Safety & Harassment": "Refer privately and urgently to the harassment/discipline committee, protect the student's identity and follow up.",
  "Other": "Forward to the relevant office, assign one responsible person and reply to the student within 7 working days."
};
