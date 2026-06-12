import { describe, it, expect } from 'vitest';
import { config } from './config';

const PLACEHOLDER = /YOUR_|example\.com/i;

describe('config completeness', () => {
  it('has a real githubUser', () => {
    expect(config.githubUser).toBeTruthy();
    expect(config.githubUser).not.toMatch(PLACEHOLDER);
  });

  it('has core copy fields populated', () => {
    expect(config.name).toBeTruthy();
    expect(config.role).toBeTruthy();
    expect(config.tagline).toBeTruthy();
    expect(config.services.length).toBeGreaterThan(0);
    expect(config.botDemo.length).toBeGreaterThan(0);
  });

  it('exposes the expected link keys and a real github link', () => {
    expect(Object.keys(config.links)).toEqual(
      expect.arrayContaining(['github', 'telegram', 'upwork', 'email']),
    );
    expect(config.links.github).not.toMatch(PLACEHOLDER);
  });

  it('has no placeholder contact links or email', () => {
    for (const value of Object.values(config.links)) {
      expect(value).not.toMatch(PLACEHOLDER);
    }
  });
});
