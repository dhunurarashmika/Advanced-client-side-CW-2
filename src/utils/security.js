export const encodeHTML = (str) => {
  if (!str) return '';
  return str.replace(/[&<>"']/g, (tag) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[tag]));
};

export const sanitizeInput = (value) => {
  if (typeof value === 'number') return value;
  return String(value).replace(/[<>{}]/g, '');
};

export const xss = (value) => {
  return encodeHTML(value);
};