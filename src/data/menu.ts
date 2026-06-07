import type { ImageSlug } from "@/lib/images";

export type MenuTag = "recommended" | "vegetarian" | "spicy" | "kids";

export type MenuItem = {
  name: string;
  description?: string;
  /** Price in thousands of Rupiah (55 → Rp 55.000). */
  price?: number;
  priceNote?: string;
  tags?: MenuTag[];
  image?: ImageSlug;
};

export type MenuGroup = "Food" | "Drinks";

export type MenuCategory = {
  id: string;
  name: string;
  group: MenuGroup;
  blurb?: string;
  image?: ImageSlug;
  items: MenuItem[];
};

export const tagLabels: Record<MenuTag, string> = {
  recommended: "Pilihan Chef",
  vegetarian: "Vegetarian",
  spicy: "Pedas",
  kids: "Anak",
};

export const menu: MenuCategory[] = [
  // ───────────────────────────── FOOD ─────────────────────────────
  {
    id: "breakfast",
    name: "Breakfast",
    group: "Food",
    blurb: "Menu sarapan sepanjang hari. Awali hari dengan tenang di sini.",
    image: "food-signature-plate",
    items: [
      { name: "Smoked Chicken Fried Rice", price: 55, description: "Homemade smoked chicken stir-fried rice with greens, pickles and shrimp crackers." },
      { name: "Brekkie Burrito & Garden Salad", price: 65, description: "Scrambled egg, grilled chicken, paprika, potato rosti, mozzarella and mushroom wrapped in a corn tortilla." },
      { name: "Oriental Seafood Fried Rice", price: 65, description: "Oriental stir-fried rice with mixed seafood, fried egg, greens and shrimp crackers." },
      { name: "Burnt Butter Toast", price: 65, description: "Classic French toast in burnt butter with mixed berries, banana and vanilla ice cream.", tags: ["vegetarian"] },
      { name: "Nasi Goreng Kampung", price: 65, description: "Village-style fried rice with chicken satay, fried egg, greens, pickles and crackers." },
      { name: "Creamy Scrambled Egg", price: 70, description: "Silky scrambled eggs with chives, tobiko, sour cream and sourdough.", priceNote: "+ beef bacon 85", tags: ["recommended"] },
      { name: "Coddled Eggs", price: 70, description: "Mashed potato, sautéed mushroom, pesto and egg topped with mozzarella, served in a jar with country bread." },
      { name: "Power Bowl", price: 75, description: "Grilled chicken breast, quinoa, mixed grilled veggies and pesto.", tags: ["recommended"] },
      { name: "Baked Italian Eggs", price: 75, description: "Sautéed chorizo in tomato sauce and egg topped with mozzarella and pangritata.", tags: ["spicy"] },
      { name: "Japanese Omelette", price: 80, description: "Fluffy omelette on brioche with Japanese sauce, mayo, katsuobushi and popcorn chicken." },
      { name: "Full Monty", price: 90, description: "A complete big breakfast: poached eggs, beef bacon, sausage, mushrooms, baked beans and potato rosti." },
      { name: "Crispy Salmon Benedicts", price: 95, description: "Hashbrown layered with guacamole and smoked salmon, topped with poached egg and capers.", image: "food-salmon", tags: ["recommended"] },
      { name: "Salmon Chahan", price: 95, description: "Salmon fried rice with a sunny-side-up egg and pan-fried salmon." },
    ],
  },
  {
    id: "soup",
    name: "Soups",
    group: "Food",
    blurb: "Semangkuk hangat yang menenangkan.",
    items: [
      { name: "Wild Mushroom Soup", price: 52, description: "Creamy mushroom soup with crispy mushroom bites and crispy portobello.", tags: ["recommended", "vegetarian"] },
      { name: "Chicken Pot Pie Soup", price: 52, description: "Chunky chicken and sweet-corn soup under golden puff pastry." },
      { name: "Creamy Spinach Soup", price: 52, description: "Mild, creamy spinach soup served with country bread.", tags: ["vegetarian"] },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    group: "Food",
    blurb: "Sehat itu nikmat — segar, melimpah, tak pernah membosankan.",
    items: [
      { name: "Crunch Munch Salad", price: 50, description: "Cos lettuce, red cabbage, cucumber, paprika, cherry tomato, sweet corn and Italian dressing.", tags: ["vegetarian"] },
      { name: "Classic Caesar Salad", price: 55, description: "Cos lettuce, crispy smoked beef, boiled egg, parmesan wafer and croutons in house dressing.", priceNote: "+ grilled chicken 75" },
      { name: "Cold Penne Tuna Salad", price: 75, description: "Pasta salad with creamy mayo, tuna, black olives, mushroom, boiled egg, corn and gherkins." },
      { name: "Vietnamese Mushroom Chicken Salad", price: 75, description: "Shirataki noodle with sautéed mushroom, butterhead lettuce, mint, edamame and nuoc cham." },
      { name: "Thai Beef Glass Noodle Salad", price: 85, description: "Glass noodle with coriander, mint and lemongrass beef in sweet chilli dressing.", tags: ["recommended", "spicy"] },
    ],
  },
  {
    id: "stacks",
    name: "Sandwiches & Burgers",
    group: "Food",
    blurb: "Sajian mengenyangkan, ditemani keripik kentang renyah buatan sendiri.",
    image: "food-philly-sandwich",
    items: [
      { name: "Tuna Melt", price: 85, description: "Tuna mayo, romaine, sundried tomato, gherkins, capers, fried egg and orange cheddar." },
      { name: "Avocado Bacon Egg Sandwich", price: 90, description: "Avocado, fried egg, beef bacon, tomato, orange cheddar and garlic aioli.", tags: ["recommended"] },
      { name: "Monte Cristo Sandwich", price: 90, description: "Buttermilk bread, smoked beef, mozzarella, smoked parmesan, batter-dipped with strawberry jam." },
      { name: "Ultimate Halloumi Cheese", price: 95, description: "Ciabatta with grilled halloumi, zucchini, eggplant, sundried tomato, rocket and guacamole.", tags: ["vegetarian"] },
      { name: "Chicken Schnitzel Sandwich", price: 95, description: "Crumbed chicken breast, tomato reduction, basil pesto and fried egg." },
      { name: "Classic Club Sandwich", price: 95, description: "Smoked chicken, romaine, fried egg, beef bacon, tomato and mayo on white toast." },
      { name: "HFC Burger", price: 95, description: "Hummingbird Fried Chicken with coleslaw, garlic butter and honey mustard.", tags: ["recommended"] },
      { name: "Phillycheese Steak Sandwich", price: 110, description: "Thinly sliced sirloin with orange cheddar, onion confit and rocket leaves.", image: "food-philly-sandwich" },
      { name: "Bacon Egg & Cheese Burger", price: 110, description: "Australian beef patty with beef bacon, fried egg and melted cheese." },
    ],
  },
  {
    id: "grazing",
    name: "Small Plates",
    group: "Food",
    blurb: "Camilan nikmat — sempurna untuk dinikmati bersama.",
    items: [
      { name: "Onion Rings", price: 40, description: "Golden rings with homemade dip.", tags: ["vegetarian"] },
      { name: "House Fries", price: 45, description: "Potato fries with orange cheddar cheese sauce.", tags: ["vegetarian"] },
      { name: "Vietnamese Spring Roll", price: 50, description: "With side salad and Thai sweet chilli sauce.", tags: ["vegetarian"] },
      { name: "Truffled Portobello", price: 50, description: "Fried mushrooms with truffle garlic aioli.", tags: ["vegetarian"] },
      { name: "Szechuan Salt & Pepper Chicken Popcorn", price: 50, description: "Crispy popcorn chicken with lime aioli.", tags: ["spicy"] },
      { name: "Hover Chicken Wings", price: 55, description: "Garlic-spiced chicken wings with Thai sweet chilli sauce." },
      { name: "Smoked Chicken Quesadilla", price: 65, description: "Tortilla with smoked chicken, mozzarella, guacamole, salsa, sour cream and parmesan.", tags: ["recommended"] },
      { name: "Cheesy Bitterballen", price: 65, description: "Fried Dutch snack of ground and smoked beef with honey mustard." },
      { name: "Prawn & Mushroom Ajillo", price: 65, description: "Spanish garlic shrimp served with country bread." },
      { name: "Garlic Butter Escargot", price: 69, description: "Tender escargot in garlic butter with thin crouton." },
    ],
  },
  {
    id: "indonesian",
    name: "Indonesian",
    group: "Food",
    blurb: "Hidangan Nusantara favorit, dimasak sepenuh hati.",
    image: "food-signature-plate",
    items: [
      { name: "Nasi Goreng Kampung", price: 65, description: "Village fried rice with chicken satay, fried egg, greens, pickles and crackers." },
      { name: "Homemade Corned Beef Fried Rice", price: 65, description: "Corned beef fried rice with fried egg, pickles and shrimp crackers." },
      { name: "Nasi Crispy Dori Sambal Matah", price: 65, description: "Tempura dory with fresh sambal matah, steamed rice and sautéed vegetables.", tags: ["spicy"] },
      { name: "Ayam Ungkep Goreng Sambal Merah", price: 85, description: "Deep-fried spiced chicken with sambal, steamed rice, perkedel and cassava leaves.", tags: ["spicy"] },
      { name: "Ayam Goreng Rempah", price: 95, description: "Indonesian spiced fried chicken with steamed rice, sambal and raw vegetables.", tags: ["recommended", "spicy"] },
      { name: "Nasi Beef Rendang", price: 110, description: "Beef rendang with steamed rice, perkedel, cassava leaves, telur balado and sambal.", tags: ["recommended", "spicy"] },
      { name: "Bebek Goreng Crispy", price: 125, description: "Half crispy spiced duck with steamed rice, raw vegetables and sambal." },
      { name: "Sop Buntut Kuah", price: 135, description: "Hot clear oxtail soup with steamed rice, emping and condiments." },
      { name: "Iga Bakar Madu", price: 135, description: "Grilled honey ribs with clear soup, steamed rice, urap and emping." },
      { name: "Rawon Buntut", price: 145, description: "Traditional black beef soup with rice, bean sprouts, salted egg and emping." },
      { name: "Soto Tangkar Iga Sapi", price: 215, description: "Braised beef short ribs in soto broth with crispy potatoes, cassava greens and rice.", tags: ["recommended"] },
    ],
  },
  {
    id: "asian",
    name: "Asian Fares",
    group: "Food",
    blurb: "Favorit khas Asia, dari teriyaki hingga wagyu.",
    items: [
      { name: "Crispy Chicken Teriyaki", price: 65, description: "Crispy chicken in teriyaki sauce with Japanese rice and veggies.", tags: ["recommended"] },
      { name: "Hainan Roasted Chicken Rice", price: 65, description: "Roasted Hainan chicken with hainan rice, pakcoy, pickles and fried wonton skin." },
      { name: "Salmon Belly Teriyaki", price: 75, description: "Crispy deep-fried salmon belly in teriyaki sauce with Japanese rice and veggies." },
      { name: "Chin's Chicken Char Siu", price: 75, description: "Charred Chinese BBQ chicken on cajun rice with salad, chips and roasted garlic sauce." },
      { name: "Salmon Briyani", price: 115, description: "Grilled salmon on briyani rice with side salad, pickled onions and grilled shimeji.", image: "food-salmon" },
      { name: "Salmon Masak Garlic Butter", price: 155, description: "Grilled salmon in spicy garlic butter with smoked beef, Japanese rice and side salad.", tags: ["spicy"] },
      { name: "Asian Grilled Thick Wagyu Meltique", price: 185, description: "Thick grilled wagyu with Japanese rice, mushroom, broccoli and Asian black pepper sauce.", tags: ["recommended"] },
    ],
  },
  {
    id: "western",
    name: "Western",
    group: "Food",
    blurb: "Aneka panggangan, steak, dan sajian porsi besar.",
    items: [
      { name: "Melting Mozza Chicken", price: 75, description: "Grilled chicken thigh wrapped in rosti potato and melted cheese." },
      { name: "Good Old Fish & Chips", price: 80, description: "Golden tempura dory with fries, side salad and tartar sauce.", tags: ["recommended"] },
      { name: "Slow Roasted Chicken", price: 90, description: "Roasted chicken with mushroom sauce, fries and side salad." },
      { name: "Malibu Chicken", price: 95, description: "Grilled chicken leg with melted cheese, mashed potato, pineapple and tabbouleh." },
      { name: "Grilled Hot Peri-Peri Chicken", price: 110, description: "Juicy grilled chicken with rice, side salad, corn and peri-peri sauce.", tags: ["spicy"] },
      { name: "Tenderloin & Cajun Rice", price: 110, description: "Grilled marinated beef with cajun rice, side salad and garlic parmesan sauce." },
      { name: "Hummingburg Steak", price: 120, description: "Australian beef patty with orange cheddar, vegetables, sunny-side-up egg and fries." },
      { name: "Grilled Salmon with Smashed Potato", price: 150, description: "Grilled salmon, smashed potato, spinach, mushroom, baby carrot and bearnaise." },
      { name: "Truffle Tenderloin Steak", price: 150, description: "Grilled steak on mashed potato with salad, king oyster mushrooms and truffle sauce.", tags: ["recommended"] },
      { name: "Grilled Australian Sirloin Steak", price: 195, description: "Sirloin with broccoli, lemon potato wedges, peashoot and black pepper sauce." },
      { name: "8 Hour Braised Short Ribs", price: 225, description: "Tender beef with creamy mashed potato, grilled romaine and homemade BBQ sauce.", tags: ["recommended"] },
      { name: "Australian Tenderloin Steak", price: 245, description: "Tenderloin with mashed potato, king oyster mushroom and mushroom sauce." },
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    group: "Food",
    blurb: "Pasta buatan sendiri dengan jiwa Italia.",
    items: [
      { name: "Miso Garlic Mushroom Pasta", price: 65, description: "Japanese-style pasta with mixed sautéed mushroom.", tags: ["vegetarian"] },
      { name: "Chilli Miso Chicken Pasta", price: 65, description: "Deep-fried chicken with creamy miso pasta.", tags: ["spicy"] },
      { name: "Vongole Pasta", price: 65, description: "Garlic pasta with clams, cherry tomato and parmesan." },
      { name: "Mushroom Dori Aglio Olio", price: 75, description: "Best-seller aglio olio with mushrooms and crispy dory bites.", tags: ["recommended"] },
      { name: "House Baked Lasagna", price: 85, description: "Thin layers, tomato meat sauce, white sauce, mozzarella and orange cheddar." },
      { name: "Spaghetti Carbonara", price: 85, description: "Creamy carbonara with smoked beef, beef bacon and egg yolk.", tags: ["recommended"] },
      { name: "Creamy Beef Gnocchi", price: 85, description: "Creamy beef sauce, parmesan, peashoot and edible flower." },
      { name: "Truffle Caccio E Pepe", price: 90, description: "Butter cheese sauce, black pepper, parmesan and truffle oil.", tags: ["vegetarian"] },
      { name: "Pascatore Fisherman Pasta", price: 95, description: "Creamy tomato sauce with prawn, squid, clams, parmesan and bread crumb." },
      { name: "Oxtail Truffle Ravioli", price: 110, description: "House-made oxtail ravioli with creamy sauce and truffle oil.", tags: ["recommended"] },
      { name: "Spicy Salmon Bisque Pasta", price: 110, description: "Grilled salmon with tagliatelle in creamy tomato shrimp bisque.", tags: ["spicy"] },
      { name: "Tagliatelle Bistecca", price: 165, description: "Black-pepper grilled beef tenderloin with mushroom sauce and parmesan." },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    group: "Food",
    blurb: "Pizza Italia buatan sendiri, hangat dari oven.",
    items: [
      { name: "Classic Margarita", price: 85, description: "Fresh tomato sauce, mozzarella, basil and olive oil.", tags: ["vegetarian"] },
      { name: "Nutella Banaberry", price: 85, description: "Nutty pizza with strawberry, banana, mozzarella and palm sugar.", tags: ["vegetarian"] },
      { name: "Truffle Mushrooms", price: 95, description: "White-sauce pizza with mushroom, portobello, mozzarella, parmesan and truffle oil.", tags: ["recommended", "vegetarian"] },
      { name: "Pepperoni", price: 95, description: "Tomato sauce, pepperoni, mozzarella, parmesan and basil." },
      { name: "Pistachio Mortadella", price: 95, description: "Bechamel, mortadella, mozzarella, pesto, pistachio and lemon zest." },
      { name: "Four Cheeses & Honey", price: 95, description: "White sauce, mozzarella, feta, orange cheddar and parmesan.", tags: ["vegetarian"] },
      { name: "Mad about Meat", price: 120, description: "Frankfurters, bratwurst, smoked beef, hamburg, mozzarella and parmesan." },
      { name: "Spicy Lapcheong", price: 125, description: "Lapcheong with mozzarella, garlic, sundried tomato and parmesan.", tags: ["spicy"] },
      { name: "Burrata & Duck Prosciutto", price: 150, description: "Burrata, duck prosciutto, mozzarella, arugula, parmesan and balsamic glaze.", tags: ["recommended"] },
    ],
  },
  {
    id: "kids",
    name: "Kids Menu",
    group: "Food",
    blurb: "Porsi mungil kesukaan si kecil.",
    image: "family-communal-table",
    items: [
      { name: "Nasi Goreng Ayam", price: 59, description: "Kids' chicken fried rice.", tags: ["kids"] },
      { name: "Nasi Chicken Katsu", price: 59, description: "Crispy chicken katsu with rice.", tags: ["kids"] },
      { name: "Kentang Goreng Sosis", price: 59, description: "Fries with sausage.", tags: ["kids"] },
      { name: "Kentang Goreng Chicken Katsu", price: 59, description: "Fries with chicken katsu.", tags: ["kids"] },
      { name: "Creamy Crispy Fish Pasta", price: 59, description: "Creamy pasta with crispy fish.", tags: ["kids", "recommended"] },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    group: "Food",
    blurb: "Waffle, pannacotta, lava cake, dan manisan lokal sebagai penutup.",
    image: "food-cakes",
    items: [
      { name: "Ichigo Donut", price: 39, description: "Strawberry-glazed donut.", tags: ["vegetarian"] },
      { name: "Chocolate Donut", price: 39, description: "Rich chocolate-glazed donut.", tags: ["vegetarian"] },
      { name: "Maple Plain Waffle", price: 42, description: "Golden waffle with maple syrup.", tags: ["vegetarian"] },
      { name: "Es Cendol Alpukat", price: 45, description: "Avocado cendol — a local iced classic.", tags: ["vegetarian"] },
      { name: "Es Campur Medan", price: 45, description: "Medan-style mixed shaved ice.", tags: ["vegetarian"] },
      { name: "Baked Colenak", price: 48, description: "Creamy baked tapé with caramelised coconut and vanilla ice cream.", tags: ["vegetarian"] },
      { name: "Berries Pannacotta", price: 55, description: "Vanilla pannacotta, raspberry coulis, mixed berries and vanilla ice cream.", tags: ["vegetarian"] },
      { name: "Salted Caramel Pisang Goreng", price: 55, description: "Crispy banana fritters with salted caramel and vanilla ice cream.", tags: ["vegetarian"] },
      { name: "Raspberry Chocolate Lava", price: 55, description: "Chocolate lava cake with cookie crumble, almond flakes and vanilla ice cream.", tags: ["recommended", "vegetarian"] },
      { name: "Banoffee Pie", price: 59, description: "Banana, caramel, chocolate flakes, cookie crumble and whipped cream.", tags: ["vegetarian"] },
      { name: "Panookie", price: 69, description: "Skillet Belgian chocolate-chip cookie with vanilla ice cream and hot fudge.", image: "food-celebration-dessert", tags: ["recommended", "vegetarian"] },
      { name: "Cheesecake Cravings", price: 69, description: "Basque cheesecake with berries, vanilla ice cream and caramel sauce.", tags: ["vegetarian"] },
      { name: "Warm Apple Crumble", price: 69, description: "Apple filling with crunchy cookie crumble and vanilla ice cream.", tags: ["vegetarian"] },
      { name: "Volcano Tiramisu", price: 69, description: "Classic Italian tiramisu with cream and dark chocolate.", tags: ["vegetarian"] },
      { name: "Fruity Pavlova", price: 69, description: "Crispy pavlova with strawberry, peach, dragon fruit and passion fruit sauce.", tags: ["vegetarian"] },
    ],
  },

  // ───────────────────────────── DRINKS ─────────────────────────────
  {
    id: "coffee",
    name: "Coffee",
    group: "Drinks",
    blurb: "Penyemangat pagi, diseduh dengan saksama.",
    image: "food-signature-drinks",
    items: [
      { name: "Espresso", price: 25, priceNote: "+ oat milk 10" },
      { name: "Long Black", price: 30, priceNote: "+ oat milk 10" },
      { name: "Piccolo", price: 35 },
      { name: "Cappuccino", price: 35 },
      { name: "Caffe Latte", price: 35 },
      { name: "Magic Coffee", price: 40, tags: ["recommended"] },
      { name: "Caffe Mocha", price: 45 },
      { name: "Caramel Latte", price: 45 },
      { name: "Melted Cappuccino", price: 45 },
      { name: "Hazelnut Crème Brûlée", price: 45, tags: ["recommended"] },
      { name: "Affogato", price: 45 },
    ],
  },
  {
    id: "non-coffee",
    name: "Non Coffee",
    group: "Drinks",
    blurb: "Matcha, cokelat, dan latte lembut — tanpa kopi.",
    items: [
      { name: "Matcha Latte", price: 49, tags: ["recommended"] },
      { name: "Chocolate", price: 49 },
      { name: "Iced Milk Matcha", price: 55 },
      { name: "Iced Choconutella", price: 55 },
      { name: "Hazelnut Chocolate", price: 55 },
    ],
  },
  {
    id: "tea",
    name: "Tea",
    group: "Drinks",
    blurb: "Pilihan teh hangat dan pelepas dahaga dingin.",
    items: [
      { name: "House Iced Tea", price: 25, description: "Bottomless house brew." },
      { name: "Iced Lemon Tea", price: 30 },
      { name: "Lychee Tea", price: 30 },
      { name: "Pandan Iced Tea", price: 30 },
      { name: "Imperial Orchid Oolong", price: 35, description: "Hot." },
      { name: "Chamomile", price: 35, description: "Hot, caffeine-free." },
      { name: "Royal Jasmine Pearls", price: 35, description: "Hot." },
      { name: "Peppermint Tea", price: 35, description: "Hot." },
      { name: "Yuzu Citrus", price: 35 },
      { name: "Citrus Lemongrass Tea", price: 35 },
    ],
  },
  {
    id: "mocktails",
    name: "Signature Mocktails",
    group: "Drinks",
    blurb: "Signature tanpa alkohol yang memikat — memanjakan mata.",
    image: "food-signature-drinks",
    items: [
      { name: "Yuzu Berry", price: 49, tags: ["recommended"] },
      { name: "Passionade Blue", price: 49 },
      { name: "Summer Earl Grey", price: 49 },
      { name: "Fierce Pine", price: 49 },
      { name: "Blue Ocean", price: 49 },
      { name: "Pinky Rush", price: 49, tags: ["recommended"] },
      { name: "Sakura Jasmine", price: 49 },
      { name: "Blue Sky", price: 49 },
      { name: "Rosemary Apple Pie", price: 49 },
      { name: "Red Berry Pearls", price: 49 },
    ],
  },
  {
    id: "juice",
    name: "Juice & Smoothies",
    group: "Drinks",
    blurb: "Jus segar dan smoothie sehat.",
    items: [
      { name: "Strawberry Juice", price: 35 },
      { name: "Lychee Juice", price: 35 },
      { name: "Guava Berry Juice", price: 35 },
      { name: "Blue Paradise Smoothie", price: 45, tags: ["recommended"] },
      { name: "Passion Dragon Smoothie", price: 45 },
      { name: "Banana Berry Smoothie", price: 45 },
      { name: "Avocado Coffee", price: 48 },
      { name: "Mango Lychee Smoothie", price: 50 },
      { name: "Citrus Mint", price: 49, description: "Cold-pressed." },
      { name: "Morning Bird", price: 55, description: "Cold-pressed signature blend.", tags: ["recommended"] },
    ],
  },
  {
    id: "milkshake",
    name: "Milkshakes",
    group: "Drinks",
    blurb: "Kental, menggoda, dan asyik dinikmati bersama.",
    items: [
      { name: "Salted Caramel Banana", price: 55, tags: ["recommended"] },
      { name: "Mocha Blend", price: 55 },
      { name: "Berry Crumble", price: 55 },
      { name: "Peanut Butter Coffee", price: 55 },
    ],
  },
  {
    id: "coolers",
    name: "Coolers",
    group: "Drinks",
    blurb: "Nojito & granita — segar dan bersoda.",
    items: [
      { name: "Lychee Kemangi", price: 38, tags: ["recommended"] },
      { name: "Watermelon Strawberry", price: 38 },
      { name: "Elderflower", price: 38 },
      { name: "Pineapple Lychee", price: 38 },
      { name: "Berry Blues", price: 38 },
      { name: "Peach Berry", price: 38 },
      { name: "Mango Peach", price: 38 },
      { name: "Coffee Deer", price: 45 },
    ],
  },
  {
    id: "traditional",
    name: "Traditional & Bottled",
    group: "Drinks",
    blurb: "Wedang yang menghangatkan, botol bawa pulang, serta air mineral dan soda.",
    items: [
      { name: "Mineral Water", price: 25 },
      { name: "Coconut Water", price: 30 },
      { name: "Sparkling Water", price: 35 },
      { name: "Teh Tarik", price: 40, priceNote: "bottle to go" },
      { name: "Chai Latte", price: 45, priceNote: "bottle to go" },
      { name: "Wedang Uwuh", price: 48, description: "Warming Javanese spiced herbal drink." },
      { name: "Wedang Empon-empon", price: 48, description: "Ginger and turmeric immunity tonic." },
      { name: "Pandan Kopi", price: 50, priceNote: "bottle to go" },
      { name: "Magic Coffee", price: 50, priceNote: "bottle to go" },
    ],
  },
  {
    id: "bar",
    name: "Bar (21+)",
    group: "Drinks",
    blurb: "Bir, wine, dan koktail signature — untuk tamu berusia 21 tahun ke atas.",
    items: [
      { name: "Anker Lychee", price: 42 },
      { name: "Beer Bintang", price: 42 },
      { name: "Heineken", price: 45 },
      { name: "Apple Mary", price: 135, description: "Vodka, bitter, apple, lime, cointreau, tamarind." },
      { name: "Humming Sangria", price: 145, description: "Red wine, cointreau, lime, strawberry, mulberry, lemon.", tags: ["recommended"] },
      { name: "Margarita", price: 145, description: "Tequila, triple sec, lime." },
      { name: "El Chapo", price: 145, description: "Tequila, galliano, matcha, lime, cinnamon." },
      { name: "Boulevardier", price: 155, description: "Whiskey, sweet vermouth, campari, lemon." },
      { name: "Santa Rita Sauvignon Blanc", price: 95, priceNote: "glass · bottle 470", description: "Chile, 2023." },
      { name: "Santa Ema Terroir Merlot", price: 100, priceNote: "glass · bottle 500", description: "Chile, 2022." },
    ],
  },
];

export const menuGroups: MenuGroup[] = ["Food", "Drinks"];

/** Flat list of categories for filter chips, in menu order. */
export const menuCategories = menu.map((c) => ({ id: c.id, name: c.name, group: c.group }));

export const menuNote =
  "Semua harga dalam ribuan Rupiah (mis. 55 = Rp 55.000) dan belum termasuk pajak serta biaya layanan yang berlaku. Menu dan harga dapat berubah — mohon konfirmasi di tempat.";
