import type { ResumeData } from "../types";

interface ResumePreviewProps {
  data: ResumeData;
}

function toHref(value: string, type: "url" | "email" = "url"): string {
  const trimmed = value.trim();
  if (!trimmed) return "#";
  if (type === "email") return `mailto:${trimmed}`;
  return trimmed.startsWith("http://") || trimmed.startsWith("https://")
    ? trimmed
    : `https://${trimmed}`;
}

export function ResumePreview({ data }: ResumePreviewProps) {
  const contactParts: Array<{ label: string; href?: string }> = [];
  if (data.location.trim()) contactParts.push({ label: data.location.trim() });
  if (data.phone.trim()) contactParts.push({ label: data.phone.trim() });
  if (data.email.trim())
    contactParts.push({ label: data.email.trim(), href: toHref(data.email, "email") });
  if (data.linkedin.trim())
    contactParts.push({ label: data.linkedin.trim(), href: toHref(data.linkedin) });
  if (data.github.trim())
    contactParts.push({ label: data.github.trim(), href: toHref(data.github) });
  if (data.portfolio.trim())
    contactParts.push({ label: data.portfolio.trim(), href: toHref(data.portfolio) });

  const education = data.education.filter((e) => e.institution.trim() || e.degree.trim());
  const skills = data.skills.filter((s) => s.category.trim() || s.items.trim());
  const experience = data.experience.filter((e) => e.role.trim() || e.company.trim());
  const projects = data.projects.filter((p) => p.title.trim());
  const achievements = data.achievements.filter((a) => a.trim());
  const certifications = data.certifications.filter((c) => c.text.trim());

  return (
    <div className="resume-sheet">
      {/* Header */}
      {(data.name.trim() || data.subtitle.trim() || contactParts.length > 0) && (
        <div style={{ textAlign: "center", marginBottom: "8px" }}>
          {data.name.trim() && (
            <div
              style={{
                fontSize: "20pt",
                fontWeight: 700,
                color: "#1a3673",
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                lineHeight: 1.15,
              }}
            >
              {data.name.trim()}
            </div>
          )}
          {data.subtitle.trim() && (
            <div style={{ fontSize: "10pt", fontStyle: "italic", color: "#374151", marginTop: "2px" }}>
              {data.subtitle.trim()}
            </div>
          )}
          {contactParts.length > 0 && (
            <div
              style={{
                fontSize: "8.8pt",
                color: "#1f2937",
                marginTop: "3px",
                lineHeight: 1.35,
              }}
            >
              {contactParts.map((part, i) => (
                <span key={i}>
                  {part.href ? (
                    <a href={part.href} target="_blank" rel="noreferrer">
                      {part.label}
                    </a>
                  ) : (
                    part.label
                  )}
                  {i < contactParts.length - 1 ? "  |  " : ""}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Professional Summary */}
      {data.summary.trim() && (
        <section>
          <h2 className="resume-section-heading">Professional Summary</h2>
          <p style={{ margin: 0, textAlign: "justify" }}>{data.summary.trim()}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <h2 className="resume-section-heading">Education</h2>
          {education.map((edu, i) => (
            <div key={i} style={{ marginBottom: "3px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                <strong>
                  {edu.institution}
                  {edu.institution && edu.degree ? " — " : ""}
                  {edu.degree}
                </strong>
                <span style={{ fontStyle: "italic", whiteSpace: "nowrap" }}>{edu.dates}</span>
              </div>
              {edu.details.trim() && <div style={{ fontSize: "9.3pt" }}>{edu.details.trim()}</div>}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="resume-section-heading">Skills</h2>
          <div>
            {skills.map((skill, i) => (
              <div key={i} style={{ marginBottom: "1px" }}>
                {skill.category.trim() && <strong>{skill.category.trim()}: </strong>}
                <span>{skill.items.trim()}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Work Experience */}
      {experience.length > 0 && (
        <section>
          <h2 className="resume-section-heading">Work Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "5px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                <strong>
                  {exp.role}
                  {exp.role && exp.company ? " — " : ""}
                  {exp.company}
                </strong>
                <span style={{ fontStyle: "italic", whiteSpace: "nowrap" }}>{exp.dates}</span>
              </div>
              {exp.bullets.filter((b) => b.trim()).length > 0 && (
                <ul className="resume-bullets">
                  {exp.bullets
                    .filter((b) => b.trim())
                    .map((b, bi) => (
                      <li key={bi}>{b.trim()}</li>
                    ))}
                </ul>
              )}
              {exp.technologies.trim() && (
                <div style={{ fontSize: "9pt" }}>
                  <strong>Technologies:</strong> {exp.technologies.trim()}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section>
          <h2 className="resume-section-heading">Projects</h2>
          {projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: "5px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                <strong>{proj.title}</strong>
                <span style={{ fontStyle: "italic", whiteSpace: "nowrap" }}>{proj.dates}</span>
              </div>
              {(proj.githubUrl.trim() || proj.liveUrl.trim()) && (
                <div style={{ fontSize: "8.4pt", marginTop: "0.5px" }}>
                  {proj.githubUrl.trim() && (
                    <a href={toHref(proj.githubUrl)} target="_blank" rel="noreferrer">
                      {proj.githubUrl.trim()}
                    </a>
                  )}
                  {proj.githubUrl.trim() && proj.liveUrl.trim() && (
                    <span style={{ color: "#6b7280" }}> / </span>
                  )}
                  {proj.liveUrl.trim() && (
                    <a href={toHref(proj.liveUrl)} target="_blank" rel="noreferrer">
                      {proj.liveUrl.trim()}
                    </a>
                  )}
                </div>
              )}
              {proj.bullets.filter((b) => b.trim()).length > 0 && (
                <ul className="resume-bullets">
                  {proj.bullets
                    .filter((b) => b.trim())
                    .map((b, bi) => (
                      <li key={bi}>{b.trim()}</li>
                    ))}
                </ul>
              )}
              {proj.technologies.trim() && (
                <div style={{ fontSize: "9pt" }}>
                  <strong>Technologies:</strong> {proj.technologies.trim()}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section>
          <h2 className="resume-section-heading">Achievements</h2>
          <ul className="resume-bullets">
            {achievements.map((a, i) => (
              <li key={i}>{a.trim()}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section>
          <h2 className="resume-section-heading">Certifications</h2>
          <ul className="resume-bullets">
            {certifications.map((c, i) => (
              <li key={i}>{c.text.trim()}</li>
            ))}
          </ul>
          {data.certificationsVerifyUrl.trim() && (
            <div style={{ fontSize: "8.6pt", marginTop: "1px" }}>
              Verify at:{" "}
              <a
                href={toHref(data.certificationsVerifyUrl)}
                target="_blank"
                rel="noreferrer"
              >
                {data.certificationsVerifyUrl.trim()}
              </a>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
