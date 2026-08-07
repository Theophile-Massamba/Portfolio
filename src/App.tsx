import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { RecruiterMatchSection } from './components/RecruiterMatchSection';
import { SkillsAndCareerSection } from './components/SkillsAndCareerSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { AiRecruiterAssistant } from './components/AiRecruiterAssistant';
import { PrintableCvModal } from './components/PrintableCvModal';
import { ContactModal } from './components/ContactModal';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDED] font-sans selection:bg-indigo-600 selection:text-white">
      {/* Header */}
      <Header
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
        onOpenCvModal={() => setCvModalOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* Hero Section */}
      <HeroSection
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* 4 Flagship Projects Section */}
      <ProjectsSection
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Recruiter Job Match Calculator */}
      <RecruiterMatchSection
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* Skills Matrix & Education / Career Timeline */}
      <SkillsAndCareerSection />

      {/* Footer */}
      <Footer
        onOpenCvModal={() => setCvModalOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={() => setContactModalOpen(true)}
      />

      <AiRecruiterAssistant
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      <PrintableCvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </div>
  );
}
