import React from 'react';
import { render } from 'react-email';
import { Resend } from 'resend';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import WeeklyBrief from './emails/weekly.tsx';

const repo = process.env.GITHUB_WORKSPACE || process.cwd();
const sitePath = `${repo}/tonight-site/activities.js`;
const site = fs.readFileSync(sitePath, 'utf8');

const totalActivities = (site.match(/^\s*A\(/gm) || []).length;
const newItems = site
  .split('\n')
  .filter((line) => /isNew\s*:\s*true/.test(line))
  .map((line) => line.trim().slice(0, 120))
  .slice(0, 5);

let latestCommit = 'unknown';
try {
  latestCommit = execSync('git log -1 --format="%h %s"', { cwd: repo }).toString().trim();
} catch {
  // keep placeholder
}

const week = new Date().toISOString().slice(0, 10);
const props = {
  week,
  newActivities: newItems.length,
  totalActivities,
  latestCommit,
  newItems,
  siteUrl: 'https://hzyce.github.io/tonight-do/'
};

const element = React.createElement(WeeklyBrief, props);
const html = await render(element);
const text = await render(element, { plainText: true });

const resend = new Resend(process.env.RESEND_API_KEY);
const { data, error } = await resend.emails.send({
  from: '今晚干嘛 <onboarding@resend.dev>',
  to: [process.env.BRIEF_EMAIL],
  subject: `今晚干嘛 · ${week} 周报`,
  html,
  text
});

if (error) {
  console.error('RESEND_ERROR', error);
  process.exit(1);
}

console.log('SENT', data?.id, 'TO', process.env.BRIEF_EMAIL);
