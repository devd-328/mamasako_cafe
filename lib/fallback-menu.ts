// Offline copy of the menu (from mamasako.pk/menu, 2026-11-30), shown only when Supabase can't be reached.
// Its item ids are not database ids, so orders placed from it go to WhatsApp only.
import type { Category } from "./menu-types";

export const FALLBACK_MENU: Category[] = [
  {
    "id": "hot",
    "name": "Hot Coffee",
    "coffee": true,
    "instore": false,
    "items": [
      {
        "id": "hot:Lotus Latte",
        "name": "Lotus Latte",
        "description": "Latte with Lotus Biscoff flavour.",
        "price": 630,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_doxifjdoxifjdoxi-300x300.png",
        "popular": false
      },
      {
        "id": "hot:Nutella Latte",
        "name": "Nutella Latte",
        "description": "Coffee with Nutella and milk.",
        "price": 750,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_dgxbpudgxbpudgxb-300x300.png",
        "popular": false
      },
      {
        "id": "hot:Tiramisu Latte",
        "name": "Tiramisu Latte",
        "description": "Coffee with tiramisu flavour.",
        "price": 750,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-18-at-1.40.41-PM-2-300x300.jpeg",
        "popular": false
      },
      {
        "id": "hot:Pistachio Latte",
        "name": "Pistachio Latte",
        "description": "Latte with pistachio flavour.",
        "price": 750,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-18-at-1.40.40-PM-3-300x300.jpeg",
        "popular": true
      },
      {
        "id": "hot:Spanish Latte",
        "name": "Spanish Latte",
        "description": "Espresso with condensed milk.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-18-at-1.40.40-PM-300x300.jpeg",
        "popular": false
      },
      {
        "id": "hot:Caramel Macchiato",
        "name": "Caramel Macchiato",
        "description": "Layered espresso, milk and caramel drizzle.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/14-300x300.jpg",
        "popular": false
      },
      {
        "id": "hot:Mocha",
        "name": "Mocha",
        "description": "Coffee with chocolate and milk.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_ol4wsdol4wsdol4w-1-300x300.png",
        "popular": false
      },
      {
        "id": "hot:Hot Chocolate",
        "name": "Hot Chocolate",
        "description": "Steamed milk and cocoa.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/15-300x300.jpg",
        "popular": false
      },
      {
        "id": "hot:Affogato",
        "name": "Affogato",
        "description": "Espresso over vanilla ice cream.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-21-at-6.03.05-PM-300x300.jpeg",
        "popular": false
      },
      {
        "id": "hot:Latte",
        "name": "Latte",
        "description": "Espresso with steamed milk.",
        "price": 630,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-18-at-1.40.40-PM-300x300.jpeg",
        "popular": false
      },
      {
        "id": "hot:Cappuccino",
        "name": "Cappuccino",
        "description": "Espresso, airy foam and steamed milk.",
        "price": 630,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_dvgk36dvgk36dvgk-300x300.png",
        "popular": false
      },
      {
        "id": "hot:Flat White",
        "name": "Flat White",
        "description": "Espresso with velvety milk.",
        "price": 590,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-18-at-1.40.39-PM-2-300x300.jpeg",
        "popular": false
      },
      {
        "id": "hot:Macchiato",
        "name": "Macchiato",
        "description": "Rich espresso marked with silky milk.",
        "price": 590,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-18-at-1.40.40-PM-1-300x300.jpeg",
        "popular": false
      },
      {
        "id": "hot:Cortado",
        "name": "Cortado",
        "description": "Espresso with equal steamed milk.",
        "price": 590,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-18-at-1.40.39-PM-300x300.jpeg",
        "popular": false
      },
      {
        "id": "hot:Americano",
        "name": "Americano",
        "description": "Espresso with added hot water.",
        "price": 560,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_dho6o8dho6o8dho6-300x300.png",
        "popular": false
      },
      {
        "id": "hot:Espresso (Double)",
        "name": "Espresso (Double)",
        "description": "Double shot, bold and intense.",
        "price": 590,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_1uao141uao141uao-300x300.png",
        "popular": false
      },
      {
        "id": "hot:Espresso (Single)",
        "name": "Espresso (Single)",
        "description": "Strong, rich single shot.",
        "price": 460,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_1uao141uao141uao-300x300.png",
        "popular": false
      }
    ]
  },
  {
    "id": "cold",
    "name": "Cold Coffee",
    "coffee": true,
    "instore": false,
    "items": [
      {
        "id": "cold:Iced Pistachio Latte",
        "name": "Iced Pistachio Latte",
        "description": "Iced coffee with pistachio.",
        "price": 850,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/32-300x300.jpg",
        "popular": false
      },
      {
        "id": "cold:Iced Tiramisu Latte",
        "name": "Iced Tiramisu Latte",
        "description": "Iced coffee with tiramisu taste.",
        "price": 750,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_wk599gwk599gwk59-300x300.png",
        "popular": false
      },
      {
        "id": "cold:Nutella Iced Latte",
        "name": "Nutella Iced Latte",
        "description": "Iced latte with Nutella.",
        "price": 750,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_9vzsz09vzsz09vzs-300x300.png",
        "popular": false
      },
      {
        "id": "cold:Lotus Iced Latte",
        "name": "Lotus Iced Latte",
        "description": "Iced coffee with Lotus syrup.",
        "price": 750,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/27-300x300.jpg",
        "popular": true
      },
      {
        "id": "cold:Iced Mocha",
        "name": "Iced Mocha",
        "description": "Icy coffee and chocolate, cool and rich.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Iced-Mocha-300x300.png",
        "popular": false
      },
      {
        "id": "cold:Iced Chocolate",
        "name": "Iced Chocolate",
        "description": "Smooth chilled chocolate over ice.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/33-300x300.jpg",
        "popular": false
      },
      {
        "id": "cold:Iced Spanish Latte",
        "name": "Iced Spanish Latte",
        "description": "Iced coffee with condensed milk.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/30-300x300.jpg",
        "popular": true
      },
      {
        "id": "cold:Iced Caramel Latte",
        "name": "Iced Caramel Latte",
        "description": "Iced coffee with caramel.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/29-300x300.jpg",
        "popular": false
      },
      {
        "id": "cold:Iced French Hazelnut Latte",
        "name": "Iced French Hazelnut Latte",
        "description": "Iced latte with hazelnut syrup.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/24-300x300.jpg",
        "popular": false
      },
      {
        "id": "cold:Iced French Vanilla Latte",
        "name": "Iced French Vanilla Latte",
        "description": "Iced latte with vanilla syrup.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/29-300x300.jpg",
        "popular": false
      },
      {
        "id": "cold:Iced Cappuccino",
        "name": "Iced Cappuccino",
        "description": "Iced coffee with milk foam.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/28-300x300.jpg",
        "popular": false
      },
      {
        "id": "cold:Iced Latte",
        "name": "Iced Latte",
        "description": "Chilled espresso with milk and ice.",
        "price": 650,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/30-300x300.jpg",
        "popular": false
      },
      {
        "id": "cold:Iced Americano",
        "name": "Iced Americano",
        "description": "Chilled espresso with water.",
        "price": 550,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_ndqtcandqtcandqt-300x300.png",
        "popular": false
      }
    ]
  },
  {
    "id": "frappes",
    "name": "Frappes",
    "coffee": true,
    "instore": false,
    "items": [
      {
        "id": "frappes:Mamasako Signature Frappe",
        "name": "Mamasako Signature Frappe",
        "description": "Our exclusive house blend. Made nowhere else.",
        "price": 950,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/13-300x300.jpg",
        "popular": true
      },
      {
        "id": "frappes:Pistachio Frappe",
        "name": "Pistachio Frappe",
        "description": "Nutty, smooth pistachio coffee frappe.",
        "price": 950,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/16-300x300.jpg",
        "popular": false
      },
      {
        "id": "frappes:Tiramisu Frappe",
        "name": "Tiramisu Frappe",
        "description": "Dessert-style, cocoa and espresso.",
        "price": 950,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_yao6edyao6edyao6-300x300.png",
        "popular": true
      },
      {
        "id": "frappes:Iced Chocolate Frappe",
        "name": "Iced Chocolate Frappe",
        "description": "Chilled chocolate milk, blended.",
        "price": 790,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Mamasako-Menu-Images-3-300x300.png",
        "popular": false
      },
      {
        "id": "frappes:Nutella Frappe",
        "name": "Nutella Frappe",
        "description": "Blended ice with Nutella creaminess.",
        "price": 790,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Mamasako-Menu-Images-3-300x300.png",
        "popular": false
      },
      {
        "id": "frappes:Lotus Frappe",
        "name": "Lotus Frappe",
        "description": "Caramelised Biscoff, icy and smooth.",
        "price": 790,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/21-300x300.jpg",
        "popular": false
      },
      {
        "id": "frappes:Mocha Frappe",
        "name": "Mocha Frappe",
        "description": "Chocolate espresso, icy and smooth.",
        "price": 740,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/17-300x300.jpg",
        "popular": false
      },
      {
        "id": "frappes:Strawberry Frappe",
        "name": "Strawberry Frappe",
        "description": "Creamy, bright and sweet.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/20-300x300.jpg",
        "popular": false
      },
      {
        "id": "frappes:Spanish Frappe",
        "name": "Spanish Frappe",
        "description": "Sweet, creamy, condensed-milk flavour.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/18-300x300.jpg",
        "popular": false
      },
      {
        "id": "frappes:Caramel Frappe",
        "name": "Caramel Frappe",
        "description": "Buttery sweet caramel blend.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/22-300x300.jpg",
        "popular": false
      },
      {
        "id": "frappes:Cappuccino Frappe",
        "name": "Cappuccino Frappe",
        "description": "Bold and creamy with cappuccino notes.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_ea8et9ea8et9ea8e-300x300.png",
        "popular": false
      },
      {
        "id": "frappes:Hazelnut Frappe",
        "name": "Hazelnut Frappe",
        "description": "Nutty, aromatic hazelnut.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_fd9ad5fd9ad5fd9a-300x300.png",
        "popular": false
      },
      {
        "id": "frappes:Vanilla Frappe",
        "name": "Vanilla Frappe",
        "description": "Sweet, silky vanilla.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/19-300x300.jpg",
        "popular": false
      },
      {
        "id": "frappes:Plain Latte Frappe",
        "name": "Plain Latte Frappe",
        "description": "Smooth, balanced milk and espresso.",
        "price": 690,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Gemini_Generated_Image_qz0yfeqz0yfeqz0y-300x300.png",
        "popular": false
      }
    ]
  },
  {
    "id": "shakes",
    "name": "Shakes",
    "coffee": false,
    "instore": false,
    "items": [
      {
        "id": "shakes:Salted Chocolate Shake",
        "name": "Salted Chocolate Shake",
        "description": "Decadent salted chocolate.",
        "price": 790,
        "image": "https://mamasako.pk/wp-content/uploads/2026/02/Untitled-design-4.png",
        "popular": false
      },
      {
        "id": "shakes:Chocolate Chip Cookie Shake",
        "name": "Chocolate Chip Cookie Shake",
        "description": "A cookie, in a shake.",
        "price": 790,
        "image": "https://mamasako.pk/wp-content/uploads/2026/02/Untitled-design-4.png",
        "popular": false
      }
    ]
  },
  {
    "id": "sicilian",
    "name": "Sicilian Specials",
    "coffee": false,
    "instore": true,
    "items": [
      {
        "id": "sicilian:Granita di Caffè",
        "name": "Granita di Caffè",
        "description": "Icy Sicilian slush of sweetened espresso.",
        "price": 1200,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/11-300x300.jpg",
        "popular": false
      },
      {
        "id": "sicilian:Caffè Leccese",
        "name": "Caffè Leccese",
        "description": "Espresso over ice with sweet almond.",
        "price": 1000,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/9-300x300.jpg",
        "popular": false
      },
      {
        "id": "sicilian:Caffè Shakerato",
        "name": "Caffè Shakerato",
        "description": "Espresso shaken over ice, frothy and smooth.",
        "price": 1000,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/6-300x300.jpg",
        "popular": false
      },
      {
        "id": "sicilian:Mezzo Freddo",
        "name": "Mezzo Freddo",
        "description": "Iced espresso under cold milk froth.",
        "price": 1000,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/7-300x300.jpg",
        "popular": false
      }
    ]
  },
  {
    "id": "tea",
    "name": "Moroccan Tea",
    "coffee": false,
    "instore": true,
    "items": [
      {
        "id": "tea:Original Mint Tea",
        "name": "Original Mint Tea",
        "description": "Imported gunpowder tea and fresh mint.",
        "price": 500,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/5-300x300.jpg",
        "popular": false
      },
      {
        "id": "tea:Cardamom Mint Tea",
        "name": "Cardamom Mint Tea",
        "description": "Mint tea with soft cardamom.",
        "price": 550,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/2-300x300.jpg",
        "popular": false
      },
      {
        "id": "tea:Cinnamon Mint Tea",
        "name": "Cinnamon Mint Tea",
        "description": "Mint tea with a warm hint of cinnamon.",
        "price": 550,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/8-300x300.jpg",
        "popular": false
      },
      {
        "id": "tea:Clove Mint Tea",
        "name": "Clove Mint Tea",
        "description": "A bold blend with clove.",
        "price": 550,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/4-300x300.jpg",
        "popular": false
      },
      {
        "id": "tea:Anise Seed Mint Tea",
        "name": "Anise Seed Mint Tea",
        "description": "A soothing infusion with anise.",
        "price": 550,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/3-300x300.jpg",
        "popular": false
      }
    ]
  },
  {
    "id": "cookies",
    "name": "Cookies",
    "coffee": false,
    "instore": false,
    "items": [
      {
        "id": "cookies:Single Cookie",
        "name": "Single Cookie",
        "description": "Freshly baked, any flavour.",
        "price": 250,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/Untitled-design-16-300x300.png",
        "popular": false
      },
      {
        "id": "cookies:Cookie Pack (6)",
        "name": "Cookie Pack (6)",
        "description": "Double Choc, Choc Chip, Coffee, Funfetti, Coconut, Cinnamon.",
        "price": 1000,
        "image": "https://mamasako.pk/wp-content/uploads/2025/11/39-1-300x300.png",
        "popular": true
      }
    ]
  }
];
