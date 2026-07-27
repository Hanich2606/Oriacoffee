/**
 * menu-data.js — ORIA Coffee Shop
 * Bilingual menu: French (title) + English (titleEn)
 * Items with descriptions have descEn for English translation.
 */

const MENU_CATEGORIES = [

  /* ── Café ──────────────────────────────────────── */
  {
    id: 'cafe',
    title: 'Café',         titleEn: 'Coffee',
    image: 'img/cat_espresso.png',
    emoji: '☕',
    subGroups: [
      {
        label: 'Espresso', labelEn: 'Espresso',
        items: [
          { name: 'Espresso',           price: '3,5 DT' },
          { name: 'Double Espresso',    price: '4,5 DT' },
          { name: 'Americano',          price: '4,5 DT' },
          { name: 'Espresso Macchiato', price: '4 DT' },
          {
            name: 'Macchiato Aromatisé', nameEn: 'Flavored Macchiato',
            desc: 'Caramel, Noisette, Chocolat', descEn: 'Caramel, Hazelnut, Chocolate',
            price: '6,5 DT',
          },
        ],
      },
      {
        label: 'Coffee',   labelEn: 'Coffee',
        note: 'Capsule : +2 DT', noteEn: 'Capsule: +2 DT',
        items: [
          { name: 'Café Crème',   nameEn: 'Cream Coffee', price: '4,5 DT' },
          { name: 'Cappuccino',   price: '5 DT' },
          { name: 'Vanilla Latte',price: '7 DT' },
          { name: 'Café Turc',    nameEn: 'Turkish Coffee', price: '7 DT' },
        ],
      },
    ],
  },

  /* ── Yummy Macchiato ────────────────────────────── */
  {
    id: 'yummy-macchiato',
    title: 'Yummy Macchiato', titleEn: 'Yummy Macchiato',
    image: 'img/cat_macchiato.png',
    emoji: '☕',
    items: [
      { name: 'Pistachio',           price: '9 DT' },
      { name: 'Beurre de Cacahuète', nameEn: 'Peanut Butter', price: '7,5 DT' },
      { name: 'Spéculoos',           price: '9 DT' },
      { name: 'Nutella',             price: '10 DT' },
    ],
  },

  /* ── Yummy Hot ──────────────────────────────────── */
  {
    id: 'yummy-hot',
    title: 'Yummy Hot', titleEn: 'Yummy Hot',
    image: 'img/cat_hot.png',
    emoji: '☕',
    items: [
      { name: 'Chocolat',            nameEn: 'Chocolate',     price: '8 DT' },
      { name: 'Beurre de Cacahuète', nameEn: 'Peanut Butter', price: '7 DT' },
      { name: 'Nutella',             price: '10 DT' },
      { name: 'Snickers',            price: '10 DT' },
    ],
  },

  /* ── Thé ────────────────────────────────────────── */
  {
    id: 'the',
    title: 'Thé', titleEn: 'Tea',
    image: 'img/cat_the.png',
    emoji: '🍵',
    items: [
      { name: 'Thé à la Menthe',  nameEn: 'Mint Tea',       price: '3,5 DT' },
      { name: 'Thé aux Amandes',  nameEn: 'Almond Tea',     price: '6 DT' },
      { name: 'Thé aux Pignons',  nameEn: 'Pine Nut Tea',   price: '8 DT' },
      {
        name: 'Thé Infusion', nameEn: 'Herbal Tea',
        desc: 'selon box', descEn: 'as per box',
        price: '5 DT',
      },
      { name: 'Matcha', price: '9 DT' },
    ],
  },

  /* ── Softs ──────────────────────────────────────── */
  {
    id: 'softs',
    title: 'Softs', titleEn: 'Soft Drinks',
    image: 'img/cat_softs.png',
    emoji: '🥤',
    items: [
      { name: 'Eau 0,5 L',     nameEn: 'Water 0.5L',      price: '2 DT' },
      { name: 'Eau 1 L',       nameEn: 'Water 1L',         price: '3 DT' },
      { name: 'Eau Plate',     nameEn: 'Still Water',      price: '3,5 DT' },
      { name: 'Eau Gazeifiée', nameEn: 'Sparkling Water',  price: '4 DT' },
      { name: 'Soda',          price: '4 DT' },
      { name: 'Énergétique',   nameEn: 'Energy Drink',     price: '10 DT' },
      { name: 'Citronnade',    nameEn: 'Lemonade',         price: '5 DT' },
      { name: 'Citron Amande', nameEn: 'Lemon Almond',     price: '7,5 DT' },
      { name: 'Jus Fraise',    nameEn: 'Strawberry Juice', price: '8 DT' },
      { name: "Jus d'Orange",  nameEn: 'Orange Juice',     price: '6 DT' },
    ],
  },

  /* ── Iced Coffee ────────────────────────────────── */
  {
    id: 'iced-coffee',
    title: 'Iced Coffee', titleEn: 'Iced Coffee',
    image: 'img/cat_iced_coffee.png',
    emoji: '🧊',
    items: [
      { name: 'Iced Latte',     price: '7 DT' },
      { name: 'Iced Americano', price: '6,5 DT' },
      {
        name: 'Iced Macchiato',
        desc: 'Caramel, Noisette', descEn: 'Caramel, Hazelnut',
        price: '8 DT',
      },
      {
        name: 'Ice Tea',
        desc: 'Citron, Red Fruit, Pêche', descEn: 'Lemon, Red Fruit, Peach',
        price: '8,5 DT',
      },
    ],
  },

  /* ── Iced Shake ─────────────────────────────────── */
  {
    id: 'iced-shake',
    title: 'Iced Shake', titleEn: 'Iced Shake',
    image: 'img/cat_iced_shake.png',
    emoji: '🧋',
    items: [
      { name: 'Iced Vanilla Latte', price: '10 DT' },
      { name: 'Iced Chocolat',  nameEn: 'Iced Chocolate', price: '9 DT' },
      { name: 'Iced Nutella',   price: '11 DT' },
      { name: 'Iced Spéculoos', price: '10 DT' },
      { name: 'Iced Matcha',    price: '11 DT' },
    ],
  },

  /* ── Mojitos ────────────────────────────────────── */
  {
    id: 'mojitos',
    title: 'Mojitos', titleEn: 'Mojitos',
    image: 'img/cat_mojito.png',
    emoji: '🥤',
    items: [
      { name: 'Virgin Mojito', price: '8 DT' },
      { name: 'Red One',       price: '9 DT' },
      { name: 'Blue Sky',      price: '10 DT' },
      { name: 'Passion Fruit', price: '11 DT' },
    ],
  },

  /* ── Smoothies ──────────────────────────────────── */
  {
    id: 'smoothies',
    title: 'Smoothies', titleEn: 'Smoothies',
    image: 'img/cat_smoothie.png',
    emoji: '🥤',
    items: [
      { name: 'Fraise - Banane',  nameEn: 'Strawberry - Banana', price: '9 DT' },
      {
        name: 'Red Fruits',
        desc: 'Fraise, Framboise, Blackberries', descEn: 'Strawberry, Raspberry, Blackberries',
        price: '10 DT',
      },
      {
        name: 'Pink Heaven',
        desc: 'Fraise, Banane, Passion Fruit', descEn: 'Strawberry, Banana, Passion Fruit',
        price: '11 DT',
      },
      {
        name: 'Summer Fraîche',
        desc: 'Fraise, Citron, Menthe, Glace, Mojitos', descEn: 'Strawberry, Lemon, Mint, Ice, Mojito',
        price: '10 DT',
      },
      {
        name: 'Blue Heaven',
        desc: 'Pomme, Ananas, Banane, Blue Curaçao, Passion Fruit',
        descEn: 'Apple, Pineapple, Banana, Blue Curaçao, Passion Fruit',
        price: '14 DT',
      },
    ],
  },

  /* ── Healthy One ────────────────────────────────── */
  {
    id: 'healthy',
    title: 'Healthy One', titleEn: 'Healthy One',
    image: 'img/cat_healthy.png',
    emoji: '🌿',
    items: [
      {
        name: 'Detox',
        desc: 'Citron, Menthe, Gingembre', descEn: 'Lemon, Mint, Ginger',
        price: '9 DT',
      },
      {
        name: 'Morning Fraîche',
        desc: 'Orange, Carotte, Banane, Gingembre', descEn: 'Orange, Carrot, Banana, Ginger',
        price: '10 DT',
      },
      {
        name: 'Protéiné', nameEn: 'Protein Boost',
        desc: 'Lait, Amande, Beurre de Cacahuète, Banane', descEn: 'Milk, Almond, Peanut Butter, Banana',
        price: '10 DT',
      },
      {
        name: 'Basilic Smash',
        desc: 'Basilic, Fraise, Gingembre, Concombre', descEn: 'Basil, Strawberry, Ginger, Cucumber',
        price: '11 DT',
      },
    ],
  },

  /* ── Frappuccino ────────────────────────────────── */
  {
    id: 'frappuccino',
    title: 'Frappuccino', titleEn: 'Frappuccino',
    image: 'img/cat_frappuccino.png',
    emoji: '🥛',
    items: [
      { name: 'Coffee',     nameEn: 'Coffee',     price: '9 DT' },
      { name: 'Caramel',    price: '10 DT' },
      { name: 'Noisette',   nameEn: 'Hazelnut',   price: '10 DT' },
      { name: 'Chocolat',   nameEn: 'Chocolate',  price: '10 DT' },
      { name: 'Red Fruits', price: '10 DT' },
    ],
  },

  /* ── Crêpes Salées ──────────────────────────────── */
  {
    id: 'crepes-salees',
    title: 'Crêpes Salées', titleEn: 'Savory Crêpes',
    image: 'img/cat_crepe_salee.png',
    emoji: '🥞',
    items: [
      { name: 'Thon - Fromage',   nameEn: 'Tuna - Cheese',   price: '12 DT' },
      { name: 'Jambon - Fromage', nameEn: 'Ham - Cheese',    price: '11 DT' },
      {
        name: 'Tunisienne',
        desc: 'Thon, Fromage, Œuf', descEn: 'Tuna, Cheese, Egg',
        price: '14 DT',
      },
      { name: 'Poulet - Fromage', nameEn: 'Chicken - Cheese', price: '13 DT' },
    ],
  },

  /* ── Crêpe / Gaufre / Pancake ───────────────────── */
  {
    id: 'crepes-sucrees',
    title: 'Crêpe / Gaufre / Pancake', titleEn: 'Crêpe / Waffle / Pancake',
    image: 'img/cat_crepe_sucree.png',
    emoji: '🧇',
    items: [
      { name: 'Chocolat',         nameEn: 'Chocolate',          price: '9 DT' },
      { name: 'Nutella',          price: '11 DT' },
      { name: 'Nutella Noisette', nameEn: 'Nutella Hazelnut',   price: '13 DT' },
      { name: 'Nutella Frutti',   nameEn: 'Nutella Frutti',     price: '13 DT' },
      { name: 'Spéculoos',        price: '13 DT' },
    ],
  },

  /* ── Omelettes / Panini ─────────────────────────── */
  {
    id: 'omelettes-panini',
    title: 'Omelettes / Panini', titleEn: 'Omelettes / Panini',
    image: 'img/cat_panini.png',
    emoji: '🍳',
    items: [
      { name: 'Nature',           nameEn: 'Plain',           price: '7 DT' },
      { name: 'Thon - Fromage',   nameEn: 'Tuna - Cheese',   price: '11 DT' },
      { name: 'Jambon - Fromage', nameEn: 'Ham - Cheese',    price: '10 DT' },
      { name: 'Fromage',          nameEn: 'Cheese',          price: '9 DT' },
    ],
  },

  /* ── Toast Salé ─────────────────────────────────── */
  {
    id: 'toast-sale',
    title: 'Toast Salé', titleEn: 'Savory Toast',
    image: 'img/cat_toast_sale.png',
    emoji: '🥪',
    items: [
      {
        name: 'Norvégien', nameEn: 'Norwegian',
        desc: 'Saumon, Avocat', descEn: 'Salmon, Avocado',
        price: '22 DT',
      },
      {
        name: 'Italien', nameEn: 'Italian',
        desc: 'Pesto, Mozzarella, Tomate Cerise, Roquette, Pignon',
        descEn: 'Pesto, Mozzarella, Cherry Tomato, Rocket, Pine Nuts',
        price: '18 DT',
      },
      {
        name: 'Parisien', nameEn: 'Parisian',
        desc: 'Crème de Fromage, Jambon', descEn: 'Cream Cheese, Ham',
        price: '16 DT',
      },
    ],
  },

  /* ── Toast Sucré ────────────────────────────────── */
  {
    id: 'toast-sucre',
    title: 'Toast Sucré', titleEn: 'Sweet Toast',
    image: 'img/cat_toast_sucre.png',
    emoji: '🍞',
    items: [
      {
        name: 'Sweety',
        desc: 'Beurre de Cacahuète, Banane, Nutella', descEn: 'Peanut Butter, Banana, Nutella',
        price: '13 DT',
      },
      {
        name: 'Tutti Frutti',
        desc: 'Crème à Tartiner, Fruits de Saison, Miel', descEn: 'Spread Cream, Seasonal Fruits, Honey',
        price: '11 DT',
      },
    ],
  },

];
