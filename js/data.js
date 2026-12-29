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
const products = [
  { id: 1, brand: "Outfitters",         name: "Graphic T-shirt",  category: "Men",   price: 1990, fabric: "Cotton",       sizes: "S, M, L, XL" , image: "images/outfitters graphic tee.png" },
  { id: 2, brand: "Outfitters",         name: "Denim Jacket",     category: "Women", price: 5990, fabric: "Denim",        sizes: "S, M, L" , image: "images/outfitters denim jacket.png" },
  { id: 3, brand: "Outfitters",         name: "Kids Hoodie",      category: "Kids",  price: 2990, fabric: "Cotton fleece", sizes: "4 to 10 years" , image: "images/outfitters denim jacket.png"},
  { id: 4, brand: "Lama",               name: "Printed Kurta",    category: "Women", price: 3490, fabric: "Lawn",         sizes: "S, M, L" , image: "images/shirt.jpg"},
  { id: 5, brand: "Lama",               name: "Embroidered Top",  category: "Women", price: 4290, fabric: "Cotton",       sizes: "S, M, L" , image: "images/shirt.jpg"},
  { id: 6, brand: "Lama",               name: "Wide-leg Trousers", category: "Women", price: 2790, fabric: "Linen blend", sizes: "S, M, L" , image: "images/shirt.jpg"},
  { id: 7, brand: "Ideas by Gul Ahmed", name: "Printed Lawn Suit", category: "Women", price: 5490, fabric: "Lawn",        sizes: "Unstitched" , image: "images/shirt.jpg"},
  { id: 8, brand: "Ideas by Gul Ahmed", name: "Men's Kurta",      category: "Men",   price: 3990, fabric: "Cotton",       sizes: "S, M, L, XL" , image: "images/shirt.jpg"},
  { id: 9, brand: "Ideas by Gul Ahmed", name: "Kids Kurta",       category: "Kids",  price: 2290, fabric: "Cotton",       sizes: "2 to 8 years" , image: "images/shirt.jpg"}
];
const sampleReviews = [];
