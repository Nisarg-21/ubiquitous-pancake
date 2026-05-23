import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseModal from "../components/CourseModal";
import "../styles/Courses.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  const branches = [
    "All",
    "Computer Science",
    "Mathematics",
    "Electrical",
    "Chemical",
    "Mechanical",
    "Aerospace",
    "Civil",
  ];

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (branch !== "All") params.branch = branch;
      const res = await api.get("courses/", { params });
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    const delay = setTimeout(fetchCourses, 300);
    return () => clearTimeout(delay);
  }, [search, branch]);

  const handleRegister = async (courseId) => {
    try {
      await api.post("registrations/create/", { course: courseId });
      fetchCourses();
      setSelectedCourse(null);
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to register");
    }
  };

  return (
    <div className="page-wrap">
      <Navbar />
      <main className="main page-fade">
        <div className="welcome">
          <div className="greeting">Catalogue</div>
          <h1 className="serif">All <em>Courses</em></h1>
          <p>Browse the full set of openings for this cycle. Filter by branch or search by code.</p>
        </div>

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
        </div>

        <div className="results-meta mono">
          {loading ? "Loading..." : `${courses.length} courses found`}
        </div>

        <div className="rows">
          {courses.map((course) => (
            <div
              key={course.id}
              className="row"
              onClick={() => setSelectedCourse(course)}
            >
              <span className="code mono">{course.code}</span>
              <div className="title-block">
                <div className="title">{course.title}</div>
                <div className="sub">
                  <span>{course.instructor}</span>
                  <span className="dot">·</span>
                  <span>{course.schedule}</span>
                  <span className="dot">·</span>
                  <span>{course.credits} credits</span>
                </div>
              </div>
              <div className="meta-block">
                <div className="branch">{course.branch}</div>
                <div>{course.enrolled_count}/{course.seat_limit} seats</div>
              </div>
              <div className="row-status">
                {course.user_registration_status ? (
                  <span className={`pill ${course.user_registration_status}`}>
                    {course.user_registration_status}
                  </span>
                ) : (
                  <span className="chevron">›</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onRegister={handleRegister}
        />
      )}

      <Footer />
    </div>
  );
}

export default Courses;