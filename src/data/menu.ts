export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  badges?: ("seasonal" | "vegetarian" | "jain" | "no-added-sugar")[];
  image?: string;
}

export const menuData: MenuItem[] = [
  // Smoothies
  { id: "s1", name: "Banana Boost", price: 100, category: "Smoothies", badges: ["vegetarian", "no-added-sugar"] },
  { id: "s2", name: "Chickoo Royal", price: 100, category: "Smoothies", badges: ["vegetarian", "no-added-sugar"] },
  { id: "s3", name: "Melon Cream", price: 100, category: "Smoothies", badges: ["vegetarian", "no-added-sugar"] },
  { id: "s4", name: "Apple Velvet", price: 100, category: "Smoothies", badges: ["vegetarian", "no-added-sugar"] },
  { id: "s5", name: "Strawberry", price: 150, category: "Smoothies", badges: ["seasonal", "vegetarian", "no-added-sugar"] },
  { id: "s6", name: "Blueberry", price: 160, category: "Smoothies", badges: ["seasonal", "vegetarian", "no-added-sugar"] },
  { id: "s7", name: "Mango Beach Wave", price: 150, category: "Smoothies", badges: ["seasonal", "vegetarian", "no-added-sugar"] },
  { id: "s8", name: "Berry Blast", price: 200, category: "Smoothies", badges: ["vegetarian", "no-added-sugar"] },
  { id: "s9", name: "Fruits Fusion", price: 250, category: "Smoothies", badges: ["vegetarian", "no-added-sugar"] },

  // Smoothie Bowls
  { id: "sb1", name: "Fit Banana Crunch Bowl", price: 150, category: "Smoothie Bowls", badges: ["vegetarian", "no-added-sugar"] },
  { id: "sb2", name: "Fresh Apple Bowl", price: 160, category: "Smoothie Bowls", badges: ["vegetarian", "no-added-sugar"] },
  { id: "sb3", name: "Pure Blue Berry Bowl", price: 250, category: "Smoothie Bowls", badges: ["seasonal", "vegetarian", "no-added-sugar"] },
  { id: "sb4", name: "Mango-licious Bowl", price: 250, category: "Smoothie Bowls", badges: ["seasonal", "vegetarian", "no-added-sugar"] },
  { id: "sb5", name: "Strawberry Magic Bowl", price: 220, category: "Smoothie Bowls", badges: ["seasonal", "vegetarian", "no-added-sugar"] },
  { id: "sb6", name: "Berry Blast Bowl", price: 300, category: "Smoothie Bowls", badges: ["vegetarian", "no-added-sugar"] },
  { id: "sb7", name: "Fruit Fusion Bowl", price: 320, category: "Smoothie Bowls", badges: ["vegetarian", "no-added-sugar"] },

  // Signature Shakes
  { id: "sh1", name: "Cold Coffee", price: 150, category: "Signature Shakes", badges: ["vegetarian"] },
  { id: "sh2", name: "Coconut Coffee", price: 150, category: "Signature Shakes", badges: ["vegetarian"] },
  { id: "sh3", name: "Chocolate Shake", price: 200, category: "Signature Shakes", badges: ["vegetarian"] },
  { id: "sh4", name: "Mango Shake", price: 200, category: "Signature Shakes", badges: ["vegetarian"] },
  { id: "sh5", name: "KitKat Shake", price: 200, category: "Signature Shakes", badges: ["vegetarian"] },
  { id: "sh6", name: "Oreo Shake", price: 200, category: "Signature Shakes", badges: ["vegetarian"] },
  { id: "sh7", name: "Strawberry Shake", price: 200, category: "Signature Shakes", badges: ["vegetarian"] },

  // Fruit Bowls
  { id: "fb1", name: "Regular Fruit Bowl", price: 120, description: "apple, banana, grapes, orange, guava, papaya, pineapple, pomegranate; add-ons: honey/lime/chaat masala", category: "Fruit Bowls", badges: ["vegetarian", "no-added-sugar", "jain"] },
  { id: "fb2", name: "Rich Fruit Bowl", price: 180, description: "kiwi, dragonfruit, apple, pomegranate, strawberry & blueberry & mango — seasonal", category: "Fruit Bowls", badges: ["vegetarian", "no-added-sugar", "jain"] },
  { id: "fb3", name: "Health Freak Bowl", price: 210, description: "chia seeds, milk, apple, banana, honey, dry fruits, oats, pumpkin seeds", category: "Fruit Bowls", badges: ["vegetarian", "no-added-sugar"] },

  // Tangy Chat
  { id: "tc1", name: "Watermelon Chat", price: 60, category: "Tangy Chat", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "tc2", name: "Guava Chat", price: 60, category: "Tangy Chat", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "tc3", name: "Grapes Chat", price: 60, category: "Tangy Chat", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "tc4", name: "Pineapple Chat", price: 120, category: "Tangy Chat", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "tc5", name: "Mix Fruit Chat", price: 150, category: "Tangy Chat", badges: ["vegetarian", "jain", "no-added-sugar"] },

  // Shots
  { id: "st1", name: "Guava Shots", price: 50, category: "Shots", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "st2", name: "Jamun Shots", price: 50, category: "Shots", badges: ["vegetarian", "jain", "no-added-sugar"] },

  // Juices
  { id: "j1", name: "Kokam Juice", price: 50, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j2", name: "Beetroot", price: 60, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j3", name: "Watermelon", price: 80, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j4", name: "Grapes Buzz", price: 80, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j5", name: "Melon Magic", price: 80, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j6", name: "Orange Burst", price: 100, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j7", name: "Apple Beetroot", price: 100, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j8", name: "Pineapple Punch", price: 110, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j9", name: "Beetroot Carrot", price: 110, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j10", name: "Ganga Jamuna", price: 120, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j11", name: "Orange Grapes Fusion", price: 130, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j12", name: "Pineapple Grapes Fusion", price: 140, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j13", name: "Kiwi Pineapple Fusion", price: 140, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j14", name: "Kiwi Orange", price: 150, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j15", name: "Pomegranate", price: 150, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j16", name: "Apple Beetroot Carrot", price: 150, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j17", name: "Dragon Fruit", price: 150, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "j18", name: "Fruits Crush", price: 200, category: "Juices", badges: ["vegetarian", "jain", "no-added-sugar"] },

  // Healthy Sandwiches
  { id: "sw1", name: "Vegetables Sandwich", price: 100, category: "Healthy Sandwiches", badges: ["vegetarian", "jain"] },
  { id: "sw2", name: "Cucumber Sandwich", price: 120, category: "Healthy Sandwiches", badges: ["vegetarian", "jain"] },
  { id: "sw3", name: "Breadless Chez Sandwich", price: 120, category: "Healthy Sandwiches", badges: ["vegetarian", "jain"] },
  { id: "sw4", name: "Corn Sandwich", price: 130, category: "Healthy Sandwiches", badges: ["vegetarian"] },
  { id: "sw5", name: "Paneer Sandwich", price: 150, category: "Healthy Sandwiches", badges: ["vegetarian"] },
  { id: "sw6", name: "Avocado Sandwich", price: 200, category: "Healthy Sandwiches", badges: ["vegetarian", "jain"] },

  // Healthy Salads
  { id: "sl1", name: "Boiled Vegetables Salad", price: 120, category: "Healthy Salads", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "sl2", name: "Peri Peri Chickpeas Salad", price: 120, category: "Healthy Salads", badges: ["vegetarian", "no-added-sugar"] },
  { id: "sl3", name: "Peri Peri Paneer Salad", price: 150, category: "Healthy Salads", badges: ["vegetarian", "no-added-sugar"] },
  { id: "sl4", name: "Pineapple Salad", price: 150, category: "Healthy Salads", badges: ["vegetarian", "jain", "no-added-sugar"] },
  { id: "sl5", name: "High Protein Salad", price: 150, category: "Healthy Salads", badges: ["vegetarian", "no-added-sugar"] },
  { id: "sl6", name: "Masala Corn Paneer", price: 160, category: "Healthy Salads", badges: ["vegetarian", "no-added-sugar"] },

  // Soups
  { id: "sp1", name: "Tomato Soup", price: 100, category: "Soups", badges: ["vegetarian", "jain"] },
  { id: "sp2", name: "Chana Soup", price: 100, category: "Soups", badges: ["vegetarian", "jain"] },
  { id: "sp3", name: "Clear Soup", price: 100, category: "Soups", badges: ["vegetarian", "jain"] },
  { id: "sp4", name: "Drumstick", price: 120, category: "Soups", badges: ["vegetarian", "jain"] },
  { id: "sp5", name: "Broccoli Spinach Soup", price: 150, category: "Soups", badges: ["vegetarian", "jain"] },

  // Burgers
  { id: "b1", name: "High Protein Burger", price: 130, category: "Burgers", badges: ["vegetarian"] },
  { id: "b2", name: "Paneer Lettuce Burger", price: 150, category: "Burgers", badges: ["vegetarian"] },
  { id: "b3", name: "Kito Burger", price: 150, category: "Burgers", badges: ["vegetarian"] },

  // Sweet Escape
  { id: "se1", name: "Chocolate-Dipped Stroopwafel", price: 100, category: "Sweet Escape", badges: ["vegetarian"] },
  { id: "se2", name: "Grape Cone", price: 100, category: "Sweet Escape", badges: ["vegetarian", "jain"] },
  { id: "se3", name: "Fruit Kabab", price: 130, category: "Sweet Escape", badges: ["vegetarian", "jain"] },
  { id: "se4", name: "Kiwi Cone", price: 150, category: "Sweet Escape", badges: ["vegetarian", "jain"] },
  { id: "se5", name: "Strawberry Cone", price: 150, category: "Sweet Escape", badges: ["seasonal", "vegetarian", "jain"] },
  { id: "se6", name: "Fruit Chocolate Bowl", price: 150, category: "Sweet Escape", badges: ["vegetarian", "jain"] },
  { id: "se7", name: "Berry Banana Treat Box", price: 180, category: "Sweet Escape", badges: ["vegetarian"] },
  { id: "se8", name: "Nutella Waffle", price: 180, category: "Sweet Escape", badges: ["vegetarian"] },
  { id: "se9", name: "Watermelon Sandwich", price: 100, category: "Sweet Escape", badges: ["vegetarian", "jain"] },
  { id: "se10", name: "Waffle Box", price: 200, category: "Sweet Escape", badges: ["vegetarian"] },
  { id: "se11", name: "Peanut Chocolate (5 pcs)", price: 120, category: "Sweet Escape", badges: ["vegetarian"] },
  { id: "se12", name: "Berrylicious", price: 120, category: "Sweet Escape", badges: ["seasonal", "vegetarian"] },
];

export const categories = [
  "All",
  "Smoothies",
  "Smoothie Bowls",
  "Signature Shakes",
  "Fruit Bowls",
  "Tangy Chat",
  "Shots",
  "Juices",
  "Healthy Sandwiches",
  "Healthy Salads",
  "Soups",
  "Burgers",
  "Sweet Escape"
];
