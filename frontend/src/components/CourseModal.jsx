import "../styles/CourseModal.css";

function CourseModal({ course, onClose, onRegister }) {
  const status = course.user_registration_status;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-head">
          <span className="code mono">{course.code}</span>
          <span className="card-branch">{course.branch}</span>
        </div>

        <h2 className="modal-title serif">{course.title}</h2>

        <div className="modal-meta">
          <div className="meta-item">
            <div className="meta-label">Instructor</div>
            <div className="meta-value">{course.instructor}</div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Schedule</div>
            <div className="meta-value">{course.schedule}</div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Credits</div>
            <div className="meta-value">{course.credits}</div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Seats</div>
            <div className="meta-value">{course.enrolled_count} / {course.seat_limit}</div>
          </div>
        </div>

        <div className="modal-description">
          <div className="meta-label">About</div>
          <p>{course.description}</p>
        </div>

        <div className="modal-footer">
          {status ? (
            <span className={`pill ${status}`}>{status}</span>
          ) : (
            <button
              className="btn primary lg"
              onClick={() => onRegister(course.id)}
            >
              Register for this course
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseModal;