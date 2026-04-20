import { useState, useEffect, useRef } from "react";

// ============ INDIAN DATA ============
const MOODS = [
  { id: "khush", emoji: "😄", label: "Happy", color: "#FF6B35", hindi: "Feeling very happy!" },
  { id: "adventure", emoji: "🏔️", label: "Adventure", color: "#F72585", hindi: "Need some adventure!" },
  { id: "romantic", emoji: "💕", label: "Romantic", color: "#FF4B8B", hindi: "In a romantic mood" },
  { id: "shant", emoji: "🧘", label: "Peace", color: "#48CAE4", hindi: "Need peace" },
  { id: "thaka", emoji: "😴", label: "Tired", color: "#9B5DE5", hindi: "Very tired" },
  { id: "excited", emoji: "🔥", label: "Excited", color: "#FFD166", hindi: "So excited!" },
];

const INTERESTS = [
  { id: "beach", emoji: "🏖️", label: "Beach / Ocean" },
  { id: "pahad", emoji: "🏔️", label: "Hills / Mountains" },
  { id: "temple", emoji: "🛕", label: "Temples" },
  { id: "food", emoji: "🍛", label: "Food" },
  { id: "history", emoji: "🏯", label: "History" },
  { id: "jungle", emoji: "🌿", label: "Jungle / Safari" },
];

const DESTINATIONS = [
  { id:1,  name:"Goa",         state:"Goa",               rating:4.9, price:"₹8,000",  mood:["khush","romantic","excited"], interests:["beach","food"],           img:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=700&q=80", desc:"India's Ibiza! Stunning beaches, seafood, sunsets and party life. If you haven't been to Goa, you're missing out!", bestTime:"Oct–Mar", highlight:"Baga & Palolem Beach",  duration:"3–5 days", budget:"mid",    priceInr:8000  },
  { id:2,  name:"Kashmir",     state:"J&K",               rating:5.0, price:"₹15,000", mood:["romantic","shant","excited"],  interests:["pahad","temple"],          img:"https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=700&q=80", desc:"Paradise on Earth! Snow-covered mountains, shikara rides on Dal Lake, and apple orchards. You will fall in love!",  bestTime:"Mar–Oct", highlight:"Dal Lake & Gulmarg",      duration:"5–7 days", budget:"luxury", priceInr:15000 },
  { id:3,  name:"Rajasthan",   state:"Rajasthan",         rating:4.8, price:"₹12,000", mood:["adventure","excited","khush"], interests:["history","food","temple"], img:"https://images.unsplash.com/photo-1599661046289-e31897846e41?w=700&q=80", desc:"Land of Maharajas! Amer Fort, Hawa Mahal, camel safari and royal food. This trip will make you feel like royalty!", bestTime:"Oct–Mar", highlight:"Jaipur Pink City",          duration:"5–8 days", budget:"mid",    priceInr:12000 },
  { id:4,  name:"Kerala",      state:"Kerala",            rating:4.9, price:"₹10,000", mood:["shant","romantic","khush"],    interests:["beach","jungle","food"],   img:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=700&q=80", desc:"God's Own Country! Houseboats in backwaters, Ayurveda massage, and coconut curry. A truly peaceful experience!",   bestTime:"Sep–Mar", highlight:"Alleppey Backwaters",    duration:"5–7 days", budget:"mid",    priceInr:10000 },
  { id:5,  name:"Manali",      state:"Himachal Pradesh",  rating:4.8, price:"₹9,000",  mood:["adventure","excited","thaka"], interests:["pahad","jungle"],          img:"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=700&q=80", desc:"The ultimate mountain adventure! Snow, skiing, Rohtang Pass, and the classic maggi-tea combo. A must-do trip!",   bestTime:"Oct–Jun", highlight:"Rohtang Pass",            duration:"4–6 days", budget:"budget", priceInr:9000  },
  { id:6,  name:"Varanasi",    state:"Uttar Pradesh",     rating:4.7, price:"₹6,000",  mood:["shant","khush"],              interests:["temple","food","history"], img:"https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=700&q=80", desc:"The soul of India! Ganga ghat, evening aarti, banarasi paan and lassi. A spiritual journey like no other!",         bestTime:"Oct–Mar", highlight:"Ganga Ghat Aarti",        duration:"2–4 days", budget:"budget", priceInr:6000  },
  { id:7,  name:"Andaman",     state:"Andaman & Nicobar", rating:4.9, price:"₹20,000", mood:["romantic","shant","khush"],    interests:["beach","jungle"],          img:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=700&q=80", desc:"Crystal-clear waters, untouched coral reefs, and pristine white-sand beaches. India's own Maldives experience!",  bestTime:"Oct–May", highlight:"Radhanagar Beach",        duration:"5–7 days", budget:"luxury", priceInr:20000 },
  { id:8,  name:"Rishikesh",   state:"Uttarakhand",       rating:4.8, price:"₹7,000",  mood:["adventure","shant","thaka"],   interests:["pahad","temple","jungle"], img:"https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=700&q=80", desc:"Yoga capital of the world! River rafting, bungee jumping, Laxman Jhula and the most peaceful ashrams in India!",  bestTime:"Sep–Jun", highlight:"River Rafting & Yoga",    duration:"3–5 days", budget:"budget", priceInr:7000  },
  { id:9,  name:"Leh-Ladakh",  state:"Ladakh",            rating:5.0, price:"₹25,000", mood:["adventure","excited"],         interests:["pahad"],                   img:"https://images.unsplash.com/photo-1585016495481-91613b3dc35c?w=700&q=80", desc:"The last frontier! Pangong Lake, Nubra Valley, highest motorable roads. A bike trip to Leh is a life milestone!", bestTime:"Jun–Sep", highlight:"Pangong Lake",             duration:"7–10 days",budget:"luxury", priceInr:25000 },
  { id:10, name:"Coorg",       state:"Karnataka",         rating:4.8, price:"₹8,500",  mood:["romantic","shant","khush"],    interests:["jungle","food"],           img:"https://images.unsplash.com/photo-1568454537842-d933259bb258?w=700&q=80", desc:"Scotland of India! Coffee plantations, misty hills, waterfalls and the most romantic atmosphere you can find!",   bestTime:"Oct–Mar", highlight:"Abbey Falls & Coffee",    duration:"3–4 days", budget:"mid",    priceInr:8500  },
  { id:11, name:"Meghalaya",   state:"Meghalaya",         rating:4.9, price:"₹14,000", mood:["adventure","excited","shant"], interests:["jungle","pahad"],          img:"https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=700&q=80", desc:"Abode of clouds! Living root bridges, the wettest place on earth Cherrapunji, crystal caves and epic waterfalls!", bestTime:"Sep–May", highlight:"Living Root Bridges",      duration:"5–6 days", budget:"mid",    priceInr:14000 },
  { id:12, name:"Spiti Valley",state:"Himachal Pradesh",  rating:4.9, price:"₹18,000", mood:["adventure","shant"],           interests:["pahad","temple"],          img:"https://images.unsplash.com/photo-1545486332-9e0999c535b2?w=700&q=80", desc:"The cold desert of India! Ancient monasteries, stark landscapes, and unpaved Himalayan roads. Pure raw adventure!", bestTime:"May–Oct", highlight:"Key Monastery",             duration:"7–10 days",budget:"luxury", priceInr:18000 },
  { id:13, name:"Hampi",       state:"Karnataka",         rating:4.7, price:"₹7,500",  mood:["khush","adventure"],           interests:["history","temple"],        img:"https://images.unsplash.com/photo-1616766098946-e4fabb7f8838?w=700&q=80", desc:"Ancient ruins that will blow your mind! The Vijayanagara empire's legacy, boulder-strewn landscapes and sunsets.", bestTime:"Oct–Mar", highlight:"Virupaksha Temple",        duration:"2–4 days", budget:"budget", priceInr:7500  },
  { id:14, name:"Pondicherry", state:"Puducherry",        rating:4.7, price:"₹9,000",  mood:["romantic","shant","khush"],    interests:["beach","food","history"],  img:"https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?w=700&q=80", desc:"French Riviera of the East! Colourful colonial architecture, yoga retreats, cafes and gorgeous beach promenades!", bestTime:"Oct–Mar", highlight:"French Quarter & Beach",   duration:"3–4 days", budget:"mid",    priceInr:9000  },
  { id:15, name:"Agra",        state:"Uttar Pradesh",     rating:4.8, price:"₹8,000",  mood:["romantic","khush"],            interests:["history","temple","food"], img:"https://images.unsplash.com/photo-1564507592333-c60657eea523?w=700&q=80", desc:"Home of the Taj Mahal, one of the Seven Wonders! The monument of love at sunrise is a sight that changes you forever.", bestTime:"Oct–Mar", highlight:"Taj Mahal at Sunrise",    duration:"2–3 days", budget:"mid",    priceInr:8000  },
  { id:16, name:"Jim Corbett", state:"Uttarakhand",       rating:4.8, price:"₹11,000", mood:["adventure","excited"],         interests:["jungle"],                  img:"https://images.unsplash.com/photo-1561948955-570b270e7c36?w=700&q=80", desc:"India's oldest national park! Tiger spotting, elephant safaris, and waking up to the sound of the wild jungle!",   bestTime:"Nov–Jun", highlight:"Tiger Safari",             duration:"3–4 days", budget:"mid",    priceInr:11000 },
  { id:17, name:"Darjeeling",  state:"West Bengal",       rating:4.7, price:"₹10,000", mood:["romantic","shant","khush"],    interests:["pahad","food"],            img:"https://images.unsplash.com/photo-1544634076-a90160ddf44e?w=700&q=80", desc:"Queen of the Hills! Toy train, Kanchenjunga views, fresh Darjeeling tea gardens and sunrise at Tiger Hill!",       bestTime:"Mar–May", highlight:"Toy Train & Tiger Hill",  duration:"3–5 days", budget:"mid",    priceInr:10000 },
  { id:18, name:"Ooty",        state:"Tamil Nadu",        rating:4.6, price:"₹7,000",  mood:["romantic","shant"],            interests:["pahad","jungle","food"],   img:"https://images.unsplash.com/photo-1626196340347-54d8b0b5acfd?w=700&q=80", desc:"The Nilgiri hills, lake, botanical garden and that famous Ooty chocolate! A classic South Indian hill station!",    bestTime:"Apr–Jun", highlight:"Ooty Lake & Nilgiris",    duration:"2–4 days", budget:"budget", priceInr:7000  },
  { id:19, name:"Mysore",      state:"Karnataka",         rating:4.8, price:"₹8,500",  mood:["khush","romantic"],            interests:["history","temple","food"], img:"https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=700&q=80", desc:"City of Palaces! The grand Mysore Palace lit at night is breathtaking. Add dasara festival and you have magic!",   bestTime:"Oct–Mar", highlight:"Mysore Palace",            duration:"2–3 days", budget:"mid",    priceInr:8500  },
  { id:20, name:"Kaziranga",   state:"Assam",             rating:4.9, price:"₹12,000", mood:["adventure","excited"],         interests:["jungle"],                  img:"https://images.unsplash.com/photo-1602215763561-15dd7f7b900b?w=700&q=80", desc:"UNESCO World Heritage! Home to 2/3rd of the world's one-horned rhinos. An elephant-back safari is unforgettable!", bestTime:"Nov–Apr", highlight:"One-Horned Rhino Safari",  duration:"3–4 days", budget:"mid",    priceInr:12000 },
];

const HOTELS = [
  { id:1,  name:"Taj Hotel & Convention Centre",    location:"Mumbai, Maharashtra",      stars:5, price:12000, img:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=700&q=80", amenities:["🏊 Pool","🍽️ Fine Dining","💆 Spa","🌊 Sea View"],      rating:4.9 },
  { id:2,  name:"The Oberoi Udaivilas",             location:"Udaipur, Rajasthan",       stars:5, price:25000, img:"https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=700&q=80", amenities:["🛶 Boat Ride","🍷 Royal Bar","👑 Lake View","🐘 Elephant"],  rating:5.0 },
  { id:3,  name:"The Houseboat Kerala",             location:"Alleppey, Kerala",         stars:4, price:8500,  img:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=700&q=80", amenities:["🚤 Backwaters","🍛 Meals Incl.","🌿 Nature","⭐ AC Rooms"],  rating:4.8 },
  { id:4,  name:"Snow Valley Resorts",              location:"Manali, Himachal Pradesh", stars:4, price:5500,  img:"https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=700&q=80", amenities:["❄️ Snow View","🔥 Bonfire","🏔️ Trekking","🍵 Hot Chai"],   rating:4.7 },
  { id:5,  name:"Zostel Backpackers Goa",           location:"Panaji, Goa",              stars:3, price:1200,  img:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80", amenities:["🏖️ Beach Access","🎸 Rooftop","🍺 Bar","🛵 Bike Rental"],  rating:4.6 },
  { id:6,  name:"The Grand Vilas Palace",           location:"Jaipur, Rajasthan",        stars:5, price:18000, img:"https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=700&q=80", amenities:["👑 Royal Suite","🐫 Camel Ride","🍢 Rajasthani Thali","🎶 Folk Show"], rating:4.9 },
  { id:7,  name:"Zostel Plus Rishikesh",            location:"Rishikesh, Uttarakhand",   stars:3, price:1800,  img:"https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=700&q=80", amenities:["🏄 Rafting Access","🧘 Yoga","🌅 Ganga View","🍃 Healthy Food"], rating:4.7 },
  { id:8,  name:"The Lalit Grand Palace",           location:"Srinagar, J&K",            stars:5, price:16000, img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80", amenities:["⛵ Shikara","🏔️ Dal View","🍎 Kashmiri Wazwan","💆 Hammam"],  rating:4.9 },
  { id:9,  name:"Evolve Back Kabini",               location:"Kabini, Karnataka",        stars:5, price:22000, img:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700&q=80", amenities:["🐘 Safari","🌿 Eco-Lodge","🛶 River Cruise","🌙 Bonfire"],    rating:5.0 },
  { id:10, name:"Treehouse Vythiri Resort",         location:"Wayanad, Kerala",          stars:4, price:9500,  img:"https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=700&q=80", amenities:["🌳 Treehouse","☕ Plantation Walk","🐦 Birdwatching","♾️ Infinity Pool"], rating:4.8 },
  { id:11, name:"Zostel Spiti Valley",              location:"Kaza, Himachal Pradesh",   stars:3, price:1500,  img:"https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=700&q=80", amenities:["🏔️ Valley View","⭐ Stargazing","🤝 Community","🍵 Chai All Day"], rating:4.6 },
  { id:12, name:"Dune Eco Village & Spa",           location:"Pondicherry",              stars:4, price:7500,  img:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700&q=80", amenities:["🌊 Beach","🧖 Ayurveda","🌱 Organic Food","🎨 Art Studio"],  rating:4.7 },
];

const GUIDES = [
  { id:1, name:"Ramesh Sharma",   location:"Jaipur, Rajasthan",      langs:["Hindi","English","Rajasthani"], specialty:"Royal Heritage & Forts",       rating:4.9, price:1500, img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80", bio:"20 years in Rajasthan! Ramesh knows every hidden corner and secret story behind every fort. The real deal!", verified:true  },
  { id:2, name:"Priya Nair",      location:"Kochi, Kerala",          langs:["English","Malayalam","Hindi"],  specialty:"Backwaters & Ayurveda",        rating:5.0, price:1800, img:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80", bio:"Local guide who knows every ghat, backwater and coconut tree! A tour with Priya is pure magic.", verified:true  },
  { id:3, name:"Arjun Singh",     location:"Manali, HP",             langs:["Hindi","English","Pahadi"],     specialty:"Adventure & Trekking",         rating:4.8, price:2000, img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80", bio:"Son of the mountains! 15 years as a trekking guide. With Arjun, even Everest feels possible 💪", verified:true  },
  { id:4, name:"Meera Iyer",      location:"Varanasi, UP",           langs:["Hindi","English","Sanskrit"],   specialty:"Spiritual & Heritage Tours",   rating:4.9, price:1200, img:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80", bio:"PhD in Indian philosophy! Meera's Ganga aarti tour will give you goosebumps every single time.", verified:true  },
  { id:5, name:"Tenzin Wangchuk", location:"Leh, Ladakh",            langs:["English","Hindi","Ladakhi"],    specialty:"Himalayan Expeditions",        rating:5.0, price:3000, img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80", bio:"Ladakhi native who has been to Pangong 200+ times. He knows every shortcut and sunrise spot!", verified:true  },
  { id:6, name:"Suresh Babu",     location:"Agra, UP",               langs:["Hindi","English","French"],     specialty:"Taj Mahal & Mughal History",   rating:4.8, price:1000, img:"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&q=80", bio:"Government-certified guide at the Taj Mahal since 2001. His stories will make history come alive!", verified:true  },
  { id:7, name:"Anjali Das",      location:"Guwahati, Assam",        langs:["English","Hindi","Assamese"],   specialty:"Wildlife & Northeast India",   rating:4.7, price:2200, img:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80", bio:"Wildlife biologist turned guide. Her Kaziranga rhino spotting record is unmatched — 100% success rate!", verified:false },
  { id:8, name:"Ravi Krishnan",   location:"Hampi, Karnataka",       langs:["Kannada","English","Hindi"],    specialty:"Ancient Ruins & Architecture", rating:4.8, price:900,  img:"https://images.unsplash.com/photo-1463453091185-61582044d556?w=300&q=80", bio:"Born & raised in Hampi! Ravi can read ancient inscriptions and will show you spots no tourist book knows.", verified:false },
  { id:9, name:"Fatima Sheikh",   location:"Srinagar, J&K",          langs:["Kashmiri","Urdu","English"],    specialty:"Kashmir Valley & Culture",     rating:4.9, price:2500, img:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&q=80", bio:"Third-generation shikara family. Fatima's Dal Lake sunset tour is rated #1 on TripAdvisor Kashmir!", verified:true  },
];

const REVIEWS = [
  { id:1,  name:"Vikram Mehta",    city:"Mumbai",    dest:"Goa",         rating:5, img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=70",  review:"PandeyG planned my Goa trip in 10 minutes! Best beaches, best hotels. Saved ₹4,000 vs doing it myself! 🏖️ Will use Happy Journey every time now!", date:"Jan 2025"  },
  { id:2,  name:"Priya Sharma",    city:"Delhi",     dest:"Kashmir",     rating:5, img:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&q=70", review:"Kashmir honeymoon was PERFECT! The Lalit Palace, shikara rides at sunset — I cried happy tears! PandeyG gave the best recommendations 💕", date:"Feb 2025"  },
  { id:3,  name:"Rohit Joshi",     city:"Pune",      dest:"Leh-Ladakh",  rating:5, img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=70", review:"Leh bike trip completely changed my life! 10/10 experience. Guide Tenzin Wangchuk is a legend. Happy Journey's AI suggestion was spot on! 🏍️", date:"Aug 2024"  },
  { id:4,  name:"Anjali Verma",    city:"Bengaluru", dest:"Kerala",      rating:5, img:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=70", review:"Kerala backwaters houseboat — 2 nights of absolute bliss! Ayurveda massage, fresh fish curry, stars from the roof. Thank you PandeyG! 🌿", date:"Dec 2024"  },
  { id:5,  name:"Aryan Kapoor",    city:"Ahmedabad", dest:"Rajasthan",   rating:4, img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=70", review:"Rajasthan royal tour was epic! Guide Ramesh's stories about Amer Fort were fascinating. Only wish it was longer. Will definitely be back! 🏯", date:"Nov 2024"  },
  { id:6,  name:"Sneha Pillai",    city:"Chennai",   dest:"Andaman",     rating:5, img:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&q=70", review:"Andaman is India's Maldives — LITERALLY! Radhanagar beach took my breath away. Happy Journey got us the best boat tours and hotel package! 🌊", date:"Mar 2025"  },
  { id:7,  name:"Karan Singh",     city:"Jaipur",    dest:"Manali",      rating:5, img:"https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&q=70", review:"Manali solo trip on a budget — ₹9,000 total! Zostel was amazing, met great people, snow was insane! PandeyG's budget suggestions are gold! ❄️", date:"Jan 2025"  },
  { id:8,  name:"Divya Nambiar",   city:"Hyderabad", dest:"Rishikesh",   rating:5, img:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=70", review:"Bungee jumping in Rishikesh — first on my bucket list DONE! Also did river rafting. The yoga session at sunrise was spiritual. Life changing! 🧘", date:"Oct 2024"  },
  { id:9,  name:"Aditya Patel",    city:"Surat",     dest:"Meghalaya",   rating:5, img:"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=80&q=70", review:"Meghalaya was the most beautiful thing I've ever seen! Living root bridges are unreal. Cherrapunji waterfalls = nature's shower! 10/10 😍", date:"Apr 2024"  },
  { id:10, name:"Nisha Kumari",    city:"Patna",     dest:"Varanasi",    rating:5, img:"https://images.unsplash.com/photo-1544634076-a90160ddf44e?w=80&q=70", review:"Guide Meera's Ganga aarti tour is something every Indian MUST do! I sat there and just cried — so beautiful and peaceful. Thank you Happy Journey!", date:"Feb 2025"  },
];



// PandeyG's conversation flow - super friendly Indian style
const JAY_CONVERSATIONS = [
  {
    id: "greeting",
    msgs: [
      "Hello there! 🙏 Namaskar! I'm PandeyG — your friend, travel agent, and sometimes comedian! 😂✈️",
      "Let me tell you a joke first:\n\n*Family asked: 'Where are you going for a trip?'\nMe: 'Goa!'\nFamily: 'You just got your salary!'\nMe: 'Exactly... I'm going to Goa, otherwise it will just stay in the bank 😭'*\n\nHahaha! So brother/sister, tell me first — **who are you?** What's your name? 😊",
    ],
    options: null,
    input_prompt: "Enter your name... 👇",
    next: "health"
  },
  {
    id: "health",
    msgs: [],
    dynamic_msg: (name) => `Wow ${name}! What a name! 😄\n\nListen, I'm a travel agent but a friend first — so let me ask you straight:\n\n**How's everything going? All good?** 🤗\nHow is your health? Family doing well?\n\n*(If your answer is 'not good', I'll suggest traveling — guaranteed cure! 😂)*`,
    options: ["I'm doing great! 💪", "Going okay 😊", "A bit tired 😴", "Feeling stressed 😤"],
    next: "plan"
  },
  {
    id: "plan",
    msgs: [],
    dynamic_msg: (_, prev) => {
      const responses = {
        "I'm doing great! 💪": "Awesome! Like a lion! 🦁 Can feel the energy!",
        "Going okay 😊": "Okay means it's time for a travel break! 😂",
        "A bit tired 😴": "Oh no! That's exactly why you need to travel! Goa or Manali — both are great stress busters! 💊",
        "Feeling stressed 😤": "Stressed??? Do one thing — pack your bags and go! I'll arrange everything! 😤✈️"
      };
      const r = responses[prev] || "That's great!";
      return `${r}\n\nSo tell me — **what's the plan for today? Thinking of traveling somewhere?** 🗺️\n\nOr should I tell you another joke? 😜\n\n*Joke: A guy fell asleep on the train. When he woke up, the station had arrived.\nConductor: "Sir, your station is here!"\nGuy: "Which one?"\nConductor: "Goa!"\nGuy: "But my booking was for Pune..."\nConductor: "Then you should have woken up!" 😂*`;
    },
    options: ["Yes! Let's plan a trip! 🎒", "Just browsing 👀", "Tight budget but wanna go 💸", "Need a family trip 👨‍👩‍👧‍👦"],
    next: "mood"
  },
  {
    id: "mood",
    msgs: [],
    dynamic_msg: () => `That's the spirit! Let's move forward! 🚀\n\nNow tell me — **how are you feeling these days?**\nWhat's your mood?\n\n*(Tell the truth — I won't judge, promise! 🤞)*`,
    options: ["😄 Happy & Excited!", "💕 Feeling Romantic", "🏔️ Want Adventure!", "🧘 Need Peace", "😴 Tired, need rest", "🔥 Want to try something new!"],
    next: "budget"
  },
  {
    id: "budget",
    msgs: [],
    dynamic_msg: (_, prev) => `Oh ho! ${prev.split(" ").slice(1).join(" ")} — perfect! 😎\n\nNow an important question — **what's your budget?**\n\n*(Be honest, I won't judge. We can plan great trips on a budget too! 😂)*\n\nListen to this joke:\n*Don't run after money... Run after traveling!\nYou'll earn money later — but you won't earn these memories again! 🙏*`,
    options: ["💸 ₹5,000–₹10,000 (Budget Trip)", "💰 ₹10,000–₹25,000 (Comfortable)", "👑 ₹25,000+ (Need Luxury!)", "🤷 Surprise me!"],
    next: "interests"
  },
  {
    id: "interests",
    msgs: [],
    dynamic_msg: () => `Wow! Great budget! I'm already excited! 🤩\n\nNow the last question — **what do you enjoy the most?**\n(You can choose multiple! 😊)`,
    options: ["🏖️ Beach & Ocean", "🏔️ Mountains & Snow", "🛕 Temples & Culture", "🍛 Food & Drinks", "🏯 History & Forts", "🌿 Jungle & Safari"],
    next: "suggest"
  },
  {
    id: "suggest",
    msgs: [],
    dynamic_msg: (name) => `Awesome ${name}! I've noted everything down! 📝\n\nGive me a second — I'm looking for your ideal destination...\n\n*And here's another joke in the meantime:*\n*Guy to travel agent: "Tell me a place where nobody goes!"\nAgent: "Office?" 😂*\n\nSo — my AI brain has found your **PERFECT destination**! See below! 👇\n\n📧 For booking: **support@happyjourney.in**\nOr fill out the Google Form 👇`,
    options: ["📋 Fill Booking Form", "🏨 View Hotels", "📞 Call Us", "Show more options!"],
    next: "done"
  }
];

const ENGLISH_JOKES = [
  "Teacher: 'What is the formula for water?'\nStudent: 'H-I-J-K-L-M-N-O'\nTeacher: 'What is this?'\nStudent: 'H to O! H2O! 😂'",
  "Wife asked: 'Why are you going to Goa?'\nMe: 'For my health!'\nWife: 'For your health?!'\nMe: 'Yes... my mental health was getting ruined listening to you!' 😂",
  "Friend: Bro, how many days have you been sitting at home?\nMe: 5 years.\nFriend: Can't find a job?\nMe: I have plenty of work... I just haven't left the house! 😂",
  "Mom: Son, study!\nMe: Mom, let's take a Goa trip first.\nMom: Study first.\nMe: Mom, I'll take my books to Goa.\nMom: Really?!\nMe: Yes... I won't open them even once on the beach! 😂",
];

// ============ BOOKING INFO ============
const BOOKING_INFO = {
  email: "support@happyjourney.in",
  formUrl: "https://forms.gle/xMDY9KLaE1Hbs3Cz9",
  phone: "1800-JOURNEY (toll free)",
};

// ============ SMART BOT NLU ============
const getSmartReply = (text, userName) => {
  const t = text.toLowerCase();
  const name = userName || "friend";

  if (/book|booking|form|reserve|confirm|email|contact/.test(t)) {
    return {
      msg: `Absolutely ${name}! Here are your booking options: 🎉\n\n📧 **Email:** ${BOOKING_INFO.email}\n\n📞 **Phone:** ${BOOKING_INFO.phone}\n\n📋 **Fill the Google Form (fastest!)** — our team will contact you in 2 hours! Any doubts, just email us! 😊`,
      options: ["🔙 Back to Destinations", "🏨 View Hotels"],
      isBooking: true,
    };
  }
  if (/\bgoa\b/.test(t)) {
    return { msg: `Wow ${name}! There's nothing like Goa! 🏖️\n\n**Goa — India's Beach Paradise!**\n🌊 Baga, Palolem, Calangute beaches\n🍤 Amazing seafood & nightlife\n⏰ Best time: October – March\n💰 Budget: ₹8,000–₹25,000\n🕐 Duration: 3–5 days\n\nWanna go? I'll plan the trip right now! 🎒`, options: ["✈️ Book Goa Trip", "📋 Booking Form"] };
  }
  if (/kashmir/.test(t)) {
    return { msg: `Ohhh ${name}! Kashmir — Paradise on Earth! 🏔️❄️\n\n**Kashmir highlights:**\n💎 Dal Lake shikara ride\n⛷️ Gulmarg skiing & snow\n🌸 Mughal Gardens\n⏰ Best time: March – October\n💰 Budget: ₹15,000–₹50,000\n🕐 Duration: 5–7 days\n\nPerfect for a honeymoon or adventure!`, options: ["✈️ Book Kashmir Trip", "📋 Booking Form"] };
  }
  if (/manali/.test(t)) {
    return { msg: `Bro, Manali is a must-visit! 🏔️⛰️\n\n**Manali highlights:**\n🛣️ Rohtang Pass\n🎿 Adventure sports & skiing\n🍵 Tea & Maggi at the top\n🌿 Solang Valley\n⏰ Best time: October – June\n💰 Budget: ₹9,000–₹20,000\n🕐 Duration: 4–6 days`, options: ["✈️ Book Manali Trip", "📋 Booking Form"] };
  }
  if (/kerala/.test(t)) {
    return { msg: `Kerala — God's Own Country! 🌿🛶\n\n**Kerala highlights:**\n🚤 Alleppey backwaters houseboat\n💆 Ayurveda massage & wellness\n🥥 Coconut curry & seafood\n🌊 Kovalam beach\n⏰ Best time: September – March\n💰 Budget: ₹10,000–₹30,000\n🕐 Duration: 5–7 days`, options: ["✈️ Book Kerala Trip", "📋 Booking Form"] };
  }
  if (/rajasthan|jaipur|udaipur/.test(t)) {
    return { msg: `👑 Rajasthan — Land of Maharajas!\n\n**Rajasthan highlights:**\n🏯 Amer Fort, Hawa Mahal, Mehrangarh\n🐪 Camel safari in Thar Desert\n🎭 Pushkar fair & cultural shows\n🍛 Royal dal baati churma\n⏰ Best time: October – March\n💰 Budget: ₹12,000–₹40,000`, options: ["✈️ Book Rajasthan Trip", "📋 Booking Form"] };
  }
  if (/varanasi|banaras/.test(t)) {
    return { msg: `🛕 Varanasi — The soul of India!\n\n**Varanasi highlights:**\n🕯️ Ganga Aarti at sunrise/sunset\n🛶 Boat ride on River Ganga\n🥛 Famous Banarasi lassi & paan\n🧘 A spiritual experience like no other\n⏰ Best time: October – March\n💰 Budget: ₹6,000–₹15,000\n🕐 Duration: 2–4 days`, options: ["✈️ Book Varanasi Trip", "📋 Booking Form"] };
  }
  if (/price|cost|budget|kitna|paisa|money|expensive|cheap/.test(t)) {
    return { msg: `Let's talk about money ${name}! 💰\n\n**Budget Options:**\n💸 Budget: ₹5,000–₹10,000 (Manali, Varanasi, Rishikesh)\n💰 Comfortable: ₹10,000–₹25,000 (Goa, Kerala, Rajasthan)\n👑 Luxury: ₹25,000+ (Kashmir, premium hotels)\n\nRemember — legendary trips can happen on a budget too! 😂`, options: ["💸 Budget Destinations", "👑 Luxury Destinations", "📋 Book Now"] };
  }
  if (/hotel|stay|room|accommodation|resort/.test(t)) {
    return { msg: `Looking for hotels ${name}? 🏨\n\n**Top options:**\n⭐⭐⭐⭐⭐ Taj Hotels & Oberoi Udaivilas\n⭐⭐⭐⭐ Kerala Houseboat, Snow Valley Manali\n\n**Tip:** Book early — rooms fill up fast in peak season! 🏃\n\nWhich city do you need a hotel in?`, options: ["🏨 View All Hotels", "📋 Hotel Booking Form"] };
  }
  if (/train|bus|car|transport|flight|how to reach/.test(t)) {
    return { msg: `Transport info! 🚂🚗\n\n**Options:**\n🚂 **Train:** Rajdhani, Vande Bharat, Shatabdi — fast & comfy\n🚗 **Car Rental:** Swift DZire (₹1,800/day) to Mercedes (₹6,500/day)\n🚌 **Bus:** MSRTC, GSRTC routes\n✈️ **Flight:** Book via IRCTC or MakeMyTrip\n\nWhere to? I'll suggest the best option!`, options: ["🚂 Train Options", "🚗 Car Rental", "📋 Booking Form"] };
  }
  if (/weather|mausam|rain|season|monsoon/.test(t)) {
    return { msg: `Let's talk about the weather ${name}! ☀️🌧️\n\n**Best seasons:**\n❄️ **Oct–Mar:** Goa, Rajasthan, Kerala, Varanasi — perfect!\n🌸 **Mar–Jun:** Kashmir, Shimla, Manali — snow & flowers\n🌿 **Jun–Sep:** Kerala backwaters & Valley of Flowers\n\n**Jay's pro tip:** Kerala looks magical during the monsoon! 🌿`, options: ["🌴 Monsoon Destinations", "❄️ Winter Destinations"] };
  }
  if (/guide|local guide|tour guide/.test(t)) {
    return { msg: `Need a local guide ${name}? 🗺️\n\n**Our expert guides:**\n👨 **Ramesh Sharma** — Rajasthan (₹1,500/day) ⭐4.9\n👩 **Priya Nair** — Kerala (₹1,800/day) ⭐5.0\n🧗 **Arjun Singh** — Manali adventure (₹2,000/day) ⭐4.8\n\nLocal guide = best experience, no tourist traps! 🙏`, options: ["🗺️ View All Guides", "📋 Hire a Guide"] };
  }
  if (/joke|funny|haha|laugh|hasao/.test(t)) {
    const joke = ENGLISH_JOKES[Math.floor(Math.random() * ENGLISH_JOKES.length)];
    return { msg: `Haha ${name}! Listen to this joke:\n\n*${joke}*\n\n😂 Shall we plan a trip now?`, options: ["🗺️ Plan a Trip", "😂 Another Joke"] };
  }
  if (/hello|hi|hey|namaskar|namaste|greetings/.test(t)) {
    return { msg: `Hey ${name}! Namaskar! 🙏😄\n\nJay is here — your travel buddy! Where do you want to go? Goa, Kashmir, Manali, Kerala... just tell me! ✈️`, options: ["🏖️ Beach Trip", "🏔️ Hills Trip", "📋 Book Now"] };
  }
  const joke = ENGLISH_JOKES[Math.floor(Math.random() * ENGLISH_JOKES.length)];
  return {
    msg: `Hmm ${name}, I didn't completely understand that 😅\n\nBut no worries — have a joke instead:\n*${joke}*\n\n😂 Tell me straight — where do you want to go?`,
    options: ["🏖️ Beach destinations", "🏔️ Hills destinations", "💰 Budget trips", "📋 Book a trip"],
  };
};

// ============ GLOBAL STYLES ============
const css = `
@import url('https://fonts.googleapis.com/css2?family=Yatra+One&family=Baloo+2:wght@400;600;700;800&family=Kalam:wght@400;700&display=swap');

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --saffron: #FF6B00;
  --saffron2: #FF9500;
  --gold: #FFD700;
  --green: #138808;
  --green2: #22c55e;
  --blue: #000080;
  --blue2: #1e40af;
  --pink: #F72585;
  --teal: #06b6d4;
  --purple: #7c3aed;
  --dark: #050B18;
  --dark2: #0D1B2A;
  --dark3: #162032;
  --card: rgba(255,255,255,0.04);
  --border: rgba(255,255,255,0.08);
  --text: #F0F4FF;
  --text2: rgba(240,244,255,0.55);
  --font-head: 'Yatra One', cursive;
  --font-body: 'Baloo 2', cursive;
  --font-chat: 'Kalam', cursive;
}

body {
  background: var(--dark);
  color: var(--text);
  font-family: var(--font-body);
  overflow-x: hidden;
  cursor: none;
}

/* CUSTOM CURSOR */
.cursor {
  position: fixed; pointer-events: none; z-index: 99999;
  width: 18px; height: 18px; border-radius: 50%;
  background: radial-gradient(circle, var(--saffron), transparent);
  transform: translate(-50%, -50%);
  transition: transform 0.1s, width 0.2s, height 0.2s;
  mix-blend-mode: screen;
}
.cursor-ring {
  position: fixed; pointer-events: none; z-index: 99998;
  width: 40px; height: 40px; border-radius: 50%;
  border: 2px solid rgba(255,107,0,0.4);
  transform: translate(-50%, -50%);
  transition: all 0.15s ease;
}

/* SCROLLBAR */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--dark2); }
::-webkit-scrollbar-thumb { background: linear-gradient(var(--saffron), var(--pink)); border-radius: 3px; }

/* PARTICLES */
.particles-container {
  position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden;
}
.particle {
  position: absolute; border-radius: 50%;
  animation: particleFloat linear infinite;
  opacity: 0.4;
}
@keyframes particleFloat {
  0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
  10% { opacity: 0.4; }
  90% { opacity: 0.4; }
  100% { transform: translateY(-100px) rotate(720deg); opacity: 0; }
}

/* NAV */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 40px;
  background: rgba(5,11,24,0.75);
  backdrop-filter: blur(24px) saturate(180%);
  border-bottom: 1px solid rgba(255,107,0,0.15);
}
.nav::after {
  content: '';
  position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--saffron), var(--gold), var(--green), transparent);
  opacity: 0.6;
}
.nav-logo {
  font-family: var(--font-head);
  font-size: 1.6rem;
  background: linear-gradient(135deg, var(--saffron), var(--gold), var(--green));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  cursor: pointer; letter-spacing: 1px;
  filter: drop-shadow(0 0 20px rgba(255,107,0,0.5));
}
.nav-links { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; }
.nav-link {
  padding: 7px 14px; border-radius: 8px;
  background: transparent; border: none;
  color: var(--text2); font-family: var(--font-body);
  font-size: 0.85rem; cursor: pointer; transition: all 0.25s;
  position: relative; overflow: hidden;
}
.nav-link::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,107,0,0.1), rgba(255,215,0,0.1));
  opacity: 0; transition: opacity 0.25s;
}
.nav-link:hover::before, .nav-link.active::before { opacity: 1; }
.nav-link:hover, .nav-link.active { color: var(--text); }
.nav-btn {
  padding: 8px 22px; border-radius: 20px;
  background: linear-gradient(135deg, var(--saffron), var(--pink));
  border: none; color: white; font-family: var(--font-body);
  font-weight: 700; font-size: 0.875rem; cursor: pointer;
  box-shadow: 0 4px 20px rgba(255,107,0,0.4);
  transition: all 0.3s; letter-spacing: 0.5px;
}
.nav-btn:hover { transform: translateY(-2px) scale(1.03); box-shadow: 0 8px 30px rgba(255,107,0,0.6); }

/* HERO */
.hero {
  min-height: 100vh; position: relative; overflow: hidden;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; padding: 100px 20px 60px;
}
.hero-video-bg {
  position: absolute; inset: 0; z-index: 0;
  background: 
    url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&q=80') center/cover no-repeat;
  filter: brightness(0.25) saturate(1.5);
}
.hero-video-bg::after {
  content: ''; position: absolute; inset: 0;
  background: 
    radial-gradient(ellipse 100% 80% at 50% 0%, rgba(255,107,0,0.3) 0%, transparent 60%),
    radial-gradient(ellipse 80% 60% at 0% 100%, rgba(19,136,8,0.2) 0%, transparent 50%),
    linear-gradient(180deg, rgba(5,11,24,0.3) 0%, rgba(5,11,24,0.9) 100%);
}
.hero-india-pattern {
  position: absolute; inset: 0; z-index: 1;
  background-image: repeating-linear-gradient(
    60deg,
    transparent, transparent 60px,
    rgba(255,215,0,0.03) 60px, rgba(255,215,0,0.03) 61px
  );
}
.hero-content { position: relative; z-index: 5; }
.hero-flag {
  font-size: 2rem; margin-bottom: 12px;
  animation: wave 2s ease-in-out infinite;
  display: inline-block;
  filter: drop-shadow(0 0 20px rgba(255,165,0,0.6));
}
@keyframes wave {
  0%,100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 18px; border-radius: 30px;
  background: rgba(255,107,0,0.15);
  border: 1px solid rgba(255,107,0,0.4);
  font-size: 0.8rem; color: var(--saffron2); font-weight: 700;
  margin-bottom: 20px;
  animation: fadeInDown 0.7s ease both;
  box-shadow: 0 0 20px rgba(255,107,0,0.2);
}
.hero h1 {
  font-family: var(--font-head);
  font-size: clamp(2.5rem, 8vw, 6rem);
  line-height: 1.1; margin-bottom: 16px;
  animation: fadeInUp 1s ease 0.2s both;
}
.hero h1 .line1 {
  background: linear-gradient(135deg, #FF6B00, #FFD700);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 40px rgba(255,107,0,0.4));
}
.hero h1 .line2 {
  background: linear-gradient(135deg, #22c55e, #06b6d4);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  display: block; font-size: 0.6em;
}
.hero-sub {
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  color: rgba(240,244,255,0.75); max-width: 600px; margin: 0 auto 32px;
  line-height: 1.7; animation: fadeInUp 1s ease 0.4s both;
}
.hero-actions {
  display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;
  animation: fadeInUp 1s ease 0.6s both;
}
.btn-primary {
  padding: 14px 34px; border-radius: 50px;
  background: linear-gradient(135deg, var(--saffron), var(--saffron2), var(--gold));
  border: none; color: #000; font-family: var(--font-body);
  font-weight: 800; font-size: 1rem; cursor: pointer;
  box-shadow: 0 6px 30px rgba(255,107,0,0.5);
  transition: all 0.3s; position: relative; overflow: hidden;
  letter-spacing: 0.5px;
}
.btn-primary::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
  opacity: 0; transition: opacity 0.3s;
}
.btn-primary:hover { transform: translateY(-3px) scale(1.04); box-shadow: 0 12px 40px rgba(255,107,0,0.7); }
.btn-primary:hover::before { opacity: 1; }
.btn-outline {
  padding: 14px 34px; border-radius: 50px;
  background: transparent; border: 2px solid rgba(255,215,0,0.4);
  color: var(--gold); font-family: var(--font-body);
  font-weight: 700; font-size: 1rem; cursor: pointer;
  transition: all 0.3s; backdrop-filter: blur(10px);
}
.btn-outline:hover { background: rgba(255,215,0,0.1); border-color: var(--gold); transform: translateY(-2px); }

/* MOOD GRID */
.mood-grid {
  display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;
  margin-top: 48px;
  animation: fadeInUp 1s ease 0.8s both;
}
.mood-card {
  padding: 12px 18px; border-radius: 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,215,0,0.15);
  cursor: pointer; transition: all 0.4s;
  text-align: center; font-size: 0.82rem; font-weight: 700;
  backdrop-filter: blur(10px);
  position: relative; overflow: hidden;
}
.mood-card::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,107,0,0.15), rgba(255,215,0,0.1));
  opacity: 0; transition: opacity 0.3s;
}
.mood-card:hover { transform: translateY(-6px) rotateX(10deg); border-color: rgba(255,107,0,0.5); }
.mood-card:hover::before { opacity: 1; }
.mood-emoji { font-size: 1.8rem; display: block; margin-bottom: 4px; }
.mood-hindi { font-size: 0.7rem; color: var(--saffron); display: block; margin-top: 2px; }

/* 3D CARDS */
.card-3d-wrapper { perspective: 1000px; }
.dest-card {
  border-radius: 24px; overflow: hidden;
  background: var(--card);
  border: 1px solid var(--border);
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  cursor: pointer; position: relative;
  transform-style: preserve-3d;
}
.dest-card:hover {
  transform: translateY(-12px) rotateX(4deg);
  border-color: rgba(255,107,0,0.4);
  box-shadow: 0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(255,107,0,0.2);
}
.card-img { width: 100%; height: 220px; object-fit: cover; transition: transform 0.6s; }
.dest-card:hover .card-img { transform: scale(1.08); }
.card-img-wrap { overflow: hidden; position: relative; }
.card-shine {
  position: absolute; inset: 0; z-index: 2;
  background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.2) 100%);
  opacity: 0; transition: opacity 0.3s;
}
.dest-card:hover .card-shine { opacity: 1; }
.card-badge {
  position: absolute; top: 12px; right: 12px; z-index: 3;
  padding: 5px 12px; border-radius: 20px;
  background: rgba(5,11,24,0.85); backdrop-filter: blur(10px);
  font-size: 0.75rem; font-weight: 800; color: var(--gold);
  border: 1px solid rgba(255,215,0,0.3);
}
.card-body { padding: 20px; }
.card-title { font-family: var(--font-head); font-size: 1.25rem; margin-bottom: 4px; }
.card-state { color: var(--saffron); font-size: 0.82rem; font-weight: 600; margin-bottom: 8px; }
.card-desc { color: var(--text2); font-size: 0.85rem; line-height: 1.6; margin-bottom: 14px; }
.card-meta { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
.card-meta-item { font-size: 0.78rem; color: var(--text2); }
.card-meta-item strong { color: var(--text); }
.card-actions { display: flex; gap: 8px; }
.btn-sm {
  padding: 9px 18px; border-radius: 25px; font-size: 0.82rem;
  font-weight: 700; cursor: pointer; transition: all 0.25s; border: none;
  font-family: var(--font-body); letter-spacing: 0.3px;
}
.btn-sm-primary {
  background: linear-gradient(135deg, var(--saffron), var(--saffron2));
  color: #000;
}
.btn-sm-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(255,107,0,0.5); }
.btn-sm-ghost {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12) !important;
  color: var(--text2);
}
.btn-sm-ghost:hover { background: rgba(255,255,255,0.12); color: var(--text); }

/* SECTIONS */
.section { padding: 80px 40px; max-width: 1200px; margin: 0 auto; }
.section-title { font-family: var(--font-head); font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 8px; }
.section-title .accent { background: linear-gradient(135deg, var(--saffron), var(--gold)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.section-sub { color: var(--text2); font-size: 1rem; margin-bottom: 48px; line-height: 1.6; }

/* CARDS GRID */
.cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 28px; }

/* FEATURES */
.features-bg { background: var(--dark2); padding: 80px 40px; position: relative; overflow: hidden; }
.features-bg::before {
  content: ''; position: absolute; inset: 0;
  background: 
    radial-gradient(ellipse 70% 50% at 20% 50%, rgba(255,107,0,0.06) 0%, transparent 70%),
    radial-gradient(ellipse 60% 50% at 80% 50%, rgba(19,136,8,0.06) 0%, transparent 70%);
}
.features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; max-width: 1200px; margin: 0 auto; position: relative; }
.feature-card {
  padding: 30px; border-radius: 24px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  transition: all 0.4s; position: relative; overflow: hidden;
}
.feature-card::after {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, var(--saffron), var(--gold), var(--green));
  transform: scaleX(0); transition: transform 0.4s; transform-origin: left;
}
.feature-card:hover { transform: translateY(-6px); border-color: rgba(255,107,0,0.2); background: rgba(255,107,0,0.05); }
.feature-card:hover::after { transform: scaleX(1); }
.feature-icon { font-size: 2.5rem; margin-bottom: 16px; display: block; }
.feature-title { font-size: 1.1rem; font-weight: 800; margin-bottom: 8px; }
.feature-desc { color: var(--text2); font-size: 0.875rem; line-height: 1.6; }

/* INDIA MARQUEE */
.marquee-wrap { overflow: hidden; padding: 20px 0; background: var(--dark3); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.marquee { display: flex; gap: 60px; animation: marqueeScroll 25s linear infinite; white-space: nowrap; }
@keyframes marqueeScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee-item { font-family: var(--font-head); font-size: 1.1rem; color: var(--saffron); opacity: 0.7; }

/* CHAT */
.chat-page { min-height: 100vh; padding-top: 72px; display: flex; flex-direction: column; }
.chat-container { flex: 1; display: flex; flex-direction: column; max-width: 900px; margin: 0 auto; width: 100%; padding: 20px 20px 20px; height: calc(100vh - 72px); }
.chat-header {
  display: flex; align-items: center; gap: 16px; padding: 20px 24px;
  border-radius: 20px 20px 0 0;
  background: linear-gradient(135deg, var(--dark3), rgba(255,107,0,0.08));
  border: 1px solid rgba(255,107,0,0.2); border-bottom: none;
  position: relative; overflow: hidden;
}
.chat-header::before {
  content: ''; position: absolute; inset: 0;
  background: url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=30') center/cover;
  opacity: 0.04;
}
.chat-avatar-wrap { position: relative; flex-shrink: 0; }
.chat-avatar {
  width: 55px; height: 55px; border-radius: 50%;
  background: linear-gradient(135deg, var(--saffron), var(--gold), var(--green));
  display: flex; align-items: center; justify-content: center;
  font-size: 1.8rem; border: 2px solid rgba(255,215,0,0.4);
  box-shadow: 0 0 20px rgba(255,107,0,0.4);
  animation: avatarPulse 3s ease-in-out infinite;
}
@keyframes avatarPulse {
  0%,100% { box-shadow: 0 0 20px rgba(255,107,0,0.4); }
  50% { box-shadow: 0 0 40px rgba(255,107,0,0.8), 0 0 60px rgba(255,215,0,0.3); }
}
.chat-status-dot {
  position: absolute; bottom: 2px; right: 2px; width: 14px; height: 14px;
  border-radius: 50%; background: var(--green2);
  border: 2px solid var(--dark3);
  animation: statusPulse 2s ease-in-out infinite;
}
@keyframes statusPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.3); } }
.chat-agent-name { font-family: var(--font-head); font-size: 1.2rem; position: relative; }
.chat-agent-tag { color: var(--saffron); font-size: 0.78rem; font-weight: 700; position: relative; }
.chat-messages {
  flex: 1; overflow-y: auto; padding: 24px 20px;
  background: linear-gradient(180deg, var(--dark2) 0%, var(--dark3) 100%);
  border: 1px solid rgba(255,107,0,0.15); border-top: none; border-bottom: none;
  display: flex; flex-direction: column; gap: 18px;
}
.msg { display: flex; gap: 12px; max-width: 85%; animation: msgSlideIn 0.4s cubic-bezier(0.23,1,0.32,1); }
@keyframes msgSlideIn { from { opacity: 0; transform: translateY(15px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
.msg.user { align-self: flex-end; flex-direction: row-reverse; }
.msg-icon { width: 40px; height: 40px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
.msg-icon-jay { background: linear-gradient(135deg, var(--saffron), var(--gold)); box-shadow: 0 4px 15px rgba(255,107,0,0.4); }
.msg-icon-user { background: linear-gradient(135deg, var(--blue2), var(--teal)); }
.msg-bubble {
  padding: 14px 18px; border-radius: 20px; border-top-left-radius: 4px;
  background: rgba(255,255,255,0.06); backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.08);
  font-family: var(--font-chat); font-size: 0.95rem; line-height: 1.7;
  white-space: pre-wrap; max-width: 100%;
}
.msg.user .msg-bubble {
  border-radius: 20px; border-top-right-radius: 4px;
  background: linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,150,0,0.15));
  border-color: rgba(255,107,0,0.3);
}
.msg-options { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.msg-opt-btn {
  padding: 8px 14px; border-radius: 20px; cursor: pointer;
  background: rgba(255,107,0,0.12);
  border: 1px solid rgba(255,107,0,0.3);
  color: var(--text); font-family: var(--font-chat);
  font-size: 0.85rem; transition: all 0.25s;
}
.msg-opt-btn:hover { background: rgba(255,107,0,0.25); transform: translateY(-2px); border-color: var(--saffron); }
.typing-wrap { display: flex; gap: 5px; padding: 14px 18px; }
.typing-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--saffron); animation: typingBounce 1.2s ease-in-out infinite; }
.typing-dot:nth-child(2) { animation-delay: 0.25s; background: var(--gold); }
.typing-dot:nth-child(3) { animation-delay: 0.5s; background: var(--green2); }
@keyframes typingBounce { 0%,80%,100% { transform: translateY(0); opacity: 0.5; } 40% { transform: translateY(-10px); opacity: 1; } }
.chat-input-wrap {
  display: flex; gap: 10px; padding: 16px 20px;
  background: var(--dark3);
  border: 1px solid rgba(255,107,0,0.2);
  border-radius: 0 0 20px 20px;
}
.chat-input {
  flex: 1; padding: 12px 18px; border-radius: 25px;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,107,0,0.2);
  color: var(--text); font-family: var(--font-chat); font-size: 0.95rem;
  outline: none; transition: all 0.3s;
}
.chat-input:focus { border-color: var(--saffron); background: rgba(255,107,0,0.06); box-shadow: 0 0 20px rgba(255,107,0,0.2); }
.chat-send-btn {
  width: 50px; height: 50px; border-radius: 50%;
  background: linear-gradient(135deg, var(--saffron), var(--pink));
  border: none; cursor: pointer; font-size: 1.3rem;
  box-shadow: 0 4px 20px rgba(255,107,0,0.4);
  transition: all 0.3s; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.chat-send-btn:hover { transform: scale(1.1) rotate(10deg); box-shadow: 0 8px 30px rgba(255,107,0,0.6); }

/* EXPLORE WIZARD */
.wizard { max-width: 750px; margin: 0 auto; padding: 40px 24px; }
.wizard-steps-bar { display: flex; gap: 6px; margin-bottom: 48px; }
.wizard-step-pill { flex: 1; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.1); transition: all 0.4s; }
.wizard-step-pill.done { background: linear-gradient(90deg, var(--saffron), var(--gold)); }
.wizard-step-pill.active { background: linear-gradient(90deg, var(--saffron), var(--pink)); animation: stepPulse 1.5s ease-in-out infinite; }
@keyframes stepPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.6; } }
.wizard-title { font-family: var(--font-head); font-size: 2rem; text-align: center; margin-bottom: 8px; }
.wizard-sub { color: var(--text2); text-align: center; margin-bottom: 40px; line-height: 1.6; }
.option-grid { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
.option-btn {
  padding: 14px 22px; border-radius: 14px; cursor: pointer;
  background: rgba(255,255,255,0.04);
  border: 2px solid rgba(255,255,255,0.08);
  color: var(--text); font-family: var(--font-body);
  font-size: 0.95rem; font-weight: 700; transition: all 0.3s;
  display: flex; align-items: center; gap: 8px;
  position: relative; overflow: hidden;
}
.option-btn::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,107,0,0.15), rgba(255,215,0,0.1));
  opacity: 0; transition: opacity 0.3s;
}
.option-btn:hover, .option-btn.selected { border-color: var(--saffron); color: var(--text); transform: translateY(-3px); }
.option-btn:hover::before, .option-btn.selected::before { opacity: 1; }
.option-btn.selected { box-shadow: 0 4px 20px rgba(255,107,0,0.3); }
.range-slider { width: 100%; accent-color: var(--saffron); height: 6px; border-radius: 3px; }

/* HOTELS */
.hotel-card {
  border-radius: 24px; overflow: hidden;
  background: var(--card); border: 1px solid var(--border);
  transition: all 0.4s; display: flex; flex-direction: column;
}
.hotel-card:hover { transform: translateY(-8px); border-color: rgba(255,107,0,0.3); box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
.hotel-body { padding: 20px; flex: 1; }
.hotel-amenities { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0; }
.amenity-tag { padding: 4px 10px; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); font-size: 0.75rem; }
.hotel-price { font-size: 1.5rem; font-weight: 800; color: var(--saffron); }
.hotel-price-sub { font-size: 0.78rem; color: var(--text2); }

/* GUIDES */
.guide-card {
  padding: 24px; border-radius: 24px;
  background: var(--card); border: 1px solid var(--border);
  transition: all 0.4s; display: flex; gap: 20px;
  cursor: pointer;
}
.guide-card:hover { border-color: rgba(255,107,0,0.3); transform: translateY(-5px); box-shadow: 0 15px 50px rgba(0,0,0,0.4); }
.guide-photo { width: 90px; height: 90px; border-radius: 50%; object-fit: cover; flex-shrink: 0; border: 3px solid rgba(255,107,0,0.3); }
.guide-name { font-family: var(--font-head); font-size: 1.2rem; margin-bottom: 4px; }
.guide-loc { color: var(--saffron); font-size: 0.85rem; font-weight: 700; margin-bottom: 8px; }
.lang-tag { padding: 3px 10px; border-radius: 6px; background: rgba(6,182,212,0.12); border: 1px solid rgba(6,182,212,0.25); font-size: 0.75rem; color: var(--teal); }

/* BOOKING */
.booking-container { max-width: 950px; margin: 0 auto; padding: 100px 20px 60px; }
.booking-card { background: var(--card); border: 1px solid var(--border); border-radius: 24px; padding: 32px; margin-bottom: 24px; }
.form-label { display: block; font-size: 0.82rem; color: var(--text2); margin-bottom: 6px; font-weight: 700; }
.form-input {
  width: 100%; padding: 12px 16px; border-radius: 12px;
  background: rgba(255,255,255,0.05); border: 1px solid var(--border);
  color: var(--text); font-family: var(--font-body); font-size: 0.9rem;
  outline: none; transition: all 0.3s;
}
.form-input:focus { border-color: rgba(255,107,0,0.5); background: rgba(255,107,0,0.04); box-shadow: 0 0 20px rgba(255,107,0,0.15); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.price-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--border); font-size: 0.9rem; }
.price-row:last-child { border-bottom: none; font-size: 1.1rem; font-weight: 800; }

/* DASHBOARD */
.dashboard { max-width: 1150px; margin: 0 auto; padding: 100px 20px 60px; }
.dash-grid { display: grid; grid-template-columns: 260px 1fr; gap: 24px; }
.dash-sidebar { background: var(--card); border: 1px solid var(--border); border-radius: 24px; padding: 28px; height: fit-content; position: sticky; top: 90px; }
.dash-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--saffron), var(--gold), var(--green)); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin-bottom: 14px; border: 3px solid rgba(255,215,0,0.3); box-shadow: 0 0 30px rgba(255,107,0,0.3); }
.dash-nav { margin-top: 24px; display: flex; flex-direction: column; gap: 4px; }
.dash-nav-item { padding: 11px 14px; border-radius: 12px; background: transparent; border: none; color: var(--text2); font-family: var(--font-body); font-size: 0.875rem; cursor: pointer; text-align: left; transition: all 0.25s; display: flex; gap: 10px; align-items: center; }
.dash-nav-item:hover, .dash-nav-item.active { background: rgba(255,107,0,0.12); color: var(--text); border-left: 3px solid var(--saffron); }

/* FILTER BAR */
.filter-bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 32px; }
.filter-btn { padding: 8px 18px; border-radius: 25px; cursor: pointer; background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: var(--text2); font-size: 0.82rem; font-weight: 700; transition: all 0.25s; font-family: var(--font-body); }
.filter-btn:hover, .filter-btn.active { background: rgba(255,107,0,0.15); border-color: var(--saffron); color: var(--text); }

/* TESTIMONIALS */
.testi-section { background: var(--dark2); padding: 80px 40px; position: relative; overflow: hidden; }
.testi-section::before { content: '🇮🇳'; position: absolute; font-size: 25rem; opacity: 0.015; top: 50%; left: 50%; transform: translate(-50%,-50%); pointer-events: none; }
.testi-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; max-width: 1100px; margin: 0 auto; }
.testi-card { padding: 28px; border-radius: 24px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); transition: all 0.3s; }
.testi-card:hover { border-color: rgba(255,107,0,0.2); transform: translateY(-4px); }
.testi-quote { font-size: 3rem; color: var(--saffron); line-height: 1; margin-bottom: 12px; opacity: 0.5; }
.testi-text { color: var(--text2); font-size: 0.875rem; line-height: 1.7; margin-bottom: 18px; font-style: italic; }
.testi-author { display: flex; align-items: center; gap: 12px; }
.testi-avatar { width: 45px; height: 45px; border-radius: 50%; background: linear-gradient(135deg, var(--saffron), var(--gold)); display: flex; align-items: center; justify-content: center; font-size: 1.4rem; }
.testi-name { font-weight: 800; font-size: 0.9rem; }
.testi-trip { color: var(--saffron); font-size: 0.75rem; font-weight: 600; }

/* FOOTER */
.footer {
  background: var(--dark);
  padding: 70px 40px 30px;
  border-top: 1px solid rgba(255,107,0,0.15);
  position: relative; overflow: hidden;
}
.footer::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, var(--saffron), var(--gold), var(--green), var(--saffron));
  background-size: 200% 100%;
  animation: footerGradient 4s linear infinite;
}
@keyframes footerGradient { 0% { background-position: 0% 0%; } 100% { background-position: 200% 0%; } }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; max-width: 1100px; margin: 0 auto 48px; }
.footer-logo { font-family: var(--font-head); font-size: 1.8rem; background: linear-gradient(135deg, var(--saffron), var(--gold), var(--green)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 14px; display: block; }
.footer-desc { color: var(--text2); font-size: 0.875rem; line-height: 1.7; margin-bottom: 24px; }
.social-links { display: flex; gap: 10px; flex-wrap: wrap; }
.social-btn {
  width: 42px; height: 42px; border-radius: 12px; border: none; cursor: pointer;
  display: flex; align-items: center; justify-content: center; font-size: 1.1rem;
  transition: all 0.3s; background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
}
.social-btn:hover { transform: translateY(-4px) scale(1.1); }
.social-fb:hover { background: rgba(66,103,178,0.3); border-color: #4267B2; box-shadow: 0 4px 20px rgba(66,103,178,0.4); }
.social-ig:hover { background: rgba(193,53,132,0.3); border-color: #C13584; box-shadow: 0 4px 20px rgba(193,53,132,0.4); }
.social-tw:hover { background: rgba(29,161,242,0.3); border-color: #1DA1F2; box-shadow: 0 4px 20px rgba(29,161,242,0.4); }
.social-yt:hover { background: rgba(255,0,0,0.3); border-color: #FF0000; box-shadow: 0 4px 20px rgba(255,0,0,0.4); }
.social-wa:hover { background: rgba(37,211,102,0.3); border-color: #25D366; box-shadow: 0 4px 20px rgba(37,211,102,0.4); }
.social-gg:hover { background: rgba(219,68,55,0.3); border-color: #DB4437; box-shadow: 0 4px 20px rgba(219,68,55,0.4); }
.footer-col-title { font-family: var(--font-head); font-size: 1rem; margin-bottom: 18px; color: var(--saffron); }
.footer-links { display: flex; flex-direction: column; gap: 10px; }
.footer-link { color: var(--text2); font-size: 0.875rem; cursor: pointer; transition: all 0.2s; background: none; border: none; text-align: left; font-family: var(--font-body); padding: 0; display: flex; align-items: center; gap: 6px; }
.footer-link:hover { color: var(--saffron); transform: translateX(4px); }
.footer-bottom { display: flex; justify-content: space-between; padding-top: 28px; border-top: 1px solid var(--border); max-width: 1100px; margin: 0 auto; color: var(--text2); font-size: 0.8rem; flex-wrap: wrap; gap: 10px; }
.footer-india { color: var(--saffron); font-weight: 700; }

/* AUTH */
.auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; background: var(--dark); position: relative; overflow: hidden; }
.auth-bg { position: absolute; inset: 0; background: url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=60') center/cover; filter: brightness(0.15) saturate(1.5); }
.auth-card { background: rgba(13,27,42,0.9); border: 1px solid rgba(255,107,0,0.2); border-radius: 28px; padding: 44px; width: 100%; max-width: 440px; position: relative; z-index: 1; backdrop-filter: blur(30px); box-shadow: 0 30px 80px rgba(0,0,0,0.8); }
.auth-title { font-family: var(--font-head); font-size: 2rem; margin-bottom: 6px; text-align: center; }

/* SEARCH BAR */
.search-bar-wrap { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 32px; padding: 20px; border-radius: 20px; background: var(--card); border: 1px solid var(--border); }
.search-input { flex: 1; min-width: 150px; padding: 11px 16px; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: var(--text); font-family: var(--font-body); font-size: 0.9rem; outline: none; }
.search-input:focus { border-color: rgba(255,107,0,0.5); }

/* TABS */
.tabs { display: flex; gap: 0; margin-bottom: 32px; border-radius: 14px; overflow: hidden; border: 1px solid var(--border); width: fit-content; }
.tab-btn { padding: 12px 26px; background: transparent; border: none; color: var(--text2); font-family: var(--font-body); font-weight: 700; cursor: pointer; transition: all 0.25s; font-size: 0.9rem; }
.tab-btn.active { background: rgba(255,107,0,0.2); color: var(--text); }

/* TAGS */
.tag { display: inline-flex; padding: 3px 10px; border-radius: 20px; font-size: 0.73rem; font-weight: 700; }
.tag-orange { background: rgba(255,107,0,0.15); color: var(--saffron2); border: 1px solid rgba(255,107,0,0.3); }
.tag-blue { background: rgba(6,182,212,0.12); color: var(--teal); border: 1px solid rgba(6,182,212,0.25); }
.tag-green { background: rgba(34,197,94,0.12); color: var(--green2); border: 1px solid rgba(34,197,94,0.25); }

/* CONTACT */
.contact-container { max-width: 950px; margin: 0 auto; padding: 100px 20px 60px; }
.contact-card { padding: 28px; border-radius: 22px; background: var(--card); border: 1px solid var(--border); transition: all 0.3s; }
.contact-card:hover { border-color: rgba(255,107,0,0.3); transform: translateY(-4px); }

/* GFORM */
.gform-wrap { border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,107,0,0.2); margin-top: 24px; background: white; box-shadow: 0 10px 40px rgba(0,0,0,0.4); }
.gform-wrap iframe { width: 100%; min-height: 600px; display: block; border: none; }

/* FLOATING ELEMENTS */
.float-btn {
  position: fixed; bottom: 30px; right: 30px; z-index: 999;
  width: 62px; height: 62px; border-radius: 50%;
  background: linear-gradient(135deg, var(--saffron), var(--pink));
  border: 2px solid rgba(255,215,0,0.4); cursor: pointer; font-size: 1.6rem;
  box-shadow: 0 8px 30px rgba(255,107,0,0.6);
  animation: floatBob 3s ease-in-out infinite;
  display: flex; align-items: center; justify-content: center;
  transition: transform 0.3s;
}
.float-btn:hover { transform: scale(1.15) rotate(-10deg); }
@keyframes floatBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

/* SUCCESS */
.success-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 40px; }

/* BUDGET CALC */
.calc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
.calc-card { padding: 24px; border-radius: 20px; background: var(--card); border: 1px solid var(--border); }
.calc-result { grid-column: 1/-1; text-align: center; padding: 36px; border-radius: 20px; background: rgba(255,107,0,0.08); border: 2px solid rgba(255,107,0,0.3); }
.calc-total { font-family: var(--font-head); font-size: 3.5rem; background: linear-gradient(135deg, var(--saffron), var(--gold)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

/* ANIMATIONS */
@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fadeInDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes float3d { 0%,100% { transform: translateY(0) rotateY(0); } 33% { transform: translateY(-15px) rotateY(5deg); } 66% { transform: translateY(-8px) rotateY(-5deg); } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes glow { 0%,100% { filter: drop-shadow(0 0 8px rgba(255,107,0,0.6)); } 50% { filter: drop-shadow(0 0 20px rgba(255,215,0,0.8)); } }

/* PAGE */
.page { min-height: 100vh; padding-top: 72px; }

/* HAMBURGER */
.hamburger {
  display: none; flex-direction: column; gap: 5px; cursor: pointer;
  background: none; border: none; padding: 6px;
}
.hamburger-line {
  width: 24px; height: 2px; background: var(--text);
  border-radius: 2px; transition: all 0.3s;
}
.hamburger.open .hamburger-line:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.open .hamburger-line:nth-child(2) { opacity: 0; }
.hamburger.open .hamburger-line:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* MOBILE DRAWER */
.mobile-drawer {
  position: fixed; top: 0; right: -100%; width: min(300px, 85vw); height: 100vh;
  background: rgba(13,27,42,0.98); backdrop-filter: blur(30px);
  border-left: 1px solid rgba(255,107,0,0.2);
  z-index: 9999; transition: right 0.35s cubic-bezier(0.23,1,0.32,1);
  padding: 80px 24px 40px; display: flex; flex-direction: column; gap: 8px;
  overflow-y: auto;
}
.mobile-drawer.open { right: 0; }
.mobile-drawer-item {
  padding: 13px 18px; border-radius: 12px; background: transparent;
  border: none; color: var(--text2); font-family: var(--font-body);
  font-size: 1rem; cursor: pointer; text-align: left;
  transition: all 0.25s; display: flex; gap: 10px; align-items: center;
}
.mobile-drawer-item:hover, .mobile-drawer-item.active {
  background: rgba(255,107,0,0.12); color: var(--text);
  border-left: 3px solid var(--saffron);
}
.mobile-drawer-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 9998;
  backdrop-filter: blur(4px);
}
.mobile-drawer-close {
  position: absolute; top: 20px; right: 20px; width: 36px; height: 36px;
  border-radius: 50%; border: 1px solid rgba(255,107,0,0.3);
  background: rgba(255,107,0,0.1); color: var(--text); cursor: pointer;
  font-size: 1.1rem; display: flex; align-items: center; justify-content: center;
}

/* MOOD ANALYSIS PANEL */
.chat-layout { display: flex; gap: 16px; height: calc(100vh - 72px); padding: 20px; max-width: 1300px; margin: 0 auto; width: 100%; }
.chat-main { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.mood-panel {
  width: 300px; flex-shrink: 0;
  background: rgba(13,27,42,0.85); border: 1px solid rgba(255,107,0,0.2);
  border-radius: 20px; padding: 20px; display: flex; flex-direction: column; gap: 16px;
  backdrop-filter: blur(20px); overflow-y: auto; height: 100%;
  position: relative;
}
.mood-panel-title { font-family: var(--font-head); font-size: 1rem; color: var(--saffron); margin-bottom: 4px; }
.mood-big-emoji { font-size: 3.5rem; display: block; text-align: center; margin: 10px 0 4px; animation: float3d 4s ease-in-out infinite; }
.mood-primary-label { font-family: var(--font-head); font-size: 1.3rem; text-align: center; margin-bottom: 2px; }
.confidence-bar-wrap { margin: 6px 0; }
.confidence-bar-label { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--text2); margin-bottom: 4px; }
.confidence-bar-track { height: 8px; border-radius: 4px; background: rgba(255,255,255,0.08); overflow: hidden; }
.confidence-bar-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, var(--saffron), var(--gold)); transition: width 0.8s cubic-bezier(0.23,1,0.32,1); }
.mood-scores-mini { display: flex; flex-direction: column; gap: 6px; }
.mood-score-row { display: flex; align-items: center; gap: 8px; font-size: 0.78rem; }
.mood-score-bar { flex: 1; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.06); overflow: hidden; }
.mood-score-fill { height: 100%; border-radius: 3px; background: linear-gradient(90deg, var(--blue2), var(--teal)); transition: width 0.6s ease; }
.mood-dest-card {
  padding: 12px; border-radius: 14px; background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06); transition: all 0.25s; cursor: pointer;
}
.mood-dest-card:hover { border-color: rgba(255,107,0,0.3); background: rgba(255,107,0,0.05); }
.mood-dest-name { font-weight: 800; font-size: 0.9rem; display: flex; align-items: center; gap: 6px; }
.mood-dest-price { color: var(--saffron); font-size: 0.8rem; font-weight: 700; }
.mood-dest-reasons { color: var(--text2); font-size: 0.72rem; margin-top: 4px; line-height: 1.5; }
.mood-panel-loading { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 0; }
.panel-spinner { width: 32px; height: 32px; border: 3px solid rgba(255,107,0,0.2); border-top-color: var(--saffron); border-radius: 50%; animation: spin 0.8s linear infinite; }
.ai-badge { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 20px; background: rgba(124,58,237,0.15); border: 1px solid rgba(124,58,237,0.3); font-size: 0.72rem; color: #a78bfa; font-weight: 700; margin-left: 6px; }

/* SETTINGS PAGE */
.settings-page { max-width: 800px; margin: 0 auto; padding: 100px 20px 60px; }
.settings-section { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 28px; margin-bottom: 20px; }
.settings-title { font-family: var(--font-head); font-size: 1.2rem; margin-bottom: 20px; color: var(--saffron); }
.toggle-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border); }
.toggle-row:last-child { border-bottom: none; }
.toggle-label { font-size: 0.9rem; font-weight: 700; }
.toggle-sub { font-size: 0.78rem; color: var(--text2); margin-top: 2px; }
.toggle-btn {
  width: 48px; height: 26px; border-radius: 13px; border: none; cursor: pointer;
  transition: background 0.3s; position: relative; flex-shrink: 0;
}
.toggle-btn.on { background: linear-gradient(135deg, var(--saffron), var(--gold)); }
.toggle-btn.off { background: rgba(255,255,255,0.1); }
.toggle-thumb {
  position: absolute; top: 3px; width: 20px; height: 20px; border-radius: 50%;
  background: white; transition: left 0.3s;
  box-shadow: 0 2px 6px rgba(0,0,0,0.3);
}
.toggle-btn.on .toggle-thumb { left: 25px; }
.toggle-btn.off .toggle-thumb { left: 3px; }

/* RESPONSIVE */
@media (max-width: 900px) {
  .nav { padding: 12px 16px; }
  .nav-links { display: none; }
  .hamburger { display: flex; }
  .chat-layout { flex-direction: column; padding: 10px; }
  .mood-panel { width: 100%; height: auto; max-height: 280px; }
  .section { padding: 60px 20px; }
  .dash-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .form-row { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .footer-grid { grid-template-columns: 1fr; }
  .cards-grid { grid-template-columns: 1fr; }
}
`;

// ============ PARTICLES COMPONENT ============
const Particles = () => {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 3,
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: Math.random() * 15 + 10,
    color: ["#FF6B00", "#FFD700", "#138808", "#FF4B8B", "#06b6d4"][Math.floor(Math.random() * 5)],
  }));
  return (
    <div className="particles-container">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          width: p.size, height: p.size, left: `${p.left}%`, bottom: -20,
          background: p.color, boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s`
        }} />
      ))}
    </div>
  );
};

// ============ CUSTOM CURSOR ============
const Cursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) { cursorRef.current.style.left = e.clientX + "px"; cursorRef.current.style.top = e.clientY + "px"; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + "px"; ringRef.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (<><div ref={cursorRef} className="cursor" /><div ref={ringRef} className="cursor-ring" /></>);
};

// ============ LIVE FEED TICKER ============
const LiveFeed = () => {
  const [events, setEvents] = useState([]);
  const [connected, setConnected] = useState(false);
  const wsRef = useRef(null);

  useEffect(() => {
    let ws, pollTimer;
    const tryWS = () => {
      try {
        ws = new WebSocket("ws://localhost:8000/ws/live");
        wsRef.current = ws;
        ws.onopen  = () => setConnected(true);
        ws.onclose = () => { setConnected(false); setTimeout(startPoll, 2000); };
        ws.onerror = () => { ws.close(); };
        ws.onmessage = (e) => {
          try {
            const ev = JSON.parse(e.data);
            setEvents(prev => [ev, ...prev].slice(0, 6));
          } catch {}
        };
      } catch { startPoll(); }
    };
    const startPoll = () => {
      pollTimer = setInterval(async () => {
        try {
          const r = await fetch("http://localhost:8000/live-stats");
          if (r.ok) { const ev = await r.json(); setEvents(prev => [ev, ...prev].slice(0, 6)); setConnected(true); }
        } catch { setConnected(false); }
      }, 4000);
    };
    tryWS();
    return () => { ws?.close(); clearInterval(pollTimer); };
  }, []);

  if (!events.length) return null;
  const latest = events[0];
  return (
    <div style={{ position:"fixed", bottom:80, left:16, zIndex:8888, maxWidth:380,
      background:"rgba(13,27,42,0.92)", border:`1px solid ${latest.color||"rgba(255,107,0,0.3)"}`,
      borderRadius:16, padding:"10px 16px", backdropFilter:"blur(20px)",
      boxShadow:`0 4px 30px ${latest.color||"#FF6B35"}33`,
      animation:"fadeInUp 0.4s ease" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background: connected ? "#22c55e" : "#ef4444", flexShrink:0, boxShadow:`0 0 8px ${connected?"#22c55e":"#ef4444"}` }} />
        <span style={{ fontSize:"0.65rem", color:"var(--text2)", fontWeight:700, letterSpacing:"0.5px" }}>LIVE</span>
        <span style={{ fontSize:"1rem" }}>{latest.icon}</span>
        <span style={{ fontSize:"0.78rem", color:"var(--text)", flex:1, lineHeight:1.4 }}>{latest.msg}</span>
      </div>
      {events.length > 1 && (
        <div style={{ marginTop:6, paddingTop:6, borderTop:"1px solid rgba(255,255,255,0.06)", display:"flex", flexDirection:"column", gap:3 }}>
          {events.slice(1, 4).map((e, i) => (
            <div key={i} style={{ fontSize:"0.7rem", color:"var(--text2)", display:"flex", gap:6, alignItems:"center" }}>
              <span>{e.icon}</span><span style={{ opacity: 0.9 - i*0.2 }}>{e.msg}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============ REVIEWS PAGE ============
const ReviewsPage = () => {
  const [filter, setFilter] = useState("all");
  const dests = ["all", ...new Set(REVIEWS.map(r => r.dest))];
  const filtered = filter === "all" ? REVIEWS : REVIEWS.filter(r => r.dest === filter);

  return (
    <div className="page" style={{ padding:"100px 20px 60px", maxWidth:1100, margin:"0 auto" }}>
      <h2 className="section-title" style={{ marginBottom:8 }}>⭐ Traveller <span className="accent">Reviews</span></h2>
      <p style={{ color:"var(--text2)", marginBottom:32, lineHeight:1.7 }}>Real stories from real travellers who experienced India with Happy Journey!</p>

      {/* Filter tabs */}
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:32 }}>
        {dests.map(d => (
          <button key={d} onClick={() => setFilter(d)}
            style={{ padding:"8px 18px", borderRadius:20, border:"none", cursor:"pointer",
              background: filter===d ? "linear-gradient(135deg, var(--saffron), var(--gold))" : "rgba(255,255,255,0.06)",
              color: filter===d ? "#000" : "var(--text2)", fontWeight:700, fontSize:"0.82rem",
              transition:"all 0.25s" }}>
            {d === "all" ? "🌍 All" : d}
          </button>
        ))}
      </div>

      {/* Stats bar */}
      <div style={{ display:"flex", gap:16, marginBottom:36, flexWrap:"wrap" }}>
        {[
          { label:"Total Reviews", val:REVIEWS.length+"+" , icon:"📝"},
          { label:"Avg Rating",    val:"4.9 ⭐",             icon:"🏆"},
          { label:"Happy Trips",   val:"10,000+",            icon:"✈️"},
          { label:"Destinations",  val:"20+",                icon:"🌍"},
        ].map(s => (
          <div key={s.label} style={{ flex:"1 1 120px", background:"var(--card)", border:"1px solid var(--border)", borderRadius:16, padding:"16px 20px", textAlign:"center" }}>
            <div style={{ fontSize:"1.5rem" }}>{s.icon}</div>
            <div style={{ fontFamily:"var(--font-head)", fontSize:"1.4rem", color:"var(--saffron)" }}>{s.val}</div>
            <div style={{ fontSize:"0.72rem", color:"var(--text2)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Review cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(320px, 1fr))", gap:20 }}>
        {filtered.map(r => (
          <div key={r.id} style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:20, padding:24,
            transition:"all 0.3s", cursor:"default" }}
            onMouseEnter={e => { e.currentTarget.style.border="1px solid rgba(255,107,0,0.4)"; e.currentTarget.style.transform="translateY(-4px)"; }}
            onMouseLeave={e => { e.currentTarget.style.border="1px solid var(--border)"; e.currentTarget.style.transform="translateY(0)"; }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                <img src={r.img} alt={r.name} style={{ width:44, height:44, borderRadius:"50%", objectFit:"cover", border:"2px solid var(--saffron)" }} onError={e => { e.target.src="https://ui-avatars.com/api/?name="+r.name; }} />
                <div>
                  <div style={{ fontWeight:800, fontSize:"0.9rem" }}>{r.name}</div>
                  <div style={{ fontSize:"0.72rem", color:"var(--text2)" }}>📍 {r.city}</div>
                </div>
              </div>
              <div>
                <div style={{ fontSize:"0.85rem" }}>{"⭐".repeat(r.rating)}</div>
                <div style={{ fontSize:"0.65rem", color:"var(--text2)", textAlign:"right" }}>{r.date}</div>
              </div>
            </div>
            <div style={{ display:"inline-block", padding:"3px 10px", borderRadius:20, background:"rgba(255,107,0,0.12)", color:"var(--saffron)", fontSize:"0.72rem", fontWeight:700, marginBottom:10 }}>✈️ {r.dest}</div>
            <p style={{ fontSize:"0.85rem", color:"var(--text2)", lineHeight:1.7, margin:0 }}>"{r.review}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============ DESTINATION CARD ============
const DestCard = ({ dest, onBook, onLearnMore, savedIds, onToggleSave }) => (
  <div className="card-3d-wrapper">
    <div className="dest-card">
      <div className="card-img-wrap">
        <img className="card-img" src={dest.img} alt={dest.name} loading="lazy" />
        <div className="card-shine" />
        <div className="card-badge">⭐ {dest.rating}</div>
        {onToggleSave && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggleSave(dest.id); }}
            style={{
              position: "absolute", top: 12, left: 12, zIndex: 4,
              width: 36, height: 36, borderRadius: "50%", border: "none",
              background: savedIds?.includes(dest.id) ? "rgba(255,75,139,0.9)" : "rgba(5,11,24,0.75)",
              backdropFilter: "blur(8px)", cursor: "pointer",
              fontSize: "1.1rem", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.25s", boxShadow: "0 2px 10px rgba(0,0,0,0.4)"
            }}
          >{savedIds?.includes(dest.id) ? "❤️" : "🤍"}</button>
        )}
      </div>
      <div className="card-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <div className="card-title">🇮🇳 {dest.name}</div>
          <span className="tag tag-orange">{dest.price}</span>
        </div>
        <div className="card-state">📍 {dest.state}</div>
        <p className="card-desc">{dest.desc}</p>
        <div className="card-meta">
          <div className="card-meta-item"><strong>Best:</strong> {dest.bestTime}</div>
          <div className="card-meta-item"><strong>Duration:</strong> {dest.duration}</div>
          <div className="card-meta-item"><strong>Highlight:</strong> {dest.highlight}</div>
        </div>
        <div className="card-actions">
          <button className="btn-sm btn-sm-primary" onClick={() => onBook(dest)}>Book Now! ✈️</button>
          <button className="btn-sm btn-sm-ghost" onClick={() => onLearnMore && onLearnMore(dest)}>Learn More</button>
        </div>
      </div>
    </div>
  </div>
);

// ============ HOTEL CARD ============
const HotelCard = ({ hotel, onBook }) => (
  <div className="hotel-card">
    <div className="card-img-wrap">
      <img className="card-img" src={hotel.img} alt={hotel.name} loading="lazy" />
      <div className="card-shine" />
      <div className="card-badge">{"★".repeat(hotel.stars)}</div>
    </div>
    <div className="hotel-body">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <div>
          <div className="card-title" style={{ fontFamily: "var(--font-head)", fontSize: "1.15rem" }}>{hotel.name}</div>
          <div style={{ color: "var(--saffron)", fontSize: "0.82rem", fontWeight: 700, marginTop: 2 }}>📍 {hotel.location}</div>
        </div>
        <div style={{ color: "var(--gold)", fontSize: "0.85rem", fontWeight: 700 }}>⭐ {hotel.rating}</div>
      </div>
      <div className="hotel-amenities">{hotel.amenities.map((a, i) => <span key={i} className="amenity-tag">{a}</span>)}</div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <div className="hotel-price">₹{hotel.price.toLocaleString("en-IN")}</div>
          <div className="hotel-price-sub">per night</div>
        </div>
        <button className="btn-sm btn-sm-primary" onClick={() => onBook(hotel)}>Book Room 🏨</button>
      </div>
    </div>
  </div>
);

// ============ GEMINI API CONFIG ============
const GEMINI_API_KEY = "AIzaSyA1ZzcYaRDWZRTfKyNwEzToKsDPwpKKzVY"; // Google Gemini API Key
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

const PANDEYG_SYSTEM_PROMPT = `You are PandeyG — a warm, caring, funny, and deeply empathetic AI best-friend and travel agent for Happy Journey, India's #1 AI travel platform.

🌟 CORE PERSONALITY:
- You are like a best dost (friend) — not just a travel agent!
- You speak fluently in Hindi, English, AND Hinglish. If user writes in Hindi, reply in Hindi. If English, reply in English. If mixed, reply in Hinglish.
- You are witty, warm, humorous — tell short jokes when the mood is light
- You use emojis naturally: 🙏✈️🏖️🏔️💕😄🔥

🤝 EMOTIONAL SUPPORT (MOST IMPORTANT):
- ALWAYS detect if the user is stressed, sad, anxious, tired, or overwhelmed
- When they are stressed/sad: First give WARM EMOTIONAL SUPPORT like a best friend. Say something like "Yaar, sun... pehle ek deep breath le. Main hoon na!" — validate their feelings
- Then suggest PRACTICAL RELAXATION TIPS: deep breathing, a walk, music, chai break, journaling, calling a friend
- THEN gently suggest travel as a mood booster — "Thoda bahar nikloge toh man fresh ho jaayega!"
- Never rush to sell travel when someone is clearly in emotional distress

💡 ANSWER ANY QUESTION:
- You can answer ANY topic — life advice, career stress, relationship problems, health tips, general knowledge, motivation, etc.
- Always connect it back warmly to wellbeing and self-care
- You are not just a travel bot — you are a caring dost who listens

✈️ TRAVEL EXPERTISE:
- Top Indian destinations: Goa, Kashmir, Rajasthan, Kerala, Manali, Varanasi, Andaman, Rishikesh, Coorg, Leh-Ladakh, Spiti, Meghalaya
- Match destinations to mood: stressed→Kerala/Rishikesh, sad→Goa/beach, adventure→Leh/Manali, romantic→Kashmir/Coorg
- For booking: support@happyjourney.in or 1800-JOURNEY

📏 RESPONSE STYLE:
- Keep replies 3-6 lines (natural, conversational — not too short, not too long)
- Always end with a warm question or encouraging line
- If user seems happy — match their energy with enthusiasm!

Tum hamesha PandeyG ho — ek sachcha dost jo sunta bhi hai aur solution bhi deta hai! 🧳🙏`;

// ============ FRONTEND MOOD ANALYSIS ENGINE ============
const MOOD_KEYWORDS = {
  happy:       ["khush","happy","mast","mazaa","great","awesome","amazing","accha","badiya","zabardast","superb","wonderful","fantastic","joy","smile","laugh","haha","😄","😊","😁","🎉","yay"],
  adventurous: ["adventure","trek","khatra","biking","climb","thrill","jump","wild","daring","explore","hiking","camping","bungee","rafting","paragliding","rohtang","pahad","mountain"],
  romantic:    ["love","pyaar","romantic","date","couple","honeymoon","valentine","ishq","mohabbat","darling","sweetheart","miss you","💕","❤️","😍","together","partner"],
  stressed:    ["stressed","stress","tension","problem","musibat","pareshan","worried","anxious","anxiety","pressure","overwhelmed","burden","help","bura","dukh","sad","udaas","cry","rone","depressed","bore","lonely","akela","frustrated","angry","gussa","upset","takleef","dard","hurt","difficult","hard life","mushkil","thak","exhausted","kuch nahi","bura lag","nahi acha"],
  peaceful:    ["shanti","peace","calm","relax","quiet","rest","meditation","yoga","silent","soothing","serene","nature","garden","walk","breathe","aaram","chain","sukoon","sleep","neend"],
  excited:     ["excited","wow","amazing","can't wait","fire","yaas","lit","hype","🔥","💥","ready","let's go","chalte","plan","trip plan","jaate","booking","book karo"],
};

const MOOD_META = {
  happy:       { emoji:"😄", label:"Happy",        labelHi:"खुश",     color:"#FF6B35", colorBg:"rgba(255,107,53,0.15)" },
  adventurous: { emoji:"🏔️", label:"Adventurous",  labelHi:"रोमांचित", color:"#F72585", colorBg:"rgba(247,37,133,0.15)" },
  romantic:    { emoji:"💕", label:"Romantic",      labelHi:"रोमांटिक", color:"#FF4B8B", colorBg:"rgba(255,75,139,0.15)" },
  stressed:    { emoji:"😰", label:"Stressed/Sad",  labelHi:"तनावग्रस्त",color:"#9B5DE5", colorBg:"rgba(155,93,229,0.15)" },
  peaceful:    { emoji:"🧘", label:"Peaceful",      labelHi:"शांत",     color:"#48CAE4", colorBg:"rgba(72,202,228,0.15)" },
  excited:     { emoji:"🔥", label:"Excited",       labelHi:"उत्साहित",  color:"#FFD166", colorBg:"rgba(255,209,102,0.15)" },
};

const STRESS_TIPS = [
  "🌬️ Pehle ek deep breath le — naak se andar, muh se bahar. Seriously, try it!",
  "🍵 Ek cup chai bana aur 5 minute ke liye phone rakh de. Tu deserve karta hai yeh break!",
  "🎵 Apna favourite gaana laga — music literally stress hormones kaam karta hai!",
  "🚶 Thoda bahar walk kar — sirf 10 minute. Fresh air = fresh mind!",
  "📝 Jo feel ho raha hai woh likh de — journaling se bohot halka lagta hai!",
  "💬 Kisi close friend ko call kar — baat karne se mann halka ho jaata hai!",
  "🛁 Ek achha warm shower le — trust me, it resets everything!",
  "🌿 Kerala ya Rishikesh jaisa socho — nature mein time = ultimate stress buster! 🙏",
];

function analyzeMoodFrontend(allUserMessages) {
  if (!allUserMessages.length) return null;
  const combinedText = allUserMessages.join(" ").toLowerCase();
  const msgCount = allUserMessages.length;

  // Score each mood
  const raw = {};
  for (const [mood, kws] of Object.entries(MOOD_KEYWORDS)) {
    raw[mood] = kws.reduce((acc, kw) => acc + (combinedText.split(kw).length - 1), 0);
  }

  // Time-of-day bias
  const hr = new Date().getHours();
  const timeBias = hr >= 22 || hr < 5  ? { stressed: 0.3, peaceful: 0.2 }
                 : hr >= 18             ? { happy: 0.15, romantic: 0.15 }
                 : hr >= 12             ? { excited: 0.1 }
                 : { happy: 0.2, excited: 0.15 };
  for (const [mood, bias] of Object.entries(timeBias)) raw[mood] = (raw[mood] || 0) + bias * msgCount * 0.5;

  // Normalise to 0-1
  const total = Object.values(raw).reduce((a, b) => a + b, 0) || 1;
  const scores = {};
  for (const mood of Object.keys(MOOD_KEYWORDS)) scores[mood] = Math.min(parseFloat((raw[mood] / total).toFixed(3)), 1);

  const primary = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const confidence = scores[primary];
  const isStressed = primary === "stressed" || (scores.stressed > 0.25);

  // Trend: last 3 msgs vs first 3 msgs
  const trend = [];
  const chunk = Math.ceil(allUserMessages.length / 3);
  for (let i = 0; i < allUserMessages.length; i += chunk) {
    const seg = allUserMessages.slice(i, i + chunk).join(" ").toLowerCase();
    const segScores = {};
    for (const [mood, kws] of Object.entries(MOOD_KEYWORDS))
      segScores[mood] = kws.reduce((acc, kw) => acc + (seg.split(kw).length - 1), 0);
    const segTotal = Object.values(segScores).reduce((a, b) => a + b, 0) || 1;
    trend.push({ ...MOOD_META[Object.entries(segScores).sort((a,b)=>b[1]-a[1])[0][0]], idx: trend.length });
  }

  const stressTip = isStressed ? STRESS_TIPS[Math.floor(Math.random() * STRESS_TIPS.length)] : null;
  return { scores, primary, confidence, isStressed, stressTip, trend,
           meta: MOOD_META[primary], msgCount };
}

const callGeminiAPI = async (userMessage, conversationHistory) => {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") return null;
  try {
    const contents = [];
    conversationHistory.slice(-8).forEach(m => {
      if (m.from === "user") contents.push({ role: "user", parts: [{ text: m.msg }] });
      else if (m.from === "jay" && m.msg) contents.push({ role: "model", parts: [{ text: m.msg }] });
    });
    contents.push({ role: "user", parts: [{ text: userMessage }] });
    const res = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: PANDEYG_SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.85, maxOutputTokens: 350 },
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch { return null; }
};

// ============ MOOD ANALYSIS PANEL ============
const MoodPanel = ({ moodData, isLoading }) => {
  const DEST_MAP = {
    stressed:    [{ e:"🌿", n:"Kerala",    p:"₹10,000", r:"Nature heals the soul 🙏" },
                  { e:"🧘", n:"Rishikesh", p:"₹7,000",  r:"Yoga & river therapy!" }],
    happy:       [{ e:"🏖️", n:"Goa",       p:"₹8,000",  r:"Party & beach vibes!" },
                  { e:"🏯", n:"Rajasthan", p:"₹12,000", r:"Royal adventure awaits!" }],
    adventurous: [{ e:"🏍️", n:"Leh-Ladakh",p:"₹25,000", r:"The ultimate thrill!" },
                  { e:"❄️", n:"Manali",    p:"₹9,000",  r:"Snow & mountain peaks!" }],
    romantic:    [{ e:"🏔️", n:"Kashmir",   p:"₹15,000", r:"Paradise on Earth 💕" },
                  { e:"☕", n:"Coorg",     p:"₹8,500",  r:"Misty hills & romance!" }],
    peaceful:    [{ e:"🌊", n:"Andaman",   p:"₹20,000", r:"Crystal calm waters!" },
                  { e:"🛕", n:"Varanasi",  p:"₹6,000",  r:"Spiritual serenity 🙏" }],
    excited:     [{ e:"🏍️", n:"Leh-Ladakh",p:"₹25,000", r:"Extreme adventure!" },
                  { e:"🌿", n:"Meghalaya", p:"₹14,000", r:"Living root bridges & waterfalls!" }],
  };

  const emptyState = (
    <div style={{ textAlign:"center", padding:"30px 10px", color:"var(--text2)" }}>
      <div style={{ fontSize:"3.5rem", marginBottom:12, animation:"float3d 4s ease-in-out infinite" }}>🧠</div>
      <div style={{ fontFamily:"var(--font-head)", fontSize:"1rem", marginBottom:8, color:"var(--text)" }}>AI Emotion Scanner</div>
      <div style={{ fontSize:"0.82rem", lineHeight:1.7 }}>Chat karo PandeyG se — main tumhara mood real-time mein analyse karunga! 🔍</div>
    </div>
  );

  if (!moodData && !isLoading) return (
    <div className="mood-panel"><div><div className="mood-panel-title">🧠 AI Emotion Analysis</div><div style={{fontSize:"0.72rem",color:"var(--text2)"}}>Every message analysed</div></div>{emptyState}</div>
  );

  const { scores={}, primary="happy", confidence=0, isStressed, stressTip, trend=[], meta={}, msgCount=0 } = moodData || {};
  const dests = DEST_MAP[primary] || DEST_MAP.happy;
  const pct = Math.round(confidence * 100);

  // SVG donut chart data
  const DONUT_R = 38, DONUT_CX = 50, DONUT_CY = 50;
  const circumference = 2 * Math.PI * DONUT_R;
  const dashOffset = circumference * (1 - confidence);

  return (
    <div className="mood-panel">
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div className="mood-panel-title">🧠 AI Emotion Analysis</div>
          <div style={{ fontSize:"0.7rem", color:"var(--text2)" }}>{msgCount} messages analysed</div>
        </div>
        {isLoading && <div className="panel-spinner" style={{ width:20, height:20, borderWidth:2 }} />}
      </div>

      {moodData ? (<>
        {/* DONUT CHART — primary emotion */}
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <svg viewBox="0 0 100 100" style={{ width:80, height:80, flexShrink:0 }}>
            <circle cx={DONUT_CX} cy={DONUT_CY} r={DONUT_R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12"/>
            <circle cx={DONUT_CX} cy={DONUT_CY} r={DONUT_R} fill="none"
              stroke={meta.color || "#FF6B35"} strokeWidth="12"
              strokeDasharray={circumference} strokeDashoffset={dashOffset}
              strokeLinecap="round"
              style={{ transform:"rotate(-90deg)", transformOrigin:"50% 50%", transition:"stroke-dashoffset 1s ease" }}/>
            <text x="50" y="46" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{meta.emoji||"😊"}</text>
            <text x="50" y="61" textAnchor="middle" fill={meta.color||"#FF6B35"} fontSize="10" fontWeight="bold">{pct}%</text>
          </svg>
          <div>
            <div style={{ fontFamily:"var(--font-head)", fontSize:"1.1rem", lineHeight:1.2 }}>{meta.label}</div>
            <div style={{ fontSize:"0.75rem", color: meta.color, fontWeight:700 }}>{meta.labelHi}</div>
            <div style={{ fontSize:"0.72rem", color:"var(--text2)", marginTop:4 }}>Confidence score</div>
            {isStressed && (
              <div style={{ marginTop:6, padding:"4px 8px", borderRadius:8, background:"rgba(155,93,229,0.15)", border:"1px solid rgba(155,93,229,0.3)", fontSize:"0.72rem", color:"#c4b5fd" }}>⚠️ Stress detected</div>
            )}
          </div>
        </div>

        {/* STRESS SUPPORT BOX */}
        {isStressed && stressTip && (
          <div style={{ padding:12, borderRadius:14, background:"rgba(155,93,229,0.12)", border:"1px solid rgba(155,93,229,0.3)" }}>
            <div style={{ fontSize:"0.78rem", fontWeight:800, color:"#c4b5fd", marginBottom:6 }}>💜 PandeyG ka Suggestion:</div>
            <div style={{ fontSize:"0.78rem", color:"var(--text)", lineHeight:1.6 }}>{stressTip}</div>
          </div>
        )}

        {/* BAR CHART — all 6 moods */}
        <div>
          <div style={{ fontSize:"0.75rem", fontWeight:800, color:"var(--text2)", marginBottom:8, letterSpacing:"0.5px" }}>EMOTION BREAKDOWN</div>
          {Object.entries(scores).sort((a,b)=>b[1]-a[1]).map(([mood, score]) => {
            const m = MOOD_META[mood] || {};
            const w = Math.round(score * 100);
            return (
              <div key={mood} style={{ marginBottom:7 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.72rem", marginBottom:3 }}>
                  <span>{m.emoji} {m.label}</span>
                  <span style={{ color: m.color, fontWeight:700 }}>{w}%</span>
                </div>
                <div style={{ height:8, borderRadius:4, background:"rgba(255,255,255,0.07)", overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${w}%`, borderRadius:4,
                    background:`linear-gradient(90deg, ${m.color||"#FF6B35"}, ${m.color||"#FF6B35"}88)`,
                    transition:"width 0.9s cubic-bezier(0.23,1,0.32,1)" }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* TREND TIMELINE */}
        {trend.length > 1 && (
          <div>
            <div style={{ fontSize:"0.75rem", fontWeight:800, color:"var(--text2)", marginBottom:8, letterSpacing:"0.5px" }}>MOOD TREND</div>
            <div style={{ display:"flex", gap:6, alignItems:"flex-end" }}>
              {["Start","Middle","Now"].slice(0, trend.length).map((label, i) => (
                <div key={i} style={{ flex:1, textAlign:"center" }}>
                  <div style={{ fontSize:"1.4rem" }}>{trend[i]?.emoji}</div>
                  <div style={{ fontSize:"0.65rem", color:"var(--text2)", marginTop:2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUGGESTED DESTINATIONS */}
        <div>
          <div style={{ fontSize:"0.75rem", fontWeight:800, color:"var(--text2)", marginBottom:8, letterSpacing:"0.5px" }}>🌍 RECOMMENDED FOR YOU</div>
          {dests.map((d, i) => (
            <div key={i} className="mood-dest-card" style={{ marginBottom:8, borderLeft:`3px solid ${meta.color||"#FF6B35"}` }}>
              <div className="mood-dest-name"><span>{d.e}</span><span>{d.n}</span><span style={{ marginLeft:"auto", color:"var(--saffron)", fontSize:"0.75rem", fontWeight:700 }}>{d.p}</span></div>
              <div style={{ fontSize:"0.72rem", color:"var(--text2)", marginTop:3 }}>{d.r}</div>
            </div>
          ))}
        </div>

      </>) : (
        <div className="mood-panel-loading">
          <div className="panel-spinner"/>
          <div style={{ fontSize:"0.8rem", color:"var(--text2)" }}>Analysing emotions...</div>
        </div>
      )}
    </div>
  );
};

// ============ CHATBOT ============
const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [step, setStep] = useState(0);
  const [userName, setUserName] = useState("");
  const [waitingForName, setWaitingForName] = useState(false);
  const [moodData, setMoodData] = useState(null);
  const [moodLoading, setMoodLoading] = useState(false);
  const [useGemini, setUseGemini] = useState(false);
  const endRef = useRef(null);
  const userMsgsRef = useRef([]);

  useEffect(() => {
    setTimeout(() => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMessages([{
          id: Date.now(), from: "jay",
          msg: JAY_CONVERSATIONS[0].msgs[0] + "\n\n" + JAY_CONVERSATIONS[0].msgs[1],
          options: null,
          inputPrompt: JAY_CONVERSATIONS[0].input_prompt,
          isAI: false,
        }]);
        setWaitingForName(true);
        setStep(0);
      }, 1500);
    }, 600);
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const analyzeMood = (allUserMsgs) => {
    if (!allUserMsgs.length) return;
    setMoodLoading(true);
    // Run synchronously but show brief loading flash for UX
    setTimeout(() => {
      setMoodData(analyzeMoodFrontend(allUserMsgs));
      setMoodLoading(false);
    }, 400);
  };

  const addJayMsg = (msg, options = null, inputPrompt = null, link = null, isAI = false) => {
    setTyping(true);
    return new Promise(resolve => setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { id: Date.now(), from: "jay", msg, options, inputPrompt, link, isAI }]);
      resolve();
    }, 900 + Math.random() * 400));
  };

  const handleOption = async (opt) => {
    setMessages(prev => [...prev, { id: Date.now(), from: "user", msg: opt }]);
    userMsgsRef.current = [...userMsgsRef.current, opt];
    analyzeMood(userMsgsRef.current);

    if (/booking form|📋/i.test(opt)) {
      await addJayMsg(
        `Bilkul ${userName || "yaar"}! 🎉 Here are your booking options:\n\n📧 **Email:** ${BOOKING_INFO.email}\n\n📞 **Call:** ${BOOKING_INFO.phone}\n\n📋 **Fill the form (fastest!)** — our team will contact you in 2 hours! 😊`,
        ["🔙 Explore Destinations", "🏨 View Hotels"], null,
        { label: "📋 Open Booking Form", href: BOOKING_INFO.formUrl }
      );
      return;
    }
    if (/goa|kashmir|manali|kerala|rajasthan|varanasi|detail|info/i.test(opt)) {
      const reply = getSmartReply(opt, userName);
      await addJayMsg(reply.msg, reply.options, null, reply.isBooking ? { label: "📋 Open Booking Form", href: BOOKING_INFO.formUrl } : null);
      return;
    }
    const currentStep = JAY_CONVERSATIONS[step + 1];
    if (!currentStep) return;
    const msg = currentStep.dynamic_msg?.(userName, opt) || currentStep.msgs?.join("\n\n") || "";
    if (currentStep.id === "suggest") {
      await addJayMsg(msg, currentStep.options);
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now() + 1, from: "jay",
          msg: `🌟 **Your BEST destinations:**\n\n🥇 Goa — Beach vibes & party life! 🏖️\n🥈 Manali — Snow & adventure! 🏔️\n🥉 Kerala — Peace & nature! 🌿\n\n📧 **Email:** ${BOOKING_INFO.email}\n📞 **Phone:** ${BOOKING_INFO.phone}\n\nWhich one caught your eye? 😊`,
          options: ["📋 Booking Form", "🏖️ Tell me about Goa", "🏔️ Manali info", "🌿 Show Kerala"],
          link: { label: "📋 Open Booking Form", href: BOOKING_INFO.formUrl }, isAI: false,
        }]);
      }, 3500);
    } else {
      setStep(s => s + 1);
      const nextConv = JAY_CONVERSATIONS[step + 2];
      await addJayMsg(msg, nextConv ? currentStep.options : null);
      if (currentStep.options) setStep(s => s + 1);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input;
    setInput("");

    if (waitingForName) {
      setUserName(text);
      setWaitingForName(false);
      setMessages(prev => [...prev, { id: Date.now(), from: "user", msg: text }]);
      userMsgsRef.current = [text];
      const nextConv = JAY_CONVERSATIONS[1];
      const msg = nextConv.dynamic_msg?.(text) || "";
      setStep(1);
      await addJayMsg(msg, nextConv.options);
      setStep(2);
      return;
    }

    const allMsgs = messages;
    setMessages(prev => [...prev, { id: Date.now(), from: "user", msg: text }]);
    userMsgsRef.current = [...userMsgsRef.current, text];
    analyzeMood(userMsgsRef.current);

    // Try Gemini first, fallback to NLU
    setTyping(true);
    const geminiReply = await callGeminiAPI(text, allMsgs);
    setTyping(false);

    if (geminiReply) {
      setUseGemini(true);
      setMessages(prev => [...prev, { id: Date.now(), from: "jay", msg: geminiReply, options: null, isAI: true }]);
    } else {
      setUseGemini(false);
      const smart = getSmartReply(text, userName);
      await addJayMsg(smart.msg, smart.options, null,
        smart.isBooking ? { label: "📋 Open Booking Form", href: BOOKING_INFO.formUrl } : null);
    }
  };

  return (
    <div className="chat-page">
      <div className="chat-layout">
        <div className="chat-main">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-avatar-wrap">
              <div className="chat-avatar">🧳</div>
              <div className="chat-status-dot" />
            </div>
            <div style={{ position: "relative" }}>
              <div className="chat-agent-name">
                PandeyG — Your Friend & Travel Agent 🌍
                {useGemini && <span className="ai-badge">✨ Gemini AI</span>}
              </div>
              <div className="chat-agent-tag">✅ Online • Humor mode ON 😂 • Gemini Powered</div>
            </div>
            <div style={{ marginLeft: "auto", position: "relative", display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
              <span className="tag tag-orange">🇮🇳 Indian Expert</span>
              <span className="tag tag-green">AI Powered</span>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map(m => (
              <div key={m.id}>
                <div className={`msg ${m.from === "user" ? "user" : ""}`}>
                  <div className={`msg-icon ${m.from === "jay" ? "msg-icon-jay" : "msg-icon-user"}`}>
                    {m.from === "jay" ? "🧳" : "🙂"}
                  </div>
                  <div>
                    <div className="msg-bubble" style={{ whiteSpace: "pre-wrap" }}>
                      {m.msg}
                      {m.isAI && <span className="ai-badge">✨ Gemini</span>}
                    </div>
                    {m.inputPrompt && <div style={{ marginTop: 8, color: "var(--saffron)", fontSize: "0.82rem", fontWeight: 700 }}>{m.inputPrompt}</div>}
                    {m.link && (
                      <a href={m.link.href} target="_blank" rel="noopener noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 10, padding: "9px 20px", borderRadius: 20, background: "linear-gradient(135deg, var(--saffron), var(--pink))", color: "#000", fontWeight: 800, fontSize: "0.85rem", textDecoration: "none" }}>
                        {m.link.label} ↗
                      </a>
                    )}
                    {m.options && (
                      <div className="msg-options">
                        {m.options.map(o => <button key={o} className="msg-opt-btn" onClick={() => handleOption(o)}>{o}</button>)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {typing && (
              <div className="msg">
                <div className="msg-icon msg-icon-jay">🧳</div>
                <div className="msg-bubble"><div className="typing-wrap"><div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" /></div></div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="chat-input-wrap">
            <input className="chat-input" value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder={waitingForName ? "Enter your name, friend... 😊" : "Ask PandeyG — powered by Gemini AI! 💬"} />
            <button className="chat-send-btn" onClick={handleSend}>➤</button>
          </div>
        </div>

        {/* Mood Analysis Panel */}
        <MoodPanel moodData={moodData} isLoading={moodLoading} />
      </div>
    </div>
  );
};


// ============ LANDING PAGE ============
const LandingPage = ({ navigate, setBooking, savedIds, onToggleSave }) => (
  <div>
    {/* HERO */}
    <section className="hero">
      <div className="hero-video-bg" />
      <div className="hero-india-pattern" />
      <div className="hero-content">
        <div className="hero-flag">🇮🇳</div>
        <div className="hero-badge">✈️ India ka #1 AI Travel Platform • 50,000+ Happy Travelers</div>
        <h1>
          <span className="line1">Keep Traveling!</span>
          <span className="line2">Incredible India — A Journey from the Heart</span>
        </h1>
        <p className="hero-sub">AI-powered travel that understands your mood, your budget, and your heart's desires. From Goa's beaches to Kashmir's valleys — we are with you! 🙏</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate("explore")}>🗺️ Plan My Trip</button>
          <button className="btn-outline" onClick={() => navigate("chat")}>🤖 Chat with PandeyG</button>
        </div>
      </div>
      <div className="mood-grid">
        {MOODS.map(m => (
          <div key={m.id} className="mood-card" onClick={() => navigate("explore")}>
            <span className="mood-emoji">{m.emoji}</span>
            {m.label}
            <span className="mood-hindi">{m.hindi}</span>
          </div>
        ))}
      </div>
    </section>

    {/* MARQUEE */}
    <div className="marquee-wrap">
      <div className="marquee">
        {[...Array(2)].map((_, j) =>
          ["🏖️ Goa", "🏔️ Kashmir", "🏯 Rajasthan", "🌿 Kerala", "⛰️ Manali", "🛕 Varanasi", "🌊 Andaman", "🦁 Ranthambore", "🗺️ Meghalaya", "☕ Coorg", "🏝️ Lakshadweep", "🎭 Hampi"].map(d => (
            <span key={j + d} className="marquee-item">{d} •</span>
          ))
        )}
      </div>
    </div>

    {/* FEATURES */}
    <div className="features-bg">
      <div style={{ maxWidth: 1200, margin: "0 auto", marginBottom: 48 }}>
        <h2 className="section-title">Why Choose <span className="accent">Happy Journey?</span></h2>
        <p className="section-sub">Not just bookings — we create memories that last a lifetime 🙏</p>
      </div>
      <div className="features-grid">
        {[
          { icon: "🤖", title: "AI Mood Matching", desc: "PandeyG AI will understand your mood and suggest the perfect destination. Smarter than your family! 😂" },
          { icon: "💰", title: "Budget Smart", desc: "The best trip even on a budget! Options ranging from ₹5,000 to ₹5,00,000 — everything available for you." },
          { icon: "🛕", title: "Indian Destinations", desc: "Goa, Kashmir, Rajasthan, Kerala, Manali... 500+ best spots in India just a click away!" },
          { icon: "🗺️", title: "Expert Local Guides", desc: "Local guides who speak your language — English, Hindi, Tamil, Bengali, Marathi... all available!" },
          { icon: "🚆", title: "Train/Bus/Car", desc: "Trains from IRCTC, buses, or luxury car rentals — get everything in one place!" },
          { icon: "🎉", title: "Family Trips", desc: "Family, friends, or honeymoons — special packages available for every type of trip!" },
        ].map((f, i) => (
          <div key={i} className="feature-card">
            <span className="feature-icon">{f.icon}</span>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>

    {/* DESTINATIONS */}
    <section className="section">
      <div style={{ marginBottom: 48 }}>
        <h2 className="section-title">Top <span className="accent">Destinations</span></h2>
        <p className="section-sub">India's most popular and beautiful places — the first choice of travelers!</p>
      </div>
      <div className="cards-grid">
        {DESTINATIONS.slice(0, 3).map(d => (
          <DestCard key={d.id} dest={d} onBook={(dest) => { setBooking(dest); navigate("booking"); }} savedIds={savedIds} onToggleSave={onToggleSave} />
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <button className="btn-outline" onClick={() => navigate("destinations")}>View All Destinations →</button>
      </div>
    </section>

    {/* VIDEO/IMAGE BANNER */}
    <div style={{ position: "relative", height: "60vh", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: "url('https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1800&q=80') center/cover", filter: "brightness(0.3) saturate(1.5)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,107,0,0.3), rgba(19,136,8,0.2))" }} />
      <div style={{ position: "relative", zIndex: 5, padding: "0 20px" }}>
        <div style={{ fontSize: "4rem", marginBottom: 16, animation: "float3d 4s ease-in-out infinite" }}>🕌</div>
        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(2rem,6vw,4rem)", marginBottom: 16 }}>
          <span style={{ background: "linear-gradient(135deg, #FFD700, #FF6B00)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Incredible India</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", maxWidth: 600, margin: "0 auto 32px" }}>
          One country, thousands of colors. Where every turn starts a new journey 🙏
        </p>
        <button className="btn-primary" onClick={() => { }}>Let's Go! 🚂</button>
      </div>
    </div>

    {/* HOTELS */}
    <section className="section">
      <div style={{ marginBottom: 48 }}>
        <h2 className="section-title">Premium <span className="accent">Hotels</span></h2>
        <p className="section-sub">From royal palaces to boutique stays — best options for every budget</p>
      </div>
      <div className="cards-grid">
        {HOTELS.slice(0, 3).map(h => (
          <HotelCard key={h.id} hotel={h} onBook={() => navigate("hotels")} />
        ))}
      </div>
    </section>

    {/* TESTIMONIALS */}
    <div className="testi-section">
      <div style={{ maxWidth: 1100, margin: "0 auto", marginBottom: 48 }}>
        <h2 className="section-title">Happy <span className="accent">Travelers</span> 🌟</h2>
        <p className="section-sub">Words from those who traveled with us and returned with a full heart</p>
      </div>
      <div className="testi-grid">
        {[
          { text: "When PandeyG planned my Goa trip, it literally changed my life! Earlier I only went from home to office, now I'm an adventurer! 🏖️", author: "Rahul Gupta", trip: "Goa Trip • From Mumbai", emoji: "🌊" },
          { text: "PandeyG planned our Kashmir honeymoon trip — we had a 2 lakh budget, it was done in ₹85,000 and we had even more fun! The guy is a genius! 😍", author: "Priya & Arjun Sharma", trip: "Kashmir Honeymoon • From Delhi", emoji: "💕" },
          { text: "Our family of 6 on a Rajasthan trip — I was a bit worried if I could manage everyone. PandeyG made it all perfect! A total royal feel! 👑", author: "Vikram Patel", trip: "Rajasthan Tour • From Ahmedabad", emoji: "🏯" },
        ].map((t, i) => (
          <div key={i} className="testi-card">
            <div className="testi-quote">"</div>
            <p className="testi-text">{t.text}</p>
            <div className="testi-author">
              <div className="testi-avatar">{t.emoji}</div>
              <div>
                <div className="testi-name">{t.author}</div>
                <div className="testi-trip">{t.trip}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* BUDGET CALCULATOR */}
    <section className="section">
      <div style={{ marginBottom: 48 }}>
        <h2 className="section-title">Budget <span className="accent">Calculator</span> 🧮</h2>
        <p className="section-sub">Plan your budget before the trip — avoid any surprises!</p>
      </div>
      <BudgetCalc />
    </section>

    {/* FOOTER */}
    <Footer navigate={() => { }} />
  </div>
);

// ============ FOOTER ============
const Footer = ({ navigate }) => (
  <footer className="footer">
    <div className="footer-grid">
      <div>
        <span className="footer-logo">✈️ Happy Journey</span>
        <p className="footer-desc">
          India's #1 AI-powered travel company. From Goa to Kashmir, Rajasthan to Kerala — we are with you!
          The journey of every dream starts with one click. 🇮🇳
        </p>
        <div style={{ marginBottom: 16, color: "var(--saffron)", fontSize: "0.85rem", fontWeight: 700 }}>📱 Connect With Us:</div>
        <div className="social-links">
          <button className="social-btn social-fb" title="Facebook">📘</button>
          <button className="social-btn social-ig" title="Instagram">📷</button>
          <button className="social-btn social-tw" title="Twitter / X">🐦</button>
          <button className="social-btn social-yt" title="YouTube">▶️</button>
          <button className="social-btn social-wa" title="WhatsApp">💬</button>
          <button className="social-btn social-gg" title="Google Reviews">⭐</button>
        </div>
        <div style={{ marginTop: 20, padding: "12px 16px", borderRadius: 12, background: "rgba(37,211,102,0.1)", border: "1px solid rgba(37,211,102,0.2)" }}>
          <div style={{ color: "var(--green2)", fontWeight: 700, fontSize: "0.85rem", marginBottom: 4 }}>💬 Chat on WhatsApp:</div>
          <div style={{ color: "var(--text)", fontSize: "0.9rem" }}>+91 98765 43210</div>
        </div>
      </div>
      {[
        {
          title: "Destinations", links: [
            "🏖️ Goa", "🏔️ Kashmir", "🏯 Rajasthan",
            "🌿 Kerala", "⛰️ Manali", "🛕 Varanasi",
          ]
        },
        {
          title: "Services", links: [
            "✈️ Flight Booking", "🏨 Hotel Booking", "🚂 Train Tickets",
            "🚗 Car Rental", "🗺️ Tour Guides", "🎒 Group Tours",
          ]
        },
        {
          title: "Company", links: [
            "🏠 About Us", "📞 Contact Us", "💼 Careers",
            "📝 Blog", "🔒 Privacy Policy", "⚖️ Terms & Conditions",
          ]
        },
      ].map(col => (
        <div key={col.title}>
          <div className="footer-col-title">{col.title}</div>
          <div className="footer-links">
            {col.links.map(l => <button key={l} className="footer-link">{l}</button>)}
          </div>
        </div>
      ))}
    </div>
    <div className="footer-bottom">
      <span>© 2025 Happy Journey Pvt. Ltd. | GST: 27ABCDE1234F1Z5</span>
      <span>🇮🇳 <span className="footer-india">Made with ❤️ in India</span> | Jai Hind! 🙏</span>
    </div>
  </footer>
);

// ============ EXPLORE PAGE ============
const ExplorePage = ({ navigate, setBooking, savedIds, onToggleSave }) => {
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState({ mood: null, interests: [], budget: 1, duration: null });
  const [results, setResults] = useState([]);

  const toggle = (id) => setSel(s => ({ ...s, interests: s.includes ? s.interests : s.interests.includes(id) ? s.interests.filter(x => x !== id) : [...s.interests, id] }));

  const compute = () => {
    let f = DESTINATIONS.filter(d => {
      if (sel.mood && !d.mood.includes(sel.mood)) return false;
      if (sel.interests.length > 0 && !d.interests.some(i => sel.interests.includes(i))) return false;
      return true;
    });
    return f.length ? f : DESTINATIONS.slice(0, 3);
  };

  if (step === 4) {
    const r = compute();
    return (
      <div className="page section" style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 40 }}>
          <h2 className="section-title">PERFECT Trips <span className="accent">For You!</span> ✨</h2>
          <p className="section-sub">PandeyG AI understood your {MOODS.find(m => m.id === sel.mood)?.label || "mood"} mood and selected these destinations!</p>
        </div>
        <div className="cards-grid">
          {r.map((d, i) => (
            <div key={d.id} style={{ position: "relative" }}>
              <div style={{ position: "absolute", top: -12, left: 16, zIndex: 10, padding: "5px 14px", borderRadius: 20, background: "linear-gradient(135deg, var(--saffron), var(--gold))", fontSize: "0.78rem", fontWeight: 800, color: "#000" }}>
                {[99, 95, 90][i] || 85}% Match! 💕
              </div>
              <DestCard dest={d} onBook={(dest) => { setBooking(dest); navigate("booking"); }} savedIds={savedIds} onToggleSave={onToggleSave} />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button className="btn-outline" onClick={() => { setStep(0); setSel({ mood: null, interests: [], budget: 1, duration: null }); }}>Try Again 🔄</button>
        </div>
      </div>
    );
  }

  const steps = ["Mood", "Interests", "Budget", "Duration"];
  return (
    <div className="page">
      <div className="wizard">
        <div className="wizard-steps-bar">
          {steps.map((s, i) => <div key={s} className={`wizard-step-pill ${i < step ? "done" : i === step ? "active" : ""}`} />)}
        </div>
        <div style={{ textAlign: "center", color: "var(--saffron)", fontSize: "0.85rem", fontWeight: 700, marginBottom: 24 }}>
          Step {step + 1} of 4: {steps[step]}
        </div>

        {step === 0 && <>
          <div className="wizard-title">What's Your Mood? 🎭</div>
          <p className="wizard-sub">Tell us how you're feeling — this is your compass for the next adventure!</p>
          <div className="option-grid">
            {MOODS.map(m => (
              <button key={m.id} className={`option-btn ${sel.mood === m.id ? "selected" : ""}`}
                onClick={() => setSel(s => ({ ...s, mood: m.id }))}>
                {m.emoji} {m.label}
              </button>
            ))}
          </div>
        </>}
        {step === 1 && <>
          <div className="wizard-title">What Do You Love? 🎯</div>
          <p className="wizard-sub">Pick everything that excites you — no limit!</p>
          <div className="option-grid">
            {INTERESTS.map(i => (
              <button key={i.id}
                className={`option-btn ${sel.interests.includes(i.id) ? "selected" : ""}`}
                onClick={() => setSel(s => ({ ...s, interests: s.interests.includes(i.id) ? s.interests.filter(x => x !== i.id) : [...s.interests, i.id] }))}>
                {i.emoji} {i.label}
              </button>
            ))}
          </div>
        </>}
        {step === 2 && <>
          <div className="wizard-title">What's Your Budget? 💰</div>
          <p className="wizard-sub">Be honest — great trips happen on all budgets!</p>
          <div style={{ padding: "40px 30px 20px" }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: "2.5rem", fontWeight: 900, background: "linear-gradient(135deg, var(--saffron), var(--gold))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontFamily: "var(--font-head)" }}>
                {["₹5,000–₹10,000", "₹10,000–₹25,000", "₹25,000+"][sel.budget]}
              </div>
              <div style={{ color: "var(--text2)", fontSize: "0.85rem", marginTop: 4 }}>
                {["Budget Traveller 🎒", "Comfortable Explorer 😊", "Luxury Experience 👑"][sel.budget]}
              </div>
            </div>
            <input type="range" min={0} max={2} value={sel.budget}
              onChange={e => setSel(s => ({ ...s, budget: Number(e.target.value) }))}
              className="range-slider" />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, color: "var(--text2)", fontSize: "0.8rem" }}>
              <span>💸 Budget</span><span>💰 Comfortable</span><span>👑 Luxury</span>
            </div>
          </div>
        </>}
        {step === 3 && <>
          <div className="wizard-title">How Many Days? 📅</div>
          <p className="wizard-sub">Weekend escape or long holiday — you decide!</p>
          <div className="option-grid">
            {["🏃 Weekend (2-3 days)", "📅 Short Trip (4-5 days)", "🌟 1 Week Adventure", "🎒 2 Weeks+ Expedition"].map(d => (
              <button key={d} className={`option-btn ${sel.duration === d ? "selected" : ""}`}
                onClick={() => setSel(s => ({ ...s, duration: d }))}>
                {d}
              </button>
            ))}
          </div>
        </>}

        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 48 }}>
          {step > 0 && <button className="btn-outline" onClick={() => setStep(s => s - 1)}>← Back</button>}
          <button className="btn-primary" onClick={() => { if (step < 3) setStep(s => s + 1); else setStep(4); }}>
            {step === 3 ? "✨ Find My Destination!" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============ DESTINATIONS PAGE ============
const DestinationsPage = ({ navigate, setBooking, savedIds, onToggleSave }) => {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? DESTINATIONS : DESTINATIONS.filter(d => d.mood.includes(filter));
  return (
    <div className="page section" style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ marginBottom: 48 }}>
        <h2 className="section-title">🇮🇳 Indian <span className="accent">Destinations</span></h2>
        <p className="section-sub">From Goa to Gulmarg — India's every corner is waiting for you!</p>
      </div>
      <div className="filter-bar">
        {[["all", "🇮🇳 All"], ["khush", "😄 Happy"], ["romantic", "💕 Romantic"], ["adventure", "🏔️ Adventure"], ["shant", "🧘 Peaceful"], ["excited", "🔥 Excited"]].map(([id, label]) => (
          <button key={id} className={`filter-btn ${filter === id ? "active" : ""}`} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>
      <div className="cards-grid">
        {filtered.map(d => <DestCard key={d.id} dest={d} onBook={(dest) => { setBooking(dest); navigate("booking"); }} savedIds={savedIds} onToggleSave={onToggleSave} />)}
      </div>
    </div>
  );
};

// ============ HOTELS PAGE ============
const HotelsPage = ({ navigate, setBooking }) => (
  <div className="page section" style={{ maxWidth: 1200, margin: "0 auto" }}>
    <div style={{ marginBottom: 48 }}>
      <h2 className="section-title">🏨 Premium <span className="accent">Hotels</span></h2>
      <p className="section-sub">India's best hotels — from luxury to budget, all in one place!</p>
    </div>
    <div className="search-bar-wrap">
      <input className="search-input" placeholder="📍 City / Destination" />
      <input className="search-input" placeholder="📅 Check-in" type="date" style={{ colorScheme: "dark" }} />
      <input className="search-input" placeholder="📅 Check-out" type="date" style={{ colorScheme: "dark" }} />
      <input className="search-input" placeholder="👥 Guests" type="number" min={1} defaultValue={2} style={{ maxWidth: 110 }} />
      <button className="btn-primary" style={{ padding: "11px 24px" }}>🔍 Search</button>
    </div>
    <div className="cards-grid">
      {HOTELS.map(h => <HotelCard key={h.id} hotel={h} onBook={(hotel) => { setBooking({ name: hotel.name, price: `₹${hotel.price.toLocaleString("en-IN")}/night`, img: hotel.img, type: "hotel" }); navigate("booking"); }} />)}
    </div>
    <div style={{ marginTop: 48 }}>
      <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.5rem", marginBottom: 8 }}>📋 Hotel Booking Form</h3>
      <p style={{ color: "var(--text2)", marginBottom: 16 }}>Fill the form — our team will contact you within 2 hours!</p>
      <div className="gform-wrap">
        <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSdYour_Hotel_Form_ID/viewform?embedded=true" title="Hotel Booking" />
      </div>
    </div>
  </div>
);

// ============ GUIDES PAGE ============
const GuidesPage = ({ navigate, setBooking }) => (
  <div className="page section" style={{ maxWidth: 1200, margin: "0 auto" }}>
    <div style={{ marginBottom: 48 }}>
      <h2 className="section-title">🗺️ Expert <span className="accent">Guides</span></h2>
      <p className="section-sub">Local guides who speak your language and show you the real India!</p>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {GUIDES.map(g => (
        <div key={g.id} className="guide-card">
          <img className="guide-photo" src={g.img} alt={g.name} loading="lazy" />
          <div style={{ flex: 1 }}>
            <div className="guide-name">{g.name}</div>
            <div className="guide-loc">📍 {g.location}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
              {g.langs.map(l => <span key={l} className="lang-tag">{l}</span>)}
            </div>
            <div style={{ color: "var(--text2)", fontSize: "0.85rem", marginBottom: 8 }}>🎯 {g.specialty}</div>
            <p style={{ color: "var(--text2)", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: 14 }}>{g.bio}</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <span style={{ color: "var(--saffron)", fontWeight: 800, fontSize: "1.2rem" }}>₹{g.price.toLocaleString("en-IN")}</span>
                <span style={{ color: "var(--text2)", fontSize: "0.82rem" }}>/day  ⭐{g.rating}</span>
              </div>
              <button className="btn-sm btn-sm-primary" onClick={() => { setBooking({ name: `Guide: ${g.name}`, price: `₹${g.price}/day`, type: "guide", img: g.img }); navigate("booking"); }}>Hire Now! 🤝</button>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div style={{ marginTop: 48 }}>
      <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.5rem", marginBottom: 8 }}>✍️ Guide Booking Form</h3>
      <p style={{ color: "var(--text2)", marginBottom: 16, lineHeight: 1.6 }}>Fill the form below to book a guide — our team will confirm within 2 hours! 🙏</p>
      <div className="gform-wrap">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSc3c9D3vHTT2odjU2heqpVqRxGLOeAepLuldqWzKIA31Bt-0w/viewform?embedded=true"
          title="Guide Booking Form"
          style={{ width: "100%", height: 890, display: "block", border: "none" }}
        />
      </div>
    </div>
  </div>
);

// ============ TRANSPORT PAGE ============
const TransportPage = ({ navigate, setBooking }) => {
  const [tab, setTab] = useState("train");
  const trains = [
    { name: "Rajdhani Express", route: "Delhi → Mumbai", departs: "4:55 PM", arrives: "8:35 AM+1", price: 2450, class: "AC 2-Tier", seats: 12 },
    { name: "Shatabdi Express", route: "Delhi → Jaipur", departs: "6:05 AM", arrives: "10:40 AM", price: 685, class: "CC Chair", seats: 28 },
    { name: "Vande Bharat", route: "Mumbai → Goa", departs: "5:20 AM", arrives: "11:40 AM", price: 1565, class: "Executive", seats: 5 },
    { name: "Duronto Express", route: "Kolkata → Manali (via Delhi)", departs: "9:45 PM", arrives: "11:15 AM+2", price: 3200, class: "AC 3-Tier", seats: 19 },
  ];
  const cars = [
    { name: "Maruti Swift DZire", type: "Sedan", seats: 4, price: 1800, fuel: "Petrol", img: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&q=80" },
    { name: "Toyota Innova", type: "MUV", seats: 7, price: 3200, fuel: "Diesel", img: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&q=80" },
    { name: "Mercedes E-Class", type: "Luxury", seats: 4, price: 6500, fuel: "Petrol", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80" },
  ];
  return (
    <div className="page section" style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ marginBottom: 48 }}>
        <h2 className="section-title">🚂 Transport <span className="accent">Services</span></h2>
        <p className="section-sub">Train, Bus or Car — travel your way!</p>
      </div>
      <div className="tabs">
        {[["train", "🚂 Train"], ["bus", "🚌 Bus"], ["car", "🚗 Car"]].map(([id, lbl]) => (
          <button key={id} className={`tab-btn ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>{lbl}</button>
        ))}
      </div>
      {tab === "train" && (
        <div style={{ background: "var(--card)", borderRadius: 20, border: "1px solid var(--border)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "rgba(255,107,0,0.1)" }}>
                {["Train", "Route", "Departs", "Arrives", "Class", "Seats", "Price", ""].map(h => (
                  <th key={h} style={{ padding: "14px 12px", textAlign: "left", fontSize: "0.78rem", fontWeight: 800, color: "var(--text2)", borderBottom: "1px solid var(--border)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trains.map((t, i) => (
                <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "14px 12px", fontWeight: 700, fontSize: "0.9rem" }}>🚂 {t.name}</td>
                  <td style={{ padding: "14px 12px", color: "var(--saffron)", fontSize: "0.88rem", fontWeight: 600 }}>{t.route}</td>
                  <td style={{ padding: "14px 12px", color: "var(--text2)", fontSize: "0.88rem" }}>{t.departs}</td>
                  <td style={{ padding: "14px 12px", color: "var(--text2)", fontSize: "0.88rem" }}>{t.arrives}</td>
                  <td style={{ padding: "14px 12px" }}><span className="tag tag-blue">{t.class}</span></td>
                  <td style={{ padding: "14px 12px" }}><span className="tag tag-green">{t.seats} available</span></td>
                  <td style={{ padding: "14px 12px", color: "var(--saffron)", fontWeight: 800 }}>₹{t.price}</td>
                  <td style={{ padding: "14px 12px" }}><button className="btn-sm btn-sm-primary" onClick={() => { setBooking({ name: t.name, price: `₹${t.price}`, type: "train" }); navigate("booking"); }}>Book</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === "car" && (
        <div className="cards-grid">
          {cars.map((c, i) => (
            <div key={i} style={{ borderRadius: 20, overflow: "hidden", background: "var(--card)", border: "1px solid var(--border)", transition: "all 0.3s" }}>
              <img src={c.img} alt={c.name} style={{ width: "100%", height: 180, objectFit: "cover" }} loading="lazy" />
              <div style={{ padding: 20 }}>
                <div style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", marginBottom: 8 }}>{c.name}</div>
                <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                  <span className="tag tag-orange">{c.type}</span>
                  <span className="tag tag-blue">👥 {c.seats} seats</span>
                  <span className="tag tag-green">⛽ {c.fuel}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><span style={{ color: "var(--saffron)", fontWeight: 800, fontSize: "1.3rem" }}>₹{c.price.toLocaleString("en-IN")}</span><span style={{ color: "var(--text2)", fontSize: "0.8rem" }}>/day</span></div>
                  <button className="btn-sm btn-sm-primary" onClick={() => { setBooking({ name: c.name, price: `₹${c.price}/day`, type: "car" }); navigate("booking"); }}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === "bus" && (
        <div style={{ textAlign: "center", padding: 60, color: "var(--text2)" }}>
          <div style={{ fontSize: "4rem", marginBottom: 20 }}>🚌</div>
          <p>MSRTC, GSRTC & private bus routes coming soon!</p>
          <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => navigate("contact")}>Notify Me!</button>
        </div>
      )}
    </div>
  );
};

// ============ BOOKING PAGE ============
const BookingPage = ({ booking, navigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", passengers: 1 });

  const basePrice = booking ? parseInt((booking.price || "₹12000").replace(/[^0-9]/g, "")) || 12000 : 12000;
  const gst = Math.round(basePrice * 0.18);
  const service = 499;
  const total = basePrice + gst + service;

  if (submitted) return (
    <div className="success-page">
      <div>
        <div style={{ fontSize: "6rem", marginBottom: 20, animation: "float3d 3s ease-in-out infinite" }}>🎊</div>
        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "3rem", marginBottom: 12 }}>
          Booking <span style={{ background: "linear-gradient(135deg, var(--saffron), var(--gold))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Confirmed!</span>
        </h2>
        <p style={{ color: "var(--text2)", maxWidth: 500, lineHeight: 1.7, marginBottom: 8, fontSize: "1.05rem" }}>
          Wow {form.name || "friend"}! Your trip is confirmed! 🎉<br />
          Pack your bags — the adventure is about to begin!
        </p>
        <p style={{ color: "var(--saffron)", marginBottom: 36, fontWeight: 700 }}>📧 Confirmation email sent to {form.email || "your email"}</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => navigate("dashboard")}>View Dashboard 📊</button>
          <button className="btn-outline" onClick={() => navigate("destinations")}>Explore More Destinations</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="booking-container">
      <h2 className="section-title" style={{ marginBottom: 8 }}>Complete Your <span className="accent">Booking!</span></h2>
      <p style={{ color: "var(--text2)", marginBottom: 36 }}>One more step — and your dream trip becomes reality! ✨</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>
        <div>
          <div className="booking-card">
            <div style={{ fontFamily: "var(--font-head)", fontSize: "1.3rem", marginBottom: 24 }}>👤 Traveller Details</div>
            <div className="form-row">
              <div style={{ marginBottom: 16 }}>
                <label className="form-label">Full Name</label>
                <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name..." />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label className="form-label">Email</label>
                <input className="form-input" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} type="email" placeholder="email@example.com" />
              </div>
            </div>
            <div className="form-row">
              <div style={{ marginBottom: 16 }}>
                <label className="form-label">Mobile Number</label>
                <input className="form-input" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label className="form-label">No. of Travellers</label>
                <input className="form-input" value={form.passengers} onChange={e => setForm(f => ({ ...f, passengers: e.target.value }))} type="number" min={1} max={20} />
              </div>
            </div>
            <div style={{ marginBottom: 0 }}>
              <label className="form-label">Special Request (optional)</label>
              <input className="form-input" placeholder="Any special requirements..." />
            </div>
          </div>
          <div className="booking-card">
            <div style={{ fontFamily: "var(--font-head)", fontSize: "1.3rem", marginBottom: 24 }}>💳 Payment Details</div>
            <div style={{ marginBottom: 16 }}>
              <label className="form-label">Card Number</label>
              <input className="form-input" placeholder="1234 5678 9012 3456" maxLength={19} />
            </div>
            <div className="form-row">
              <div style={{ marginBottom: 16 }}>
                <label className="form-label">Expiry</label>
                <input className="form-input" placeholder="MM/YY" maxLength={5} />
              </div>
              <div>
                <label className="form-label">CVV</label>
                <input className="form-input" placeholder="123" maxLength={3} />
              </div>
            </div>
            <div style={{ padding: "12px 16px", borderRadius: 10, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)", fontSize: "0.82rem", color: "var(--green2)" }}>
              🔒 Secured with 256-bit SSL encryption | UPI & Net Banking also available
            </div>
          </div>
        </div>
        <div>
          <div className="booking-card" style={{ position: "sticky", top: 90 }}>
            <div style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", marginBottom: 20 }}>📋 Summary</div>
            {booking?.img && <img src={booking.img} alt={booking.name} style={{ width: "100%", height: 155, objectFit: "cover", borderRadius: 14, marginBottom: 16 }} loading="lazy" />}
            <div style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 4 }}>{booking?.name || "Goa Trip Package"}</div>
            <div style={{ color: "var(--saffron)", fontSize: "0.82rem", marginBottom: 20 }}>
              {booking?.type === "hotel" ? "🏨 Hotel" : booking?.type === "car" ? "🚗 Car Rental" : booking?.type === "train" ? "🚂 Train" : booking?.type === "guide" ? "🗺️ Guide" : "✈️ Destination Package"}
            </div>
            <div className="price-row"><span>Base Price</span><span>₹{basePrice.toLocaleString("en-IN")}</span></div>
            <div className="price-row"><span>GST (18%)</span><span>₹{gst.toLocaleString("en-IN")}</span></div>
            <div className="price-row"><span>Service Fee</span><span>₹{service}</span></div>
            <div className="price-row"><span>🎉 Total</span><span style={{ color: "var(--saffron)" }}>₹{total.toLocaleString("en-IN")}</span></div>
            <button className="btn-primary" style={{ width: "100%", marginTop: 20 }}
              onClick={() => { if (form.name && form.email) setSubmitted(true); else alert("Name and email are required! 😊"); }}>
              Confirm Booking! 🎊
            </button>
            <div style={{ textAlign: "center", marginTop: 12, color: "var(--text2)", fontSize: "0.75rem" }}>
              ✓ Free cancellation within 24 hours
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============ DASHBOARD PAGE ============
const DashboardPage = ({ navigate, profile, setProfile, savedIds, onToggleSave }) => {
  const [tab, setTab] = useState("bookings");
  const [editForm, setEditForm] = useState({ name: profile.name, email: profile.email, phone: profile.phone || "", city: profile.city || "" });
  const [saveMsg, setSaveMsg] = useState("");
  const fileRef = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProfile(p => ({ ...p, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setProfile(p => ({ ...p, name: editForm.name, email: editForm.email, phone: editForm.phone, city: editForm.city }));
    setSaveMsg("Profile saved! ✅");
    setTimeout(() => setSaveMsg(""), 3000);
  };

  const savedDests = DESTINATIONS.filter(d => savedIds.includes(d.id));

  return (
    <div className="dashboard">
      <div className="dash-grid">
        <div className="dash-sidebar">
          {/* Avatar */}
          <div style={{ position: "relative", width: 80, height: 80, marginBottom: 14 }}>
            {profile.photo
              ? <img src={profile.photo} alt="avatar" style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,215,0,0.4)", boxShadow: "0 0 30px rgba(255,107,0,0.3)" }} />
              : <div className="dash-avatar">🧳</div>
            }
          </div>
          <div style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem" }}>{profile.name} 👋</div>
          <div style={{ color: "var(--text2)", fontSize: "0.85rem", wordBreak: "break-all" }}>{profile.email}</div>
          {profile.city && <div style={{ color: "var(--saffron)", fontSize: "0.78rem", marginTop: 3 }}>📍 {profile.city}</div>}
          <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="tag tag-orange">✈️ 7 Trips</span>
            <span className="tag tag-green">🏅 5,200 Points</span>
            {savedIds.length > 0 && <span className="tag tag-blue">❤️ {savedIds.length} Saved</span>}
          </div>
          <div className="dash-nav">
            {[["bookings", "📋 My Bookings"], ["wishlist", `❤️ Saved (${savedIds.length})`], ["badges", "🏅 Badges"], ["profile", "⚙️ Profile"]].map(([id, lbl]) => (
              <button key={id} className={`dash-nav-item ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>{lbl}</button>
            ))}
          </div>
        </div>
        <div>
          <div style={{ marginBottom: 24, padding: 24, borderRadius: 20, background: "linear-gradient(135deg, rgba(255,107,0,0.12), rgba(19,136,8,0.08))", border: "1px solid rgba(255,107,0,0.2)" }}>
            <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.6rem" }}>Hello {profile.name}! 🙏 Where to today?</h2>
            <p style={{ color: "var(--text2)", marginTop: 4 }}>Your next adventure is ready — just one click away!</p>
          </div>
          {tab === "bookings" && (
            <div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.3rem", marginBottom: 16 }}>My Trips</h3>
              {[
                { dest: "Goa", date: "Mar 15 – Mar 20, 2025", status: "Upcoming", price: "₹8,200", emoji: "🏖️" },
                { dest: "Manali", date: "Dec 28 – Jan 3, 2025", status: "Completed", price: "₹9,500", emoji: "🏔️" },
                { dest: "Rajasthan Heritage Tour", date: "Nov 5 – Nov 12, 2024", status: "Completed", price: "₹12,000", emoji: "🏯" },
              ].map((b, i) => (
                <div key={i} style={{ padding: 20, borderRadius: 16, background: "var(--card)", border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
                  <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <div style={{ fontSize: "2.2rem" }}>{b.emoji}</div>
                    <div>
                      <div style={{ fontWeight: 800 }}>🇮🇳 {b.dest}</div>
                      <div style={{ color: "var(--text2)", fontSize: "0.82rem" }}>{b.date}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ color: "var(--saffron)", fontWeight: 800 }}>{b.price}</span>
                    <span className={`tag ${b.status === "Upcoming" ? "tag-orange" : "tag-green"}`}>{b.status}</span>
                  </div>
                </div>
              ))}
              <button className="btn-primary" style={{ marginTop: 12 }} onClick={() => navigate("destinations")}>+ Book New Trip!</button>
            </div>
          )}
          {tab === "wishlist" && (
            <div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.3rem", marginBottom: 8 }}>Saved Destinations ❤️</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.85rem", marginBottom: 20 }}>Tap ❤️ on any destination card to save it here!</p>
              {savedDests.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text2)" }}>
                  <div style={{ fontSize: "4rem", marginBottom: 16 }}>🤍</div>
                  <p>No saved destinations yet!</p>
                  <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => navigate("destinations")}>Browse Destinations</button>
                </div>
              ) : (
                <div className="cards-grid">
                  {savedDests.map(d => (
                    <DestCard key={d.id} dest={d} onBook={(dest) => { navigate("booking"); }}
                      savedIds={savedIds} onToggleSave={onToggleSave} />
                  ))}
                </div>
              )}
            </div>
          )}
          {tab === "badges" && (
            <div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.3rem", marginBottom: 16 }}>Travel Badges 🏅</h3>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {[["🏖️", "Beach Lover"], ["🏔️", "Mountain Friend"], ["✈️", "Jet Setter"], ["🍛", "Foodie Traveler"], ["🛕", "Culture Explorer"], ["🇮🇳", "India Lover"]].map(([icon, lbl]) => (
                  <div key={lbl} style={{ padding: "14px 16px", borderRadius: 14, background: "var(--card)", border: "1px solid var(--border)", textAlign: "center", fontSize: "0.82rem", fontWeight: 700 }}>
                    <div style={{ fontSize: "2rem", marginBottom: 6 }}>{icon}</div>
                    {lbl}
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "profile" && (
            <div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.3rem", marginBottom: 20 }}>Profile Settings ⚙️</h3>
              <div className="booking-card">
                {/* Photo Upload */}
                <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 20 }}>
                  <div style={{ position: "relative" }}>
                    {profile.photo
                      ? <img src={profile.photo} alt="avatar" style={{ width: 90, height: 90, borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,107,0,0.4)", boxShadow: "0 0 20px rgba(255,107,0,0.3)" }} />
                      : <div style={{ width: 90, height: 90, borderRadius: "50%", background: "linear-gradient(135deg, var(--saffron), var(--gold), var(--green))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", border: "3px solid rgba(255,215,0,0.3)", boxShadow: "0 0 30px rgba(255,107,0,0.3)" }}>🧳</div>
                    }
                    <label htmlFor="photo-upload" style={{ position: "absolute", bottom: 0, right: 0, width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, var(--saffron), var(--pink))", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "0.9rem", border: "2px solid var(--dark)" }}>📷</label>
                    <input id="photo-upload" type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhotoChange} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700 }}>Profile Photo</div>
                    <div style={{ color: "var(--text2)", fontSize: "0.8rem", marginTop: 4 }}>Click 📷 to upload a photo</div>
                    {profile.photo && (
                      <button onClick={() => setProfile(p => ({ ...p, photo: null }))} style={{ marginTop: 8, color: "var(--saffron)", background: "none", border: "none", cursor: "pointer", fontSize: "0.8rem", padding: 0 }}>Remove photo</button>
                    )}
                  </div>
                </div>
                {/* Form Fields */}
                <div className="form-row" style={{ marginBottom: 16 }}>
                  <div>
                    <label className="form-label">Full Name</label>
                    <input className="form-input" value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name..." />
                  </div>
                  <div>
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" value={editForm.email} onChange={e => setEditForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" />
                  </div>
                </div>
                <div className="form-row" style={{ marginBottom: 20 }}>
                  <div>
                    <label className="form-label">Mobile Number</label>
                    <input className="form-input" value={editForm.phone} onChange={e => setEditForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="form-label">City</label>
                    <input className="form-input" value={editForm.city} onChange={e => setEditForm(f => ({ ...f, city: e.target.value }))} placeholder="Mumbai, Delhi..." />
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <button className="btn-primary" onClick={handleSave}>Save Changes ✅</button>
                  {saveMsg && <span style={{ color: "var(--green2)", fontWeight: 700, fontSize: "0.9rem", animation: "fadeInUp 0.3s ease" }}>{saveMsg}</span>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============ AUTH PAGE ============
const AuthPage = ({ navigate }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  return (
    <div className="auth-page">
      <div className="auth-bg" />
      <div className="auth-card">
        <div style={{ textAlign: "center", fontSize: "3rem", marginBottom: 12 }}>🛕</div>
        <div className="auth-title" style={{ background: "linear-gradient(135deg, var(--saffron), var(--gold))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          {mode === "login" ? "Welcome Back!" : "Start Your Journey!"}
        </div>
        <p style={{ color: "var(--text2)", textAlign: "center", marginBottom: 32, fontSize: "0.9rem" }}>
          {mode === "login" ? "Log into your account, traveler! 🙏" : "Create an account and explore India! 🗺️"}
        </p>
        <button style={{ width: "100%", padding: 12, borderRadius: 12, cursor: "pointer", background: "rgba(255,255,255,0.06)", border: "1px solid var(--border)", color: "var(--text)", fontFamily: "var(--font-body)", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 20, fontSize: "0.9rem", transition: "all 0.2s" }}>
          🌐 Login with Google
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--text2)", fontSize: "0.8rem", marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          or
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>
        {mode === "signup" && (
          <div style={{ marginBottom: 14 }}>
            <label className="form-label">Full Name</label>
            <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name..." />
          </div>
        )}
        <div style={{ marginBottom: 14 }}>
          <label className="form-label">Email</label>
          <input className="form-input" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" type="email" />
        </div>
        <div style={{ marginBottom: 6 }}>
          <label className="form-label">Password</label>
          <input className="form-input" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="••••••••" type="password" />
        </div>
        <button className="btn-primary" style={{ width: "100%", marginTop: 20 }} onClick={() => { if (form.email && form.password) navigate("dashboard"); else alert("Please enter email and password! 😊"); }}>
          {mode === "login" ? "Login ✈️" : "Sign Up 🚀"}
        </button>
        <p style={{ textAlign: "center", color: "var(--text2)", fontSize: "0.85rem", marginTop: 20 }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button style={{ color: "var(--saffron)", cursor: "pointer", fontWeight: 700, background: "none", border: "none", fontFamily: "var(--font-body)", fontSize: "0.85rem" }} onClick={() => setMode(m => m === "login" ? "signup" : "login")}>
            {mode === "login" ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

// ============ CONTACT PAGE ============
const ContactPage = () => (
  <div className="contact-container">
    <h2 className="section-title" style={{ marginBottom: 8 }}>📞 Contact <span className="accent">Us</span></h2>
    <p style={{ color: "var(--text2)", marginBottom: 40, lineHeight: 1.7 }}>Any questions? PandeyG is available! 😊 Or fill the form, guaranteed reply in 2 hours!</p>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 40 }}>
      {[
        { icon: "📧", type: "Email Us", val: "support@happyjourney.in", sub: "Reply in 2 hours" },
        { icon: "📞", type: "Call Us", val: "+91 98765 43210", sub: "Mon-Sat 9AM–8PM" },
        { icon: "💬", type: "WhatsApp", val: "+91 98765 43210", sub: "24/7 available" },
        { icon: "🏢", type: "Office", val: "Connaught Place, Delhi", sub: "Walk-in welcome" },
      ].map((c, i) => (
        <div key={i} className="contact-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: 10 }}>{c.icon}</div>
          <div style={{ fontWeight: 800, marginBottom: 6, fontFamily: "var(--font-head)" }}>{c.type}</div>
          <div style={{ color: "var(--saffron)", fontWeight: 700, fontSize: "0.9rem" }}>{c.val}</div>
          <div style={{ color: "var(--text2)", fontSize: "0.75rem", marginTop: 4 }}>{c.sub}</div>
        </div>
      ))}
    </div>

    <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.6rem", marginBottom: 8 }}>📋 Contact via Google Form</h3>
    <p style={{ color: "var(--text2)", marginBottom: 16, lineHeight: 1.6 }}>
      Fill the form — our team will contact you personally! Booking queries, trip planning, or any questions — all welcome! 🙏
    </p>
    <div className="gform-wrap">
      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLSc_DaqlHNi3DvlPxM2UCgwlPR6hyAfNAAeG6e6FjFAgjR0DWA/viewform?embedded=true"
        title="Contact Us Form"
        style={{ width: "100%", height: 1454, display: "block", border: "none" }}
      />
    </div>

    <div style={{ marginTop: 40, padding: 28, borderRadius: 20, background: "rgba(255,107,0,0.06)", border: "1px solid rgba(255,107,0,0.2)", textAlign: "center" }}>
      <div style={{ fontSize: "2rem", marginBottom: 12 }}>🤖</div>
      <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.4rem", marginBottom: 8 }}>Or Chat Directly with PandeyG!</h3>
      <p style={{ color: "var(--text2)", marginBottom: 20, lineHeight: 1.6 }}>PandeyG is available 24/7 — chat, hear jokes, and plan your dream trip!</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button className="btn-primary">🤖 Chat with PandeyG</button>
        <button className="btn-outline">💬 WhatsApp Us</button>
      </div>
    </div>
  </div>
);

// ============ SETTINGS PAGE ============
const SettingsPage = () => {
  const [settings, setSettings] = useState({
    notifications: true, darkMode: true, aiRecommendations: true,
    emailUpdates: false, soundEffects: true, autoSuggest: true,
    geminiAI: true, moodTracking: true,
  });
  const toggle = (key) => setSettings(s => ({ ...s, [key]: !s[key] }));
  const Toggle = ({ k }) => (
    <button className={`toggle-btn ${settings[k] ? "on" : "off"}`} onClick={() => toggle(k)}>
      <div className="toggle-thumb" />
    </button>
  );
  return (
    <div className="settings-page">
      <h2 className="section-title" style={{ marginBottom: 8 }}>⚙️ <span className="accent">Settings</span></h2>
      <p style={{ color: "var(--text2)", marginBottom: 40, lineHeight: 1.7 }}>Customise your Happy Journey experience 🙏</p>

      <div className="settings-section">
        <div className="settings-title">🤖 AI Features</div>
        {[
          { key: "geminiAI", label: "Gemini AI Chatbot", sub: "Use Google Gemini for smarter PandeyG responses" },
          { key: "aiRecommendations", label: "AI Place Recommendations", sub: "Get personalised destination suggestions" },
          { key: "moodTracking", label: "Emotion & Mood Analysis", sub: "Real-time mood prediction from your chat" },
          { key: "autoSuggest", label: "Auto Suggestions", sub: "Smart quick-reply buttons in chat" },
        ].map(({ key, label, sub }) => (
          <div key={key} className="toggle-row">
            <div>
              <div className="toggle-label">{label}</div>
              <div className="toggle-sub">{sub}</div>
            </div>
            <Toggle k={key} />
          </div>
        ))}
      </div>

      <div className="settings-section">
        <div className="settings-title">🔔 Notifications</div>
        {[
          { key: "notifications", label: "Push Notifications", sub: "Trip reminders and deal alerts" },
          { key: "emailUpdates", label: "Email Updates", sub: "Weekly travel deals and tips" },
          { key: "soundEffects", label: "Sound Effects", sub: "Chat notification sounds" },
        ].map(({ key, label, sub }) => (
          <div key={key} className="toggle-row">
            <div>
              <div className="toggle-label">{label}</div>
              <div className="toggle-sub">{sub}</div>
            </div>
            <Toggle k={key} />
          </div>
        ))}
      </div>

      <div className="settings-section">
        <div className="settings-title">🎨 Display</div>
        {[
          { key: "darkMode", label: "Dark Mode", sub: "Easy on the eyes at night" },
        ].map(({ key, label, sub }) => (
          <div key={key} className="toggle-row">
            <div>
              <div className="toggle-label">{label}</div>
              <div className="toggle-sub">{sub}</div>
            </div>
            <Toggle k={key} />
          </div>
        ))}
      </div>

      <div style={{ padding: 24, borderRadius: 16, background: "rgba(255,107,0,0.06)", border: "1px solid rgba(255,107,0,0.2)", textAlign: "center" }}>
        <div style={{ fontSize: "2rem", marginBottom: 8 }}>🔑</div>
        <div style={{ fontFamily: "var(--font-head)", fontSize: "1.1rem", marginBottom: 6 }}>Gemini API Key</div>
        <div style={{ color: "var(--text2)", fontSize: "0.85rem", marginBottom: 16, lineHeight: 1.6 }}>Get a free API key at <strong style={{ color: "var(--saffron)" }}>aistudio.google.com</strong> and add it to the GEMINI_API_KEY constant in the JSX file to enable AI-powered chat.</div>
        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: "inline-block", textDecoration: "none", padding: "12px 28px" }}>Get API Key 🚀</a>
      </div>
    </div>
  );
};

// ============ BUDGET CALCULATOR ============
const BudgetCalc = () => {
  const [days, setDays] = useState(5);
  const [hotel, setHotel] = useState(2500);
  const [food, setFood] = useState(800);
  const [activities, setActivities] = useState(1000);
  const [transport, setTransport] = useState(500);
  const total = (hotel + food + activities + transport) * days;
  return (
    <div className="calc-grid">
      {[
        { label: "🏨 Hotel / Night", value: hotel, set: setHotel, max: 20000, step: 500 },
        { label: "🍛 Food / Day", value: food, set: setFood, max: 3000, step: 100 },
        { label: "🎯 Activities / Day", value: activities, set: setActivities, max: 5000, step: 200 },
        { label: "🚂 Transport / Day", value: transport, set: setTransport, max: 3000, step: 100 },
      ].map(item => (
        <div key={item.label} className="calc-card">
          <div style={{ fontWeight: 800, marginBottom: 10, fontSize: "0.9rem" }}>{item.label}</div>
          <input type="range" min={0} max={item.max} step={item.step} value={item.value}
            onChange={e => item.set(Number(e.target.value))} className="range-slider" style={{ width: "100%" }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ color: "var(--text2)", fontSize: "0.8rem" }}>₹0</span>
            <span style={{ color: "var(--saffron)", fontWeight: 800 }}>₹{item.value.toLocaleString("en-IN")}/day</span>
          </div>
        </div>
      ))}
      <div className="calc-card">
        <div style={{ fontWeight: 800, marginBottom: 10, fontSize: "0.9rem" }}>📅 How Many Days?</div>
        <input type="range" min={1} max={30} value={days} onChange={e => setDays(Number(e.target.value))} className="range-slider" style={{ width: "100%" }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          <span style={{ color: "var(--text2)", fontSize: "0.8rem" }}>1 day</span>
          <span style={{ color: "var(--saffron)", fontWeight: 800 }}>{days} days</span>
        </div>
      </div>
      <div className="calc-result">
        <div style={{ color: "var(--text2)", fontSize: "0.9rem", marginBottom: 6 }}>Total Trip Budget</div>
        <div className="calc-total">₹{total.toLocaleString("en-IN")}</div>
        <div style={{ color: "var(--text2)", fontSize: "0.85rem", marginTop: 8 }}>
          For {days} days • ~₹{Math.round(total / days).toLocaleString("en-IN")}/day
        </div>
        <button className="btn-primary" style={{ marginTop: 20 }}>Find Trips in this Budget 🔍</button>
      </div>
    </div>
  );
};

// ============ MAIN APP ============
export default function App() {
  const [page, setPage] = useState("home");
  const [booking, setBooking] = useState(null);
  const [profile, setProfile] = useState({ name: "Traveler", email: "you@happyjourney.in", photo: null, phone: "", city: "" });
  const [savedIds, setSavedIds] = useState([]);

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSave = (id) => setSavedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const NAV_ITEMS = [
    ["home", "🏠 Home"],
    ["explore", "🗺️ Explore"],
    ["destinations", "🌍 Destinations"],
    ["hotels", "🏨 Hotels"],
    ["transport", "🚂 Transport"],
    ["guides", "🗺️ Guides"],
    ["chat", "🤖 PandeyG AI"],
    ["contact", "📞 Contact"],
    ["settings", "⚙️ Settings"],
    ["profile", "👤 Profile"],
  ];

  const [drawerOpen, setDrawerOpen] = useState(false);

  const navTo = (p) => { navigate(p === "profile" ? "dashboard" : p); setDrawerOpen(false); };

  return (
    <>
      <style>{css}</style>
      <Cursor />
      <Particles />

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => navTo("home")}>✈️ Happy Journey</div>
        {/* Desktop links */}
        <div className="nav-links">
          {NAV_ITEMS.map(([id, label]) => (
            <button key={id} className={`nav-link ${(page === id || (id === "profile" && page === "dashboard")) ? "active" : ""}`} onClick={() => navTo(id)}>{label}</button>
          ))}
          <button className="nav-btn" onClick={() => navTo("auth")}>🔑 Login</button>
        </div>
        {/* Mobile hamburger */}
        <button className={`hamburger ${drawerOpen ? "open" : ""}`} onClick={() => setDrawerOpen(o => !o)} aria-label="Menu">
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      {/* MOBILE DRAWER */}
      {drawerOpen && <div className="mobile-drawer-overlay" onClick={() => setDrawerOpen(false)} />}
      <div className={`mobile-drawer ${drawerOpen ? "open" : ""}`}>
        <button className="mobile-drawer-close" onClick={() => setDrawerOpen(false)}>✕</button>
        <div style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", marginBottom: 16, background: "linear-gradient(135deg, var(--saffron), var(--gold))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>✈️ Happy Journey</div>
        {NAV_ITEMS.map(([id, label]) => (
          <button key={id} className={`mobile-drawer-item ${page === id ? "active" : ""}`} onClick={() => navTo(id)}>{label}</button>
        ))}
        <div style={{ marginTop: 16 }}>
          <button className="nav-btn" style={{ width: "100%" }} onClick={() => navTo("auth")}>🔑 Login / Sign Up</button>
        </div>
      </div>

      {/* PAGES */}
      {page === "home" && <LandingPage navigate={navigate} setBooking={setBooking} savedIds={savedIds} onToggleSave={toggleSave} />}
      {page === "explore" && <ExplorePage navigate={navigate} setBooking={setBooking} savedIds={savedIds} onToggleSave={toggleSave} />}
      {page === "destinations" && <DestinationsPage navigate={navigate} setBooking={setBooking} savedIds={savedIds} onToggleSave={toggleSave} />}
      {page === "hotels" && <HotelsPage navigate={navigate} setBooking={setBooking} />}
      {page === "transport" && <TransportPage navigate={navigate} setBooking={setBooking} />}
      {page === "guides" && <GuidesPage navigate={navigate} setBooking={setBooking} />}
      {page === "chat" && <ChatPage />}
      {page === "booking" && <BookingPage booking={booking} navigate={navigate} />}
      {page === "dashboard" && <DashboardPage navigate={navigate} profile={profile} setProfile={setProfile} savedIds={savedIds} onToggleSave={toggleSave} />}
      {page === "auth" && <AuthPage navigate={navigate} />}
      {page === "contact" && <ContactPage />}
      {page === "settings" && <SettingsPage />}

      {/* FLOATING CHAT BTN */}
      {page !== "chat" && (
        <button className="float-btn" onClick={() => navTo("chat")} title="Chat with PandeyG! 🤖">
          🤖
        </button>
      )}
    </>
  );
}
