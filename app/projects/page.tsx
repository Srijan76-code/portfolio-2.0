import React from "react";
import BuildJourney from "../_components/BuildJourney";

export const metadata = {
  title: "Build Journey | Projects",
  description: "A chronological timeline of how my engineering evolved.",
};

export default function ProjectsPage() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <BuildJourney />
    </main>
  );
}
