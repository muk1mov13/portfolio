import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Typewriter from '../Typewriter';

// setup.js forces reduced motion → static first phrase, no timers.
describe('Typewriter', () => {
  it('renders the first phrase statically under reduced motion', () => {
    render(<Typewriter phrases={['Telegram bots', 'RAG chatbots']} />);
    expect(screen.getAllByText(/Telegram bots/).length).toBeGreaterThan(0);
  });
});
