import type {
  EducationEntry,
  ExperienceEntry,
  ProjectEntry,
  ResumeData,
  ValidationErrors,
} from "../types";

interface ResumeFormProps {
  resume: ResumeData;
  errors: ValidationErrors;
  onChange: (resume: ResumeData) => void;
  onValidate: () => void;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
      />
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <textarea
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default function ResumeForm({
  resume,
  errors,
  onChange,
  onValidate,
}: ResumeFormProps) {
  const updatePersonal = (key: keyof ResumeData["personal"], value: string) => {
    onChange({ ...resume, personal: { ...resume.personal, [key]: value } });
  };

  const updateEntry = <T extends { id: string }>(
    key: "education" | "experience" | "projects",
    id: string,
    changes: Partial<T>,
  ) => {
    onChange({
      ...resume,
      [key]: resume[key].map((entry) =>
        entry.id === id ? { ...entry, ...changes } : entry,
      ),
    });
  };

  const removeEntry = (key: "education" | "experience" | "projects", id: string) => {
    onChange({ ...resume, [key]: resume[key].filter((entry) => entry.id !== id) });
  };

  const addEducation = () => {
    const entry: EducationEntry = {
      id: createId(),
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      details: "",
    };
    onChange({ ...resume, education: [...resume.education, entry] });
  };

  const addExperience = () => {
    const entry: ExperienceEntry = {
      id: createId(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      details: "",
    };
    onChange({ ...resume, experience: [...resume.experience, entry] });
  };

  const addProject = () => {
    const entry: ProjectEntry = { id: createId(), name: "", link: "", details: "" };
    onChange({ ...resume, projects: [...resume.projects, entry] });
  };

  return (
    <form
      className="editor-panel"
      onSubmit={(event) => {
        event.preventDefault();
        onValidate();
      }}
      noValidate
    >
      <div className="editor-heading">
        <div>
          <p className="eyebrow">YOUR CONTENT</p>
          <h2>Resume details</h2>
        </div>
        <span className="step-badge">01 / 02</span>
      </div>

      <section className="form-section">
        <div className="section-heading">
          <span className="section-number">01</span>
          <div>
            <h3>Personal information</h3>
            <p>How should employers get in touch?</p>
          </div>
        </div>
        <div className="field-grid">
          <TextField
            label="Full name *"
            value={resume.personal.fullName}
            placeholder="e.g. Jordan Lee"
            error={errors.fullName}
            onChange={(value) => updatePersonal("fullName", value)}
          />
          <TextField
            label="Professional title *"
            value={resume.personal.jobTitle}
            placeholder="e.g. Software Developer"
            error={errors.jobTitle}
            onChange={(value) => updatePersonal("jobTitle", value)}
          />
          <TextField
            label="Email address *"
            type="email"
            value={resume.personal.email}
            placeholder="you@example.com"
            error={errors.email}
            onChange={(value) => updatePersonal("email", value)}
          />
          <TextField
            label="Phone number"
            type="tel"
            value={resume.personal.phone}
            placeholder="+1 (555) 000-0000"
            onChange={(value) => updatePersonal("phone", value)}
          />
          <TextField
            label="City, country"
            value={resume.personal.location}
            placeholder="Austin, TX"
            onChange={(value) => updatePersonal("location", value)}
          />
          <TextField
            label="Portfolio website"
            value={resume.personal.website}
            placeholder="yourportfolio.com"
            onChange={(value) => updatePersonal("website", value)}
          />
          <TextField
            label="LinkedIn profile"
            value={resume.personal.linkedin}
            placeholder="linkedin.com/in/yourname"
            onChange={(value) => updatePersonal("linkedin", value)}
          />
        </div>
        <TextAreaField
          label="Professional summary"
          value={resume.personal.summary}
          placeholder="Write 2–3 sentences about your strengths and goals."
          onChange={(value) => updatePersonal("summary", value)}
        />
      </section>

      <section className="form-section">
        <div className="section-heading">
          <span className="section-number">02</span>
          <div>
            <h3>Education</h3>
            <p>Add your degree, school, and dates.</p>
          </div>
        </div>
        {resume.education.map((entry) => (
          <div className="entry-card" key={entry.id}>
            <div className="entry-card-heading">
              <span>Education</span>
              <button
                className="text-button remove-button"
                type="button"
                onClick={() => removeEntry("education", entry.id)}
                aria-label="Remove education"
              >
                Remove
              </button>
            </div>
            <div className="field-grid">
              <TextField
                label="School"
                value={entry.school}
                placeholder="School or university"
                onChange={(value) =>
                  updateEntry<EducationEntry>("education", entry.id, { school: value })
                }
              />
              <TextField
                label="Degree / field of study"
                value={entry.degree}
                placeholder="BCA, Computer Applications"
                onChange={(value) =>
                  updateEntry<EducationEntry>("education", entry.id, { degree: value })
                }
              />
              <TextField
                label="Start date"
                value={entry.startDate}
                placeholder="2022"
                onChange={(value) =>
                  updateEntry<EducationEntry>("education", entry.id, { startDate: value })
                }
              />
              <TextField
                label="End date"
                value={entry.endDate}
                placeholder="2025 or Present"
                onChange={(value) =>
                  updateEntry<EducationEntry>("education", entry.id, { endDate: value })
                }
              />
            </div>
            <TextAreaField
              label="Notes (optional)"
              value={entry.details}
              placeholder="Relevant coursework, honors, or activities"
              rows={2}
              onChange={(value) =>
                updateEntry<EducationEntry>("education", entry.id, { details: value })
              }
            />
          </div>
        ))}
        <button className="add-button" type="button" onClick={addEducation}>
          <span aria-hidden="true">+</span> Add education
        </button>
      </section>

      <section className="form-section">
        <div className="section-heading">
          <span className="section-number">03</span>
          <div>
            <h3>Technical skills</h3>
            <p>Separate each skill with a comma.</p>
          </div>
        </div>
        <TextAreaField
          label="Skills"
          value={resume.skills.join(", ")}
          placeholder="JavaScript, React, SQL, Figma"
          rows={3}
          onChange={(value) =>
            onChange({
              ...resume,
              skills: value
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean),
            })
          }
        />
      </section>

      <section className="form-section">
        <div className="section-heading">
          <span className="section-number">04</span>
          <div>
            <h3>Work experience</h3>
            <p>Include internships, part-time work, or volunteering.</p>
          </div>
        </div>
        {resume.experience.map((entry) => (
          <div className="entry-card" key={entry.id}>
            <div className="entry-card-heading">
              <span>Experience</span>
              <button
                className="text-button remove-button"
                type="button"
                onClick={() => removeEntry("experience", entry.id)}
                aria-label="Remove experience"
              >
                Remove
              </button>
            </div>
            <div className="field-grid">
              <TextField
                label="Company"
                value={entry.company}
                placeholder="Company name"
                onChange={(value) =>
                  updateEntry<ExperienceEntry>("experience", entry.id, { company: value })
                }
              />
              <TextField
                label="Role"
                value={entry.position}
                placeholder="Your position"
                onChange={(value) =>
                  updateEntry<ExperienceEntry>("experience", entry.id, { position: value })
                }
              />
              <TextField
                label="Start date"
                value={entry.startDate}
                placeholder="Jun 2024"
                onChange={(value) =>
                  updateEntry<ExperienceEntry>("experience", entry.id, { startDate: value })
                }
              />
              <TextField
                label="End date"
                value={entry.endDate}
                placeholder="Present"
                onChange={(value) =>
                  updateEntry<ExperienceEntry>("experience", entry.id, { endDate: value })
                }
              />
            </div>
            <TextAreaField
              label="What did you do?"
              value={entry.details}
              placeholder="Use short action-oriented statements, one per line."
              rows={3}
              onChange={(value) =>
                updateEntry<ExperienceEntry>("experience", entry.id, { details: value })
              }
            />
          </div>
        ))}
        <button className="add-button" type="button" onClick={addExperience}>
          <span aria-hidden="true">+</span> Add experience
        </button>
      </section>

      <section className="form-section">
        <div className="section-heading">
          <span className="section-number">05</span>
          <div>
            <h3>Projects</h3>
            <p>Show what you’ve built and what you learned.</p>
          </div>
        </div>
        {resume.projects.map((entry) => (
          <div className="entry-card" key={entry.id}>
            <div className="entry-card-heading">
              <span>Project</span>
              <button
                className="text-button remove-button"
                type="button"
                onClick={() => removeEntry("projects", entry.id)}
                aria-label="Remove project"
              >
                Remove
              </button>
            </div>
            <div className="field-grid">
              <TextField
                label="Project name"
                value={entry.name}
                placeholder="Project name"
                onChange={(value) =>
                  updateEntry<ProjectEntry>("projects", entry.id, { name: value })
                }
              />
              <TextField
                label="Project link"
                value={entry.link}
                placeholder="github.com/you/project"
                onChange={(value) =>
                  updateEntry<ProjectEntry>("projects", entry.id, { link: value })
                }
              />
            </div>
            <TextAreaField
              label="Project description"
              value={entry.details}
              placeholder="What problem does it solve? What did you use?"
              rows={3}
              onChange={(value) =>
                updateEntry<ProjectEntry>("projects", entry.id, { details: value })
              }
            />
          </div>
        ))}
        <button className="add-button" type="button" onClick={addProject}>
          <span aria-hidden="true">+</span> Add project
        </button>
      </section>

      <button className="validate-button" type="submit">
        Check resume details
      </button>
    </form>
  );
}
