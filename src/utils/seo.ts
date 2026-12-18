export function siteOrigin(baseUrl: string | undefined) {
  const trimmed = (baseUrl || '').trim().replace(/\/$/, '');
  return trimmed || 'https://ev-charge.chaechae.life';
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
