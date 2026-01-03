import React, { useState, useMemo } from "react";

const PAGE_SIZE = 5;

const getDivision = (percentage) => {
  if (percentage >= 75) return "Distinction";
  if (percentage >= 60) return "First Class";
  if (percentage >= 50) return "Second Class";
  return "Third Class";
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
      setForm({ ...form, name: value });
    }
  };

  const handleMarksChange = (index, value) => {
    if (/^\d*$/.test(value) && Number(value) <= 100) {
      const newMarks = [...form.marks];
      newMarks[index] = value;
      setForm({ ...form, marks: newMarks });
    }
  };

  const calculatePercentage = (marks) => {
    const total = marks.reduce((sum, m) => sum + Number(m || 0), 0);
    return (total / (marks.length * 100)) * 100;
  };

  const handleSubmit = () => {
    if (!form.name || form.marks.some((m) => m === "")) {
      alert("Fill all fields");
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
    <div style={{ 
      minHeight: "100vh", 
      backgroundColor: "#f0f8ff", 
      padding: "20px", 
      fontFamily: "Arial, sans-serif" 
    }}>
      
      {/* Header*/}
      <div style={{ 
        backgroundColor: "#4169e1",
        color: "white",
        textAlign: "center",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "25px"
      }}>
        <h1 style={{ margin: 0, fontSize: "clamp(24px, 5vw, 32px)" }}>
          Student Record System
        </h1>
        <p style={{ margin: "10px 0 0 0", fontSize: "clamp(14px, 3vw, 16px)", opacity: 0.9 }}>
          Manage student marks and results
        </p>
      </div>

      {/* Main Container*/}
      <div style={{ 
        display: "flex", 
        flexDirection: "row", // made for desktop
        flexWrap: "wrap", // made for mobile
        gap: "25px" 
      }}>
        
        {/* Form Section - Responsive width */}
        <div style={{ 
          flex: "1 1 300px",
          backgroundColor: "white", 
          padding: "25px", 
          borderRadius: "10px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          minWidth: "300px"
        }}>
          <h3 style={{ 
            marginTop: 0, 
            color: "#4169e1", 
            paddingBottom: "10px",
            borderBottom: "2px solid #4169e1",
            fontSize: "clamp(18px, 4vw, 22px)"
          }}>
            Enter Student Record
          </h3>

          {/* Name Input */}

          <div style={{ marginBottom: "20px" }}>
            <div style={{ 
              fontWeight: "bold",
              marginBottom: "8px", 
              color: "#333",
              fontSize: "clamp(14px, 3vw, 16px)"
            }}>
              Student Name
            </div>
            <input
              placeholder="Enter student name"
              value={form.name}
              onChange={handleNameChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #ddd",
                borderRadius: "6px",
                fontSize: "16px",
                boxSizing: "border-box"
              }}
            />
            <small style={{ 
              display: "block", 
              marginTop: "5px", 
              color: "#666",
              fontSize: "12px"
            }}>
              Only letters and spaces allowed
            </small>
          </div>

          {/* Marks Inputs - Responsive Grid */}
          <div style={{ marginBottom: "25px" }}>
            <div style={{ 
              fontWeight: "bold",
              marginBottom: "15px", 
              color: "#333",
              fontSize: "clamp(14px, 3vw, 16px)"
            }}>
              Subject Marks (0-100)
            </div>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", 
              gap: "12px" 
            }}>
              {form.marks.map((m, i) => (
                <div key={i}>
                  <div style={{ 
                    marginBottom: "5px", 
                    fontSize: "14px",
                    color: "#555"
                  }}>
                    Subject {i + 1}
                  </div>
                  <input
                    placeholder={`Marks`}
                    value={m}
                    onChange={(e) => handleMarksChange(i, e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "2px solid #ddd",
                      borderRadius: "6px",
                      fontSize: "16px",
                      textAlign: "center"
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={handleSubmit}
            style={{
              width: "100%",
              padding: "14px",
              backgroundColor: editMode ? "#ff9800" : "#4169e1",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {editMode ? "Update Student" : "Save Student"}
          </button>
        </div>

        {/* Table Section - Responsive width */}
        <div style={{ 
          flex: "2 1 600px", // Grow, shrink, min-width 600px
          backgroundColor: "white", 
          padding: "25px", 
          borderRadius: "10px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          minWidth: "300px"
        }}>
          <div style={{ 
            display: "flex", 
            flexDirection: "column", // Stack on mobile
            gap: "15px",
            marginBottom: "25px"
          }}>
            <h3 style={{ 
              margin: 0, 
              color: "#4169e1", 
              paddingBottom: "10px",
              borderBottom: "2px solid #4169e1",
              fontSize: "clamp(18px, 4vw, 22px)"
            }}>
              Student Records
            </h3>
            
            {/* Search and Filter - Stack on mobile, row on desktop */}
            <div style={{ 
              display: "flex", 
              flexDirection: "row", 
              flexWrap: "wrap",
              gap: "15px"
            }}>
              <input
                placeholder="Search by name"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                style={{
                  flex: "1",
                  minWidth: "200px",
                  padding: "10px 15px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "14px"
                }}
              />

              <select
                value={filterDivision}
                onChange={(e) => setFilterDivision(e.target.value)}
                style={{
                  flex: "1",
                  minWidth: "180px",
                  padding: "10px 15px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "14px",
                  backgroundColor: "white"
                }}
              >
                <option value="All">All Divisions</option>
                <option value="Distinction">Distinction</option>
                <option value="First Class">First Class</option>
                <option value="Second Class">Second Class</option>
                <option value="Third Class">Third Class</option>
              </select>
            </div>
          </div>

          {/* Table Container with horizontal scroll on mobile */}
          <div style={{ 
            overflowX: "auto", 
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #eee"
          }}>
            <table style={{ 
              width: "100%", 
              borderCollapse: "collapse",
              minWidth: "700px" //this is  Minimum width before scrolling
            }}>
              <thead>
                <tr style={{ 
                  backgroundColor: "#4169e1", 
                  color: "white" 
                }}>
                  <th style={{ 
                    padding: "15px", 
                    textAlign: "left", 
                    fontWeight: "bold",
                    border: "1px solid #3159c7"
                  }}>
                    Name
                  </th>
                  <th style={{ 
                    padding: "15px", 
                    textAlign: "left", 
                    fontWeight: "bold",
                    border: "1px solid #3159c7"
                  }}>
                    Marks
                  </th>
                  <th style={{ 
                    padding: "15px", 
                    textAlign: "left", 
                    fontWeight: "bold",
                    border: "1px solid #3159c7"
                  }}>
                    Percentage
                  </th>
                  <th style={{ 
                    padding: "15px", 
                    textAlign: "left", 
                    fontWeight: "bold",
                    border: "1px solid #3159c7"
                  }}>
                    Division
                  </th>
                  <th style={{ 
                    padding: "15px", 
                    textAlign: "left", 
                    fontWeight: "bold",
                    border: "1px solid #3159c7"
                  }}>
                    Edit
                  </th>
                  <th style={{ 
                    padding: "15px", 
                    textAlign: "left", 
                    fontWeight: "bold",
                    border: "1px solid #3159c7"
                  }}>
                    Delete
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.length > 0 ? paginatedData.map((s) => (
                  <tr key={s.id} style={{ 
                    borderBottom: "1px solid #eee"
                  }}>
                    <td style={{ 
                      padding: "15px", 
                      border: "1px solid #eee",
                      fontWeight: "bold",
                      color: "#333"
                    }}>
                      {s.name}
                    </td>
                    <td style={{ 
                      padding: "15px", 
                      border: "1px solid #eee",
                      color: "#555"
                    }}>
                      <div style={{ 
                        display: "flex", 
                        flexWrap: "wrap", 
                        gap: "8px" 
                      }}>
                        {s.marks.map((mark, idx) => (
                          <span key={idx} style={{
                            backgroundColor: "#e3f2fd",
                            padding: "5px 10px",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: "bold"
                          }}>
                            {mark}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ 
                      padding: "15px", 
                      border: "1px solid #eee",
                      fontWeight: "bold",
                      color: s.percentage >= 75 ? "#28a745" : 
                            s.percentage >= 50 ? "#ff9800" : "#dc3545"
                    }}>
                      {s.percentage.toFixed(2)}%
                    </td>
                    <td style={{ 
                      padding: "15px", 
                      border: "1px solid #eee"
                    }}>
                      <span style={{
                        padding: "6px 12px",
                        borderRadius: "4px",
                        fontSize: "13px",
                        fontWeight: "bold",
                        backgroundColor: s.division === "Distinction" ? "#d4edda" :
                                      s.division === "First Class" ? "#d1ecf1" :
                                      s.division === "Second Class" ? "#fff3cd" : "#f8d7da",
                        color: s.division === "Distinction" ? "#155724" :
                              s.division === "First Class" ? "#0c5460" :
                              s.division === "Second Class" ? "#856404" : "#721c24",
                        display: "inline-block"
                      }}>
                        {s.division}
                      </span>
                    </td>
                    <td style={{ 
                      padding: "15px", 
                      border: "1px solid #eee"
                    }}>
                      <button 
                        onClick={() => handleEdit(s)}
                        style={{
                          padding: "8px 16px",
                          backgroundColor: "#ff9800",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "14px",
                          fontWeight: "bold"
                        }}
                      >
                        Edit
                      </button>
                    </td>
                    <td style={{ 
                      padding: "15px", 
                      border: "1px solid #eee"
                    }}>
                      <button 
                        onClick={() => handleDelete(s.id)}
                        style={{
                          padding: "8px 16px",
                          backgroundColor: "#dc3545",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "14px",
                          fontWeight: "bold"
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="6" style={{ 
                      padding: "40px", 
                      textAlign: "center", 
                      color: "#6c757d",
                      border: "1px solid #eee"
                    }}>
                      <div style={{ fontSize: "16px" }}>
                        No student records found.
                        {students.length === 0 
                          ? " Add your first student using the form!" 
                          : " Try changing your search or filter."}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}

          {totalPages > 0 && (
            <>
              <div style={{ 
                display: "flex", 
                justifyContent: "center", 
                alignItems: "center", 
                gap: "10px",
                marginBottom: "10px",
                flexWrap: "wrap"
              }}>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setPage(i + 1)}
                    style={{
                      padding: "10px 15px",
                      border: "2px solid",
                      borderColor: page === i + 1 ? "#4169e1" : "#ddd",
                      backgroundColor: page === i + 1 ? "#4169e1" : "white",
                      color: page === i + 1 ? "white" : "#333",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontWeight: "bold",
                      minWidth: "40px"
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              
              <div style={{ 
                textAlign: "center", 
                color: "#6c757d", 
                fontSize: "14px",
                padding: "10px",
                backgroundColor: "#f8f9fa",
                borderRadius: "6px"
              }}>
                Page {page} of {totalPages} • Showing {paginatedData.length} students
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentRecordApp;