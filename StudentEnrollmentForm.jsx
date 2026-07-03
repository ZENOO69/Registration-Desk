import { useState } from "react";

const BRANCHES = [
  "Computer Science & Engineering",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Information Technology",
  "Other",
];

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const todayStamp = () =>
  new Date()
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    .toUpperCase();

const initialData = {
  fullName: "",
  rollNo: "",
  branch: "",
  year: "",
  section: "",
  email: "",
  phone: "",
  dob: "",
  bloodGroup: "",
  address: "",
  guardianName: "",
  guardianPhone: "",
};

export default function StudentEnrollmentForm() {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) => {
    setData((d) => ({ ...d, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: null }));
  };

  const validate = () => {
    const e = {};
    if (!data.fullName.trim()) e.fullName = "Name required";
    if (!data.rollNo.trim()) e.rollNo = "Roll no. required";
    if (!data.branch) e.branch = "Select branch";
    if (!data.year) e.year = "Select year";
    if (!data.dob) e.dob = "DOB required";
    if (!data.email.trim()) e.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Invalid email";
    if (!data.phone.trim()) e.phone = "Phone required";
    else if (!/^\d{10}$/.test(data.phone.replace(/\D/g, ""))) e.phone = "10 digits required";
    if (!data.guardianName.trim()) e.guardianName = "Required";
    if (!data.guardianPhone.trim()) e.guardianPhone = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

 const handleSubmit = async (ev) => {
    ev.preventDefault();
    
    if (validate()) {
      try {
        const response = await fetch("http://localhost:5000/api/enrollment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data), 
        });

        const result = await response.json();

        if (result.success) {
          setSubmitted(true);
        } else {
          alert("Database Error: " + result.message);
        }
      } catch (error) {
        console.error("Connection Error:", error);
        alert("Failed to connect to backend server. Make sure it is running on port 5000!");
      }
    }
  };
  const reset = () => {
    setData(initialData);
    setErrors({});
    setSubmitted(false);
  };

  const initials = data.fullName.trim() ? data.fullName.trim().charAt(0).toUpperCase() : "—";

  return (
    <div className="ef-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500&display=swap');

        .ef-root {
          --navy: #16324a;
          --ink: #0d1f30;
          --paper: #eef1ec;
          --line: rgba(22, 50, 74, 0.28);
          --line-soft: rgba(22, 50, 74, 0.14);
          --accent: #d65a1f;
          --accent-dark: #b8481a;
          --ok: #2f7a4f;
          --err: #c4401f;
          font-family: 'IBM Plex Sans', sans-serif;
          background: var(--paper);
          background-image:
            linear-gradient(var(--line-soft) 1px, transparent 1px),
            linear-gradient(90deg, var(--line-soft) 1px, transparent 1px);
          background-size: 28px 28px;
          padding: 40px 16px;
          min-height: 100%;
          color: var(--ink);
          display: flex;
          justify-content: center;
        }

        .ef-sheet {
          position: relative;
          width: 100%;
          max-width: 780px;
          background: #fbfbf8;
          border: 1.5px solid var(--navy);
          box-shadow: 6px 6px 0 rgba(22,50,74,0.12);
        }

        .ef-crop {
          position: absolute;
          width: 16px;
          height: 16px;
          border: 1.5px solid var(--navy);
        }
        .ef-crop.tl { top: -1px; left: -1px; border-right: none; border-bottom: none; }
        .ef-crop.tr { top: -1px; right: -1px; border-left: none; border-bottom: none; }
        .ef-crop.bl { bottom: -1px; left: -1px; border-right: none; border-top: none; }
        .ef-crop.br { bottom: -1px; right: -1px; border-left: none; border-top: none; }

        .ef-header {
          padding: 28px 32px 20px;
          border-bottom: 1.5px solid var(--navy);
          background: linear-gradient(180deg, #ffffff, #fbfbf8);
        }

        .ef-eyebrow {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          color: var(--accent-dark);
          display: flex;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .ef-title {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 28px;
          letter-spacing: -0.01em;
          margin: 0;
        }

        .ef-subtitle {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: rgba(13,31,48,0.65);
          margin-top: 6px;
        }

        .ef-form {
          padding: 26px 32px 8px;
        }

        .ef-section-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          color: var(--navy);
          border-bottom: 1px solid var(--line);
          padding-bottom: 6px;
          margin: 22px 0 16px;
          display: flex;
          justify-content: space-between;
        }
        .ef-section-label:first-child { margin-top: 0; }

        .ef-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px 20px;
        }

        .ef-field { position: relative; }
        .ef-field.full { grid-column: 1 / -1; }

        .ef-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10.5px;
          letter-spacing: 0.08em;
          color: var(--navy);
          text-transform: uppercase;
          display: block;
          margin-bottom: 6px;
        }
        .ef-label .req { color: var(--accent); margin-left: 3px; }

        .ef-input, .ef-select, .ef-textarea {
          width: 100%;
          box-sizing: border-box;
          border: none;
          border-bottom: 1.5px solid var(--navy);
          background: transparent;
          padding: 7px 2px;
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 14.5px;
          color: var(--ink);
          outline: none;
          transition: border-color 0.15s, background 0.15s;
        }
        .ef-textarea { resize: vertical; min-height: 52px; border: 1.5px solid var(--navy); padding: 8px; }

        .ef-input:focus, .ef-select:focus, .ef-textarea:focus {
          border-color: var(--accent);
          background: rgba(214, 90, 31, 0.04);
        }

        .ef-input.error, .ef-select.error, .ef-textarea.error {
          border-color: var(--err);
        }

        .ef-errtext {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10.5px;
          color: var(--err);
          margin-top: 4px;
          display: block;
        }

        select.ef-select {
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6'><path d='M0 0l5 6 5-6z' fill='%2316324a'/></svg>");
          background-repeat: no-repeat;
          background-position: right 4px center;
          cursor: pointer;
        }

        .ef-titleblock {
          display: grid;
          grid-template-columns: 1.4fr 1fr 0.7fr 0.7fr;
          border-top: 1.5px solid var(--navy);
          margin-top: 28px;
          font-family: 'IBM Plex Mono', monospace;
        }
        .ef-tb-cell {
          border-right: 1px solid var(--line);
          padding: 10px 14px;
        }
        .ef-tb-cell:last-child { border-right: none; }
        .ef-tb-key {
          font-size: 9.5px;
          letter-spacing: 0.1em;
          color: rgba(13,31,48,0.55);
          display: block;
          margin-bottom: 3px;
        }
        .ef-tb-val {
          font-size: 13px;
          font-weight: 500;
          color: var(--navy);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ef-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 32px 28px;
        }

        .ef-hint {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10.5px;
          color: rgba(13,31,48,0.5);
        }

        .ef-submit {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.08em;
          background: var(--accent);
          color: #fff8f2;
          border: none;
          padding: 12px 26px;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
        }
        .ef-submit:hover { background: var(--accent-dark); }
        .ef-submit:active { transform: translateY(1px); }

        .ef-success {
          padding: 60px 32px 50px;
          text-align: center;
          position: relative;
        }
        .ef-stamp {
          display: inline-block;
          border: 3px solid var(--ok);
          color: var(--ok);
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 22px;
          letter-spacing: 0.08em;
          padding: 10px 26px;
          transform: rotate(-6deg);
          border-radius: 4px;
          animation: stampIn 0.35s ease-out;
        }
        @keyframes stampIn {
          0% { transform: rotate(-6deg) scale(1.8); opacity: 0; }
          100% { transform: rotate(-6deg) scale(1); opacity: 1; }
        }
        .ef-success-sub {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px;
          color: rgba(13,31,48,0.7);
          margin-top: 22px;
        }
        .ef-again {
          margin-top: 22px;
          background: none;
          border: 1.5px solid var(--navy);
          color: var(--navy);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          padding: 9px 18px;
          cursor: pointer;
        }
        .ef-again:hover { background: var(--navy); color: #fff; }

        @media (max-width: 560px) {
          .ef-grid { grid-template-columns: 1fr; }
          .ef-titleblock { grid-template-columns: 1fr 1fr; }
          .ef-header, .ef-form, .ef-actions { padding-left: 20px; padding-right: 20px; }
        }
      `}</style>

      <div className="ef-sheet">
        <span className="ef-crop tl" />
        <span className="ef-crop tr" />
        <span className="ef-crop bl" />
        <span className="ef-crop br" />

        <div className="ef-header">
          <div className="ef-eyebrow">
            <span>FORM NO. ENG-EN-07</span>
            <span>REV. A</span>
          </div>
          <h1 className="ef-title">Student Enrollment</h1>
          <div className="ef-subtitle">Department of Engineering — Academic Year 2026–27</div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate>
            <div className="ef-form">
              <div className="ef-section-label">
                <span>01 — PERSONAL DETAILS</span>
              </div>
              <div className="ef-grid">
                <div className="ef-field full">
                  <label className="ef-label">Full Name<span className="req">*</span></label>
                  <input
                    className={`ef-input${errors.fullName ? " error" : ""}`}
                    value={data.fullName}
                    onChange={update("fullName")}
                    placeholder="As per college records"
                  />
                  {errors.fullName && <span className="ef-errtext">{errors.fullName}</span>}
                </div>

                <div className="ef-field">
                  <label className="ef-label">Date of Birth<span className="req">*</span></label>
                  <input
                    type="date"
                    className={`ef-input${errors.dob ? " error" : ""}`}
                    value={data.dob}
                    onChange={update("dob")}
                  />
                  {errors.dob && <span className="ef-errtext">{errors.dob}</span>}
                </div>

                <div className="ef-field">
                  <label className="ef-label">Blood Group</label>
                  <select className="ef-select" value={data.bloodGroup} onChange={update("bloodGroup")}>
                    <option value="">Select</option>
                    {BLOOD_GROUPS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="ef-field full">
                  <label className="ef-label">Address</label>
                  <textarea
                    className="ef-textarea"
                    value={data.address}
                    onChange={update("address")}
                    placeholder="Permanent / hostel address"
                  />
                </div>
              </div>

              <div className="ef-section-label">
                <span>02 — ACADEMIC DETAILS</span>
              </div>
              <div className="ef-grid">
                <div className="ef-field">
                  <label className="ef-label">Roll Number<span className="req">*</span></label>
                  <input
                    className={`ef-input${errors.rollNo ? " error" : ""}`}
                    value={data.rollNo}
                    onChange={update("rollNo")}
                    placeholder="e.g. 23BCE1042"
                  />
                  {errors.rollNo && <span className="ef-errtext">{errors.rollNo}</span>}
                </div>

                <div className="ef-field">
                  <label className="ef-label">Section</label>
                  <input
                    className="ef-input"
                    value={data.section}
                    onChange={update("section")}
                    placeholder="e.g. B"
                  />
                </div>

                <div className="ef-field">
                  <label className="ef-label">Branch<span className="req">*</span></label>
                  <select
                    className={`ef-select${errors.branch ? " error" : ""}`}
                    value={data.branch}
                    onChange={update("branch")}
                  >
                    <option value="">Select branch</option>
                    {BRANCHES.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  {errors.branch && <span className="ef-errtext">{errors.branch}</span>}
                </div>

                <div className="ef-field">
                  <label className="ef-label">Year<span className="req">*</span></label>
                  <select
                    className={`ef-select${errors.year ? " error" : ""}`}
                    value={data.year}
                    onChange={update("year")}
                  >
                    <option value="">Select year</option>
                    {YEARS.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                  {errors.year && <span className="ef-errtext">{errors.year}</span>}
                </div>
              </div>

              <div className="ef-section-label">
                <span>03 — CONTACT DETAILS</span>
              </div>
              <div className="ef-grid">
                <div className="ef-field">
                  <label className="ef-label">Email<span className="req">*</span></label>
                  <input
                    type="email"
                    className={`ef-input${errors.email ? " error" : ""}`}
                    value={data.email}
                    onChange={update("email")}
                    placeholder="name@college.edu"
                  />
                  {errors.email && <span className="ef-errtext">{errors.email}</span>}
                </div>

                <div className="ef-field">
                  <label className="ef-label">Phone<span className="req">*</span></label>
                  <input
                    className={`ef-input${errors.phone ? " error" : ""}`}
                    value={data.phone}
                    onChange={update("phone")}
                    placeholder="10-digit number"
                  />
                  {errors.phone && <span className="ef-errtext">{errors.phone}</span>}
                </div>

                <div className="ef-field">
                  <label className="ef-label">Guardian Name<span className="req">*</span></label>
                  <input
                    className={`ef-input${errors.guardianName ? " error" : ""}`}
                    value={data.guardianName}
                    onChange={update("guardianName")}
                  />
                  {errors.guardianName && <span className="ef-errtext">{errors.guardianName}</span>}
                </div>

                <div className="ef-field">
                  <label className="ef-label">Guardian Contact<span className="req">*</span></label>
                  <input
                    className={`ef-input${errors.guardianPhone ? " error" : ""}`}
                    value={data.guardianPhone}
                    onChange={update("guardianPhone")}
                  />
                  {errors.guardianPhone && <span className="ef-errtext">{errors.guardianPhone}</span>}
                </div>
              </div>

              <div className="ef-titleblock">
                <div className="ef-tb-cell">
                  <span className="ef-tb-key">DRAWN BY (STUDENT)</span>
                  <span className="ef-tb-val">{data.fullName || "—"}</span>
                </div>
                <div className="ef-tb-cell">
                  <span className="ef-tb-key">BRANCH</span>
                  <span className="ef-tb-val">{data.branch || "—"}</span>
                </div>
                <div className="ef-tb-cell">
                  <span className="ef-tb-key">DATE</span>
                  <span className="ef-tb-val">{todayStamp()}</span>
                </div>
                <div className="ef-tb-cell">
                  <span className="ef-tb-key">SHEET</span>
                  <span className="ef-tb-val">1 OF 1</span>
                </div>
              </div>
            </div>

            <div className="ef-actions">
              <span className="ef-hint">Fields marked * are mandatory</span>
              <button type="submit" className="ef-submit">SUBMIT FORM ▸</button>
            </div>
          </form>
        ) : (
          <div className="ef-success">
            <div className="ef-stamp">APPROVED</div>
            <div className="ef-success-sub">
              Enrollment received for {data.fullName || "student"} — {data.branch || "—"}, {data.year || "—"}.
              <br />A confirmation will be sent to {data.email || "your email"}.
            </div>
            <button className="ef-again" onClick={reset}>Submit another response</button>
          </div>
        )}
      </div>
    </div>
  );
}
