// src/components/home/Home.jsx
import React from 'react';
import Hero from './Hero';
import StatsSection from './StatsSection';
import GoalsSection from './GoalsSection';
import ProgramsSection from './ProgramsSection';
import ValuesSection from './ValuesSection';
import PartnersSection from './PartnersSection';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <GoalsSection />
      <ValuesSection />
      <ProgramsSection />
      <PartnersSection />
    </>
  );
}