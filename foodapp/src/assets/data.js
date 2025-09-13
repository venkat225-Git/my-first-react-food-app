// src/assets/data.js

// ===== IMPORT IMAGES =====
// Pizza
import pizza1 from "./pizza1.avif";
import pizza2 from "./pizza2.webp";
import pizza3 from "./pizza3.avif";
import pizza4 from "./pizza4.avif";
import pizza5 from "./pizza5.avif";
import pizza6 from "./pizza6.avif";
import pizza7 from "./pizza7.avif";
import pizza8 from "./pizza8.avif";

// Burger
import burger1 from "./burger1.avif";
import burger2 from "./burger2.avif";
import burger4 from "./burger4.avif";
import burger5 from "./burger5.avif";
import burger6 from "./burger6.avif";
import burger7 from "./burger7.avif";
import burger8 from "./burger8.avif";
import burger9 from "./burger9.avif";

// Biryani
import biryani1 from "./biryani1.avif";
import biryani2 from "./biryani2.avif";
import biryani3 from "./biryani3.avif";
import biryani4 from "./biryani4.avif";
import biryani5 from "./biryani5.avif";
import biryani6 from "./biryani6.avif";
import biryani7 from "./biryani7.avif";
import biryani8 from "./biryani8.avif";

// Cake
import cake1 from "./cake1.avif";
import cake2 from "./cake2.avif";
import cake3 from "./cake3.avif";
import cake4 from "./cake4.avif";
import cake5 from "./cake5.avif";
import cake6 from "./cake6.avif";
import cake7 from "./cake7.avif";
import cake8 from "./cake8.avif";

// Ice Cream
import ice1 from "./ice1.avif";
import ice2 from "./ice2.avif";
import ice3 from "./ice3.avif";
import ice4 from "./ice4.avif";
import ice5 from "./ice5.avif";
import ice6 from "./ice6.jpg";
import ice7 from "./ice7.avif";
import ice8 from "./ice8.avif";

// Noodles
import noodles1 from "./noodles1.avif";
import noodles2 from "./noodles2.avif";
import noodles3 from "./noodles3.avif";
import noodles4 from "./noodles4.avif";
import noodles5 from "./noodles5.avif";
import noodles6 from "./noodles6.avif";
import noodles7 from "./noodles7.avif";
import noodles8 from "./noodles8.avif";

// ===== PRODUCTS ARRAY =====
const products = [
  // Pizza
  { id: 1, name: "Pizza 1", image: pizza1, category: "Pizza", price: 199, rating:4.5 },
  { id: 2, name: "Pizza 2", image: pizza2, category: "Pizza", price: 229 },
  { id: 3, name: "Pizza 3", image: pizza3, category: "Pizza", price: 249 },
  { id: 4, name: "Pizza 4", image: pizza4, category: "Pizza", price: 199 },
  { id: 5, name: "Pizza 5", image: pizza5, category: "Pizza", price: 279 },
  { id: 6, name: "Pizza 6", image: pizza6, category: "Pizza", price: 299 },
  { id: 7, name: "Pizza 7", image: pizza7, category: "Pizza", price: 249 },
  { id: 8, name: "Pizza 8", image: pizza8, category: "Pizza", price: 319 },

  // Burger
  { id: 9, name: "Burger 1", image: burger1, category: "Burger", price: 99 },
  { id: 10, name: "Burger 2", image: burger2, category: "Burger", price: 119 },
  { id: 11, name: "Burger 4", image: burger4, category: "Burger", price: 149 },
  { id: 12, name: "Burger 5", image: burger5, category: "Burger", price: 99 },
  { id: 13, name: "Burger 6", image: burger6, category: "Burger", price: 139 },
  { id: 14, name: "Burger 7", image: burger7, category: "Burger", price: 159 },
  { id: 15, name: "Burger 8", image: burger8, category: "Burger", price: 179 },
  { id: 16, name: "Burger 9", image: burger9, category: "Burger", price: 189 },

  // Biryani
  { id: 17, name: "Biryani 1", image: biryani1, category: "Biryani", price: 249 },
  { id: 18, name: "Biryani 2", image: biryani2, category: "Biryani", price: 269 },
  { id: 19, name: "Biryani 3", image: biryani3, category: "Biryani", price: 289 },
  { id: 20, name: "Biryani 4", image: biryani4, category: "Biryani", price: 259 },
  { id: 21, name: "Biryani 5", image: biryani5, category: "Biryani", price: 299 },
  { id: 22, name: "Biryani 6", image: biryani6, category: "Biryani", price: 319 },
  { id: 23, name: "Biryani 7", image: biryani7, category: "Biryani", price: 279 },
  { id: 24, name: "Biryani 8", image: biryani8, category: "Biryani", price: 339 },

  // Cake
  { id: 25, name: "Cake 1", image: cake1, category: "Cake", price: 299 },
  { id: 26, name: "Cake 2", image: cake2, category: "Cake", price: 319 },
  { id: 27, name: "Cake 3", image: cake3, category: "Cake", price: 349 },
  { id: 28, name: "Cake 4", image: cake4, category: "Cake", price: 279 },
  { id: 29, name: "Cake 5", image: cake5, category: "Cake", price: 399 },
  { id: 30, name: "Cake 6", image: cake6, category: "Cake", price: 429 },
  { id: 31, name: "Cake 7", image: cake7, category: "Cake", price: 359 },
  { id: 32, name: "Cake 8", image: cake8, category: "Cake", price: 379 },

  // Ice Cream
  { id: 33, name: "Ice Cream 1", image: ice1, category: "Ice", price: 129 },
  { id: 34, name: "Ice Cream 2", image: ice2, category: "Ice", price: 139 },
  { id: 35, name: "Ice Cream 3", image: ice3, category: "Ice", price: 149 },
  { id: 36, name: "Ice Cream 4", image: ice4, category: "Ice", price: 159 },
  { id: 37, name: "Ice Cream 5", image: ice5, category: "Ice", price: 169 },
  { id: 38, name: "Ice Cream 6", image: ice6, category: "Ice", price: 179 },
  { id: 39, name: "Ice Cream 7", image: ice7, category: "Ice", price: 189 },
  { id: 40, name: "Ice Cream 8", image: ice8, category: "Ice", price: 199 },

  // Noodles
  { id: 41, name: "Noodles 1", image: noodles1, category: "Noodles", price: 129 },
  { id: 42, name: "Noodles 2", image: noodles2, category: "Noodles", price: 149 },
  { id: 43, name: "Noodles 3", image: noodles3, category: "Noodles", price: 159 },
  { id: 44, name: "Noodles 4", image: noodles4, category: "Noodles", price: 169 },
  { id: 45, name: "Noodles 5", image: noodles5, category: "Noodles", price: 179 },
  { id: 46, name: "Noodles 6", image: noodles6, category: "Noodles", price: 189 },
  { id: 47, name: "Noodles 7", image: noodles7, category: "Noodles", price: 199 },
  { id: 48, name: "Noodles 8", image: noodles8, category: "Noodles", price: 209 },
];

export default products;
