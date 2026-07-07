# 🏥 Hospital Patient Registration System

A full-stack **Hospital Patient Registration System** built with **React (Vite)**, **Express.js**, and **SQLite (better-sqlite3)**. The application allows hospital staff to register patients, manage patient records, search patients, and monitor admission status through a clean and responsive interface.

---

## 📌 Features

### Patient Management

* Register new patients
* View all patient records
* Edit patient details
* Delete patient records
* Automatic input validation

### Patient Listing

* View all registered patients
* Pagination support
* Search patients by name
* Filter patients by admission status
* Sort patients by latest registration

### Hospital Dashboard

* Total registered patients
* Total admitted patients
* Total discharged patients
* Latest patient registrations
* Friendly message when no patient records are available

### Backend API

* RESTful API using Express.js
* SQLite database with automatic table creation
* JSON responses
* CORS enabled for frontend communication

---

# 🛠 Tech Stack

## Frontend

* React
* Vite
* CSS3

## Backend

* Node.js
* Express.js
* better-sqlite3
* CORS

## Database

* SQLite

---

# 📂 Project Structure

```
project-folder/
│
├── backend/
│   ├── index.js
│   ├── package.json
│   └── data.db
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
│
└── package.json
```

---

# 🗄 Database Schema

The application automatically creates a **patients** table.

| Column | Type | Description |
|---------|------|-------------|
| id | INTEGER | Primary Key |
| fullName | TEXT | Patient Full Name |
| age | INTEGER | Patient Age |
| gender | TEXT | Male/Female/Other |
| phone | TEXT | Contact Number |
| disease | TEXT | Disease/Diagnosis |
| doctor | TEXT | Assigned Doctor |
| admissionDate | TEXT | Admission Date |
| status | TEXT | Admitted/Discharged |
| created_at | TEXT | Registration Timestamp |

---

# 📡 REST API Endpoints

## Register Patient

**POST**

```
/patients
```

Request Body

```json
{
  "fullName": "Rahul Sharma",
  "age": 30,
  "gender": "Male",
  "phone": "9876543210",
  "disease": "Fever",
  "doctor": "Dr. Mehta",
  "admissionDate": "2026-07-07",
  "status": "Admitted"
}
```

---

## Get All Patients

**GET**

```
/patients
```

Optional Query Parameters

```
?page=1
&limit=10
&status=Admitted
&name=Rahul
```

---

## Get Single Patient

**GET**

```
/patients/:id
```

---

## Update Patient

**PUT**

```
/patients/:id
```

---

## Delete Patient

**DELETE**

```
/patients/:id
```

---

## Search Patients

**GET**

```
/patients/search?name=Rahul
```

---

# 🚀 Getting Started

## 1. Start the Backend

Open a terminal inside the **backend** folder.

```bash
node index.js
```

The server will start on:

```
http://localhost:5000
```

---

## 2. Start the Frontend

Open another terminal inside the **frontend** folder.

```bash
npm run dev
```

Vite will start the development server.

---

# 🎨 User Interface

The application contains three main sections:

### Register Patient

* Full Name
* Age
* Gender
* Phone Number
* Disease
* Assigned Doctor
* Admission Date
* Admission Status

### Hospital Dashboard

* Total Patients
* Admitted Patients
* Discharged Patients

### Patient Records

* Search by Name
* Filter by Status
* Patient List
* Edit Button
* Delete Button
* Pagination

---

# ✅ Validation Rules

* Full Name is required.
* Age must be greater than zero.
* Gender is required.
* Phone number is required.
* Disease is required.
* Doctor name is required.
* Admission Date is required.
* Status is required.

---

# 📱 Responsive Design

The application is optimized for:

* Desktop
* Laptop
* Tablet
* Mobile devices

---

# 📈 Future Enhancements

Possible improvements include:

* Patient discharge summary
* Doctor management
* Appointment scheduling
* Billing and payment module
* Medical history
* Prescription management
* Lab reports
* PDF patient reports
* Dark mode
* User authentication
* Admin dashboard

---

# 👨‍💻 Author

Developed as a Full-Stack Hospital Patient Registration System using **React**, **Express.js**, and **SQLite**.

---

# 📄 License

This project is intended for educational and learning purposes.
