import { useState } from "react";
import "../styles/CourseFormModal.css";

function CourseFormModal({ course, onClose, onSave }) {
  const [form, setForm] = useState({
    code: course?.code || "",
    title: course?.title || "",
    description: course?.description || "",
    instructor: course?.instructor || "",
    schedule: course?.schedule || "",
    branch: course?.branch || "Computer Science",
    seat_limit: course?.seat_limit || 30,
    credits: course?.credits || 6,
  });

  const branches = [
    "Computer Science", "Mathematics", "Electrical",
    "Chemical", "Mechanical", "Aerospace", "Civil",
  ];

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      seat_limit: parseInt(form.seat_limit),
      credits: parseInt(form.credits),
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2 className="modal-title serif">
          {course ? "Edit Course" : "Add New Course"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Course Code</label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => handleChange("code", e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Branch</label>
              <select
                value={form.branch}
                onChange={(e) => handleChange("branch", e.target.value)}
              >
                {branches.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label>Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label>Description</label>
            <textarea
              rows="4"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              required
            />
          </div>

          <div className="form-grid">
            <div className="field">
              <label>Instructor</label>
              <input
                type="text"
                value={form.instructor}
                onChange={(e) => handleChange("instructor", e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Schedule</label>
              <input
                type="text"
                value={form.schedule}
                onChange={(e) => handleChange("schedule", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label>Seat Limit</label>
              <input
                type="number"
                value={form.seat_limit}
                onChange={(e) => handleChange("seat_limit", e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Credits</label>
              <input
                type="number"
                value={form.credits}
                onChange={(e) => handleChange("credits", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-footer">
            <button type="button" className="btn ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              {course ? "Save Changes" : "Create Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CourseFormModal;