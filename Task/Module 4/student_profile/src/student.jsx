function Student({ name, rollNo, course, college }) {
  return (
    <div className="card">
      <h2>Student Profile</h2>
      <hr />

      <p>
        <strong>Name:</strong> {name}
      </p>

      <p>
        <strong>Roll No:</strong> {rollNo}
      </p>

      <p>
        <strong>Course:</strong> {course}
      </p>

      <p>
        <strong>College:</strong> {college}
      </p>

      <hr />
    </div>
  );
}

export default Student;