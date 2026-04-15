export type MenuType = "delivery" | "dine_in";

export interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: number;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isChefRecommended: boolean;
  spiceLevel: number; // 0-3
  image?: string;
}

export interface MenuCategoryData {
  id: string;
  name: string;
  slug: string;
  items: MenuItemData[];
}

export interface MenuData {
  type: MenuType;
  tagline: string;
  categories: MenuCategoryData[];
}

export const deliveryMenu: MenuData = {
  type: "delivery",
  tagline: "A journey through royal flavours and mountain heritage.",
  categories: [
    {
      id: "starters",
      name: "Starters",
      slug: "starters",
      items: [
        {
          id: "chicken-momo",
          name: "Chicken Momo",
          description:
            "Traditional Himalayan steamed dumplings filled with delicately spiced minced chicken, served with a house-made tomato sesame dipping sauce and fresh herbs.",
          price: 9.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 1,
        },
        {
          id: "achari-paneer-tikka",
          name: "Achari Paneer Tikka",
          description:
            "Cottage cheese marinated in traditional North Indian pickling spices with mustard and fenugreek, roasted in the tandoor for a smoky tangy finish. Served with corn salad and gooseberry pickle.",
          price: 9.95,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: true,
          spiceLevel: 2,
        },
        {
          id: "palak-bhaji",
          name: "Palak Bhaji",
          description:
            "Crisp spinach fritters in a delicate gram flour batter, golden fried and served with refreshing mango chutney and crunchy lentils.",
          price: 7.95,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 1,
        },
        {
          id: "vegetable-samosa",
          name: "Vegetable Samosa",
          description:
            "Hand-folded pastry filled with warmly spiced potatoes and green peas, fried to a perfect crunch. Served with tamarind and mint chutneys.",
          price: 8.5,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 1,
        },
        {
          id: "himalayan-lamb-seekh-kebab",
          name: "Himalayan Lamb Seekh Kebab",
          description:
            "Skewered minced lamb blended with mountain herbs and warming spices, chargrilled for rich smoky flavour.",
          price: 10.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "chicken-tikka",
          name: "Chicken Tikka",
          description:
            "Classic tandoori marinated chicken grilled in the clay oven for a delicate smoky flavour.",
          price: 12.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 1,
        },
        {
          id: "zaffrani-malai-kebab",
          name: "Zaffrani Malai Kebab",
          description:
            "Chicken infused with saffron, cardamom and cream creating a luxuriously mild and aromatic kebab.",
          price: 10.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 0,
        },
        {
          id: "chicken-wings",
          name: "Chicken Wings",
          description:
            "House-spiced chicken wings delivering bold flavour, served with sweet chilli sauce and roasted tomato sesame chutney.",
          price: 10.0,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "crispy-jhinga",
          name: "Crispy Jhinga (Prawns)",
          description:
            "Golden fried king prawns tossed in chilli-garlic glaze for a bold flavour, served with dill yoghurt.",
          price: 11.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "duck-tikka",
          name: "Chef Rajesh's Duck Tikka",
          description:
            "Tender duck marinated with yogurt, aromatic spices and herbs, grilled in the tandoor for a smoky juicy flavour and served with sweet apricot pickle.",
          price: 12.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 2,
        },
        {
          id: "tandoori-jumbo-prawns",
          name: "Tandoori Jumbo Prawns",
          description:
            "Grilled jumbo prawns marinated in aromatic tandoori spices.",
          price: 12.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 2,
        },
      ],
    },
    {
      id: "popular-curries",
      name: "Popular Curries",
      slug: "popular-curries",
      items: [
        {
          id: "butter-chicken",
          name: "Butter Chicken",
          description:
            "Tandoori roasted chicken simmered in a velvety tomato and butter sauce, rich and creamy.",
          price: 17.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 1,
          image: "/images/butter-chicken-featured.jpg",
        },
        {
          id: "chicken-tikka-masala",
          name: "Chicken Tikka Masala",
          description:
            "Chargrilled chicken pieces cooked in a rich aromatic tomato masala gravy.",
          price: 17.0,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 2,
        },
        {
          id: "chicken-korma",
          name: "Chicken Korma",
          description:
            "Traditional Mughlai curry with cashews, saffron and cream creating a smooth mild flavour.",
          price: 17.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 0,
        },
        {
          id: "chicken-jalfrezi",
          name: "Chicken Jalfrezi",
          description:
            "Stir-fried chicken with peppers, onions and spices in a lively bold sauce.",
          price: 17.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "chicken-madras",
          name: "Chicken Madras",
          description:
            "South Indian style curry with warming spices and rich flavour.",
          price: 17.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 3,
        },
        {
          id: "chicken-vindaloo",
          name: "Chicken Vindaloo",
          description:
            "A tangy curry with vinegar, onions and aromatic spices for a vibrant flavour.",
          price: 17.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 3,
        },
      ],
    },
    {
      id: "lamb-curries",
      name: "Lamb Curries",
      slug: "lamb-curries",
      items: [
        {
          id: "lamb-rogan-josh",
          name: "Lamb Rogan Josh",
          description:
            "Aromatic Kashmiri style lamb curry with warming spices.",
          price: 19.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 2,
        },
        {
          id: "lamb-madras",
          name: "Lamb Madras",
          description:
            "Rich South Indian curry with mustard seeds and aromatic spices.",
          price: 19.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 3,
        },
        {
          id: "lamb-bhuna",
          name: "Lamb Bhuna",
          description:
            "Slow cooked lamb in thick masala gravy for deep intense flavour.",
          price: 19.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "lamb-jalfrezi",
          name: "Lamb Jalfrezi",
          description:
            "Stir-fried lamb with peppers and onions in a vibrant sauce.",
          price: 19.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 2,
        },
      ],
    },
    {
      id: "biryani",
      name: "Biryani",
      slug: "biryani",
      items: [
        {
          id: "chicken-biryani",
          name: "Chicken Biryani",
          description:
            "Fragrant basmati rice layered with tender chicken and aromatic spices. Served with cooling raita.",
          price: 17.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 2,
        },
        {
          id: "lamb-biryani",
          name: "Lamb Biryani",
          description:
            "Fragrant basmati rice layered with succulent lamb and aromatic spices. Served with cooling raita.",
          price: 18.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 2,
        },
        {
          id: "prawn-biryani",
          name: "Prawn Biryani",
          description:
            "Fragrant basmati rice with plump prawns and aromatic spices. Served with cooling raita.",
          price: 19.5,
          isVegetarian: false,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "vegetable-biryani",
          name: "Vegetable Biryani",
          description:
            "Fragrant basmati rice with seasonal vegetables and aromatic spices. Served with cooling raita.",
          price: 16.0,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 1,
        },
      ],
    },
    {
      id: "vegetarian",
      name: "Vegetarian",
      slug: "vegetarian",
      items: [
        {
          id: "kadhai-paneer",
          name: "Kadhai Paneer",
          description:
            "Paneer with peppers and onions cooked in bold wok-style masala.",
          price: 14.0,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "paneer-butter-masala",
          name: "Paneer Butter Masala",
          description:
            "Paneer in a smooth creamy tomato butter sauce.",
          price: 14.0,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 1,
        },
        {
          id: "chana-masala",
          name: "Chana Masala",
          description:
            "Slow simmered chickpeas cooked with aromatic spices.",
          price: 14.0,
          isVegetarian: true,
          isVegan: true,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 2,
        },
        {
          id: "dal-makhani",
          name: "Dal Makhani",
          description:
            "Black lentils slow cooked overnight with butter and cream.",
          price: 14.5,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: true,
          spiceLevel: 1,
        },
        {
          id: "okra-masala",
          name: "Okra Masala",
          description:
            "Stir fried okra with onions and traditional spices.",
          price: 12.0,
          isVegetarian: true,
          isVegan: true,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 1,
        },
        {
          id: "saag-paneer",
          name: "Saag Paneer",
          description:
            "Fresh cottage cheese folded through seasoned spinach puree.",
          price: 12.0,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 1,
        },
      ],
    },
    {
      id: "sides",
      name: "Sides",
      slug: "sides",
      items: [
        {
          id: "pilau-rice",
          name: "Pilau Rice",
          description: "Fragrant basmati rice cooked with whole spices.",
          price: 3.0,
          isVegetarian: true,
          isVegan: true,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 0,
        },
        {
          id: "steamed-rice",
          name: "Steamed Rice",
          description: "Plain steamed basmati rice.",
          price: 2.5,
          isVegetarian: true,
          isVegan: true,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 0,
        },
        {
          id: "yellow-dal",
          name: "Yellow Dal (Side Portion)",
          description:
            "Comforting yellow lentils gently simmered with turmeric, garlic and cumin for a light and homely flavour.",
          price: 5.5,
          isVegetarian: true,
          isVegan: true,
          isGlutenFree: true,
          isChefRecommended: false,
          spiceLevel: 1,
        },
      ],
    },
    {
      id: "tandoor-breads",
      name: "Tandoor Breads",
      slug: "tandoor-breads",
      items: [
        {
          id: "plain-naan",
          name: "Plain Naan",
          description: "Traditional leavened bread baked in the tandoor.",
          price: 3.0,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 0,
        },
        {
          id: "butter-naan",
          name: "Butter Naan",
          description: "Soft naan brushed with melted butter.",
          price: 3.5,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 0,
        },
        {
          id: "garlic-naan",
          name: "Garlic Naan",
          description: "Naan topped with fresh garlic and coriander.",
          price: 3.5,
          isVegetarian: true,
          isVegan: false,
          isGlutenFree: false,
          isChefRecommended: false,
          spiceLevel: 0,
        },
      ],
    },
  ],
};

// Featured dishes for homepage (chef recommended items)
export const featuredDishes: MenuItemData[] = [
  deliveryMenu.categories[0].items.find((i) => i.id === "achari-paneer-tikka")!,
  deliveryMenu.categories[0].items.find((i) => i.id === "duck-tikka")!,
  deliveryMenu.categories[1].items.find((i) => i.id === "butter-chicken")!,
  deliveryMenu.categories[2].items.find((i) => i.id === "lamb-rogan-josh")!,
  deliveryMenu.categories[0].items.find((i) => i.id === "chicken-tikka")!,
  deliveryMenu.categories[4].items.find((i) => i.id === "dal-makhani")!,
];
