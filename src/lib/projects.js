import { config } from '../config';

// projectDetails kalitlari tartibi — Projects bo'limida shu tartibda chiqadi.
export function getFeaturedRepoOrder() {
  return Object.keys(config.projectDetails || {});
}

export function getProjectDetails(repoName) {
  return config.projectDetails?.[repoName] ?? null;
}

export function getProjectStack(repoName) {
  return getProjectDetails(repoName)?.stack ?? [];
}
