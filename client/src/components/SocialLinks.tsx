import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Linkedin, Twitter, Globe, Briefcase, Palette } from "lucide-react";

export interface SocialLinksData {
  linkedin: string;
  twitter: string;
  portfolio: string;
  behance: string;
  dribbble: string;
}

interface SocialLinksProps {
  links: SocialLinksData;
  onChange: (links: SocialLinksData) => void;
}

export default function SocialLinks({ links, onChange }: SocialLinksProps) {
  const updateLink = (platform: keyof SocialLinksData, value: string) => {
    onChange({ ...links, [platform]: value });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="linkedin" className="flex items-center gap-2 text-sm">
          <Linkedin className="w-4 h-4" />
          LinkedIn
        </Label>
        <Input
          id="linkedin"
          data-testid="input-linkedin"
          placeholder="your-username"
          value={links.linkedin}
          onChange={(e) => updateLink("linkedin", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="twitter" className="flex items-center gap-2 text-sm">
          <Twitter className="w-4 h-4" />
          Twitter
        </Label>
        <Input
          id="twitter"
          data-testid="input-twitter"
          placeholder="@yourusername"
          value={links.twitter}
          onChange={(e) => updateLink("twitter", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="portfolio" className="flex items-center gap-2 text-sm">
          <Globe className="w-4 h-4" />
          Portfolio Website
        </Label>
        <Input
          id="portfolio"
          data-testid="input-portfolio"
          placeholder="https://yourwebsite.com"
          value={links.portfolio}
          onChange={(e) => updateLink("portfolio", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="behance" className="flex items-center gap-2 text-sm">
          <Briefcase className="w-4 h-4" />
          Behance
        </Label>
        <Input
          id="behance"
          data-testid="input-behance"
          placeholder="your-username"
          value={links.behance}
          onChange={(e) => updateLink("behance", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="dribbble" className="flex items-center gap-2 text-sm">
          <Palette className="w-4 h-4" />
          Dribbble
        </Label>
        <Input
          id="dribbble"
          data-testid="input-dribbble"
          placeholder="your-username"
          value={links.dribbble}
          onChange={(e) => updateLink("dribbble", e.target.value)}
        />
      </div>
    </div>
  );
}
