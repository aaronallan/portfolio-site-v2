import './App.css';
import ProjectCard from './components/ProjectCard/ProjectCard';
import TypedText from './components/TypedText/TypedText';

const PROJECTS = [
  {
    title: 'HomeTurf',
    techStack: ['React Native', 'PusherJS', 'ACRCloud', 'Firebase'],
    href: 'https://www.hometurfapp.com/',
    imageSrc: '/images/ht.png',
    imageAlt: 'HomeTurf app',
  },
  {
    title: 'Veronica Beard',
    techStack: ['Shopify', 'Liquid', 'SCSS', 'JavaScript'],
    href: 'https://veronicabeard.com/',
    imageSrc: '/images/vb.png',
    imageAlt: 'Veronica Beard site',
  },
  {
    title: 'Your Call Football',
    techStack: ['React Native', 'PusherJS', 'Phenix RTS', 'Firebase'],
    href: 'https://yourcallfootball.com/',
    imageSrc: '/images/ycf.png',
    imageAlt: 'Your Call Football app',
  },
  {
    title: 'Newport Folk Festival',
    techStack: ['React Native', 'Kinvey'],
    href: 'https://www.newportfolk.org/',
    imageSrc: '/images/nff.png',
    imageAlt: 'Newport Folk Festival app',
  },
];

export default function App() {
  return (
    <div className="page">
      <aside className="sidebar">
        <div className="sidebar-inner">
          <div className="avatar-container">
            <img className="avatar" src="/images/avatar-blue.png" alt="Aaron Pollock" />
          </div>

          <div className="welcome-container">
            <p className="welcome-text">
              <TypedText
                text="Hi, I'm Aaron Pollock, a Software Engineer, living in Palo Alto, CA. Currently, I work at Cantina where I focus on React and React Native application development."
                delay={18}
                startDelay={300}
                cursor
              />
            </p>
          </div>

          <nav className="connect-container">
            <a href="/pdf/Aaron.Pollock.Resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <span className="spacer">|</span>
            <a href="mailto:aaron.a.pollock@gmail.com">Contact</a>
          </nav>
        </div>
      </aside>

      <main className="right-content">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </main>
    </div>
  );
}
