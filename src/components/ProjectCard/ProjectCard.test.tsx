import { render, screen } from '@testing-library/react';
import ProjectCard from './ProjectCard';

const baseProps = {
  title: 'HomeTurf',
  description: 'Real-time sports social app',
  techStack: ['React Native', 'PusherJS', 'Firebase'],
};

describe('ProjectCard', () => {
  it('renders the project title', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.getByText('HomeTurf')).toBeInTheDocument();
  });

  it('renders the description', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.getByText('Real-time sports social app')).toBeInTheDocument();
  });

  it('renders each tech stack tag', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.getByText('React Native')).toBeInTheDocument();
    expect(screen.getByText('PusherJS')).toBeInTheDocument();
    expect(screen.getByText('Firebase')).toBeInTheDocument();
  });

  it('renders an external link when href is provided', () => {
    render(<ProjectCard {...baseProps} href="https://example.com" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('does not render a link when href is omitted', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders a project image when imageSrc is provided', () => {
    render(<ProjectCard {...baseProps} imageSrc="/hometurf.png" imageAlt="HomeTurf screenshot" />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', '/hometurf.png');
    expect(img).toHaveAttribute('alt', 'HomeTurf screenshot');
  });

  it('does not render an image when imageSrc is omitted', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
