import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseFormModal from "../components/CourseFormModal";
import "../styles/Admin.css";

function Admin() {
  const [stats, setStats] = useState(null);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [regsByCourse, setRegsByCourse] = useState({});
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  const branches = [
    "All", "Computer Science", "Mathematics", "Electrical",
    "Chemical", "Mechanical", "Aerospace", "Civil",
  ];

  const fetchAll = async () => {
    try {
      const [statsRes, coursesRes] = await Promise.all([
        api.get("admin/stats/"),
        api.get("courses/", {
          params: {
            ...(search && { search }),
            ...(branch !== "All" && { branch }),
          },
        }),
      ]);
      setStats(statsRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const delay = setTimeout(fetchAll, 300);
    return () => clearTimeout(delay);
  }, [search, branch]);

  const toggleExpand = async (courseId) => {
    if (expanded === courseId) {
      setExpanded(null);
      return;
    }
    setExpanded(courseId);
    if (!regsByCourse[courseId]) {
      try {
        const res = await api.get(`registrations/?course=${courseId}`);
        setRegsByCourse({ ...regsByCourse, [courseId]: res.data });
      } catch (err) {
        console.error(err);
      }
    }
  };

  const updateStatus = async (regId, newStatus, courseId) => {
    try {
      await api.patch(`registrations/${regId}/`, { status: newStatus });
      const res = await api.get(`registrations/?course=${courseId}`);
      setRegsByCourse({ ...regsByCourse, [courseId]: res.data });
      fetchAll();
    } catch (err) {
      alert("Failed to update");
    }
  };

  const handleDelete = async (courseId) => {
    if (!confirm("Delete this course? This cannot be undone.")) return;
    try {
      await api.delete(`courses/${courseId}/delete/`);
      fetchAll();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setShowFormModal(true);
  };

  const handleAdd = () => {
    setEditingCourse(null);
    setShowFormModal(true);
  };

  const handleSaveCourse = async (data) => {
    try {
      if (editingCourse) {
        await api.patch(`courses/${editingCourse.id}/edit/`, data);
      } else {
        await api.post("courses/add/", data);
      }
      setShowFormModal(false);
      fetchAll();
    } catch (err) {
      alert("Failed to save course");
    }
  };

  const getCapClass = (course) => {
    const ratio = course.enrolled_count / course.seat_limit;
    if (ratio >= 0.9) return "cap-high";
    if (ratio >= 0.5) return "cap-mid";
    return "";
  };

  return (
    <div className="page-wrap">
      <Navbar />
      <main className="main page-fade">
        <div className="welcome">
          <div className="greeting">Administration</div>
          <h1 className="serif">Admin <em>Panel</em></h1>
          <p>Manage courses, capacity, and student registrations.</p>
        </div>

        {stats && (
          <div className="stats-bar">
            <div className="stat">
              <div className="stat-label">Total Courses</div>
              <div className="stat-val serif">{stats.total_courses}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Registrations</div>
              <div className="stat-val serif">{stats.total_registrations}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Pending</div>
              <div className="stat-val serif pending">{stats.pending}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Accepted</div>
              <div className="stat-val serif accepted">{stats.accepted}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Rejected</div>
              <div className="stat-val serif rejected">{stats.rejected}</div>
            </div>
          </div>
        )}

        <div className="toolbar">
          <div className="search">
            <span className="icon">🔍</span>
            <input
              type="text"
              placeholder="Search by course code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select value={branch} onChange={(e) => setBranch(e.target.value)}>
            {branches.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <button className="btn primary" onClick={handleAdd}>
            + Add New Course
          </button>
        </div>

        <div className="admin-rows">
          {courses.map((course) => (
            <div className="admin-row-wrap" key={course.id}>
              <div
                className={`admin-row ${getCapClass(course)}`}
                onClick={() => toggleExpand(course.id)}
              >
                <div className="cap-bar"></div>
                <span className="code mono">{course.code}</span>
                <div className="title-block">
                  <div className="title">{course.title}</div>
                  <div className="sub">
                    <span>{course.branch}</span>
                    <span className="dot">·</span>
                    <span>{course.instructor}</span>
                    <span className="dot">·</span>
                    <span>{course.schedule}</span>
                  </div>
                </div>
                <div className="seats-info mono">
                  {course.enrolled_count}/{course.seat_limit}
                </div>
                <span className={`pending-badge mono ${course.pending_count === 0 ? "zero" : ""}`}>
                  {course.pending_count} pending
                </span>
                <div className="row-actions" onClick={(e) => e.stopPropagation()}>
                  <button className="icon-btn" onClick={() => handleEdit(course)} title="Edit">
                    ✏️
                  </button>
                  <button className="icon-btn danger" onClick={() => handleDelete(course.id)} title="Delete">
                    🗑️
                  </button>
                  <button className="icon-btn" onClick={() => toggleExpand(course.id)}>
                    {expanded === course.id ? "▲" : "▼"}
                  </button>
                </div>
              </div>

              {expanded === course.id && (
                <div className="admin-expand">
                  <div className="expand-desc">
                    <div className="meta-label">Description</div>
                    <p>{course.description}</p>
                  </div>

                  <div className="expand-regs">
                    <div className="expand-regs-head">
                      <div className="meta-label">Registrations</div>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="status-filter"
                      >
                        <option>All</option>
                        <option>pending</option>
                        <option>accepted</option>
                        <option>rejected</option>
                      </select>
                    </div>

                    {regsByCourse[course.id] ? (
                      <table className="regs-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {regsByCourse[course.id]
                            .filter((r) => statusFilter === "All" || r.status === statusFilter)
                            .map((reg) => (
                              <tr key={reg.id}>
                                <td>{reg.user_name}</td>
                                <td className="mono">{reg.user_email}</td>
                                <td>
                                  <span className={`pill ${reg.status}`}>{reg.status}</span>
                                </td>
                                <td>
                                  <button
                                    className="btn sm"
                                    onClick={() => updateStatus(reg.id, "accepted", course.id)}
                                    disabled={reg.status === "accepted"}
                                  >
                                    ✓
                                  </button>
                                  <button
                                    className="btn sm danger"
                                    onClick={() => updateStatus(reg.id, "rejected", course.id)}
                                    disabled={reg.status === "rejected"}
                                  >
                                    ✕
                                  </button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="loading">Loading registrations...</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      {showFormModal && (
        <CourseFormModal
          course={editingCourse}
          onClose={() => setShowFormModal(false)}
          onSave={handleSaveCourse}
        />
      )}

      <Footer />
    </div>
  );
}

export default Admin;