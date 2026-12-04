// Ignora mayúsculas y acentos para que "decoracion" encuentre "Decoración".
const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export const filterProducts = (products, query, category) =>
  products.filter((p) =>
    (!category || p.category === category) &&
    plain(`${p.name} ${p.category} ${p.description}`).includes(plain(query.trim())));

export const waLink = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
