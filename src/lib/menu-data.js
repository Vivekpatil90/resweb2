import dish1 from "@/assets/dish1.jpg";
import dish2 from "@/assets/dish2.jpg";
import dish3 from "@/assets/dish3.jpg";

export const menu = [
  { id: "s1", name: "Burrata & Heirloom", description: "Creamy burrata, heirloom tomatoes, basil oil, sourdough crisps", price: 14, category: "Starters", veg: true, image: dish1 },
  { id: "s2", name: "Tuna Tartare", description: "Yellowfin tuna, avocado, yuzu, sesame tuile", price: 18, category: "Starters", veg: false },
  { id: "s3", name: "Wild Mushroom Soup", description: "Truffle cream, chive oil, brioche", price: 12, category: "Starters", veg: true },
  { id: "m1", name: "Truffle Tagliatelle", description: "Fresh pasta, black truffle, parmigiano, brown butter", price: 28, category: "Main Course", veg: true, image: dish1 },
  { id: "m2", name: "Aged Ribeye 12oz", description: "Grass-fed ribeye, bordelaise, smoked bone marrow", price: 46, category: "Main Course", veg: false, image: dish2 },
  { id: "m3", name: "Miso Black Cod", description: "72-hr marinated cod, dashi broth, baby bok choy", price: 38, category: "Main Course", veg: false },
  { id: "m4", name: "Roasted Cauliflower", description: "Whole roasted cauliflower, tahini, pomegranate, dukkah", price: 22, category: "Main Course", veg: true },
  { id: "d1", name: "Molten Chocolate", description: "Valrhona chocolate, gold leaf, vanilla bean ice cream", price: 14, category: "Desserts", veg: true, image: dish3 },
  { id: "d2", name: "Crème Brûlée", description: "Tahitian vanilla, caramelised sugar, fresh berries", price: 12, category: "Desserts", veg: true },
  { id: "b1", name: "Old Fashioned", description: "Bourbon, demerara, angostura, orange peel", price: 16, category: "Beverages", veg: true },
  { id: "b2", name: "House Red — Barolo", description: "Piedmont, Italy · 2019", price: 22, category: "Beverages", veg: true },
  { id: "b3", name: "Sparkling Water", description: "San Pellegrino, 750ml", price: 6, category: "Beverages", veg: true },
];
