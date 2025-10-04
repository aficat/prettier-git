import PreviewPanel from '../PreviewPanel';

export default function PreviewPanelExample() {
  return (
    <div className="p-6">
      <PreviewPanel
        username="johndoe"
        name="John Doe"
        bio="UX Designer & Creative Technologist passionate about building beautiful experiences"
        currentProject="Awesome App"
        funFact="I love coffee"
        techStack={['React', 'TypeScript', 'Figma']}
        theme="tokyonight"
        projects={[
          { name: 'cool-app', description: 'An awesome application', tech: 'React, Node.js' }
        ]}
        socialLinks={{
          linkedin: 'johndoe',
          twitter: '@johndoe',
          portfolio: 'https://johndoe.com',
          behance: '',
          dribbble: ''
        }}
      />
    </div>
  );
}
