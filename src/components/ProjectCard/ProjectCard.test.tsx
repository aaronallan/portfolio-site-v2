import { render, screen } from '@testing-library/react';
import ProjectCard from './ProjectCard';

const baseProps = {
  title: 'HomeTurf',
  techStack: ['React Native', 'PusherJS', 'Firebase'],
};

describe('ProjectCard', () => {
  it('renders the project title', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.getByText('HomeTurf')).toBeInTheDocument();
  });

  it('renders tech stack as comma-separated text', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.getByText('React Native, PusherJS, Firebase')).toBeInTheDocument();
  });

  it('renders an optional description when provided', () => {
    render(<ProjectCard {...baseProps} description="Real-time sports social app" />);
    expect(screen.getByText('Real-time sports social app')).toBeInTheDocument();
  });

  it('does not render a description element when omitted', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.queryByTestId('project-description')).not.toBeInTheDocument();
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
    render(<ProjectCard {...baseProps} imageSrc="/images/ht.png" imageAlt="HomeTurf screenshot" />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', '/images/ht.png');
    expect(img).toHaveAttribute('alt', 'HomeTurf screenshot');
  });

  it('does not render an image when imageSrc is omitted', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
