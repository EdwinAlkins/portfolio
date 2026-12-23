// Runs after `vite build`. GitHub Pages answers 404 for any path without a file,
// so this writes one HTML file per route (with its own title, description, share
// image, canonical URL, JSON-LD and readable text), plus sitemap.xml.
// React replaces the static text in #root as soon as it starts.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(root, 'build');
const BASE = '/portfolio/';

const site = JSON.parse(await readFile(path.join(root, 'src/site.json'), 'utf8'));
const db = JSON.parse(await readFile(path.join(root, 'public/db.json'), 'utf8'));
const template = await readFile(path.join(buildDir, 'index.html'), 'utf8');

const byOrder = (a, b) => a.order - b.order || a.id - b.id;
const projects = [...db.projects].sort(byOrder);
const articles = [...db.articles].sort(byOrder);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const urlOf = (route) => `${site.origin}${BASE}${route ? `${route}/` : ''}`;
const absolute = (src) => (src.startsWith('/') ? site.origin + src : src);
const asList = (v) => (v ? [v].flat() : []);
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;

// Social networks do not render SVG or AVIF, and a video is not an image.
const shareImage = (project) => {
  const usable = [project.capsuleImage, ...project.images].find((src) => src && !/\.(svg|avif|mp4|webm|ogg)$/i.test(src));
  return usable && absolute(usable);
};

// Same small syntax as parseDescription() in Project.tsx: paragraphs, bullets, **bold**.
const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const descriptionHtml = (text) => {
  const out = [];
  let para = [];
  let items = [];
  const flush = () => {
    if (para.length) out.push(`<p>${bold(para.join(' '))}</p>`);
    if (items.length) out.push(`<ul>${items.map((i) => `<li>${bold(i)}</li>`).join('')}</ul>`);
    para = [];
    items = [];
  };
  for (const line of text.split('\n').map((l) => l.trim())) {
    const bullet = line.match(/^[-*] (.*)/);
    if (!line || (bullet ? para.length : items.length)) flush();
    if (bullet) items.push(bullet[1]);
    else if (line) para.push(line);
  }
  flush();
  return out.join('');
};

const currentJob = db.experiences.find((e) => e.endDate === 'Present');
const person = {
  '@type': 'Person',
  '@id': `${urlOf('')}#person`,
  name: site.owner,
  url: urlOf(''),
  ...(currentJob && {
    jobTitle: currentJob.title,
    worksFor: { '@type': 'Organization', name: currentJob.company, url: currentJob.companyUrl },
  }),
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Polytech Nantes' },
  sameAs: site.sameAs,
};

const projectJsonLd = (project, canonical) => {
  const github = asList(project.links?.github);
  return {
    '@type': github.length ? 'SoftwareSourceCode' : 'CreativeWork',
    name: project.title,
    description: project.shortDescription,
    url: canonical,
    ...(github.length && { codeRepository: github[0] }),
    ...(shareImage(project) && { image: shareImage(project) }),
    keywords: [...project.tags, ...project.technologies].join(', '),
    author: person,
  };
};

const seoBlock = ({ title, description, canonical, image, jsonLd }) => {
  const img = image ?? absolute(site.defaultImage);
  // "<" is escaped so that no text can close the script element.
  const data = JSON.stringify({ '@context': 'https://schema.org', ...jsonLd }).replace(/</g, '\\u003c');
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(canonical)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(site.owner)}" />
    <meta property="og:url" content="${esc(canonical)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${esc(img)}" />
    <meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />
    <script type="application/ld+json">${data}</script>`;
};

const nav = `<nav>${Object.values(site.pages)
  .map((p) => link(BASE + (p.path && `${p.path}/`), p.path ? p.title : 'Home'))
  .join(' · ')}</nav>`;

const SEO_RE = /<!-- seo:start[\s\S]*?seo:end -->/;
const ROOT_DIV = '<div id="root"></div>';
if (!SEO_RE.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error('build/index.html: seo:start/seo:end markers or empty #root not found (run vite build first)');
}

const writePage = async (route, { body, ...seo }) => {
  const canonical = seo.canonical ?? urlOf(route);
  // Replacement functions: "$" in a text must not be read as a pattern.
  const html = template
    .replace(SEO_RE, () => seoBlock({ ...seo, canonical }))
    .replace(ROOT_DIV, () => `<div id="root"><div class="prerendered">${nav}<main>${body}</main></div></div>`);
  const dir = path.join(buildDir, route);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
};

const projectPath = (p) => `project/${p.slug}`;
const intro = (key) => `<h1>${esc(key === 'home' ? site.owner : site.pages[key].title)}</h1><p>${esc(site.pages[key].description)}</p>`;
const projectList = `<ul>${projects
  .map((p) => `<li>${link(`${BASE}${projectPath(p)}/`, p.title)}: ${esc(p.shortDescription)}</li>`)
  .join('')}</ul>`;

const bodies = {
  home: intro('home') + projectList,
  about: intro('about'),
  experience: intro('experience') + db.experiences
    .map((e) => `<h2>${esc(e.title)}, ${link(e.companyUrl, e.company)}</h2><p>${esc(e.startDate)} - ${esc(e.endDate)}</p><p>${esc(e.description)} ${esc(e.technologies)}</p>`)
    .join(''),
  projects: intro('projects') + projectList,
  articles: intro('articles') + `<ul>${articles
    .map((a) => `<li>${link(a.url, a.title)}${a.description ? `: ${esc(a.description)}` : ''}</li>`)
    .join('')}</ul>`,
  privacy: intro('privacy'),
};

// Vite copies all of public/, including the backup written by the db.json editor.
for (const file of await readdir(buildDir, { recursive: true })) {
  if (file.endsWith('.bak')) await rm(path.join(buildDir, file));
}

const sitemap = [];
for (const [key, page] of Object.entries(site.pages)) {
  const about = key === 'home' || key === 'about';
  await writePage(page.path, {
    title: key === 'home' ? page.title : `${page.title} - ${site.owner}`,
    description: page.description,
    jsonLd: about
      ? { '@type': 'ProfilePage', url: urlOf(page.path), mainEntity: person }
      : { '@type': 'WebPage', name: page.title, url: urlOf(page.path), author: person },
    body: bodies[key],
  });
  sitemap.push(urlOf(page.path));
}

const seen = new Set();
for (const project of projects) {
  // A numeric slug could collide with another project's id.
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.slug) || /^\d+$/.test(project.slug) || seen.has(project.slug)) {
    throw new Error(`db.json: invalid or duplicate slug "${project.slug}" (project ${project.id})`);
  }
  seen.add(project.slug);
  const canonical = urlOf(projectPath(project));
  const page = {
    title: `${project.title} - ${site.owner}`,
    description: project.shortDescription,
    canonical,
    image: shareImage(project),
    jsonLd: projectJsonLd(project, canonical),
    body: `<h1>${esc(project.title)}</h1><p>${esc(project.shortDescription)}</p>${descriptionHtml(project.longDescription)}` +
      `<p>Technologies: ${esc(project.technologies.join(', '))}</p>` +
      `<ul>${Object.entries(project.links ?? {}).flatMap(([type, v]) => asList(v).map((u) => `<li>${link(u, `${type}: ${u}`)}</li>`)).join('')}</ul>`,
  };
  await writePage(projectPath(project), page);
  // Old numeric URLs keep working; their canonical points to the slug.
  await writePage(`project/${project.id}`, page);
  sitemap.push(canonical);
}

await writeFile(
  path.join(buildDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
    .map((u) => `  <url><loc>${esc(u)}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
console.log(`prerender: ${sitemap.length} pages + ${projects.length} old project URLs, sitemap.xml`);
