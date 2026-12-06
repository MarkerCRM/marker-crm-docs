import {getCollection, type CollectionEntry} from 'astro:content';
import {sections} from './sections.mjs';
import {markdownPath} from './markdown';

type Page = CollectionEntry<'docs'>;

const inside = (entry: Page, directory: string) => entry.id === directory || entry.id.startsWith(`${directory}/`);
const order = (entry: Page) => entry.data.sidebar?.order ?? 999;

/** Every page with a body, grouped and ordered as the sidebar shows them; pages in no group come last. */
export const llmsGroups = async (): Promise<{label: string; pages: Page[]}[]> => {
    const pages = (await getCollection('docs')).filter(entry => entry.id !== 'index' && entry.body);
    const groups = sections.flatMap(section => section.groups.map(group => ({
        label: `${section.label}: ${group.label}`,
        pages: pages.filter(entry => inside(entry, group.directory)).sort((a, b) => order(a) - order(b)),
    })));
    const rest = pages.filter(entry => !sections.some(section => section.groups.some(group => inside(entry, group.directory))));

    return [...groups, {label: 'More', pages: rest}].filter(group => group.pages.length);
};

export const markdownUrl = (site: URL, entry: Page): string => new URL(markdownPath(`/${entry.id}/`), site).href;
