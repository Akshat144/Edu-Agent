import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { PageLoader } from "./components/PageLoader";
import { HomePage } from "./pages/HomePage";
import { HrPage } from "./pages/HrPage";
import { ResearchPage } from "./pages/ResearchPage";
import { ResumePage } from "./pages/ResumePage";
import { TechnicalPage } from "./pages/TechnicalPage";
import type { PageId } from "./types";

export function App() {
  const [page, setPage] = useState<PageId>("home");
  const [initialTopic, setInitialTopic] = useState("");

  function handleNavigate(nextPage: PageId, topic?: string) {
    if (topic !== undefined) {
      setInitialTopic(topic);
    } else if (nextPage !== "research") {
      setInitialTopic("");
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <PageLoader />
      <Navbar activePage={page} onNavigate={(p) => handleNavigate(p)} />
      <main key={page} className="page-enter">
        {page === "home" && <HomePage onNavigate={handleNavigate} />}
        {page === "research" && <ResearchPage initialTopic={initialTopic} />}
        {page === "technical" && <TechnicalPage />}
        {page === "hr" && <HrPage />}
        {page === "resume" && <ResumePage />}
      </main>
    </div>
  );
}

export default App;
