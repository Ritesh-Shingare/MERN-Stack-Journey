# 🚀 MERN Stack Journey

Welcome to my **MERN Stack Journey** — a structured learning and practice repository where I am building my skills step by step toward becoming a **Full-Stack/MERN Developer**.

This repository contains my daily learning, coding exercises, revisions, and small practice projects.

> 📌 This is a **learning & practice repository**, not my professional portfolio.

---

## 🎯 My Goal

My goal is to become a job-ready **MERN Stack Developer** by building strong fundamentals and gradually progressing toward real-world full-stack applications.

### Learning Path

HTML
↓
CSS
↓
JavaScript
↓
React
↓
APIs
↓
Node.js
↓
Express.js
↓
MongoDB
↓
Mongoose
↓
Authentication
↓
Full-Stack MERN Projects

---

# 📚 Technologies & Tools

### Frontend
- HTML5
- CSS3
- JavaScript
- React.js

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Tools
- Git
- GitHub
- VS Code
- npm
- Chrome DevTools

---

# 📈 Learning Progress

| Stage | Technology / Topic | Status |
|---|---|---|
| 1 | HTML5 | ✅ Completed / Practicing |
| 2 | CSS3 | ✅ Completed / Practicing |
| 3 | JavaScript Fundamentals | ✅ Completed |
| 4 | Advanced JavaScript | 🔄 In Progress |
| 5 | React.js | ⏳ Upcoming |
| 6 | APIs | ⏳ Upcoming |
| 7 | Node.js | ⏳ Upcoming |
| 8 | Express.js | ⏳ Upcoming |
| 9 | MongoDB | ⏳ Upcoming |
| 10 | Mongoose | ⏳ Upcoming |
| 11 | Authentication | ⏳ Upcoming |
| 12 | MERN Projects | ⏳ Upcoming |

---

# 🟨 JavaScript Learning Progress

## ✅ Day 1 — Functions & Scope

### Topics Covered

- Function declarations
- Function expressions
- Arrow functions
- Parameters & arguments
- Return values
- Global scope
- Function scope
- Block scope
- `let`
- `var`
- Shadowing
- Hoisting
- Temporal Dead Zone

### Practice

- Function creation
- Scope examples
- Hoisting examples
- Scope-based output prediction

---

## ✅ Day 2 — Objects, Destructuring & Spread/Rest

### Topics Covered

- JavaScript objects
- Object properties
- Nested objects
- Dot notation
- Bracket notation
- Object methods
- `this`
- Object destructuring
- Renaming destructured properties
- Spread operator
- Rest parameters

### Practice

- Student objects
- Object extraction
- Updating objects using spread
- Calculating totals using rest parameters

---

## ✅ Day 3 — Array Methods & Revision

### Topics Covered

- `map()`
- `filter()`
- `find()`
- `reduce()`
- Method chaining
- Array/object combinations
- Calculating totals
- Calculating averages
- Finding top students

### Revision

Created a combined JavaScript revision file containing practical exercises using:

- Functions
- Objects
- Destructuring
- Spread
- Rest
- `map()`
- `filter()`
- `find()`
- `reduce()`

---

## ✅ Day 4 — Advanced Array Methods

### Topics Covered

- `findIndex()`
- `some()`
- `every()`
- `includes()`
- `find()`
- `reduce()`
- Method chaining
- Conditional filtering
- Practical data processing

### Practice

Worked with student data to:

- Find indexes
- Check whether students exist
- Check conditions
- Find active students
- Calculate scores
- Find top students
- Filter students by course and score

---

## ✅ Day 5 — Optional Chaining & Nullish Coalescing

### Topics Covered

- Optional chaining `?.`
- Nested optional chaining
- Handling missing objects
- Nullish coalescing `??`
- Combining `?.` and `??`
- API-style data
- Optional chaining with arrays
- Deep nested API responses

### Practice

Worked with API-like objects and safely accessed:

- User names
- User profiles
- Locations
- Skills
- Nested properties
- Missing properties
- Array elements

### Example

```js
console.log("Name:", response.data?.user?.name);

console.log(
  "Third Skill:",
  response.data?.user?.skills?.[2] ?? "No skill available"
);