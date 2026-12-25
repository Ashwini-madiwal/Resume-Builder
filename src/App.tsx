import { useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import { sampleResume } from "./data/sampleResume";
import type { ResumeData, ResumeTemplate, ValidationErrors } from "./types";

const templates: { id: ResumeTemplate; name: string; description: string }[] = [
  { id: "modern", name: "Modern", description: "A confident pop of color" },
  { id: "classic", name: "Classic", description: "Timeless and structured" },
  { id: "minimal", name: "Minimal", description: "Clean and understated" },
];

export default function App() {
  const [resume, setResume] = useState<ResumeData>(sampleResume);
  const [template, setTemplate] = useState<ResumeTemplate>("modern");
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validate = () => {
    const nextErrors: ValidationErrors = {};
    const { fullName, jobTitle, email } = resume.personal;

    if (!fullName.trim()) nextErrors.fullName = "Enter your full name.";
    if (!jobTitle.trim()) nextErrors.jobTitle = "Enter your professional title.";
    if (!email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const updateResume = (nextResume: ResumeData) => {
    setResume(nextResume);
    setErrors({});
  };

  const downloadPdf = () => {
    if (validate()) window.print();
  };

  return (
    <div className="app-shell">
      <header className="topbar no-print">
        <a className="brand" href="#top" aria-label="Resume Studio home">
          <span className="brand-mark">R</span>
          <span>resume<span className="brand-light">studio</span></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#builder">Resume builder</a>
          <a className="nav-link" href="#templates">Templates</a>
        </nav>
        <button className="download-button" type="button" onClick={downloadPdf}>
          <span aria-hidden="true">↓</span> Download PDF
        </button>
      </header>

      <main id="top">
        <section className="hero no-print">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1>A resume that opens <span>doors.</span></h1>
            <p>Build a polished, professional resume that makes your next move feel like the right one.</p>
          </div>
          <div className="hero-note">
            <span className="note-icon">✳</span>
            <div><strong>Made for your next move</strong><span>Simple, focused, and always yours.</span></div>
          </div>
        </section>

        <section className="workspace" id="builder">
          <ResumeForm
            resume={resume}
            errors={errors}
            onChange={updateResume}
            onValidate={validate}
          />

          <aside className="preview-panel" aria-label="Live resume preview">
            <div className="preview-toolbar no-print">
              <div className="preview-title">
                <div>
                  <p className="eyebrow">LIVE PREVIEW</p>
                  <h2>Your resume</h2>
                </div>
                <span className="live-indicator"><span /> LIVE</span>
              </div>

              <div className="template-picker" id="templates">
                <p className="picker-label">CHOOSE A TEMPLATE</p>
                <div className="template-options">
                  {templates.map((item) => (
                    <button
                      type="button"
                      className={`template-option ${template === item.id ? "selected" : ""}`}
                      key={item.id}
                      onClick={() => setTemplate(item.id)}
                      aria-pressed={template === item.id}
                    >
                      <span className={`template-swatch swatch-${item.id}`} aria-hidden="true">
                        <i /><i /><i />
                      </span>
                      <span className="template-option-copy">
                        <strong>{item.name}</strong>
                        <small>{item.description}</small>
                      </span>
                      {template === item.id && <span className="selected-check" aria-hidden="true">✓</span>}
                    </button>
                  ))}
                </div>
              </div>
              <div className="preview-hint">
                <span aria-hidden="true">↗</span>
                Your changes appear here instantly
              </div>
            </div>
            <div className="resume-canvas">
              <ResumePreview resume={resume} template={template} />
            </div>
            <button className="mobile-download-button no-print" type="button" onClick={downloadPdf}>
              Download as PDF
            </button>
          </aside>
        </section>
      </main>

      <footer className="page-footer no-print">
        <span>Thoughtfully made for your next opportunity.</span>
        <span>Resume Studio <span aria-hidden="true">·</span> {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
