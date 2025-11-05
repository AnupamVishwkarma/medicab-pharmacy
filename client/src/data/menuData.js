// src/data/menuData.js
const menuData = [
  {
    title: "Cardiac Care",
    links: [
      { name: "Heart Medicines", path: "/cardiac/heart-medicines" },
      { name: "Cholesterol Control", path: "/cardiac/cholesterol" },
      { name: "Blood Pressure", path: "/cardiac/bp" },
    ],
  },
  {
    title: "Stomach Care",
    links: [
      { name: "Acidity Relief", path: "/stomach/acidity" },
      { name: "Digestion Support", path: "/stomach/digestion" },
      { name: "Constipation", path: "/stomach/constipation" },
    ],
  },
  {
    title: "Ayurvedic",
    links: [
      { name: "Ayurvedic Oils", path: "/ayurvedic/oils" },
      { name: "Herbal Tonics", path: "/ayurvedic/tonics" },
      { name: "Natural Supplements", path: "/ayurvedic/supplements" },
    ],
  },
  {
    title: "Homeopathy",
    links: [
      { name: "Homeopathic Tablets", path: "/homeopathy/tablets" },
      { name: "Homeopathic Drops", path: "/homeopathy/drops" },
      { name: "General Remedies", path: "/homeopathy/remedies" },
    ],
  },

  {
    title: "Fitness",
    links: [
        { name: "Protein Powders", path: "/fitness/protein" },
        { name: "Vitamins & Minerals", path: "/fitness/vitamins" },
        { name: "Fitness Accessories", path: "/fitness/accessories" },
    ],
  },

  {
    title: "Mon & Baby",
    links: [
        { name: "Baby Diapers", path: "/mom-baby/diapers" },
        { name: "Baby Food", path: "/mom-baby/food" },
        { name: "Mother Care", path: "/mom-baby/mother-care" },
    ],
  },

  {
    title: "Devices",
    links: [
        { name: "Thermometer", path: "/devices/thermometer" },
        { name: "Oximeter", path: "/devices/oximeter" },
        { name: "BP Machine", path: "/devices/bp-machine" },
    ],
  },

  {
    title: "Skin Care",
    links: [
        { name: "Face Creams", path: "/skin/face-creams" },
        { name: "Body Lotions", path: "/skin/body-lotions" },
        { name: "Sunscreens", path: "/skin/sunscreens" },
    ],
  },

  {
    title: "Personal Care",
    links: [
        { name: "Hair Care", path: "/personal/hair" },
        { name: "Oral Care", path: "/personal/oral" },
        { name: "Men's Grooming", path: "/personal/mens-grooming" },
    ],
  },
  // ... add the rest like Fitness, Mom & Baby, Devices, etc.
];

export default menuData;
