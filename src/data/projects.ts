import { getCollection, type CollectionEntry } from 'astro:content';
import { sections, type Section } from './site';

export type Project = CollectionEntry<'projects'>;

export const sectionOf = (p: Project) => p.id.split('/')[0];
export const projectHref = (p: Project) => `/${p.id}/`;
export const isLinkable = (s: Section, p: Project) =>
  s.type === 'projects' || (s.id === 'packaging' && p.data.frames.length > 0);

export async function projectsBySection() {
  const all = (await getCollection('projects', p => !p.data.draft)).sort((a, b) => a.data.order - b.data.order);
  return sections.map(s => ({ section: s, projects: all.filter(p => sectionOf(p) === s.id) }));
}

// Проекты со своей страницей — в порядке разделов, для ссылки «Следующий проект»
export async function linkableProjects() {
  return (await projectsBySection()).flatMap(({ section, projects }) =>
    projects.filter(p => isLinkable(section, p)).map(project => ({ project, section }))
  );
}
