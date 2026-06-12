import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TechOrbit from '../TechOrbit';

describe('TechOrbit', () => {
  it('renders the heading and all tech chips', () => {
    render(<TechOrbit />);
    expect(screen.getByText('Tools I work with')).toBeInTheDocument();
    // Chiplar ikki joyda chiqadi: mobil bulut + orbit (jsdom media query bilmaydi)
    expect(screen.getAllByText('python').length).toBeGreaterThan(0);
    expect(screen.getAllByText('openai api').length).toBeGreaterThan(0);
    expect(screen.getAllByText('java').length).toBeGreaterThan(0);
  });
});
