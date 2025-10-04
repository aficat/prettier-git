import { useState } from "react";
import Header from "@/components/Header";
import FormSection from "@/components/FormSection";
import TechStackSelector from "@/components/TechStackSelector";
import ThemeSelector from "@/components/ThemeSelector";
import ProjectInput, { type Project } from "@/components/ProjectInput";
import SocialLinks, { type SocialLinksData } from "@/components/SocialLinks";
import PreviewPanel from "@/components/PreviewPanel";
import CopyButton from "@/components/CopyButton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { generateReadme } from "@/lib/generateReadme";

export default function Home() {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [currentProject, setCurrentProject] = useState("");
  const [funFact, setFunFact] = useState("");
  const [techStack, setTechStack] = useState<string[]>([]);
  const [theme, setTheme] = useState("tokyonight");
  const [projects, setProjects] = useState<Project[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLinksData>({
    linkedin: "",
    twitter: "",
    portfolio: "",
    behance: "",
    dribbble: "",
  });

  const readmeContent = generateReadme({
    username,
    name,
    bio,
    currentProject,
    funFact,
    techStack,
    theme,
    projects,
    socialLinks,
  });

  const handleDownload = () => {
    const blob = new Blob([readmeContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container max-w-screen-2xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-8">
            <FormSection 
              title="About You" 
              description="Tell us about yourself and what you do"
            >
              <div className="space-y-2">
                <Label htmlFor="username">GitHub Username *</Label>
                <Input
                  id="username"
                  data-testid="input-username"
                  placeholder="johndoe"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Your Name *</Label>
                <Input
                  id="name"
                  data-testid="input-name"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  data-testid="input-bio"
                  placeholder="UX Designer & Creative Technologist passionate about building beautiful experiences"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="current-project">Current Project</Label>
                <Input
                  id="current-project"
                  data-testid="input-current-project"
                  placeholder="Awesome App"
                  value={currentProject}
                  onChange={(e) => setCurrentProject(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fun-fact">Fun Fact</Label>
                <Input
                  id="fun-fact"
                  data-testid="input-fun-fact"
                  placeholder="I love coffee and coding at 3 AM"
                  value={funFact}
                  onChange={(e) => setFunFact(e.target.value)}
                />
              </div>
            </FormSection>

            <FormSection 
              title="Tech Stack" 
              description="Select the technologies you work with"
            >
              <TechStackSelector selected={techStack} onChange={setTechStack} />
            </FormSection>

            <FormSection 
              title="Theme" 
              description="Choose a theme for your GitHub stats cards"
            >
              <ThemeSelector selected={theme} onChange={setTheme} />
            </FormSection>

            <FormSection 
              title="Featured Projects" 
              description="Highlight your best work"
            >
              <ProjectInput projects={projects} onChange={setProjects} />
            </FormSection>

            <FormSection 
              title="Social Links" 
              description="Connect with your audience"
            >
              <SocialLinks links={socialLinks} onChange={setSocialLinks} />
            </FormSection>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              <PreviewPanel
                username={username}
                name={name}
                bio={bio}
                currentProject={currentProject}
                funFact={funFact}
                techStack={techStack}
                theme={theme}
                projects={projects}
                socialLinks={socialLinks}
              />
              
              <div className="flex gap-3">
                <CopyButton content={readmeContent} />
                <Button
                  data-testid="button-download"
                  variant="outline"
                  onClick={handleDownload}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>

              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">How to use:</strong> Copy the README or download it, then create a repository with your GitHub username and add this as README.md
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
