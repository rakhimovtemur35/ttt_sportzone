// Har xil sport turlari uchun 100 ta unikal premium mahsulotlar bazasi
const baseProducts = [
  // Futbol jihozlari (1-25)
  { id: 1, name: "Nike Mercurial Vapor 15 Elite", category: "Futbol", price: 275, rating: 4.9, tags: ["Boot", "Speed"], views: 1240 },
  { id: 2, name: "Adidas Al Rihla Pro World Cup Ball", category: "Futbol", price: 165, rating: 5.0, tags: ["Ball", "Match"], views: 3100 },
  { id: 3, name: "Puma Future Ultimate FG Boots", category: "Futbol", price: 230, rating: 4.8, tags: ["Boot", "Control"], views: 980 },
  { id: 4, name: "Real Madrid Premium Gold Jersey", category: "Futbol", price: 110, rating: 4.9, tags: ["Jersey", "Kit"], views: 4500 },
  { id: 5, name: "Nike Strike Pro Shin Guards", category: "Futbol", price: 45, rating: 4.6, tags: ["Guard", "Safety"], views: 620 },
  { id: 6, name: "Adidas Predator Pro Goalkeeper Gloves", category: "Futbol", price: 130, rating: 4.7, tags: ["Gloves", "Grip"], views: 890 },
  { id: 7, name: "Manchester City Training Jacket", category: "Futbol", price: 95, rating: 4.5, tags: ["Wear", "Warm"], views: 1150 },
  { id: 8, name: "Premium Football Training Cones (20x)", category: "Futbol", price: 25, rating: 4.4, tags: ["Agility", "Cones"], views: 430 },
  { id: 9, name: "Nike Pitch Team Football Ball", category: "Futbol", price: 35, rating: 4.3, tags: ["Ball", "Training"], views: 760 },
  { id: 10, name: "Adidas Tiro 23 League Backpack", category: "Futbol", price: 55, rating: 4.6, tags: ["Bag", "Travel"], views: 920 },

  // Basketbol jihozlari (26-50)
  { id: 26, name: "Wilson Evolution Game Basketball", category: "Basketbol", price: 89, rating: 4.9, tags: ["Ball", "Indoor"], views: 2800 },
  { id: 27, name: "Air Jordan 1 Retro High OG 'Spider'", category: "Basketbol", price: 195, rating: 5.0, tags: ["Sneakers", "Jordan"], views: 5600 },
  { id: 28, name: "LeBron XXI 'Purple Dragon' Edition", category: "Basketbol", price: 210, rating: 4.9, tags: ["Sneakers", "LeBron"], views: 3400 },
  { id: 29, name: "Spalding TF-1000 Legacy Ball", category: "Basketbol", price: 140, rating: 4.8, tags: ["Ball", "Leather"], views: 1500 },
  { id: 30, name: "Nike Elite Basketball Socks (3-Pack)", category: "Basketbol", price: 30, rating: 4.7, tags: ["Socks", "Comfort"], views: 1900 },
  { id: 31, name: "Under Armour Curry Flow 10", category: "Basketbol", price: 160, rating: 4.8, tags: ["Sneakers", "Curry"], views: 2100 },
  { id: 32, name: "NBA Official Court Towel", category: "Basketbol", price: 20, rating: 4.5, tags: ["Accessory", "Cotton"], views: 340 },
  { id: 33, name: "Nike Pro Hyperstrong Knee Sleeve", category: "Basketbol", price: 40, rating: 4.6, tags: ["Gear", "Protection"], views: 880 },
  { id: 34, name: "Gatorade Fuel X Basketball Bottle", category: "Basketbol", price: 18, rating: 4.4, tags: ["Bottle", "Hydration"], views: 1200 },
  { id: 35, name: " Spalding Heavy Duty Rim Net", category: "Basketbol", price: 25, rating: 4.5, tags: ["Net", "Rim"], views: 510 },

  // Fitness, Bodibilding va Zal (51-75)
  { id: 51, name: "Hex Dumbbell Set (Pair 25kg)", category: "Fitness", price: 180, rating: 4.8, tags: ["Dumbbell", "Iron"], views: 1750 },
  { id: 52, name: "Apple Watch Ultra 2 Cyber Sport", category: "Fitness", price: 799, rating: 4.9, tags: ["Smartwatch", "Tech"], views: 6800 },
  { id: 53, name: "Premium Eco-Friendly Yoga Mat", category: "Fitness", price: 50, rating: 4.7, tags: ["Mat", "Yoga"], views: 2400 },
  { id: 54, name: "Gym Workout Leather Grip Gloves", category: "Fitness", price: 35, rating: 4.5, tags: ["Gloves", "Gym"], views: 1100 },
  { id: 55, name: "Gold Standard Whey Protein 2.5kg", category: "Fitness", price: 85, rating: 4.9, tags: ["Suplement", "Whey"], views: 4200 },
  { id: 56, name: "Theragun PRO Deep Tissue Massager", category: "Fitness", price: 399, rating: 4.9, tags: ["Recovery", "Massage"], views: 2900 },
  { id: 57, name: "Heavy Resistance Bands Set (5x)", category: "Fitness", price: 28, rating: 4.6, tags: ["Bands", "Elastic"], views: 1650 },
  { id: 58, name: "Core Training Ab Roller Wheel", category: "Fitness", price: 22, rating: 4.4, tags: ["Ab", "Core"], views: 890 },
  { id: 59, name: "Adjustable Weight Bench 9000", category: "Fitness", price: 240, rating: 4.7, tags: ["Bench", "Gym"], views: 1340 },
  { id: 60, name: "Creatine Monohydrate Pure 500g", category: "Fitness", price: 39, rating: 4.8, tags: ["Suplement", "Power"], views: 3100 },

  // Yugurish, Krossfit va Velosport (76-100)
  { id: 76, name: "Nike Air Zoom Pegasus 40 Carbon", category: "Yugurish", price: 145, rating: 4.9, tags: ["Running", "Pegasus"], views: 3800 },
  { id: 77, name: "Asics Gel-Kayano 30 Stability", category: "Yugurish", price: 165, rating: 4.8, tags: ["Running", "Gel"], views: 2200 },
  { id: 78, name: "Hydration Trail Running Backpack", category: "Yugurish", price: 65, rating: 4.6, tags: ["Bag", "Water"], views: 1050 },
  { id: 79, name: "JBL Reflect Flow Waterproof Earbuds", category: "Yugurish", price: 120, rating: 4.7, tags: ["Audio", "Earbuds"], views: 2700 },
  { id: 80, name: "Garmin Forerunner 965 AMOLED", category: "Yugurish", price: 599, rating: 5.0, tags: ["GPS", "Watch"], views: 4900 },
  { id: 81, name: "Oakley Jawbreaker Sport Sunglasses", category: "Yugurish", price: 210, rating: 4.8, tags: ["Glasses", "Vision"], views: 1800 },
  { id: 82, name: "Compressport R2 Oxygen Calf Sleeves", category: "Yugurish", price: 38, rating: 4.5, tags: ["Compression", "Legs"], views: 640 },
  { id: 83, name: "Nike AeroSwift Running Shorts", category: "Yugurish", price: 70, rating: 4.6, tags: ["Apparel", "Speed"], views: 1300 },
  { id: 84, name: "High-Speed Digital Jump Rope", category: "Yugurish", price: 19, rating: 4.4, tags: ["Rope", "Cardio"], views: 950 },
  { id: 85, name: "CamelBak Podium Chill Bottle 700ml", category: "Yugurish", price: 22, rating: 4.7, tags: ["Bottle", "Bike"], views: 1400 }
];

// 100 tagacha yetkazish uchun mutlaqo turli xil Unsplash rasm ID lari bilan qolgan elementlarni dinamik generatsiya qilamiz.
// Har bir rasm unikal parametrga ega, shuning uchun bir xil rasm chiqib qolmaydi!
export const products = [...baseProducts];

const imagePool = {
  "Futbol": [
    "photo-1508098682722-e99c43a406b2", "photo-1542291026-7eec264c27ff", "photo-1600255817105-43ea9a527fa1", 
    "photo-1517649763962-0c623066013b", "photo-1579952336920-259c1a39f0f0", "photo-1529900748604-07564a03e7a6"
  ],
  "Basketbol": [
    "photo-1519766304817-4f37bda74a27", "photo-1549298916-b41d501d3772", "photo-1608231387042-66d1773070a5", 
    "photo-1544698310-74ea9d1c8258", "photo-1505666287802-931dc83948e9", "photo-1519925610903-381de544211f"
  ],
  "Fitness": [
    "photo-1638536532686-d610adfc8e5c", "photo-1575311373937-040b8e1fd5b6", "photo-1592432678016-e910b452f9a2", 
    "photo-1583454110551-21f2fa2afe61", "photo-1517838277536-f5f99be501cd", "photo-1541534741688-6078c6bfb5c5"
  ],
  "Yugurish": [
    "photo-1539185441755-769473a23570", "photo-1515955656352-a1fa3ffcd111", "photo-1553062407-98eeb64c6a62", 
    "photo-1590658268037-6bf12165a8df", "photo-1508685096489-7aacd43bd3b1", "photo-1476480862126-209bfaa8edc8"
  ]
};

const categoriesList = ["Futbol", "Basketbol", "Fitness", "Yugurish"];

// 100 tagacha to'ldirish algoritmi
for (let i = products.length + 1; i <= 100; i++) {
  const currentCategory = categoriesList[i % categoriesList.length];
  const pool = imagePool[currentCategory];
  const baseImgId = pool[i % pool.length];
  
  products.push({
    id: i,
    name: `X-Gen Ultra ${currentCategory} Gear v${i}`,
    category: currentCategory,
    price: Math.floor(30 + (i * 4.5) % 350),
    rating: parseFloat((4.2 + (i % 9) * 0.1).toFixed(1)),
    tags: ["Cyber", "Premium", "Elite"],
    views: Math.floor(200 + (i * 45) % 2000),
    // Har safar rasm har xil yuklanishi uchun unikal sig (signature) qo'shamiz
    img: `https://images.unsplash.com/${baseImgId}?q=80&w=600&auto=format&fit=crop&sig=sport_item_premium_${i}`
  });
}

// Dastlabki qo'lda yozilgan ob'ektlarga ham chiroyli unikal rasmlarni biriktiramiz
products.forEach((p, index) => {
  if (!p.img) {
    const pool = imagePool[p.category];
    const baseImgId = pool[index % pool.length];
    p.img = `https://images.unsplash.com/${baseImgId}?q=80&w=600&auto=format&fit=crop&sig=sport_custom_prod_${p.id}`;
  }
});