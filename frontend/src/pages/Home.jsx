import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseModal from "../components/CourseModal";
import "../styles/Home.css";

function Home() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const fetchData = async () => {
    try {
      const [coursesRes, regsRes] = await Promise.all([
        api.get("courses/?limit=6"),
        api.get("registrations/?mine=true"),
      ]);
      setCourses(coursesRes.data);
      setRegistrations(regsRes.data);
    } catch (err) {
      console.error("Home page fetch error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRegister = async (courseId) => {
    try {
      await api.post("registrations/create/", { course: courseId });
      fetchData();
      setSelectedCourse(null);
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to register");
    }
  };

  const accepted = registrations.filter((r) => r.status === "accepted");
  const pending = registrations.filter((r) => r.status === "pending");
  const rejected = registrations.filter((r) => r.status === "rejected");

  return (
    <div className="page-wrap">
      <Navbar />
      <main className="main page-fade">
        <div className="welcome">
          <div className="greeting">Welcome back</div>
          <h1 className="serif">
            Hello, <em>{user?.name || "Student"}</em>
          </h1>
          <p>
            Here are your current registrations and a few open courses for this cycle.
          </p>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            {registrations.length > 0 && (
              <section className="section">
                <div className="section-head">
                  <h2>My Registrations</h2>
                  <span className="count mono">{registrations.length} total</span>
                </div>

                {accepted.length > 0 && (
                  <div className="reg-group">
                    <div className="reg-group-label">
                      <span className="pill accepted">Accepted</span>
                    </div>
                    <div className="reg-cards">
                      {accepted.map((r) => (
                        <RegCard key={r.id} reg={r} />
                      ))}
                    </div>
                  </div>
                )}

                {pending.length > 0 && (
                  <div className="reg-group">
                    <div className="reg-group-label">
                      <span className="pill pending">Pending</span>
                    </div>
                    <div className="reg-cards">
                      {pending.map((r) => (
                        <RegCard key={r.id} reg={r} />
                      ))}
                    </div>
                  </div>
                )}

                {rejected.length > 0 && (
                  <div className="reg-group">
                    <div className="reg-group-label">
                      <span className="pill rejected">Rejected</span>
                    </div>
                    <div className="reg-cards">
                      {rejected.map((r) => (
                        <RegCard key={r.id} reg={r} />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            <section className="section">
              <div className="section-head">
                <h2>Available Courses</h2>
                <Link to="/courses" className="btn ghost sm">
                  See all courses →
                </Link>
              </div>
              <div className="cards">
                {courses.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => setSelectedCourse(c)}
                    style={{ cursor: "pointer" }}
                  >
                    <CourseCard course={c} />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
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

function RegCard({ reg }) {
  return (
    <div className="reg-card">
      <span className="code mono">{reg.course_code}</span>
      <span className="reg-title">{reg.course_title}</span>
    </div>
  );
}

function CourseCard({ course }) {
  return (
    <div className="card">
      <div className="card-head">
        <span className="card-code mono">{course.code}</span>
        <span className="card-branch">{course.branch}</span>
      </div>
      <div className="card-title serif">{course.title}</div>
      <div className="card-meta">
        <div className="row-item">
          <span className="label">Instructor</span>
          <span>{course.instructor}</span>
        </div>
        <div className="row-item">
          <span className="label">Schedule</span>
          <span>{course.schedule}</span>
        </div>
        <div className="row-item">
          <span className="label">Credits</span>
          <span>{course.credits}</span>
        </div>
      </div>
      <div className="card-foot">
        <div className="seats-bar">
          <div className="seats-text mono">
            <span>Seats</span>
            <span>{course.enrolled_count} / {course.seat_limit}</span>
          </div>
          <div className="seats-track">
            <div
              className={`seats-fill ${
                course.enrolled_count / course.seat_limit >= 0.9
                  ? "full"
                  : course.enrolled_count / course.seat_limit >= 0.5
                  ? "warn"
                  : ""
              }`}
              style={{
                width: `${(course.enrolled_count / course.seat_limit) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;