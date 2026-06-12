import { render, screen, act } from '@testing-library/react';
import TypedText from './TypedText';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('TypedText', () => {
  it('renders nothing visible before startDelay elapses', () => {
    render(<TypedText text="Hello" delay={50} startDelay={200} />);
    expect(screen.getByTestId('typed-text')).toHaveTextContent('');
  });

  it('types characters one by one after startDelay', () => {
    render(<TypedText text="Hi" delay={100} startDelay={0} />);
    act(() => vi.advanceTimersByTime(100));
    expect(screen.getByTestId('typed-text')).toHaveTextContent('H');
    act(() => vi.advanceTimersByTime(100));
    expect(screen.getByTestId('typed-text')).toHaveTextContent('Hi');
  });

  it('shows the full text once all characters have typed', () => {
    render(<TypedText text="Done" delay={50} startDelay={0} />);
    act(() => vi.runAllTimers());
    expect(screen.getByTestId('typed-text')).toHaveTextContent('Done');
  });

  it('respects startDelay before beginning to type', () => {
    render(<TypedText text="A" delay={50} startDelay={300} />);
    act(() => vi.advanceTimersByTime(299));
    expect(screen.getByTestId('typed-text')).toHaveTextContent('');
    act(() => vi.runAllTimers());
    expect(screen.getByTestId('typed-text')).toHaveTextContent('A');
  });

  it('calls onComplete when the full text has been typed', () => {
    const onComplete = vi.fn();
    render(<TypedText text="Hi" delay={50} startDelay={0} onComplete={onComplete} />);
    act(() => vi.advanceTimersByTime(50));
    act(() => vi.advanceTimersByTime(50));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('renders a cursor element when cursor prop is true', () => {
    render(<TypedText text="Hello" delay={50} startDelay={0} cursor />);
    expect(screen.getByTestId('typed-cursor')).toBeInTheDocument();
  });

  it('does not render a cursor when cursor prop is omitted', () => {
    render(<TypedText text="Hello" delay={50} startDelay={0} />);
    expect(screen.queryByTestId('typed-cursor')).not.toBeInTheDocument();
  });
});
