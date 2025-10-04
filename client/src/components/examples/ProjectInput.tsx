import { useState } from 'react';
import ProjectInput, { type Project } from '../ProjectInput';

export default function ProjectInputExample() {
  const [projects, setProjects] = useState<Project[]>([
    { name: "cool-app", description: "An awesome application", tech: "React, Node.js" }
  ]);
  
  return (
    <div className="p-6">
      <ProjectInput projects={projects} onChange={setProjects} />
    </div>
  );
}
