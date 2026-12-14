
const express = require('express');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Sample student data
let students = [
    { id: 1, name: "Guna", department: "ECE" },
    { id: 2, name: "Priya", department: "CSE" }
];

// 1. GET - Retrieve all students
app.get('/students', (req, res) => {
    res.json(students);
});

// 2. POST - Add a new student
app.post('/students', (req, res) => {
    const newStudent = req.body;

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// 3. PUT - Update student details
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (student) {
        student.name = req.body.name;
        student.department = req.body.department;

        res.json({
            message: "Student updated successfully",
            student: student
        });
    } else {
        res.status(404).json({ message: "Student not found" });
    }
});

// 4. DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index !== -1) {
        students.splice(index, 1);

        res.json({ message: "Student deleted successfully" });
    } else {
        res.status(404).json({ message: "Student not found" });
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
