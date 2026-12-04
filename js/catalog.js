// Ignora mayúsculas y acentos para que "decoracion" encuentre "Decoración".
const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export const filterProducts = (products, query, category) =>
  products.filter((p) => {
    const text = plain(`${p.name} ${p.category} ${p.description}`);
    // Cada palabra por separado y sin plural: "llaveros" y "celular soporte" también encuentran.
    return (!category || p.category === category) &&
      plain(query).split(/\s+/).filter(Boolean).every((w) => text.includes(w.length > 3 ? w.replace(/(es|s)$/, '') : w));
  });

export const waLink = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
