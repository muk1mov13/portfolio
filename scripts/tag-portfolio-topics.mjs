#!/usr/bin/env node
/**
 * GitHub repolarga "portfolio" topic qo'shadi.
 * Ishlatish: GITHUB_TOKEN=ghp_... node scripts/tag-portfolio-topics.mjs
 * Token: GitHub → Settings → Developer settings → Personal access tokens (repo scope)
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const configPath = join(__dirname, '../src/config.js');
const configSrc = readFileSync(configPath, 'utf8');
const userMatch = configSrc.match(/githubUser:\s*['"]([^'"]+)['"]/);
const topicMatch = configSrc.match(/featuredTopic:\s*['"]([^'"]+)['"]/);
const githubUser = userMatch?.[1] || 'muk1mov13';
const topic = topicMatch?.[1] || 'portfolio';

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error('GITHUB_TOKEN kerak. .env.example ga qarang.');
  process.exit(1);
}

// Portfolio uchun eng mos repolar (yangilangan bo'lsa shu ro'yxatni o'zgartiring).
// Oxirgi 4 ta featured repo (config.featuredCount bilan mos).
const REPOS = ['fast-learn', 'KPI-platform', 'madrasa', 'life-planner', 'autoupgrade'];

const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
};

async function tagRepo(name) {
  const getRes = await fetch(`https://api.github.com/repos/${githubUser}/${name}/topics`, {
    headers: { ...headers, Accept: 'application/vnd.github.mercy-preview+json' },
  });
  if (!getRes.ok) {
    console.warn(`⚠ ${name}: o'qib bo'lmadi (${getRes.status})`);
    return;
  }
  const { names } = await getRes.json();
  if (names.includes(topic)) {
    console.log(`✓ ${name}: topic allaqachon bor`);
    return;
  }
  const putRes = await fetch(`https://api.github.com/repos/${githubUser}/${name}/topics`, {
    method: 'PUT',
    headers: { ...headers, Accept: 'application/vnd.github.mercy-preview+json' },
    body: JSON.stringify({ names: [...names, topic] }),
  });
  if (putRes.ok) {
    console.log(`✓ ${name}: "${topic}" qo'shildi`);
  } else {
    console.warn(`✗ ${name}: xato ${putRes.status}`);
  }
}

for (const repo of REPOS) {
  await tagRepo(repo);
}
