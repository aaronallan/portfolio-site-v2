import './App.css';
import ProjectCard from './components/ProjectCard/ProjectCard';
import TypedText from './components/TypedText/TypedText';

const PROJECTS = [
  {
    title: 'HomeTurf',
    description: 'Real-time sports social app',
    techStack: ['React Native', 'PusherJS', 'ACRCloud', 'Firebase'],
  },
  {
    title: 'Veronica Beard',
    description: 'Shopify storefront',
    techStack: ['Shopify', 'Liquid', 'SCSS', 'JavaScript'],
    href: 'https://veronicabeard.com',
  },
  {
    title: 'Your Call Football',
    description: 'Live interactive football broadcast app',
    techStack: ['React Native', 'PusherJS', 'Phenix RTS', 'Firebase'],
  },
  {
    title: 'Newport Folk Festival',
    description: 'Official festival companion app',
    techStack: ['React Native', 'Kinvey'],
  },
];

export default function App() {
  return (
    <div className="page">
      <aside className="sidebar">
        <img className="avatar" src="/avatar-blue.png" alt="Aaron Pollock" />

        <p className="intro">
          <TypedText
            text="Hi, I'm Aaron Pollock, a Software Engineer living in Palo Alto, CA. Currently I work at Cantina where I focus on React and React Native application development."
            delay={18}
            startDelay={300}
            cursor
          />
        </p>

        <nav className="nav">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <span className="nav-sep">|</span>
          <a href="mailto:aaron.a.pollock@gmail.com">Contact</a>
        </nav>
      </aside>

      <main className="projects">
        <h2 className="projects-heading">Selected Work</h2>
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </main>
    </div>
  );
}
