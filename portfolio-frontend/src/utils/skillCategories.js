const CATEGORY_RULES = [
  {
    name: 'Frontend',
    keywords: [
      'react',
      'reactjs',
      'react.js',
      'next',
      'nextjs',
      'next.js',
      'vue',
      'vuejs',
      'vue.js',
      'angular',
      'svelte',
      'html',
      'html5',
      'css',
      'css3',
      'sass',
      'scss',
      'tailwind',
      'tailwindcss',
      'bootstrap',
      'material ui',
      'mui',
      'chakra',
      'shadcn',
      'javascript',
      'js',
      'typescript',
      'ts',
      'redux',
      'zustand',
      'framer motion',
      'gsap',
      'vite',
      'webpack',
      'astro',
      'remix',
    ],
  },
  {
    name: 'Backend',
    keywords: [
      'node',
      'nodejs',
      'node.js',
      'express',
      'expressjs',
      'express.js',
      'nestjs',
      'nest.js',
      'fastify',
      'python',
      'django',
      'flask',
      'fastapi',
      'java',
      'spring',
      'spring boot',
      'go',
      'golang',
      'rust',
      'php',
      'laravel',
      'ruby',
      'rails',
      'c#',
      '.net',
      'graphql',
      'rest',
      'rest api',
      'jwt',
      'oauth',
      'prisma',
    ],
  },
  {
    name: 'Databases',
    keywords: [
      'mongodb',
      'mongo',
      'mongoose',
      'postgresql',
      'postgres',
      'mysql',
      'sqlite',
      'sql',
      'redis',
      'firebase',
      'firestore',
      'supabase',
      'dynamodb',
      'cassandra',
      'mariadb',
      'oracle',
      'planetscale',
      'neon',
    ],
  },
  {
    name: 'Real-time Communication',
    keywords: [
      'socket.io',
      'socketio',
      'websocket',
      'websockets',
      'ws',
      'webrtc',
      'sse',
      'server-sent events',
      'pusher',
      'ably',
      'mqtt',
      'grpc',
      'kafka',
      'rabbitmq',
    ],
  },
  {
    name: 'Tools & Platforms',
    keywords: [
      'git',
      'github',
      'gitlab',
      'bitbucket',
      'docker',
      'kubernetes',
      'k8s',
      'aws',
      'azure',
      'gcp',
      'vercel',
      'netlify',
      'render',
      'heroku',
      'railway',
      'digitalocean',
      'cloudinary',
      'postman',
      'insomnia',
      'figma',
      'linux',
      'bash',
      'vs code',
      'vscode',
      'npm',
      'yarn',
      'pnpm',
      'ci/cd',
      'github actions',
      'jenkins',
      'jest',
      'vitest',
      'cypress',
      'playwright',
      'nginx',
    ],
  },
];

export const SKILL_CATEGORY_ORDER = [
  'Frontend',
  'Backend',
  'Databases',
  'Real-time Communication',
  'Tools & Platforms',
  'Core Stack',
];

export const getSkillCategory = (title = '') => {
  const normalized = String(title).trim().toLowerCase();
  if (!normalized) return 'Core Stack';

  for (const rule of CATEGORY_RULES) {
    const matched = rule.keywords.some(
      (kw) =>
        normalized === kw ||
        normalized.includes(kw) ||
        kw.includes(normalized) && normalized.length >= 3
    );
    if (matched) return rule.name;
  }

  return 'Core Stack';
};

export const categorizeSkills = (skills = []) => {
  if (!Array.isArray(skills) || skills.length === 0) return [];

  const buckets = new Map();
  for (const category of SKILL_CATEGORY_ORDER) {
    buckets.set(category, []);
  }

  for (const skill of skills) {
    if (!skill) continue;
    const category = getSkillCategory(skill.title);
    buckets.get(category).push(skill);
  }

  return SKILL_CATEGORY_ORDER.map((category) => ({
    category,
    skills: buckets.get(category) || [],
  })).filter((group) => group.skills.length > 0);
};

export default categorizeSkills;
