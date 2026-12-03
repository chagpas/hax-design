const MAPA = { 'ł': 'l', 'Ł': 'l' };

export function slug(tekst) {
  return String(tekst ?? '')
    .replace(/[łŁ]/g, (c) => MAPA[c])
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
