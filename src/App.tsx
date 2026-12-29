import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HrPage } from "./pages/HrPage";
import { ResearchPage } from "./pages/ResearchPage";
import { ResumePage } from "./pages/ResumePage";
import { TechnicalPage } from "./pages/TechnicalPage";
import type { PageId } from "./types";

export function App() {
  const [page, setPage] = useState<PageId>("home");

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar activePage={page} onNavigate={setPage} />
      <main>
        {page === "home" && <ResearchPage onNavigate={setPage} />}
        {page === "technical" && <TechnicalPage />}
        {page === "hr" && <HrPage />}
        {page === "resume" && <ResumePage />}
      </main>
    </div>
  );
}

export default App;
