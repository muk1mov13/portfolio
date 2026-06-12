import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Navbar from '../Navbar';
import Hero from '../Hero';
import Stats from '../Stats';
import Projects from '../Projects';
import Services from '../Services';
import Contact from '../Contact';
import Testimonials from '../Testimonials';

// Smoke renders: each section mounts without crashing and shows stable copy.
// setup.js stubs matchMedia → reduced-motion path, so animations/timers don't run.
describe('section smoke renders', () => {
  it('Navbar renders the hire CTA', () => {
    render(<Navbar />);
    expect(screen.getByText('Hire me')).toBeInTheDocument();
  });

  it('Hero renders the availability badge', () => {
    render(<Hero />);
    expect(screen.getByText('available for new projects')).toBeInTheDocument();
  });

  it('Services renders its heading and first service', () => {
    render(<Services />);
    expect(screen.getByText('What I build')).toBeInTheDocument();
    expect(screen.getByText('AI chatbots')).toBeInTheDocument();
  });

  it('Contact renders the closing CTA', () => {
    render(<Contact />);
    expect(screen.getByText("Let's build it together")).toBeInTheDocument();
  });

  it('Stats shows em-dash placeholders while loading', () => {
    render(<Stats github={null} status="loading" />);
    expect(screen.getByText('public repos')).toBeInTheDocument();
    expect(screen.getAllByText('—').length).toBeGreaterThan(0);
  });

  it('Stats renders github numbers when ready', () => {
    const github = { publicRepos: 12, totalStars: 3, followers: 5, featured: [] };
    render(<Stats github={github} status="ready" />);
    expect(screen.getByText('12')).toBeInTheDocument();
  });

  it('Testimonials renders client quotes', () => {
    render(<Testimonials />);
    expect(screen.getByText('What clients say')).toBeInTheDocument();
  });

  it('Projects renders its heading while loading', () => {
    render(<Projects github={null} status="loading" />);
    expect(screen.getByText('Selected projects')).toBeInTheDocument();
  });

  it('Projects renders a repo card when ready', () => {
    const github = {
      featured: [
        {
          name: 'cool-bot',
          description: 'A bot',
          url: '#',
          homepage: '',
          stars: 2,
          language: 'JS',
          topics: [],
        },
      ],
    };
    render(<Projects github={github} status="ready" />);
    expect(screen.getByText('cool-bot')).toBeInTheDocument();
  });
});
