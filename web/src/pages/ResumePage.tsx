import { useEffect, useState } from "react";
import {
  Download,
  Loader2,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { ResumePreview } from "../components/ResumePreview";
import { EMPTY_RESUME, SAMPLE_RESUME } from "../data/sampleResume";
import type { ResumeData } from "../types";

const STORAGE_KEY = "eduagent_resume_v1";

function loadInitialResume(): ResumeData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) as ResumeData;
  } catch {
    // ignore invalid localStorage data
  }
  return SAMPLE_RESUME;
}

export function ResumePage() {
  const [resume, setResume] = useState<ResumeData>(loadInitialResume);
  const [targetRole, setTargetRole] = useState("Python / AI Intern");
  const [jobDescription, setJobDescription] = useState("");
  const [aiLoading, setAiLoading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // ignore storage quota errors
    }
  }, [resume]);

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
          targetRole,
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
      setNotice("Resume polished and tailored for your target role.");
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
          targetRole,
          jobDescription,
          resume,
        }),
      });
      const data = (await res.json()) as { summary?: string; error?: string };
      if (!res.ok || data.error || !data.summary) {
        throw new Error(data.error || "Could not generate summary.");
      }
      setResume((prev) => ({ ...prev, summary: data.summary! }));
      setNotice("Professional summary updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Summary generation failed.");
    } finally {
      setAiLoading(null);
    }
  }

  function handleDownloadPdf() {
    window.print();
  }

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 print-only-full">
      {/* Top Toolbar */}
      <div className="no-print edu-card mb-5 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            ATS Navy Serif Template
          </div>
          <h1 className="text-lg font-bold text-[#e8f4f6]">Resume Builder</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setResume(SAMPLE_RESUME)}
            className="flex items-center gap-1.5 rounded-lg border border-accent/25 px-3 py-2 text-xs text-[#cfe3e8] hover:bg-surface"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Load Sample
          </button>
          <button
            onClick={() => setResume(EMPTY_RESUME)}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#8eb8c0] hover:bg-surface"
          >
            Clear
          </button>
          <button
            onClick={handleDownloadPdf}
            className="edu-btn flex items-center gap-2 px-4 py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" /> Download PDF
          </button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="grid gap-6 xl:grid-cols-[minmax(380px,460px)_1fr] print-only-full">
        {/* Left: Editor Panel */}
        <div className="no-print space-y-4">
          {/* AI Tailor Card */}
          <div className="edu-card space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                AI Tailor & Polish
              </span>
            </div>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Target role (e.g. Python / AI Intern)"
              className="edu-input w-full px-3 py-2 text-xs"
            />
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={2}
              placeholder="Optional: paste a job description to tailor wording..."
              className="edu-input w-full resize-y px-3 py-2 text-xs"
            />
            <button
              onClick={polishFullResume}
              disabled={aiLoading !== null}
              className="edu-btn flex w-full items-center justify-center gap-2 py-2.5 text-xs"
            >
              {aiLoading === "tailor" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Polishing Resume...
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" /> Polish Entire Resume with AI
                </>
              )}
            </button>
            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {error}
              </p>
            )}
            {notice && (
              <p className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-xs text-accent">
                {notice}
              </p>
            )}
          </div>

          {/* Contact Info */}
          <div className="edu-card space-y-2.5 p-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Header & Contact
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                className="edu-input px-3 py-2 text-xs sm:col-span-2"
                placeholder="Full Name"
                value={resume.name}
                onChange={(e) => setResume({ ...resume, name: e.target.value })}
              />
              <input
                className="edu-input px-3 py-2 text-xs sm:col-span-2"
                placeholder="Subtitle (e.g. Computer Science (AI) Undergraduate)"
                value={resume.subtitle}
                onChange={(e) => setResume({ ...resume, subtitle: e.target.value })}
              />
              <input
                className="edu-input px-3 py-2 text-xs"
                placeholder="Location"
                value={resume.location}
                onChange={(e) => setResume({ ...resume, location: e.target.value })}
              />
              <input
                className="edu-input px-3 py-2 text-xs"
                placeholder="Phone"
                value={resume.phone}
                onChange={(e) => setResume({ ...resume, phone: e.target.value })}
              />
              <input
                className="edu-input px-3 py-2 text-xs sm:col-span-2"
                placeholder="Email"
                value={resume.email}
                onChange={(e) => setResume({ ...resume, email: e.target.value })}
              />
              <input
                className="edu-input px-3 py-2 text-xs"
                placeholder="LinkedIn URL"
                value={resume.linkedin}
                onChange={(e) => setResume({ ...resume, linkedin: e.target.value })}
              />
              <input
                className="edu-input px-3 py-2 text-xs"
                placeholder="GitHub URL"
                value={resume.github}
                onChange={(e) => setResume({ ...resume, github: e.target.value })}
              />
              <input
                className="edu-input px-3 py-2 text-xs sm:col-span-2"
                placeholder="Portfolio URL (optional)"
                value={resume.portfolio}
                onChange={(e) => setResume({ ...resume, portfolio: e.target.value })}
              />
            </div>
          </div>

          {/* Summary */}
          <div className="edu-card space-y-2 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Professional Summary
              </span>
              <button
                onClick={polishSummary}
                disabled={aiLoading !== null}
                className="flex items-center gap-1 text-[11px] text-accent hover:underline"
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
              className="edu-input w-full resize-y px-3 py-2 text-xs"
              value={resume.summary}
              onChange={(e) => setResume({ ...resume, summary: e.target.value })}
              placeholder="2-3 concise sentences highlighting your strengths and goal..."
            />
          </div>

          {/* Education */}
          <div className="edu-card space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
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
                className="flex items-center gap-1 text-[11px] text-accent hover:underline"
              >
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
            {resume.education.map((edu, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-accent/10 p-3">
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setResume({
                        ...resume,
                        education: resume.education.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-muted hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  className="edu-input w-full px-2.5 py-1.5 text-xs"
                  placeholder="Institution, City"
                  value={edu.institution}
                  onChange={(e) => {
                    const next = [...resume.education];
                    next[i] = { ...next[i], institution: e.target.value };
                    setResume({ ...resume, education: next });
                  }}
                />
                <input
                  className="edu-input w-full px-2.5 py-1.5 text-xs"
                  placeholder="Degree & Major"
                  value={edu.degree}
                  onChange={(e) => {
                    const next = [...resume.education];
                    next[i] = { ...next[i], degree: e.target.value };
                    setResume({ ...resume, education: next });
                  }}
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
                    placeholder="Aug 2024 – May 2028"
                    value={edu.dates}
                    onChange={(e) => {
                      const next = [...resume.education];
                      next[i] = { ...next[i], dates: e.target.value };
                      setResume({ ...resume, education: next });
                    }}
                  />
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
                    placeholder="CGPA: 8.5 / 10"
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

          {/* Skills */}
          <div className="edu-card space-y-2.5 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Skills
              </span>
              <button
                onClick={() =>
                  setResume({
                    ...resume,
                    skills: [...resume.skills, { category: "", items: "" }],
                  })
                }
                className="flex items-center gap-1 text-[11px] text-accent hover:underline"
              >
                <Plus className="h-3 w-3" /> Add Row
              </button>
            </div>
            {resume.skills.map((skill, i) => (
              <div key={i} className="grid grid-cols-[120px_1fr_auto] items-center gap-2">
                <input
                  className="edu-input px-2.5 py-1.5 text-xs"
                  placeholder="Category"
                  value={skill.category}
                  onChange={(e) => {
                    const next = [...resume.skills];
                    next[i] = { ...next[i], category: e.target.value };
                    setResume({ ...resume, skills: next });
                  }}
                />
                <input
                  className="edu-input px-2.5 py-1.5 text-xs"
                  placeholder="Python, React, SQL..."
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
                  className="text-muted hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Work Experience */}
          <div className="edu-card space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Work Experience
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
                className="flex items-center gap-1 text-[11px] text-accent hover:underline"
              >
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
            {resume.experience.map((exp, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-accent/10 p-3">
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setResume({
                        ...resume,
                        experience: resume.experience.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-muted hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  className="edu-input w-full px-2.5 py-1.5 text-xs"
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) => {
                    const next = [...resume.experience];
                    next[i] = { ...next[i], role: e.target.value };
                    setResume({ ...resume, experience: next });
                  }}
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
                    placeholder="Company (Remote)"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...resume.experience];
                      next[i] = { ...next[i], company: e.target.value };
                      setResume({ ...resume, experience: next });
                    }}
                  />
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
                    placeholder="Jul 2026 – Present"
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
                  className="edu-input w-full resize-y px-2.5 py-1.5 text-xs"
                  placeholder="One bullet point per line..."
                  value={exp.bullets.join("\n")}
                  onChange={(e) => {
                    const next = [...resume.experience];
                    next[i] = { ...next[i], bullets: e.target.value.split("\n") };
                    setResume({ ...resume, experience: next });
                  }}
                />
                <input
                  className="edu-input w-full px-2.5 py-1.5 text-xs"
                  placeholder="Technologies: Python, Git..."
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

          {/* Projects */}
          <div className="edu-card space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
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
                className="flex items-center gap-1 text-[11px] text-accent hover:underline"
              >
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
            {resume.projects.map((proj, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-accent/10 p-3">
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setResume({
                        ...resume,
                        projects: resume.projects.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-muted hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-[1fr_110px] gap-2">
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
                    placeholder="Project Title"
                    value={proj.title}
                    onChange={(e) => {
                      const next = [...resume.projects];
                      next[i] = { ...next[i], title: e.target.value };
                      setResume({ ...resume, projects: next });
                    }}
                  />
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
                    placeholder="Jul 2026"
                    value={proj.dates}
                    onChange={(e) => {
                      const next = [...resume.projects];
                      next[i] = { ...next[i], dates: e.target.value };
                      setResume({ ...resume, projects: next });
                    }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
                    placeholder="GitHub link"
                    value={proj.githubUrl}
                    onChange={(e) => {
                      const next = [...resume.projects];
                      next[i] = { ...next[i], githubUrl: e.target.value };
                      setResume({ ...resume, projects: next });
                    }}
                  />
                  <input
                    className="edu-input px-2.5 py-1.5 text-xs"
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
                  className="edu-input w-full resize-y px-2.5 py-1.5 text-xs"
                  placeholder="One bullet point per line..."
                  value={proj.bullets.join("\n")}
                  onChange={(e) => {
                    const next = [...resume.projects];
                    next[i] = { ...next[i], bullets: e.target.value.split("\n") };
                    setResume({ ...resume, projects: next });
                  }}
                />
                <input
                  className="edu-input w-full px-2.5 py-1.5 text-xs"
                  placeholder="Technologies: React, Gemini API..."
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

          {/* Achievements */}
          <div className="edu-card space-y-2 p-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Achievements
            </span>
            <textarea
              rows={3}
              className="edu-input w-full resize-y px-2.5 py-1.5 text-xs"
              placeholder="One achievement per line..."
              value={resume.achievements.join("\n")}
              onChange={(e) =>
                setResume({ ...resume, achievements: e.target.value.split("\n") })
              }
            />
          </div>

          {/* Certifications */}
          <div className="edu-card space-y-2 p-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Certifications
            </span>
            <textarea
              rows={3}
              className="edu-input w-full resize-y px-2.5 py-1.5 text-xs"
              placeholder="One certification per line (e.g. Python — freeCodeCamp (2026))"
              value={resume.certifications.map((c) => c.text).join("\n")}
              onChange={(e) =>
                setResume({
                  ...resume,
                  certifications: e.target.value.split("\n").map((text) => ({ text })),
                })
              }
            />
            <input
              className="edu-input w-full px-2.5 py-1.5 text-xs"
              placeholder="Verify URL (optional)"
              value={resume.certificationsVerifyUrl}
              onChange={(e) =>
                setResume({ ...resume, certificationsVerifyUrl: e.target.value })
              }
            />
          </div>
        </div>

        {/* Right: Live Printable Preview */}
        <div className="overflow-x-auto pb-8 print-only-full">
          <div className="no-print mb-2 flex items-center justify-between px-1 text-[11px] font-mono text-muted">
            <span>LIVE A4 PREVIEW · AUTO-SAVED LOCALLY</span>
            <span>Tip: Enable &ldquo;Background graphics&rdquo; if printing</span>
          </div>
          <ResumePreview data={resume} />
        </div>
      </div>
    </div>
  );
}
