/* Post text may carry links written as [words](/path). These helpers find
   them, so the page can render real links and everything else (reading time,
   feeds, schema) sees plain words. */
export const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export const plain = (text = '') => text.replace(LINK, '$1');

export const escapeXml = (text = '') =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
