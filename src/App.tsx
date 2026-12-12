/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { TechStackSection } from './components/TechStackSection';
import { ExperienceSection } from './components/ExperienceSection';
import { DeveloperIdAndShowreel } from './components/DeveloperIdAndShowreel';
import { InsightsAndGallery } from './components/InsightsAndGallery';
import { ConnectSection } from './components/ConnectSection';
import { SectionRuler } from './components/SectionRuler';
import { ScrollBotCompanion } from './components/ScrollBotCompanion';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060607] text-zinc-100">
      <Navbar onConnectClick={() => scrollToSection('connect')} />
      <SectionRuler />
      <ScrollBotCompanion />

      <main>
        <HeroSection
          onExploreProjects={() => scrollToSection('capabilities')}
          onOpenConnect={() => scrollToSection('connect')}
        />
        <CapabilitiesSection />
        <TechStackSection />
        <ExperienceSection />
        <DeveloperIdAndShowreel />
        <InsightsAndGallery />
        <ConnectSection />
      </main>
    </div>
  );
}
