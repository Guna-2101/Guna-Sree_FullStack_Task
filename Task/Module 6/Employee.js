// Create Database
use company

// Create Collection
db.createCollection("employees")

// Insert Employee Details
db.employees.insertMany([
    {
        name: "Abisha",
        age: 22,
        department: "IT",
        salary: 25000
    },
    {
        name: "Arun",
        age: 25,
        department: "HR",
        salary: 30000
    },
    {
        name: "Priya",
        age: 23,
        department: "Developer",
        salary: 35000
    }
])

// Display All Employees
db.employees.find()

// Find One Employee
db.employees.findOne({ name: "Abisha" })

// Update Employee
db.employees.updateOne(
    { name: "Abisha" },
    { $set: { salary: 40000 } }
)

// Delete Employee
db.employees.deleteOne({ name: "Arun" })