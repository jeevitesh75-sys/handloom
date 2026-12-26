// Palette: base / deep / highlight / zari (gold thread)
export const COLORS = {
  Pink:    { base: '#c9206b', deep: '#6e0e3a', hi: '#f27aa8', zari: '#f0cf7a', hex: '#d93a82' },
  Maroon:  { base: '#7a1428', deep: '#3a0712', hi: '#c0475e', zari: '#e8c26a', hex: '#7a1428' },
  Purple:  { base: '#7d4fb0', deep: '#3b2160', hi: '#c4a2ea', zari: '#efd58c', hex: '#8c5cc0' },
  Yellow:  { base: '#e9b923', deep: '#9a6b08', hi: '#fbe27a', zari: '#fff1b8', hex: '#f0c52c' },
  Green:   { base: '#1f7a4d', deep: '#0b3a25', hi: '#6ccf9a', zari: '#f0d27e', hex: '#26895a' },
  Blue:    { base: '#2457a6', deep: '#0f2658', hi: '#7ea8ec', zari: '#f1d48a', hex: '#2b63b8' },
  Orange:  { base: '#e8602a', deep: '#8f2a0a', hi: '#ffa070', zari: '#ffe2a0', hex: '#ee6e36' },
  Peach:   { base: '#ee8a6a', deep: '#a8452c', hi: '#ffc4a8', zari: '#fff0c8', hex: '#f29a7a' },
  Black:   { base: '#26232a', deep: '#0b0a0d', hi: '#6a6470', zari: '#e2bd68', hex: '#2b282f' },
  Cream:   { base: '#e8d8b8', deep: '#a58b5a', hi: '#fff6e0', zari: '#c99a3e', hex: '#eadcc0' },
};
export const COLOR_NAMES = Object.keys(COLORS);

export const CATEGORIES = ['Banarasi Silk', 'Kanjivaram', 'Chanderi', 'Pochampally Ikat', 'Paithani', 'Handloom Cotton', 'Organza'];
export const ORIGINS = ['Varanasi', 'Kanchipuram', 'Chanderi', 'Pochampally', 'Paithan', 'Bengal'];

// style: how the cloth is woven (see art.js)
export const PRODUCTS = [
  { id: 1,  name: 'Rani Gulabi Banarasi',   cat: 'Banarasi Silk',    origin: 'Varanasi',    style: 'buti',    colors: ['Pink', 'Maroon', 'Purple'],   price: 14900, tag: 'New' },
  { id: 2,  name: 'Kesar Kanjivaram',       cat: 'Kanjivaram',       origin: 'Kanchipuram', style: 'temple',  colors: ['Yellow', 'Orange', 'Maroon'], price: 18900, tag: 'Bestseller' },
  { id: 3,  name: 'Mor Pankh Paithani',     cat: 'Paithani',         origin: 'Paithan',     style: 'peacock', colors: ['Blue', 'Green', 'Purple'],    price: 16500, tag: '' },
  { id: 4,  name: 'Sandhya Ikat',           cat: 'Pochampally Ikat', origin: 'Pochampally', style: 'ikat',    colors: ['Orange', 'Peach', 'Blue'],    price: 6200,  tag: 'New' },
  { id: 5,  name: 'Chandni Chanderi',       cat: 'Chanderi',         origin: 'Chanderi',    style: 'stripe',  colors: ['Peach', 'Cream', 'Pink'],     price: 4800,  tag: '' },
  { id: 6,  name: 'Jamdani Jaal',           cat: 'Handloom Cotton',  origin: 'Bengal',      style: 'jaal',    colors: ['Black', 'Cream', 'Green'],    price: 5400,  tag: 'Bestseller' },
  { id: 7,  name: 'Lehariya Organza',       cat: 'Organza',          origin: 'Varanasi',    style: 'floral',  colors: ['Purple', 'Pink', 'Yellow'],   price: 7900,  tag: 'New' },
  { id: 8,  name: 'Maharani Kanjivaram',    cat: 'Kanjivaram',       origin: 'Kanchipuram', style: 'temple',  colors: ['Maroon', 'Green', 'Black'],   price: 21900, tag: '' },
  { id: 9,  name: 'Tanchoi Kadhwa',         cat: 'Banarasi Silk',    origin: 'Varanasi',    style: 'jaal',    colors: ['Green', 'Blue', 'Maroon'],    price: 12400, tag: '' },
  { id: 10, name: 'Neel Ikat Cotton',       cat: 'Handloom Cotton',  origin: 'Pochampally', style: 'ikat',    colors: ['Blue', 'Black', 'Cream'],     price: 3200,  tag: '' },
  { id: 11, name: 'Phool Buti Chanderi',    cat: 'Chanderi',         origin: 'Chanderi',    style: 'buti',    colors: ['Yellow', 'Pink', 'Green'],    price: 5600,  tag: 'Bestseller' },
  { id: 12, name: 'Paithani Lotus',         cat: 'Paithani',         origin: 'Paithan',     style: 'floral',  colors: ['Pink', 'Purple', 'Orange'],   price: 19800, tag: '' },
  { id: 13, name: 'Meenakari Organza',      cat: 'Organza',          origin: 'Bengal',      style: 'floral',  colors: ['Peach', 'Blue', 'Green'],     price: 8400,  tag: '' },
  { id: 14, name: 'Kora Stripe',            cat: 'Handloom Cotton',  origin: 'Bengal',      style: 'stripe',  colors: ['Cream', 'Orange', 'Maroon'],  price: 2490,  tag: 'New' },
  { id: 15, name: 'Shikargah Banarasi',     cat: 'Banarasi Silk',    origin: 'Varanasi',    style: 'peacock', colors: ['Maroon', 'Black', 'Blue'],    price: 17600, tag: '' },
  { id: 16, name: 'Gadwal Check',           cat: 'Pochampally Ikat', origin: 'Pochampally', style: 'check',   colors: ['Yellow', 'Purple', 'Green'],  price: 4100,  tag: '' },
];

export const ORIGIN_CARDS = [
  { name: 'Banarasi',    place: 'Varanasi, Uttar Pradesh', note: 'Brocade woven with real zari',     color: 'Maroon', style: 'jaal' },
  { name: 'Kanjivaram',  place: 'Kanchipuram, Tamil Nadu', note: 'Temple borders, mulberry silk',    color: 'Green',  style: 'temple' },
  { name: 'Paithani',    place: 'Paithan, Maharashtra',    note: 'Peacocks in tapestry weave',        color: 'Purple', style: 'peacock' },
  { name: 'Pochampally', place: 'Telangana',               note: 'Geometric ikat, tied and dyed',     color: 'Orange', style: 'ikat' },
  { name: 'Chanderi',    place: 'Madhya Pradesh',          note: 'Sheer silk-cotton, gold buti',      color: 'Yellow', style: 'buti' },
];

export const SHOP_COLORS = [
  { name: 'Maroon', blurb: 'Wedding reds & deep garnet' },
  { name: 'Green',  blurb: 'Emerald, moss & bottle' },
  { name: 'Yellow', blurb: 'Turmeric, saffron & haldi' },
  { name: 'Blue',   blurb: 'Indigo, peacock & sky' },
  { name: 'Pink',   blurb: 'Rani, rose & fuchsia' },
  { name: 'Purple', blurb: 'Lavender, wine & violet' },
  { name: 'Orange', blurb: 'Marigold & sunset' },
];

export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
