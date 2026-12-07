const squarePexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop`;

const pexelsImagePool = [
  3641059, 2732096, 1395306, 1395305, 248077,
  458766, 1446161, 230290, 2849742, 908184,
  1458867, 1199605, 730055, 33154633, 7662841,
  94843, 3641056, 5043048, 10983770, 1454171,
  9428688, 265856, 1574718, 13442883, 33222149,
  32382467, 33035383, 15915581, 2802786, 6165,
  8706554, 3641064, 18376683, 265906, 19090,
  164837, 1927259, 2060248, 3373719, 3373739,
  3373728, 3266700, 313707, 935743, 2959192,
  2735971, 1820559, 2531734, 1001848, 1126993,
  1729931, 1454180, 1738986, 934070, 1721932,
  1670765, 755992, 889839, 326293, 450212,
].map(squarePexels);

const categories = [
  { id: 'rings', name: 'Rings' },
  { id: 'earrings', name: 'Earrings' },
  { id: 'nose-pins', name: 'Nose Pins' },
  { id: 'bangles', name: 'Bangles' },
  { id: 'bracelets', name: 'Bracelets' },
  { id: 'anklets', name: 'Anklets' },
  { id: 'necklaces', name: 'Necklaces' },
  { id: 'pendants', name: 'Pendants' },
  { id: 'mangalsutra', name: 'Mangalsutra' },
  { id: 'maang-tikka', name: 'Maang Tikka' },
  { id: 'toe-rings', name: 'Toe Rings' },
  { id: 'chains', name: 'Chains' },
];

export const categoryGallery = categories.map((category, index) => ({
  ...category,
  images: pexelsImagePool.slice(index * 5, index * 5 + 5),
}));
