import fs from 'node:fs';
import path from 'node:path';

const PUBLIC = path.resolve('public');
const ZOOM_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>';

const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const pngSize = (src) => {
    try {
        const header = Buffer.alloc(24);
        const file = fs.openSync(path.join(PUBLIC, src), 'r');
        fs.readSync(file, header, 0, 24, 0);
        fs.closeSync(file);
        return {width: header.readUInt32BE(16), height: header.readUInt32BE(20)};
    } catch {
        return null;
    }
};

/** Screenshots get their size (no layout shift), lazy loading, and a button that opens them in the lightbox. */
export const screenshots = () => ({
    name: 'marker-crm-screenshots',
    element: {
        filter: ['img'],
        visit(node, ctx) {
            const src = String(node.properties?.src || '');
            if (!src.startsWith('/images/') || !src.endsWith('.png') || ctx.parent(node)?.tagName === 'a') return;

            Object.entries({...pngSize(src), loading: 'lazy', decoding: 'async'}).forEach(([key, value]) => ctx.setProperty(node, key, value));
            const label = escape(`Enlarge: ${node.properties.alt || 'screenshot'}`);
            ctx.wrapNode(node, {raw: `<button type="button" class="zoomable" aria-label="${label}"><span class="zoomable-icon">${ZOOM_ICON}</span></button>`});
        },
    },
});
