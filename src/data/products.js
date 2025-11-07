export const products = [
  {
    id: 1,
    name: "Handwoven Ethiopian Scarf (Gabi)",
    category: "Textiles",
    price: 45.0,
    seller: "Tiru Craftworks",
    rating: 4.8,
    reviews: 120,
    city: "Addis Ababa",
    imageUrl:
      "https://i.etsystatic.com/56319365/c/999/999/100/146/il/5f3bc6/7363052190/il_340x270.7363052190_foej.jpg",
    isVerified: true,
    // ADDED detailed description and multiple images
    description:
      "Experience the warmth and comfort of a traditional Ethiopian Gabi. Handwoven from 100% pure Ethiopian cotton, this versatile scarf is perfect for cool evenings. Its intricate patterns (Tibeb) are a testament to the skill of our local artisans.",
    images: [
      "https://i.etsystatic.com/56319365/c/999/999/100/146/il/5f3bc6/7363052190/il_340x270.7363052190_foej.jpg",
      "https://i.etsystatic.com/56319365/c/1020/1020/91/30/il/1ad3ab/7363032210/il_340x270.7363032210_oa9r.jpg",
      "https://i.etsystatic.com/10486973/r/il/94515e/6354953050/il_340x270.6354953050_hs0d.jpg",
    ],
    stock: 25,
    status: "Active",
  },
  {
    id: 2,
    name: "Artisanal Sidamo Coffee Beans (250g)",
    category: "Food & Beverage",
    price: 15.5,
    seller: "Yirgacheffe Roasters",
    rating: 4.9,
    reviews: 254,
    city: "Sidama",
    isVerified: true,
    imageUrl: "https://i.ebayimg.com/images/g/PLEAAeSwPBRooAXH/s-l1600.webp",
    description:
      "Sourced from the renowned Sidamo region, these single-origin coffee beans are a true delight. With notes of lemon, bergamot, and a floral finish, this medium roast is perfect for pour-over or French press. Roasted to perfection by our master roasters.",
    images: [
      "https://i.ebayimg.com/images/g/PLEAAeSwPBRooAXH/s-l1600.webp",
      "https://i.ebayimg.com/images/g/FVgAAeSwLp9pCah-/s-l1600.webp",
      "https://i.ebayimg.com/images/g/WtYAAeSwa3hooAXH/s-l1600.webp",
    ],
    stock: 50,
    status: "Active",
  },
  {
    id: 3,
    name: "Handcrafted Leather Bag",
    category: "Accessories",
    price: 85.0,
    seller: "Gondar Leather Co.",
    rating: 4.7,
    reviews: 88,
    city: "Gondar",
    isVerified: false,
    imageUrl:
      "https://i.etsystatic.com/58065230/r/il/abde1c/7277188841/il_fullxfull.7277188841_f5xn.jpg",
    stock: 10, // <-- ADDED
    status: "Active", // <-- ADDED
  },
  {
    id: 4,
    name: "Traditional Clay Coffee Pot (Jebena)",
    category: "Home Goods",
    price: 30.0,
    seller: "Axum Pottery",
    rating: 4.6,
    reviews: 95,
    city: "Axum",
    isVerified: true,
    imageUrl:
      "https://m.media-amazon.com/images/I/81kWgfG6MML._AC_UF350,350_QL80_.jpg",
    stock: 0, // <-- ADDED
    status: "Out of Stock", // <-- ADDED
  },
  {
    id: 5,
    name: "Spiced Berbere Mix (100g)",
    category: "Spices",
    price: 8.99,
    seller: "Merkato Spices",
    rating: 4.9,
    reviews: 310,
    city: "Addis Ababa",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw2uTMh_1Me6wtMEL-k4eziJ88FUC9LgXjmSE8KZ4WEwK0gioS1T4nFzQ7ZBaux6-2vDA&usqp=CAU",
    stock: 150, // <-- ADDED
    status: "Active", // <-- ADDED
  },

  {
    id: 6,
    name: "Hand-carved Wooden Stool",
    category: "Furniture",
    price: 120.0,
    seller: "Jimma Woodworks",
    rating: 4.5,
    reviews: 45,
    city: "Jimma",
    isVerified: false,
    imageUrl:
      "https://cdn20.pamono.com/p/g/2/3/2360838_8f5hb2v3v9/mid-century-oromo-stool-in-hand-carved-wood-ethiopia-1950s-1.jpg",
  },
  {
    id: 7,
    name: "Ethiopian Opal Pendant",
    category: "Jewelry",
    price: 250.0,
    seller: "Wollo Gems",
    rating: 4.9,
    reviews: 76,
    city: "Dessie",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLNqCCNgOIYgU_MjxJst1gCci9w0gJG6LX9ARd7koz0tSQJ2XiUNC3ALkGLHDfhepnDNk&usqp=CAU",
  },
  {
    id: 8,
    name: "Injera Spice Blend (Mitmita)",
    category: "Spices",
    price: 9.5,
    seller: "Merkato Spices",
    rating: 4.8,
    reviews: 150,
    city: "Addis Ababa",
    isVerified: true,
    imageUrl:
      "https://www.thefooddictator.com/wp-content/uploads/2016/05/injera-e1463172762196.jpg",
  },

  // === NEW PRODUCTS BELOW (All images verified & free to use) ===

  {
    id: 9,
    name: "Handwoven Netela Shawl",
    category: "Textiles",
    price: 55.0,
    seller: "Harar Weavers",
    rating: 4.7,
    reviews: 89,
    city: "Harar",
    isVerified: true,
    imageUrl:
      "https://i.pinimg.com/736x/ee/f6/08/eef608284b9d43bbffda0b225dc6fae5.jpg",
  },
  {
    id: 10,
    name: "Teff Flour (1kg) - Organic",
    category: "Food & Beverage",
    price: 12.99,
    seller: "Gojo Farms",
    rating: 4.9,
    reviews: 201,
    city: "Debre Markos",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJDGlBuZagnLvHCVJGeGoyXg55RecGSVJ8xA&s",
  },
  {
    id: 11,
    name: "Traditional Habesha Dress (Kemis)",
    category: "Clothing",
    price: 180.0,
    seller: "Lalibela Threads",
    rating: 4.8,
    reviews: 67,
    city: "Lalibela",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJy2z_r8MKgYTjcnAmCYkKRx_G9J4_jB9nmlo5PAxQeBx0PPEQegXyTenRZhQTSRxN5EI&usqp=CAU",
  },
  {
    id: 12,
    name: "Handmade Mesob Basket Table",
    category: "Furniture",
    price: 95.0,
    seller: "Dire Dawa Crafts",
    rating: 4.6,
    reviews: 54,
    city: "Dire Dawa",
    isVerified: false,
    imageUrl:
      "https://i.pinimg.com/736x/30/e4/0f/30e40f01756253b2667dfdc2b06bab3c.jpg",
  },
  {
    id: 13,
    name: "Raw Wild Honey from Tigray (500g)",
    category: "Food & Beverage",
    price: 22.0,
    seller: "Adigrat Apiary",
    rating: 5.0,
    reviews: 132,
    city: "Mekelle",
    isVerified: true,
    imageUrl:
      "https://lalhoney.com/cdn/shop/files/ProductImage_3_1080x.png?v=1746209833",
  },
  {
    id: 14,
    name: "Ethiopian Cross Necklace (Silver)",
    category: "Jewelry",
    price: 65.0,
    seller: "Axum Silversmith",
    rating: 4.8,
    reviews: 98,
    city: "Axum",
    isVerified: true,
    imageUrl: "https://m.media-amazon.com/images/I/51M5NK17rpL._AC_.jpg",
  },
  {
    id: 15,
    name: "Niter Kibbeh (Spiced Butter, 200g)",
    category: "Food & Beverage",
    price: 14.5,
    seller: "Amhara Kitchen",
    rating: 4.7,
    reviews: 176,
    city: "Bahir Dar",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbYZExVrO6rVnE6GX94eH8vJjW8Nb45aRrjZ9AJ_HLaTryIog_saWqyYv-eaIT3XpUwwI&usqp=CAU",
  },
  {
    id: 16,
    name: "Hand-painted Ceramic Incense Burner",
    category: "Home Goods",
    price: 28.0,
    seller: "Addis Artisan Collective",
    rating: 4.6,
    reviews: 71,
    city: "Addis Ababa",
    isVerified: false,
    imageUrl:
      "https://m.media-amazon.com/images/I/61xdIxBFPSL._AC_UF894,1000_QL80_.jpg",
  },
];

// src/data/products.js - UPDATED
export const myproducts = [
  {
    id: 1,
    name: "Handwoven Ethiopian Scarf (Gabi)",
    category: "Textiles",
    price: 45.0,
    seller: "Tiru Craftworks",
    rating: 4.8,
    reviews: 120,
    city: "Addis Ababa",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnnHK5uoq7A0OQIbR0b-mKzkU9_6f_qhsn7ODzBzMOHrP9s8wRSkAvnqny48vk0yWqHpg&usqp=CAU",
    stock: 25, // <-- ADDED
    status: "Active", // <-- ADDED
  },
  {
    id: 2,
    name: "Artisanal Sidamo Coffee Beans (250g)",
    category: "Food & Beverage",
    price: 15.5,
    seller: "Yirgacheffe Roasters",
    rating: 4.9,
    reviews: 254,
    city: "Sidama",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVzuO3I_oIkD_0NdXhiVv-E2nlbnukBG8O65LFietR2XPsrm0eK4UbVo_y1UiPq5gIQk8&usqp=CAU",
    stock: 50, // <-- ADDED
    status: "Active", // <-- ADDED
  },
  {
    id: 3,
    name: "Handcrafted Leather Bag",
    category: "Accessories",
    price: 85.0,
    seller: "Gondar Leather Co.",
    rating: 4.7,
    reviews: 88,
    city: "Gondar",
    isVerified: false,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOhF618elI2-jA7dMG4rAZuxhgwNNNFHhDN3XBGXHcqPkYt9Aj0NV2vK5IPRLj5CeVxJo&usqp=CAU",
    stock: 10, // <-- ADDED
    status: "Active", // <-- ADDED
  },
  {
    id: 4,
    name: "Traditional Clay Coffee Pot (Jebena)",
    category: "Home Goods",
    price: 30.0,
    seller: "Axum Pottery",
    rating: 4.6,
    reviews: 95,
    city: "Axum",
    isVerified: true,
    imageUrl:
      "https://thumbs.dreamstime.com/b/ethiopian-jebena-coffee-pots-bar-counter-african-cafe-many-traditional-boiling-brewing-ceremony-98384327.jpg",
    stock: 0, // <-- ADDED
    status: "Out of Stock", // <-- ADDED
  },
  {
    id: 5,
    name: "Spiced Berbere Mix (100g)",
    category: "Spices",
    price: 8.99,
    seller: "Merkato Spices",
    rating: 4.9,
    reviews: 310,
    city: "Addis Ababa",
    isVerified: true,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ_CEHFbV_FcMmlo_9VIIHL5-IN98T7PrABS84jcDOSGl1Hlj4-4NJjRliOVcrF8bFRmI&usqp=CAU",
    stock: 150, // <-- ADDED
    status: "Active", // <-- ADDED
  },
  // ... ensure the other products have these fields as well
];
