import PreviewPanel from '../PreviewPanel';

export default function PreviewPanelExample() {
  const sampleMarkdown = `# Hi there! 👋 I'm John Doe

UX Designer & Creative Technologist

## 🛠️ Tech Stack

![Skills](https://skillicons.dev/icons?i=react,ts,figma)

## 📊 GitHub Stats

![Stats](https://github-readme-stats.vercel.app/api?username=johndoe&show_icons=true&theme=tokyonight)`;

  return (
    <div className="p-6">
      <PreviewPanel markdownContent={sampleMarkdown} />
    </div>
  );
}
