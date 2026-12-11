import StudentCard from "./StudentCard";

function StudentList({ students, onDelete }) {
  if (students.length === 0) {
    return <p>No students yet.</p>;
  }

  return (
    <div className="list">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default StudentList;