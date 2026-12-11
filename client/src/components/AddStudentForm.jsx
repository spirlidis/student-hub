import { useState } from "react";

function AddStudentForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", age: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.name.trim() === "" || form.age === "") {
      return;
    }

    onAdd({ name: form.name.trim(), age: Number(form.age) });
    setForm({ name: "", age: "" });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="age"
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />
      <button type="submit">Add student</button>
    </form>
  );
}

export default AddStudentForm;