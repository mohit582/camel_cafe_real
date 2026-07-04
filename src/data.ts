import { MenuCategory, MenuItem, Review } from './types';
import menuItemsJson from './menu.json';

export const ORDERING_URL = "https://www.talabat.com/qatar/restaurant/660089/camels-cafe?aid=1637";

// Helper to determine Category ID from JSON item details
function getCategoryName(jsonCategory: string, name: string, desc: string): 'pastries' | 'sweets' | 'coffee' | 'coolers' | 'savories' | 'acai' | 'camel-milk' {
  const lowerName = name.toLowerCase();
  const lowerDesc = (desc || "").toLowerCase();
  const lowerCat = jsonCategory.toLowerCase();

  if (lowerName.includes('camel milk') || lowerDesc.includes('camel milk') || lowerCat.includes('camel milk') || lowerName.includes('camel\'s milk')) {
    return 'camel-milk';
  }
  if (lowerName.includes('matcha') || lowerName.includes('açaí') || lowerName.includes('acai') || lowerCat === 'tea' || lowerCat === 'granola') {
    return 'acai';
  }
  if (lowerCat === 'coffee') {
    return 'coffee';
  }
  if (lowerCat === 'bakery' || lowerCat === 'croissant' || lowerCat === 'pastries') {
    return 'pastries';
  }
  if (lowerCat === 'cake' || lowerCat === 'ice cream' || lowerCat === 'ice cream cake') {
    return 'sweets';
  }
  if (lowerCat === 'sandwiches') {
    return 'savories';
  }
  if (lowerCat === 'mojito' || lowerCat === 'milkshake') {
    return 'coolers';
  }
  
  return 'coffee';
}

// Helper to assign curated badges and highlight status
function getBadgeAndPopularity(name: string): { badge?: string; isPopular?: boolean; isDailyFresh?: boolean } {
  const lower = name.toLowerCase();
  
  if (
    lower.includes('camel milk') ||
    lower.includes('spanish latte') ||
    lower.includes('san sebastian') ||
    lower.includes('matilda chocolate') ||
    lower.includes('falafel sandwich') ||
    lower.includes('acai bowl') ||
    lower.includes('brioche buns box') ||
    lower.includes('kunafa')
  ) {
    return {
      badge: "🔥 Pick",
      isPopular: true,
      isDailyFresh: true
    };
  }

  if (
    lower.includes('croissant') ||
    lower.includes('muffin') ||
    lower.includes('pastries') ||
    lower.includes('tart')
  ) {
    return {
      isDailyFresh: true
    };
  }

  return {};
}

// Convert JSON menu items to standard MenuItem objects
const rawMenuItems: MenuItem[] = menuItemsJson.map((item, index) => {
  const priceNum = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
  const description = item.desc || "";
  const { badge, isPopular, isDailyFresh } = getBadgeAndPopularity(item.name);
  const catId = getCategoryName(item.category, item.name, description);

  // Capitalize the first letter of category name for the MenuItem display field
  let displayCategory = item.category;
  if (catId === 'camel-milk') displayCategory = 'Camel Milk';
  else if (catId === 'acai') displayCategory = 'Acai & Matcha';

  const imageUrl = item.img 
    ? (item.img.startsWith('http') 
        ? `/api/proxy-image?url=${encodeURIComponent(item.img)}` 
        : item.img)
    : undefined;

  return {
    id: (index + 1).toString(),
    name: item.name,
    description,
    price: priceNum,
    category: displayCategory,
    image: imageUrl,
    badge,
    isPopular,
    isDailyFresh
  };
});

// Define core category metadata
const CATEGORY_METADATA = [
  {
    id: 'camel-milk' as const,
    title: 'Signature Camel Milk Drinks',
    description: "Experience Qatar's finest pasteurized camel milk. Smooth, rich, and naturally sweet with healthy minerals.",
    badgeColor: 'bg-amber-100/90 text-amber-900 border-amber-300/60',
    textColor: 'text-amber-900',
    borderColor: 'border-amber-300',
    accentColor: 'bg-amber-700 hover:bg-amber-800 focus:ring-amber-500',
    hoverColor: 'hover:border-amber-400 hover:bg-amber-50/40',
  },
  {
    id: 'coffee' as const,
    title: 'Speciality Brews & Lattes',
    description: 'Expertly roasted single-origin beans, precision espresso extraction, and silky textured milks.',
    badgeColor: 'bg-stone-100 text-stone-800 border-stone-200/60',
    textColor: 'text-stone-900',
    borderColor: 'border-stone-200',
    accentColor: 'bg-stone-800 hover:bg-stone-900 focus:ring-stone-500',
    hoverColor: 'hover:border-stone-400 hover:bg-stone-50/40',
  },
  {
    id: 'pastries' as const,
    title: 'Daily Fresh Pastries & Bakery',
    description: 'Golden, crispy croissants and oven-warm baked goods prepared fresh each morning.',
    badgeColor: 'bg-orange-100/90 text-orange-950 border-orange-300/60',
    textColor: 'text-orange-950',
    borderColor: 'border-orange-300',
    accentColor: 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500',
    hoverColor: 'hover:border-orange-400 hover:bg-orange-50/40',
  },
  {
    id: 'sweets' as const,
    title: 'Decadent Cakes & Sweets',
    description: 'Delectable, rich slices, creamy cheesecakes, and elegant dessert boxes.',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200/60',
    textColor: 'text-rose-950',
    borderColor: 'border-rose-200',
    accentColor: 'bg-rose-700 hover:bg-rose-800 focus:ring-rose-500',
    hoverColor: 'hover:border-rose-400 hover:bg-rose-50/40',
  },
  {
    id: 'savories' as const,
    title: 'Gourmet Savories & Sandwiches',
    description: 'Handcrafted toasted sandwiches, fresh ciabattas, and savory platters.',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200/60',
    textColor: 'text-emerald-950',
    borderColor: 'border-emerald-200',
    accentColor: 'bg-emerald-800 hover:bg-emerald-900 focus:ring-emerald-500',
    hoverColor: 'hover:border-emerald-400 hover:bg-emerald-50/40',
  },
  {
    id: 'acai' as const,
    title: 'Organic Acai & Refreshing Matchas',
    description: 'Thick organic acai bases, wholesome toppings, and ceremonial stoneground matchas.',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200/60',
    textColor: 'text-purple-950',
    borderColor: 'border-purple-200',
    accentColor: 'bg-purple-800 hover:bg-purple-900 focus:ring-purple-500',
    hoverColor: 'hover:border-purple-400 hover:bg-purple-50/40',
  },
  {
    id: 'coolers' as const,
    title: 'Artisanal Mojitos & Creamy Shakes',
    description: 'Vibrant iced mocktails and thick milkshakes prepared with premium purées and rich ice creams.',
    badgeColor: 'bg-teal-100/80 text-teal-800 border-teal-200/60',
    textColor: 'text-teal-950',
    borderColor: 'border-teal-200',
    accentColor: 'bg-teal-600 hover:bg-teal-700 focus:ring-teal-500',
    hoverColor: 'hover:border-teal-400 hover:bg-teal-50/40',
  }
];

// Dynamically construct MENU_CATEGORIES with the mapped items
export const MENU_CATEGORIES: MenuCategory[] = CATEGORY_METADATA.map(meta => {
  const itemsForCategory = rawMenuItems.filter(item => {
    const itemCatId = getCategoryName(item.category || '', item.name, item.description);
    return itemCatId === meta.id;
  });

  return {
    ...meta,
    items: itemsForCategory
  };
});

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Fahad Al-Malki',
    rating: 5,
    comment: "Simply the best cafe in Al Khor for camel milk specialties! The Cafe Latte With Camel Milk is exceptionally smooth and creamy, paired perfectly with their fresh Egg On Brioche Roll. Quick ordering via Talabat too!",
    date: '2 weeks ago',
    itemOrdered: 'Cafe Latte With Camel Milk & Egg On Brioche Roll'
  },
  {
    id: 'r2',
    name: 'Sarah Peterson',
    rating: 5,
    comment: "Their Falafel Croissant is to die for! Incredibly crispy with rich stuffing. I also ordered the Spanish Latte Hot which was sweet and perfectly balanced. Five stars all around, hygiene is top-notch.",
    date: '3 weeks ago',
    itemOrdered: 'Spanish Latte Hot & Falafel Croissant'
  },
  {
    id: 'r3',
    name: 'Mohammed Al-Thani',
    rating: 5,
    comment: "Excellent high-quality coffee and amazing traditional sweets. The San Sebastian cheesecake is incredibly creamy. Very friendly staff and cozy, comfortable ambiance. Highly recommend the camel milk drinks!",
    date: '1 month ago',
    itemOrdered: 'San Sebastian Cheesecake & Cafe Latte With Camel Milk'
  },
  {
    id: 'r4',
    name: 'Emily Watson',
    rating: 5,
    comment: "I love the Acai Strawberry Smoothie here! Very generous portion, beautiful presentation, and super fresh. Perfect healthy breakfast option in Qatar. The home delivery was extremely fast.",
    date: '1 month ago',
    itemOrdered: 'Acai Strawberry Smoothie'
  },
  {
    id: 'r5',
    name: 'Dmitry Petrov',
    rating: 5,
    comment: "Stopped here on our way back from Thakhira mangroves. Outstanding find on Google! The Pizza Sticks are baked beautifully, and their hand-brewed V60 coffee is pulled to perfection. Very helpful staff and nice seating setup.",
    date: '1 month ago',
    itemOrdered: 'V60 Coffee & Pizza Sticks 2 Pc.'
  },
  {
    id: 'r6',
    name: 'Aisha Al-Sowaidi',
    rating: 5,
    comment: "Our daily morning breakfast routine! The fresh Brioche Buns are exceptional, soft, and buttery. Outstanding quality, fast home delivery on Talabat, and exceptional hygiene standards.",
    date: '2 months ago',
    itemOrdered: 'Brioche Buns'
  }
];

export const menuData: MenuItem[] = rawMenuItems;
