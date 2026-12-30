/* Demo catalog for Mahendra Dresses. Prices and availability are examples. */
const category = (key, en, te, image, blurb) => ({
  key, name: { en, te }, cover: `assets/demo/${image}.jpg`,
  blurb: { en: blurb, te },
});

export const TYPES = [
  category('sarees', 'Sarees', 'చీరలు', 'saree', 'Traditional and festive drapes.'),
  category('kurtis', 'Kurtis & Suits', 'కుర్తీలు & సూట్లు', 'kurti', 'Everyday and festive ethnic wear.'),
  category('mens-ethnic', 'Men’s Ethnic', 'పురుషుల సంప్రదాయ దుస్తులు', 'kurta', 'Kurtas for celebrations.'),
  category('shirts', 'Shirts', 'షర్టులు', 'shirt', 'Smart and casual shirts.'),
  category('casual', 'T-Shirts & Denim', 'టీ షర్టులు & డెనిమ్', 'tee', 'Easy everyday essentials.'),
  category('dresses', 'Women’s Dresses', 'మహిళల డ్రెస్సులు', 'dress', 'Contemporary dresses for every day.'),
  category('kids', 'Kids’ Wear', 'పిల్లల దుస్తులు', 'kids-dress', 'Comfortable clothes for little ones.'),
];

const item = (id, sareeType, colour, price, en, te, image, description, featured = false) => {
  const photo = `assets/demo/${image}.jpg`;
  return {
    id, slug: id, sareeType, colour, price, priceConfirmed: false,
    availability: 'in-stock', newArrival: true, bestSeller: featured,
    rating: null, reviews: [], images: [photo], cards: [photo], videos: [],
    name: { en, te }, desc: { en: description, te },
    fabric: { en: 'See product label for fabric details', te: 'వస్త్ర వివరాలు లేబుల్‌లో చూడండి' },
    craft: { en: 'Ready to wear', te: 'ధరించడానికి సిద్ధం' },
  };
};

export const PRODUCTS = [
  item('silk-saree', 'sarees', 'pink', 2499, 'Festive Silk Saree', 'పండుగ సిల్క్ చీర', 'saree', 'A classic festive drape for celebrations.', true),
  item('classic-saree', 'sarees', 'red', 1999, 'Traditional Saree', 'సంప్రదాయ చీర', 'saree-silk', 'A traditional saree for special occasions.', true),
  item('green-kurti', 'kurtis', 'green', 899, 'Chikankari Kurti', 'చికన్‌కారీ కుర్తీ', 'kurti', 'A softly detailed kurti for everyday styling.', true),
  item('floral-suit', 'kurtis', 'pink', 1499, 'Floral Salwar Suit', 'పూల సల్వార్ సూట్', 'salwar', 'A floral ethnic outfit for day and festive wear.'),
  item('yellow-kurta', 'mens-ethnic', 'yellow', 1199, 'Classic Yellow Kurta', 'పసుపు కుర్తా', 'kurta', 'A traditional kurta for festive occasions.', true),
  item('green-shirt', 'shirts', 'green', 999, 'Button Up Shirt', 'బటన్ అప్ షర్ట్', 'shirt', 'A casual button up shirt for everyday wear.', true),
  item('white-shirt', 'shirts', 'neutrals', 1099, 'White Casual Shirt', 'తెల్ల క్యాజువల్ షర్ట్', 'mens-casual', 'A clean white shirt with a relaxed finish.'),
  item('graphic-tee', 'casual', 'black', 599, 'Graphic T-Shirt & Denim', 'గ్రాఫిక్ టీ షర్ట్ & డెనిమ్', 'tee', 'An easy graphic tee styled with denim.', true),
  item('denim-jeans', 'casual', 'blue', 1199, 'Denim Jeans', 'డెనిమ్ జీన్స్', 'denim', 'Everyday denim for a relaxed wardrobe.'),
  item('summer-dress', 'dresses', 'yellow', 1299, 'Summer Dress', 'సమ్మర్ డ్రెస్', 'dress', 'A breezy dress for warm days.', true),
  item('day-dress', 'dresses', 'orange', 1199, 'Everyday Dress', 'రోజువారీ డ్రెస్', 'summer-dress', 'A versatile dress for casual outings.'),
  item('kids-party', 'kids', 'neutrals', 899, 'Kids Party Dress', 'పిల్లల పార్టీ డ్రెస్', 'kids-dress', 'A dress for birthdays and celebrations.', true),
  item('kids-floral', 'kids', 'pink', 749, 'Kids Floral Dress', 'పిల్లల పూల డ్రెస్', 'kids-floral', 'A cheerful floral dress for everyday outings.'),
  item('boys-shirt', 'kids', 'neutrals', 649, 'Kids Stripe Shirt', 'పిల్లల స్ట్రైప్ షర్ట్', 'boys-shirt', 'A striped shirt for everyday wear.'),
];

export const COLOUR_COVERS = {};
export const COLOURS = ['red', 'pink', 'orange', 'yellow', 'green', 'blue', 'purple', 'black', 'neutrals']
  .filter(c => PRODUCTS.some(p => p.colour === c));
export const productById = id => PRODUCTS.find(p => p.id === id || p.slug === id) || null;
export const productsByColour = colour => PRODUCTS.filter(p => p.colour === colour);
export const productsByType = type => PRODUCTS.filter(p => p.sareeType === type);
export const typeByKey = key => TYPES.find(t => t.key === key) || null;
export const newArrivals = () => PRODUCTS.filter(p => p.newArrival);
export const bestSellers = () => PRODUCTS.filter(p => p.bestSeller);
export const formatPrice = n => '₹' + n.toLocaleString('en-IN');
export function searchProducts(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return PRODUCTS.filter(p => [p.name.en, p.name.te, p.colour, p.sareeType,
    p.desc.en, typeByKey(p.sareeType)?.name.en || ''].some(s => s.toLowerCase().includes(q)));
}
