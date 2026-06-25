import React, { useState, useEffect } from "react";
import "./App.css";

const jobsData = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    location: "Bangalore",
    salary: "12 LPA",
    description: "Develop modern user interfaces using React."
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Backend Developer",
    location: "Hyderabad",
    salary: "15 LPA",
    description: "Build scalable backend systems and APIs."
  },
  {
    id: 3,
    company: "Amazon",
    role: "Data Analyst",
    location: "Chennai",
    salary: "10 LPA",
    description: "Analyze data and create business insights."
  },
  {
    id: 4,
    company: "Infosys",
    role: "Frontend Developer",
    location: "Pune",
    salary: "8 LPA",
    description: "Create responsive and interactive web pages."
  }
];

function App() {
  const [jobs] = useState(jobsData);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  const [savedJobs, setSavedJobs] = useState(() => {
    const stored = localStorage.getItem("savedJobs");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  const toggleBookmark = (job) => {
    const exists = savedJobs.find((item) => item.id === job.id);

    if (exists) {
      setSavedJobs(savedJobs.filter((item) => item.id !== job.id));
    } else {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    return (
      job.role.toLowerCase().includes(search.toLowerCase()) &&
      (roleFilter === "" || job.role === roleFilter) &&
      (locationFilter === "" || job.location === locationFilter)
    );
  });

  return (
    <div className="container">
      <h1>🚀 Placement Cell Job Portal</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="">All Roles</option>
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Data Analyst</option>
        </select>

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option value="">All Locations</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>
          <option>Chennai</option>
          <option>Pune</option>
        </select>
      </div>

      <div className="stats">
        <span>Jobs Found: {filteredJobs.length}</span>
        <span>Saved Jobs: {savedJobs.length}</span>
      </div>

      <div className="job-grid">
        {filteredJobs.map((job) => (
          <div className="card" key={job.id}>
            <h2>{job.role}</h2>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <p>{job.salary}</p>

            <div className="buttons">
              <button onClick={() => setSelectedJob(job)}>
                View Details
              </button>

              <button
                className="save-btn"
                onClick={() => toggleBookmark(job)}
              >
                {savedJobs.some((item) => item.id === job.id)
                  ? "★ Saved"
                  : "☆ Save"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedJob && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{selectedJob.role}</h2>
            <h3>{selectedJob.company}</h3>

            <p>
              <strong>Location:</strong> {selectedJob.location}
            </p>

            <p>
              <strong>Salary:</strong> {selectedJob.salary}
            </p>

            <p>{selectedJob.description}</p>

            <button onClick={() => setSelectedJob(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;