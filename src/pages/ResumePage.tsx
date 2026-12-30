import { useState } from "react";
import { Download, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { ResumePreview } from "../components/ResumePreview";
import { EMPTY_RESUME, SAMPLE_RESUME } from "../data/sampleResume";
import type { ResumeData } from "../types";

export function ResumePage() {
  const [resume, setResume] = useState<ResumeData>(EMPTY_RESUME);
  const [targetRole, setTargetRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [aiLoading, setAiLoading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function polishFullResume() {
    setAiLoading("tailor");
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "tailor",
          targetRole: targetRole.trim() || resume.subtitle || "Software Engineer",
          jobDescription,
          resume,
        }),
      });
      const data = (await res.json()) as {
        tailored?: {
          summary?: string;
          experience?: Array<{ bullets?: string[] }>;
          projects?: Array<{ bullets?: string[] }>;
        };
        error?: string;
      };
      if (!res.ok || data.error || !data.tailored) {
        throw new Error(data.error || "Could not polish resume.");
      }
      setResume((prev) => ({
        ...prev,
        summary: data.tailored?.summary || prev.summary,
        experience: prev.experience.map((exp, i) => ({
          ...exp,
          bullets: data.tailored?.experience?.[i]?.bullets?.length
            ? data.tailored.experience[i].bullets!
            : exp.bullets,
        })),
        projects: prev.projects.map((proj, i) => ({
          ...proj,
          bullets: data.tailored?.projects?.[i]?.bullets?.length
            ? data.tailored.projects[i].bullets!
            : proj.bullets,
        })),
      }));
      setNotice("Resume polished.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "AI polish failed.");
    } finally {
      setAiLoading(null);
    }
  }

  async function polishSummary() {
    setAiLoading("summary");
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "summary",
          targetRole: targetRole.trim() || resume.subtitle || "Software Engineer",
          jobDescription,
          resume,
        }),
      });
      const data = (await res.json()) as { summary?: string; error?: string };
      if (!res.ok || data.error || !data.summary) {
        throw new Error(data.error || "Could not generate summary.");
      }
      setResume((prev) => ({ ...prev, summary: data.summary! }));
      setNotice("Summary updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Summary generation failed.");
    } finally {
      setAiLoading(null);
    }
  }

  return (
    <div className="hero-gradient min-h-screen overflow-x-clip pb-12 print:min-h-0 print:bg-white print:bg-none print:pb-0 print-only-full">
      <PageHeader
        eyebrow="ATS Resume Builder"
        title="Single-page navy serif resume"
        subtitle="Edit your details with live A4 preview, optional AI tailoring, and crisp PDF export."
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setResume(SAMPLE_RESUME)}
              className="rounded-full border border-white/50 bg-white/15 px-4 py-2 font-condensed text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-white hover:text-ink"
            >
              Load example
            </button>
            <button
              onClick={() => setResume(EMPTY_RESUME)}
              className="rounded-full border border-white/50 bg-white/15 px-4 py-2 font-condensed text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-white hover:text-ink"
            >
              Clear
            </button>
            <button
              onClick={() => window.print()}
              className="btn-peach flex items-center gap-2 px-5 py-2 text-xs uppercase"
            >
              <span className="inline-flex items-center gap-2">
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </span>
            </button>
          </div>
        }
      />

      <div className="relative z-10 mx-auto max-w-[1520px] px-4 sm:px-8 print-only-full">
        <div className="grid gap-6 xl:grid-cols-[minmax(380px,460px)_1fr] print-only-full">
        {/* Left: Editor Panel */}
        <div className="no-print min-w-0 space-y-4">
          <div className="panel space-y-3 p-4 sm:p-5">
            <div className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
              Tailor with AI
            </div>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Target role (e.g. Python Intern)"
              className="field w-full px-3 py-2 text-xs"
            />
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={2}
              placeholder="Optional job description"
              className="field w-full resize-y px-3 py-2 text-xs"
            />
            <button
              onClick={polishFullResume}
              disabled={aiLoading !== null}
              className="btn-peach flex w-full items-center justify-center gap-2 py-2.5 text-xs uppercase"
            >
              {aiLoading === "tailor" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Polishing
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Polish resume
                </>
              )}
            </button>
            {error && <p className="alert-error px-3 py-2 text-xs">{error}</p>}
            {notice && <p className="alert-info px-3 py-2 text-xs">{notice}</p>}
          </div>

          <div className="panel space-y-2.5 p-4 sm:p-5">
            <div className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
              Header & contact
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs sm:col-span-2"
                placeholder="Full name"
                value={resume.name}
                onChange={(e) => setResume({ ...resume, name: e.target.value })}
              />
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs sm:col-span-2"
                placeholder="Headline (e.g. Computer Science Undergraduate)"
                value={resume.subtitle}
                onChange={(e) => setResume({ ...resume, subtitle: e.target.value })}
              />
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs"
                placeholder="City, Country"
                value={resume.location}
                onChange={(e) => setResume({ ...resume, location: e.target.value })}
              />
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs"
                placeholder="Phone"
                value={resume.phone}
                onChange={(e) => setResume({ ...resume, phone: e.target.value })}
              />
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs sm:col-span-2"
                placeholder="Email"
                value={resume.email}
                onChange={(e) => setResume({ ...resume, email: e.target.value })}
              />
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs"
                placeholder="LinkedIn URL"
                value={resume.linkedin}
                onChange={(e) => setResume({ ...resume, linkedin: e.target.value })}
              />
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs"
                placeholder="GitHub URL"
                value={resume.github}
                onChange={(e) => setResume({ ...resume, github: e.target.value })}
              />
              <input
                className="field min-w-0 w-full px-3 py-2 text-xs sm:col-span-2"
                placeholder="Portfolio URL (optional)"
                value={resume.portfolio}
                onChange={(e) => setResume({ ...resume, portfolio: e.target.value })}
              />
            </div>
          </div>

          <div className="panel space-y-2 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
                Professional summary
              </span>
              <button
                onClick={polishSummary}
                disabled={aiLoading !== null}
                className="flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
              >
                {aiLoading === "summary" ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Sparkles className="h-3 w-3" />
                )}
                Rewrite
              </button>
            </div>
            <textarea
              rows={3}
              className="field w-full resize-y px-3 py-2 text-xs"
              value={resume.summary}
              onChange={(e) => setResume({ ...resume, summary: e.target.value })}
              placeholder="2–3 concise sentences summarizing your background and goal"
            />
          </div>

          <div className="panel space-y-3 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
                Education
              </span>
              <button
                onClick={() =>
                  setResume({
                    ...resume,
                    education: [
                      ...resume.education,
                      { institution: "", degree: "", dates: "", details: "" },
                    ],
                  })
                }
                className="flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
            {resume.education.map((edu, i) => (
              <div key={i} className="space-y-2 rounded-xl border border-line bg-cream-soft p-3">
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setResume({
                        ...resume,
                        education: resume.education.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-muted hover:text-red-600"
                    aria-label="Remove education"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                  placeholder="Institution, City"
                  value={edu.institution}
                  onChange={(e) => {
                    const next = [...resume.education];
                    next[i] = { ...next[i], institution: e.target.value };
                    setResume({ ...resume, education: next });
                  }}
                />
                <input
                  className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                  placeholder="Degree & major"
                  value={edu.degree}
                  onChange={(e) => {
                    const next = [...resume.education];
                    next[i] = { ...next[i], degree: e.target.value };
                    setResume({ ...resume, education: next });
                  }}
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="Start – End"
                    value={edu.dates}
                    onChange={(e) => {
                      const next = [...resume.education];
                      next[i] = { ...next[i], dates: e.target.value };
                      setResume({ ...resume, education: next });
                    }}
                  />
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="CGPA / GPA"
                    value={edu.details}
                    onChange={(e) => {
                      const next = [...resume.education];
                      next[i] = { ...next[i], details: e.target.value };
                      setResume({ ...resume, education: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="panel space-y-2.5 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
                Skills
              </span>
              <button
                onClick={() =>
                  setResume({
                    ...resume,
                    skills: [...resume.skills, { category: "", items: "" }],
                  })
                }
                className="flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add row
              </button>
            </div>
            {resume.skills.map((skill, i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_auto] items-center gap-2 sm:grid-cols-[120px_1fr_auto]"
              >
                <input
                  className="field col-span-2 min-w-0 w-full px-2.5 py-1.5 text-xs sm:col-span-1"
                  placeholder="Category"
                  value={skill.category}
                  onChange={(e) => {
                    const next = [...resume.skills];
                    next[i] = { ...next[i], category: e.target.value };
                    setResume({ ...resume, skills: next });
                  }}
                />
                <input
                  className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                  placeholder="Comma-separated skills"
                  value={skill.items}
                  onChange={(e) => {
                    const next = [...resume.skills];
                    next[i] = { ...next[i], items: e.target.value };
                    setResume({ ...resume, skills: next });
                  }}
                />
                <button
                  onClick={() =>
                    setResume({
                      ...resume,
                      skills: resume.skills.filter((_, idx) => idx !== i),
                    })
                  }
                  className="text-muted hover:text-red-600"
                  aria-label="Remove skill row"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="panel space-y-3 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
                Work experience
              </span>
              <button
                onClick={() =>
                  setResume({
                    ...resume,
                    experience: [
                      ...resume.experience,
                      { role: "", company: "", dates: "", bullets: [""], technologies: "" },
                    ],
                  })
                }
                className="flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
            {resume.experience.map((exp, i) => (
              <div key={i} className="space-y-2 rounded-xl border border-line bg-cream-soft p-3">
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setResume({
                        ...resume,
                        experience: resume.experience.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-muted hover:text-red-600"
                    aria-label="Remove experience"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) => {
                    const next = [...resume.experience];
                    next[i] = { ...next[i], role: e.target.value };
                    setResume({ ...resume, experience: next });
                  }}
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...resume.experience];
                      next[i] = { ...next[i], company: e.target.value };
                      setResume({ ...resume, experience: next });
                    }}
                  />
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="Dates"
                    value={exp.dates}
                    onChange={(e) => {
                      const next = [...resume.experience];
                      next[i] = { ...next[i], dates: e.target.value };
                      setResume({ ...resume, experience: next });
                    }}
                  />
                </div>
                <textarea
                  rows={3}
                  className="field min-w-0 w-full resize-y px-2.5 py-1.5 text-xs"
                  placeholder="One bullet point per line"
                  value={exp.bullets.join("\n")}
                  onChange={(e) => {
                    const next = [...resume.experience];
                    next[i] = { ...next[i], bullets: e.target.value.split("\n") };
                    setResume({ ...resume, experience: next });
                  }}
                />
                <input
                  className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                  placeholder="Technologies"
                  value={exp.technologies}
                  onChange={(e) => {
                    const next = [...resume.experience];
                    next[i] = { ...next[i], technologies: e.target.value };
                    setResume({ ...resume, experience: next });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="panel space-y-3 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
                Projects
              </span>
              <button
                onClick={() =>
                  setResume({
                    ...resume,
                    projects: [
                      ...resume.projects,
                      {
                        title: "",
                        dates: "",
                        githubUrl: "",
                        liveUrl: "",
                        bullets: [""],
                        technologies: "",
                      },
                    ],
                  })
                }
                className="flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
            {resume.projects.map((proj, i) => (
              <div key={i} className="space-y-2 rounded-xl border border-line bg-cream-soft p-3">
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setResume({
                        ...resume,
                        projects: resume.projects.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-muted hover:text-red-600"
                    aria-label="Remove project"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_110px]">
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="Project title"
                    value={proj.title}
                    onChange={(e) => {
                      const next = [...resume.projects];
                      next[i] = { ...next[i], title: e.target.value };
                      setResume({ ...resume, projects: next });
                    }}
                  />
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="Date"
                    value={proj.dates}
                    onChange={(e) => {
                      const next = [...resume.projects];
                      next[i] = { ...next[i], dates: e.target.value };
                      setResume({ ...resume, projects: next });
                    }}
                  />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="GitHub link"
                    value={proj.githubUrl}
                    onChange={(e) => {
                      const next = [...resume.projects];
                      next[i] = { ...next[i], githubUrl: e.target.value };
                      setResume({ ...resume, projects: next });
                    }}
                  />
                  <input
                    className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                    placeholder="Live URL (optional)"
                    value={proj.liveUrl}
                    onChange={(e) => {
                      const next = [...resume.projects];
                      next[i] = { ...next[i], liveUrl: e.target.value };
                      setResume({ ...resume, projects: next });
                    }}
                  />
                </div>
                <textarea
                  rows={3}
                  className="field min-w-0 w-full resize-y px-2.5 py-1.5 text-xs"
                  placeholder="One bullet point per line"
                  value={proj.bullets.join("\n")}
                  onChange={(e) => {
                    const next = [...resume.projects];
                    next[i] = { ...next[i], bullets: e.target.value.split("\n") };
                    setResume({ ...resume, projects: next });
                  }}
                />
                <input
                  className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
                  placeholder="Technologies"
                  value={proj.technologies}
                  onChange={(e) => {
                    const next = [...resume.projects];
                    next[i] = { ...next[i], technologies: e.target.value };
                    setResume({ ...resume, projects: next });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="panel space-y-2 p-4 sm:p-5">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
              Achievements
            </span>
            <textarea
              rows={3}
              className="field min-w-0 w-full resize-y px-2.5 py-1.5 text-xs"
              placeholder="One achievement per line"
              value={resume.achievements.join("\n")}
              onChange={(e) =>
                setResume({ ...resume, achievements: e.target.value.split("\n") })
              }
            />
          </div>

          <div className="panel space-y-2 p-4 sm:p-5">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-teal">
              Certifications
            </span>
            <textarea
              rows={3}
              className="field min-w-0 w-full resize-y px-2.5 py-1.5 text-xs"
              placeholder="One certification per line"
              value={resume.certifications.map((c) => c.text).join("\n")}
              onChange={(e) =>
                setResume({
                  ...resume,
                  certifications: e.target.value.split("\n").map((text) => ({ text })),
                })
              }
            />
            <input
              className="field min-w-0 w-full px-2.5 py-1.5 text-xs"
              placeholder="Verification URL (optional)"
              value={resume.certificationsVerifyUrl}
              onChange={(e) =>
                setResume({ ...resume, certificationsVerifyUrl: e.target.value })
              }
            />
          </div>
        </div>

        {/* Right: Live Printable Preview */}
        <div className="min-w-0 overflow-x-auto pb-8 print-only-full">
          <ResumePreview data={resume} />
        </div>
        </div>
      </div>
    </div>
  );
}
