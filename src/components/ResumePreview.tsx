import type { ResumeData, ResumeTemplate } from "../types";

interface ResumePreviewProps {
  resume: ResumeData;
  template: ResumeTemplate;
}

function formatLink(link: string) {
  return link.replace(/^https?:\/\//, "");
}

export default function ResumePreview({ resume, template }: ResumePreviewProps) {
  const { personal } = resume;
  const contacts = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
  ].filter(Boolean);

  return (
    <article className={`resume-sheet template-${template}`} aria-label="Resume preview">
      <header className="resume-header">
        <div className="resume-name-block">
          <h1>{personal.fullName || "Your Name"}</h1>
          <p className="resume-job-title">{personal.jobTitle || "Professional Title"}</p>
        </div>
        <div className="resume-contact">
          {contacts.map((contact) => (
            <span key={contact}>{contact}</span>
          ))}
        </div>
      </header>

      {personal.summary && (
        <section className="resume-section">
          <h2>Profile</h2>
          <p className="resume-summary">{personal.summary}</p>
        </section>
      )}

      {resume.experience.length > 0 && (
        <section className="resume-section">
          <h2>Experience</h2>
          {resume.experience.map((entry) => (
            <div className="resume-entry" key={entry.id}>
              <div className="resume-entry-heading">
                <div>
                  <h3>{entry.position || "Position"}</h3>
                  <p className="resume-subheading">{entry.company}</p>
                </div>
                {(entry.startDate || entry.endDate) && (
                  <span className="resume-dates">
                    {entry.startDate}
                    {entry.startDate && entry.endDate ? " — " : ""}
                    {entry.endDate}
                  </span>
                )}
              </div>
              {entry.details && <p className="resume-entry-details">{entry.details}</p>}
            </div>
          ))}
        </section>
      )}

      {resume.education.length > 0 && (
        <section className="resume-section">
          <h2>Education</h2>
          {resume.education.map((entry) => (
            <div className="resume-entry" key={entry.id}>
              <div className="resume-entry-heading">
                <div>
                  <h3>{entry.school || "School or university"}</h3>
                  <p className="resume-subheading">{entry.degree}</p>
                </div>
                {(entry.startDate || entry.endDate) && (
                  <span className="resume-dates">
                    {entry.startDate}
                    {entry.startDate && entry.endDate ? " — " : ""}
                    {entry.endDate}
                  </span>
                )}
              </div>
              {entry.details && <p className="resume-entry-details">{entry.details}</p>}
            </div>
          ))}
        </section>
      )}

      {resume.projects.length > 0 && (
        <section className="resume-section">
          <h2>Projects</h2>
          {resume.projects.map((entry) => (
            <div className="resume-entry" key={entry.id}>
              <div className="resume-entry-heading">
                <h3>{entry.name || "Project name"}</h3>
                {entry.link && <span className="resume-dates">{formatLink(entry.link)}</span>}
              </div>
              {entry.details && <p className="resume-entry-details">{entry.details}</p>}
            </div>
          ))}
        </section>
      )}

      {resume.skills.length > 0 && (
        <section className="resume-section">
          <h2>Skills</h2>
          <p className="resume-skills">{resume.skills.join("  ·  ")}</p>
        </section>
      )}
    </article>
  );
}
