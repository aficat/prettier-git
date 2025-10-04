import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const THEMES = [
  { id: "tokyonight", name: "Tokyo Night", bg: "0D1117" },
  { id: "dracula", name: "Dracula", bg: "282A36" },
  { id: "radical", name: "Radical", bg: "141321" },
  { id: "merko", name: "Merko", bg: "0A0F0D" },
  { id: "gruvbox", name: "Gruvbox", bg: "282828" },
  { id: "onedark", name: "One Dark", bg: "282C34" },
  { id: "cobalt", name: "Cobalt", bg: "193549" },
  { id: "synthwave", name: "Synthwave", bg: "2B213A" },
];

interface ThemeSelectorProps {
  selected: string;
  onChange: (theme: string) => void;
}

export default function ThemeSelector({ selected, onChange }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {THEMES.map(theme => (
        <Card
          key={theme.id}
          data-testid={`button-theme-${theme.id}`}
          className={cn(
            "p-3 cursor-pointer hover-elevate active-elevate-2 transition-all",
            selected === theme.id && "ring-2 ring-primary ring-offset-2 ring-offset-background"
          )}
          onClick={() => onChange(theme.id)}
        >
          <div className="space-y-2">
            <div 
              className="w-full h-16 rounded-md border border-border"
              style={{ backgroundColor: `#${theme.bg}` }}
            />
            <p className="text-sm font-medium text-center text-foreground">{theme.name}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
