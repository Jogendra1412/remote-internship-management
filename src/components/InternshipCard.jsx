{internships.map((post) => (
  <div key={post.id} className="card internship-item">
    <div className="internship-header-row">
      <h3 className="internship-title">{post.title}</h3>

      {/* ✅ Delete button */}
      <button
        className="delete-btn"
        onClick={() => handleDeleteInternship(post.id)}
      >
        Delete
      </button>
    </div>

    <p className="internship-desc">{post.desc}</p>
    <p className="small-line">
      Applicants: {post.applicants?.length || 0} | Tasks:{" "}
      {post.tasks?.length || 0}
    </p>
  </div>
))}
