import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PreviewPanelProps {
  username: string;
  name: string;
  bio: string;
  currentProject: string;
  funFact: string;
  techStack: string[];
  theme: string;
  projects: Array<{ name: string; description: string; tech: string }>;
  socialLinks: {
    linkedin: string;
    twitter: string;
    portfolio: string;
    behance: string;
    dribbble: string;
  };
}

export default function PreviewPanel({
  username,
  name,
  bio,
  currentProject,
  funFact,
  techStack,
  theme,
  projects,
  socialLinks,
}: PreviewPanelProps) {
  const displayUsername = username || "username";
  const displayName = name || "Your Name";

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Preview
        </h3>
        <Card className="p-6 space-y-6 bg-card/80">
          <div className="text-center space-y-3">
            <h1 className="text-2xl font-bold text-foreground">
              Hi there! 👋 I'm {displayName}
            </h1>
            {bio && <p className="text-muted-foreground">{bio}</p>}
          </div>

          {(currentProject || funFact) && (
            <div className="space-y-2 text-sm">
              {currentProject && (
                <p className="text-foreground">
                  🎨 Currently working on <strong>{currentProject}</strong>
                </p>
              )}
              {funFact && (
                <p className="text-foreground">
                  ⚡ Fun fact: <strong>{funFact}</strong>
                </p>
              )}
            </div>
          )}

          {techStack.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.slice(0, 10).map(tech => (
                  <Badge key={tech} variant="secondary" data-testid={`preview-tech-${tech}`}>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">GitHub Stats</h3>
            <div className="grid gap-3">
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${displayUsername}&show_icons=true&theme=${theme}&hide_border=true&bg_color=0D1117`}
                alt="GitHub Stats"
                className="w-full rounded-lg"
                data-testid="preview-stats-card"
              />
              <img
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${displayUsername}&theme=${theme}&hide_border=true&background=0D1117`}
                alt="GitHub Streak"
                className="w-full rounded-lg"
                data-testid="preview-streak-card"
              />
            </div>
          </div>

          {projects.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">Featured Projects</h3>
              <div className="space-y-2">
                {projects.map((project, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-muted/50 space-y-1">
                    <h4 className="font-medium text-foreground">{project.name || "Project Name"}</h4>
                    {project.description && (
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    )}
                    {project.tech && (
                      <p className="text-xs text-muted-foreground">{project.tech}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {Object.values(socialLinks).some(link => link) && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">Connect</h3>
              <div className="flex flex-wrap gap-2">
                {socialLinks.linkedin && (
                  <Badge variant="outline">LinkedIn</Badge>
                )}
                {socialLinks.twitter && (
                  <Badge variant="outline">Twitter</Badge>
                )}
                {socialLinks.portfolio && (
                  <Badge variant="outline">Portfolio</Badge>
                )}
                {socialLinks.behance && (
                  <Badge variant="outline">Behance</Badge>
                )}
                {socialLinks.dribbble && (
                  <Badge variant="outline">Dribbble</Badge>
                )}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
