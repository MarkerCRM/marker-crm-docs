import type {APIRoute} from 'astro';
import {llmsGroups, markdownUrl} from '../lib/llms';
import {pageMarkdown} from '../lib/markdown';

export const GET: APIRoute = async ({site}) => {
    const pages = (await llmsGroups()).flatMap(group => group.pages);
    const body = pages.map(entry => `${pageMarkdown(entry)}\nSource: ${markdownUrl(site!, entry).replace(/\.md$/, '/')}\n`).join('\n---\n\n');

    return new Response(body, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
};
