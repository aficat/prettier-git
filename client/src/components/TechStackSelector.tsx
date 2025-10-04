import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { X, Search } from "lucide-react";

const TECH_CATEGORIES = {
  Design: [
    { id: "figma", name: "Figma", icon: "figma" },
    { id: "sketch", name: "Sketch", icon: "sketch" },
    { id: "xd", name: "Adobe XD", icon: "xd" },
  ],
  Frontend: [
    { id: "html", name: "HTML", icon: "html" },
    { id: "css", name: "CSS", icon: "css" },
    { id: "js", name: "JavaScript", icon: "js" },
    { id: "ts", name: "TypeScript", icon: "ts" },
    { id: "react", name: "React", icon: "react" },
    { id: "vue", name: "Vue", icon: "vue" },
    { id: "tailwind", name: "Tailwind", icon: "tailwind" },
  ],
  Backend: [
    { id: "nodejs", name: "Node.js", icon: "nodejs" },
    { id: "python", name: "Python", icon: "python" },
    { id: "java", name: "Java", icon: "java" },
    { id: "go", name: "Go", icon: "go" },
    { id: "rust", name: "Rust", icon: "rust" },
  ],
  Tools: [
    { id: "git", name: "Git", icon: "git" },
    { id: "docker", name: "Docker", icon: "docker" },
    { id: "vscode", name: "VS Code", icon: "vscode" },
    { id: "notion", name: "Notion", icon: "notion" },
  ],
};

interface TechStackSelectorProps {
  selected: string[];
  onChange: (selected: string[]) => void;
}

export default function TechStackSelector({ selected, onChange }: TechStackSelectorProps) {
  const [search, setSearch] = useState("");

  const allTech = Object.values(TECH_CATEGORIES).flat();
  const filteredTech = search
    ? allTech.filter(tech => 
        tech.name.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const toggleTech = (techId: string) => {
    if (selected.includes(techId)) {
      onChange(selected.filter(id => id !== techId));
    } else {
      onChange([...selected, techId]);
    }
  };

  const removeTech = (techId: string) => {
    onChange(selected.filter(id => id !== techId));
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          data-testid="input-tech-search"
          placeholder="Search technologies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selected.map(techId => {
            const tech = allTech.find(t => t.id === techId);
            if (!tech) return null;
            return (
              <Badge 
                key={techId} 
                variant="secondary" 
                className="gap-1.5 pr-1.5"
                data-testid={`badge-tech-${techId}`}
              >
                {tech.name}
                <button
                  data-testid={`button-remove-tech-${techId}`}
                  onClick={() => removeTech(techId)}
                  className="ml-1 hover-elevate active-elevate-2 rounded-sm p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            );
          })}
        </div>
      )}

      <div className="space-y-4">
        {filteredTech ? (
          <div className="flex flex-wrap gap-2">
            {filteredTech.map(tech => (
              <Badge
                key={tech.id}
                variant={selected.includes(tech.id) ? "default" : "outline"}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => toggleTech(tech.id)}
                data-testid={`button-tech-${tech.id}`}
              >
                {tech.name}
              </Badge>
            ))}
          </div>
        ) : (
          Object.entries(TECH_CATEGORIES).map(([category, techs]) => (
            <div key={category} className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {techs.map(tech => (
                  <Badge
                    key={tech.id}
                    variant={selected.includes(tech.id) ? "default" : "outline"}
                    className="cursor-pointer hover-elevate active-elevate-2"
                    onClick={() => toggleTech(tech.id)}
                    data-testid={`button-tech-${tech.id}`}
                  >
                    {tech.name}
                  </Badge>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
