import { execFileSync } from 'node:child_process';
import type { APIRoute } from 'astro';

// GitHub Actions and Cloudflare Pages expose the commit being built.
export const GET: APIRoute = () => {
  let sha = process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || '';
  if (!sha) {
    try {
      sha = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    } catch {
      sha = 'unknown';
    }
  }
  return new Response(/^[a-f0-9]{40}$/i.test(sha) ? sha + '\n' : 'unknown\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
