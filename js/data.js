// data.js (Ali): all content lives here. Change it to add brands and products.
//
// BRAND LOGOS: download each brand's logo from its official website, save it in the
// images folder with the file name used below (for example images/outfitters.png).
// Until the file exists, the site shows the brand name as text instead.
//
// PRODUCT PHOTOS: to add one, write   image: "images/shirt.jpg"   inside a product.
//
// The prices and sizes below are example values for this student project.
// Replace them with the real ones from each brand's website.
const brands = [
  { name: "Outfitters",         info: "Youth casual wear",       logo: "images/outfitters.png" },
  { name: "Lama",               info: "Women's fashion",         logo: "images/lama.png" },
  { name: "Ideas by Gul Ahmed", info: "Everyday and festive wear", logo: "images/ideas.png" }
];
// The "brand" text must match a brand name above exactly. Each id must be different.
const products = [
  { id: 1, brand: "Outfitters",         name: "Graphic T-shirt",  category: "Men",   price: 1990, fabric: "Cotton",       sizes: "S, M, L, XL" },
  { id: 2, brand: "Outfitters",         name: "Denim Jacket",     category: "Women", price: 5990, fabric: "Denim",        sizes: "S, M, L" },
  { id: 3, brand: "Outfitters",         name: "Kids Hoodie",      category: "Kids",  price: 2990, fabric: "Cotton fleece", sizes: "4 to 10 years" },
  { id: 4, brand: "Lama",               name: "Printed Kurta",    category: "Women", price: 3490, fabric: "Lawn",         sizes: "S, M, L" },
  { id: 5, brand: "Lama",               name: "Embroidered Top",  category: "Women", price: 4290, fabric: "Cotton",       sizes: "S, M, L" },
  { id: 6, brand: "Lama",               name: "Wide-leg Trousers", category: "Women", price: 2790, fabric: "Linen blend", sizes: "S, M, L" },
  { id: 7, brand: "Ideas by Gul Ahmed", name: "Printed Lawn Suit", category: "Women", price: 5490, fabric: "Lawn",        sizes: "Unstitched" },
  { id: 8, brand: "Ideas by Gul Ahmed", name: "Men's Kurta",      category: "Men",   price: 3990, fabric: "Cotton",       sizes: "S, M, L, XL" },
  { id: 9, brand: "Ideas by Gul Ahmed", name: "Kids Kurta",       category: "Kids",  price: 2290, fabric: "Cotton",       sizes: "2 to 8 years" }
];
// Starting reviews. Left empty so that no review is invented for a real brand:
// the reviews on the site are the ones your group and testers post.
// Format: { productId: 1, name: "Ali", stars: 4, fabric: 4, fit: 3, color: 4, value: 5, comment: "..." }
const sampleReviews = [];
