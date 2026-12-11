import { useState } from "react";
import Layout from "./components/Layout";
import Header from "./components/Header";
import StatsBar from "./components/StatsBar";
import AddStudentForm from "./components/AddStudentForm";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Anna", age: 21, enrolled: true, grade: 92 },
  { id: 2, name: "John", age: 22, enrolled: true, grade: 45 },
  { id: 3, name: "Maria", age: 19, enrolled: false, grade: 78 },
  { id: 4, name: "Sara", age: 20, enrolled: true, grade: 88 },
  { id: 5, name: "Theodoros", age: 22, enrolled: true, grade: 85 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const enrolledCount = students.filter((s) => s.enrolled).length;

  function handleDelete(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  function handleAdd(data) {
    const newStudent = { id: Date.now(), enrolled: false, grade: 0, ...data };
    setStudents((prev) => [...prev, newStudent]);
  }

  return (
    <Layout>
      <Header title="Student Hub" subtitle={`${students.length} students`} />
      <StatsBar total={students.length} enrolled={enrolledCount} />
      <AddStudentForm onAdd={handleAdd} />
      <StudentList students={students} onDelete={handleDelete} />
      <Footer />
    </Layout>
  );
}

export default App;