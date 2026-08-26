import { useState, useMemo } from "react";
import { THEME, FONT_STACK, NAV_LINKS, PROJECTS, SOCIAL_LINKS } from "./data/content";
import { useActiveSection } from "./hooks/useActiveSection";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ProjectsSection } from "./components/ProjectsSection";
import { ProjectModal } from "./components/ProjectModal";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import "./App.css";

// App — composes everything, owns the one piece of shared state
// (which project modal is open) and passes data down as props.
function App({ brandName = "Chido Mudhabura" }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const sectionIds = useMemo(() => NAV_LINKS.map((l) => l.href), []);
  const activeHref = useActiveSection(sectionIds);

  return (
    <div style={{ background: THEME.background, fontFamily: FONT_STACK }} className="app min-h-screen">
      <Navbar brandName={brandName} links={NAV_LINKS} activeHref={activeHref} />

      <main>
        <Hero
          headline="I turn ideas into digital experiences that connect, engage and convert."
          description="A digital marketing strategist and designer focusing on scalable campaigns, intuitive brand experiences, and data-driven growth."
        />

        <About
          heading="A Little About Me"
          paragraphs={[
            "I bridge the gap between creative storytelling and analytical strategy. With a background in comprehensive digital marketing, I specialize in crafting campaigns that don't just look good, but perform exceptionally well across all measurable metrics.",
            "My approach is deeply collaborative and iteratively data-driven. Whether it's redefining a brand's social presence or architecting a robust SEO strategy, I believe in utilizing the best tools and insights to deliver meaningful, scalable results that align with overarching business objectives.",
          ]}
        />

        <ProjectsSection
          heading="Selected Work"
          description="A collection of strategies, campaigns, and digital products designed for impact."
          projects={PROJECTS}
          onOpenProject={setSelectedProject}
        />

        <ContactSection
          heading="Let's Create Something Meaningful"
          description="Ready to elevate your digital presence? I'm currently available for freelance projects and full-time opportunities."
          socialLinks={SOCIAL_LINKS}
        />
      </main>

      <Footer name={brandName} year={new Date().getFullYear()} socialLinks={SOCIAL_LINKS} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
