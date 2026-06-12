import { useEffect, useState } from 'react';
import { config } from '../config';
import { getFeaturedRepoOrder } from '../lib/projects';

// Kesh kaliti username bilan bog'liq — githubUser o'zgarsa, eski ma'lumot ko'rsatilmaydi.
const CACHE_KEY = `gh-cache-v4:${config.githubUser}`;
const CACHE_TTL = 60 * 60 * 1000; // 1 soat

async function fetchGitHub() {
  const headers = { Accept: 'application/vnd.github+json' };
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${config.githubUser}`, { headers }),
    fetch(`https://api.github.com/users/${config.githubUser}/repos?per_page=100&sort=updated`, {
      headers,
    }),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error('GitHub API request failed');
  }

  const user = await userRes.json();
  const repos = (await reposRes.json()).filter((r) => !r.fork);

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

  // projectDetails tartibida repolarni tanlaymiz; topilmasa — oxirgi yangilanganlar.
  const limit = config.featuredCount ?? getFeaturedRepoOrder().length;
  const repoMap = new Map(repos.map((r) => [r.name, r]));
  const ordered = getFeaturedRepoOrder().map((name) => repoMap.get(name)).filter(Boolean);
  const picked = ordered.length > 0 ? ordered : repos.slice(0, limit);
  const featured = picked.slice(0, limit).map((r) => ({
    name: r.name,
    description: r.description,
    url: r.html_url,
    homepage: r.homepage,
    stars: r.stargazers_count,
    language: r.language,
    topics: r.topics || [],
  }));

  return {
    publicRepos: user.public_repos,
    followers: user.followers,
    totalStars,
    featured,
  };
}

export function useGitHub() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  useEffect(() => {
    let cancelled = false;

    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (cached && Date.now() - cached.time < CACHE_TTL) {
        setData(cached.data);
        setStatus('ready');
        return;
      }
    } catch {
      // kesh buzilgan bo'lsa e'tiborsiz qoldiramiz
    }

    fetchGitHub()
      .then((result) => {
        if (cancelled) return;
        localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: result }));
        setData(result);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, status };
}
