import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export interface Project {
  name: string;
  description: string;
  tech: string;
}

interface ProjectInputProps {
  projects: Project[];
  onChange: (projects: Project[]) => void;
}

export default function ProjectInput({ projects, onChange }: ProjectInputProps) {
  const addProject = () => {
    onChange([...projects, { name: "", description: "", tech: "" }]);
  };

  const updateProject = (index: number, field: keyof Project, value: string) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeProject = (index: number) => {
    onChange(projects.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      {projects.map((project, index) => (
        <div key={index} className="space-y-3 p-4 rounded-lg border border-border bg-card/50">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Project {index + 1}</Label>
            <Button
              data-testid={`button-remove-project-${index}`}
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => removeProject(index)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="space-y-2">
            <Label htmlFor={`project-name-${index}`} className="text-sm">Repository Name</Label>
            <Input
              id={`project-name-${index}`}
              data-testid={`input-project-name-${index}`}
              placeholder="awesome-project"
              value={project.name}
              onChange={(e) => updateProject(index, "name", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`project-desc-${index}`} className="text-sm">Description</Label>
            <Textarea
              id={`project-desc-${index}`}
              data-testid={`input-project-description-${index}`}
              placeholder="A brief description of what this project does"
              value={project.description}
              onChange={(e) => updateProject(index, "description", e.target.value)}
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`project-tech-${index}`} className="text-sm">Tech Stack</Label>
            <Input
              id={`project-tech-${index}`}
              data-testid={`input-project-tech-${index}`}
              placeholder="React, TypeScript, Tailwind"
              value={project.tech}
              onChange={(e) => updateProject(index, "tech", e.target.value)}
            />
          </div>
        </div>
      ))}
      <Button
        data-testid="button-add-project"
        variant="outline"
        onClick={addProject}
        className="w-full"
      >
        Add Project
      </Button>
    </div>
  );
}
