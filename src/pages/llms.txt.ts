import type {APIRoute} from 'astro';
import {llmsGroups, markdownUrl} from '../lib/llms';

export const GET: APIRoute = async ({site}) => {
    const groups = await llmsGroups();
    const body = [
        '# Marker CRM',
        '',
        '> Marker CRM is a CRM and email marketing plugin for WordPress: contacts, lists, tags and segments, email campaigns and sequences, automations, deals and tasks, SMS and WhatsApp, reports, and integrations with WooCommerce, forms and LMS plugins. Some features need Marker CRM Pro; each page says so.',
        '',
        'Every page below is plain Markdown. The whole site in one file is at /llms-full.txt.',
        ...groups.flatMap(group => ['', `## ${group.label}`, '', ...group.pages.map(entry => `- [${entry.data.title}](${markdownUrl(site!, entry)})${entry.data.description ? `: ${entry.data.description}` : ''}`)]),
        '',
    ].join('\n');

    return new Response(body, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
};
