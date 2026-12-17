import "@/App.css";
import "@/theme.css";
import { ThemeProvider } from "next-themes";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Landing from "@/pages/Landing";
import Team from "@/pages/Team";
import Testimonials from "@/pages/Testimonials";
import SpringboardAlumni from "@/pages/SpringboardAlumni";
import Audit from "@/pages/Audit";
import Blog from "@/pages/Blog";
import SyntheticColleagues from "@/pages/SyntheticColleagues";
import Studio from "@/pages/Studio";
import TileMile from "@/pages/TileMile";
import Offer from "@/pages/Offer";
import Chatbot from "@/components/site/Chatbot";

function App() {
  const basename = window.location.hostname.endsWith("github.io")
    ? "/Nex-3-Emergent"
    : "/";

  return (
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} storageKey="nex3-theme">
    <div className="App grain">
      <BrowserRouter
        basename={basename}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/team" element={<Team />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/studio/tilemile" element={<TileMile />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/audit" element={<Audit />} />
          <Route path="/agent-program" element={<Offer />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/synthetic-colleagues" element={<SyntheticColleagues />} />
        <Route path="/springboard/alumni" element={<SpringboardAlumni />} />
        </Routes>
        <Chatbot />
      </BrowserRouter>
      <Toaster position="bottom-right" />
    </div>
    </ThemeProvider>
  );
}

export default App;

