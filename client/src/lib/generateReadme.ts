interface ReadmeData {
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

export function generateReadme(data: ReadmeData): string {
  const {
    username,
    name,
    bio,
    currentProject,
    funFact,
    techStack,
    theme,
    projects,
    socialLinks,
  } = data;

  const displayUsername = username || "username";
  const displayName = name || "Your Name";
  const skillIcons = techStack.length > 0 
    ? techStack.map(t => t.toLowerCase()).join(',')
    : 'html,css,js';

  let readme = `<!-- 
🎨 GitHub Profile README
Generated with love using README Generator
Replace <username> with your actual GitHub username
-->

<div align="center">
  
<!-- Animated Typing Intro -->
[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&size=28&duration=3000&pause=1000&color=6366F1&center=true&vCenter=true&width=600&lines=Hi+there!+👋+I'm+${displayName.replace(/ /g, '+')}${bio ? `;${bio.split(' ').slice(0, 5).join('+')}` : ';Building+amazing+things'})](https://git.io/typing-svg)

</div>

---

## 🧑‍💻 About Me

${bio || "Hey! I'm a developer passionate about building great software."}
`;

  if (currentProject || funFact) {
    readme += '\n';
    if (currentProject) {
      readme += `- 🎨 Currently working on **${currentProject}**\n`;
    }
    if (funFact) {
      readme += `- ⚡ Fun fact: **${funFact}**\n`;
    }
  }

  if (techStack.length > 0) {
    readme += `
---

## 🛠️ Tech Stack & Tools

<div align="center">

![Skills](https://skillicons.dev/icons?i=${skillIcons}&perline=5)

</div>
`;
  }

  readme += `
---

## 📊 GitHub Stats

<div align="center">
  
<img height="180em" src="https://github-readme-stats.vercel.app/api?username=${displayUsername}&show_icons=true&theme=${theme}&include_all_commits=true&count_private=true&hide_border=true&bg_color=0D1117"/>

<img height="180em" src="https://github-readme-streak-stats.herokuapp.com/?user=${displayUsername}&theme=${theme}&hide_border=true&background=0D1117"/>

<img height="180em" src="https://github-readme-stats.vercel.app/api/top-langs/?username=${displayUsername}&layout=compact&theme=${theme}&hide_border=true&bg_color=0D1117"/>

</div>
`;

  if (projects.length > 0) {
    readme += `
---

## 🚀 Featured Projects

<div align="center">

${projects.slice(0, 2).map(p => 
  `[![ReadMe Card](https://github-readme-stats.vercel.app/api/pin/?username=${displayUsername}&repo=${p.name || 'repo-name'}&theme=${theme}&hide_border=true&bg_color=0D1117)](https://github.com/${displayUsername}/${p.name || 'repo-name'})`
).join('\n')}

</div>

### 🌟 Highlighted Work

| Project | Description | Tech Stack |
|---------|-------------|------------|
${projects.map(p => 
  `| **[${p.name || 'Project Name'}](https://github.com/${displayUsername}/${p.name || 'repo'})** | ${p.description || 'Description'} | \`${p.tech || 'Tech'}\` |`
).join('\n')}
`;
  }

  const activeSocialLinks = [];
  if (socialLinks.linkedin) {
    activeSocialLinks.push(`[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/${socialLinks.linkedin})`);
  }
  if (socialLinks.twitter) {
    activeSocialLinks.push(`[![Twitter](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/${socialLinks.twitter.replace('@', '')})`);
  }
  if (socialLinks.portfolio) {
    activeSocialLinks.push(`[![Portfolio](https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=google-chrome&logoColor=white)](${socialLinks.portfolio})`);
  }
  if (socialLinks.behance) {
    activeSocialLinks.push(`[![Behance](https://img.shields.io/badge/Behance-1769ff?style=for-the-badge&logo=behance&logoColor=white)](https://behance.net/${socialLinks.behance})`);
  }
  if (socialLinks.dribbble) {
    activeSocialLinks.push(`[![Dribbble](https://img.shields.io/badge/Dribbble-EA4C89?style=for-the-badge&logo=dribbble&logoColor=white)](https://dribbble.com/${socialLinks.dribbble})`);
  }

  if (activeSocialLinks.length > 0) {
    readme += `
---

## 🌐 Connect With Me

<div align="center">

${activeSocialLinks.join('\n')}

</div>
`;
  }

  readme += `
---

## 💭 Daily Inspiration

<div align="center">

![Quote](https://quotes-github-readme.vercel.app/api?type=horizontal&theme=${theme})

</div>

---

## 📈 Profile Views

<div align="center">
  
![Visitor Count](https://profile-counter.glitch.me/${displayUsername}/count.svg)

</div>

---

<div align="center">
  
### ✨ *"Design is not just what it looks like. Design is how it works."* – Steve Jobs

**Crafted with ❤️ by ${displayName}**

*Last Updated: ${new Date().getFullYear()}*

</div>
`;

  return readme;
}
