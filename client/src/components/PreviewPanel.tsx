interface PreviewPanelProps {
  markdownContent: string;
}

export default function PreviewPanel({ markdownContent }: PreviewPanelProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Markdown Preview
        </h3>
        <p className="text-xs text-muted-foreground">
          This is the markdown code that will be generated for your README.md file
        </p>
      </div>
      
      <div className="relative rounded-lg border border-border bg-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-muted/50">
          <p className="text-xs font-mono text-muted-foreground">README.md</p>
        </div>
        <div className="overflow-auto max-h-[calc(100vh-280px)]">
          <pre className="p-4 text-xs font-mono leading-relaxed text-foreground">
            <code data-testid="preview-markdown">{markdownContent}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
