import React, { useState, useMemo } from "react";

const PAGE_SIZE = 5;

const getDivision = (percentage) => {
  if (percentage >= 75) return "Distinction";
  if (percentage >= 60) return "First Class";
  if (percentage >= 50) return "Second Class";
  return "Third class";
};

const StudentRecordApp = () => {
  const initialForm = {
    id: null,
    name: "",
    marks: ["", "", "", "", ""],
  };

  const [form, setForm] = useState(initialForm);
  const [students, setStudents] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [page, setPage] = useState(1);
  const [searchName, setSearchName] = useState("");
  const [filterDivision, setFilterDivision] = useState("All");

  const handleNameChange = (e) => {
    const value = e.target.value;
    if (/^[a-zA-Z ]*$/.test(value)) {
      setForm({ ...form, name: value })
    }
   
  };

  const handleMarksChange = (index, value) => {
    if (/^\d*$/.test(value) && Number(value) <= 100) {
      const newMarks = [...form.marks]
      newMarks[index] = value
      setForm({ ...form, marks: newMarks })
    }
  };

  const calculatePercentage = (marks) => {
    const total = marks.reduce((sum, m) => sum + Number(m || 0), 0)
    return (total / (marks.length * 100)) * 100
  };

  const handleSubmit = () => {
    if (!form.name || form.marks.some((m) => m === "")) {
      alert("Fill all fields")
      return;
    }

    const percentage = calculatePercentage(form.marks);
    const division = getDivision(percentage);

    if (editMode) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === form.id ? { ...s, ...form, percentage, division } : s
        )
      );
    } else {
      setStudents((prev) => [
        ...prev,
        { ...form, id: Date.now(), percentage, division },
      ]);
    }

    setForm(initialForm);
    setEditMode(false);
  };

  const handleEdit = (student) => {
    setForm({
      id: student.id,
      name: student.name,
      marks: student.marks,
    });
    setEditMode(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Do you want to delete this record?")) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const filteredStudents = useMemo(() => {
    return students
      .filter((s) =>
        s.name.toLowerCase().includes(searchName.toLowerCase())
      )
      .filter(
        (s) => filterDivision === "All" || s.division === filterDivision
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [students, searchName, filterDivision]);

  const totalPages = Math.ceil(filteredStudents.length / PAGE_SIZE);

  const paginatedData = filteredStudents.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <div style={{ display: "flex", gap: 20, padding: 20 }}>
        
      {/* Form */}
      <div style={{ width: "30%" }}>
        <h3>Enter Student Record</h3>


    {/* input for Name  */}
        <input
          placeholder="Student Name"
          value={form.name}
          onChange={handleNameChange}
        />


     {/* input for marks */}
        {form.marks.map((m, i) => (
          <input
            key={i}
            placeholder={`Marks ${i + 1}`}
            value={m}
            onChange={(e) => handleMarksChange(i, e.target.value)}
          />
        ))}

        <button onClick={handleSubmit}>
          {editMode ? "Update" : "Save"}
        </button>
      </div>

      {/* Table */}
      <div style={{ width: "70%" }}>
        <h3>Student Records</h3>

        <input
          placeholder="Sort / Search by Name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />

        <select
          value={filterDivision}
          onChange={(e) => setFilterDivision(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Distinction">Distinction</option>
          <option value="First Class">First Class</option>
          <option value="Second Class">Second Class</option>
          <option value="Third Class">Third Class</option>

          
        </select>

        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Name</th>
              <th>Marks</th>
              <th>Percentage</th>
              <th>Division</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.marks.join(", ")}</td>
                <td>{s.percentage.toFixed(2)}%</td>
                <td>{s.division}</td>
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                </td>
                <td>
                  <button onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={{ marginTop: 15 }}>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)}>
              {i + 1}
            </button>
          ))}  
        </div>
      </div>
    </div>
  );
};

export default StudentRecordApp;
