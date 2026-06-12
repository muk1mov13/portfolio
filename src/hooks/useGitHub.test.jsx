import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useGitHub } from './useGitHub';
import { config } from '../config';

const CACHE_KEY = `gh-cache-v4:${config.githubUser}`;

// The hook fires two fetches in parallel: users/<u> then users/<u>/repos.
function mockFetch(userJson, reposJson, ok = true) {
  globalThis.fetch = vi
    .fn()
    .mockResolvedValueOnce({ ok, json: async () => userJson })
    .mockResolvedValueOnce({ ok, json: async () => reposJson });
}

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('useGitHub', () => {
  it('fetches user + repos and transforms them on success', async () => {
    const user = { public_repos: 9, followers: 4 };
    const repos = [
      { name: 'a', fork: false, stargazers_count: 5, language: 'JS', topics: [], description: 'x' },
      { name: 'b', fork: false, stargazers_count: 2, language: 'TS', topics: [], description: '' },
      { name: 'forked', fork: true, stargazers_count: 100, topics: [] },
    ];
    mockFetch(user, repos);

    const { result } = renderHook(() => useGitHub());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    expect(result.current.data.publicRepos).toBe(9);
    expect(result.current.data.followers).toBe(4);
    expect(result.current.data.totalStars).toBe(7); // forks excluded
    // API sort=updated tartibi — birinchi kelgan fork'siz repolar.
    expect(result.current.data.featured.map((r) => r.name)).toEqual(['a', 'b']);
  });

  it('returns repos in projectDetails order when configured', async () => {
    const repos = [
      { name: 'autoupgrade', fork: false, stargazers_count: 99, topics: [], description: '' },
      { name: 'fast-learn', fork: false, stargazers_count: 0, topics: [], description: '' },
      { name: 'KPI-platform', fork: false, stargazers_count: 0, topics: [], description: '' },
      { name: 'madrasa', fork: false, stargazers_count: 0, topics: [], description: '' },
      { name: 'life-planner', fork: false, stargazers_count: 0, topics: [], description: '' },
      { name: 'other', fork: false, stargazers_count: 50, topics: [], description: '' },
    ];
    mockFetch({ public_repos: 6, followers: 0 }, repos);

    const { result } = renderHook(() => useGitHub());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    expect(result.current.data.featured.map((r) => r.name)).toEqual([
      'fast-learn',
      'KPI-platform',
      'madrasa',
      'life-planner',
      'autoupgrade',
    ]);
  });

  it('sets error status when the API responds not-ok', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) });

    const { result } = renderHook(() => useGitHub());
    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.data).toBeNull();
  });

  it('serves fresh cached data without calling fetch', async () => {
    const cached = { publicRepos: 3, followers: 1, totalStars: 0, featured: [] };
    localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: cached }));
    globalThis.fetch = vi.fn();

    const { result } = renderHook(() => useGitHub());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    expect(result.current.data).toEqual(cached);
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });
});
