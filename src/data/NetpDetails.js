import d1 from "../assets/do1.png";
import d2 from "../assets/do2.png";
import d3 from "../assets/do3.png";
import d4 from "../assets/do4.png";
import d5 from "../assets/do5.png";
import d6 from "../assets/do6.jfif";
import d7 from "../assets/do7.png";
import d8 from "../assets/do8.png";

export const toursData = {
  northeast: [
    {
      id: "delhi",
      name: "Delhi",
      packages: [
        {
          id: "pkg1",
          name: "3 Nights 4 Days Delhi Sightseeing Tour",
          description:
            "Comfortable stay, guided sightseeing, and hassle-free transport.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Experience the essence of India’s capital with this 3 Nights 4 Days Delhi Sightseeing Tour. From Mughal-era marvels to modern landmarks, explore the perfect blend of heritage and culture. Visit India Gate, Qutub Minar, Red Fort, Humayun’s Tomb, Lotus Temple, and the vibrant Chandni Chowk market. Ideal for families, couples, and history lovers, this tour captures the soul of Delhi in just a few days.",
          shortItinerary: [
            "Day 1: Arrival in Delhi – Evening at Leisure",
            "Day 2: Old Delhi Sightseeing – Red Fort, Jama Masjid, Chandni Chowk",
            "Day 3: New Delhi Sightseeing – India Gate, Qutub Minar, Lotus Temple",
            "Day 4: Departure from Delhi",
          ],
          expect: [
            "Comfortable stays in central Delhi",
            "Professional local guides",
            "Air-conditioned transfers",
            "Delicious Indian breakfasts",
            "Heritage exploration with modern comfort",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Delhi – Evening at Leisure",
              detail:
                "Arrive in Delhi and check in to your hotel. Spend the evening exploring nearby cafes or markets like Connaught Place. Overnight stay at Delhi.",
            },
            {
              day: "Day 2: Old Delhi Sightseeing – Red Fort, Jama Masjid, Chandni Chowk",
              detail:
                "After breakfast, visit the majestic Red Fort, explore Jama Masjid, and take a rickshaw ride through the bustling lanes of Chandni Chowk. Visit Raj Ghat and enjoy local street food before returning to your hotel. Overnight stay at Delhi.",
            },
            {
              day: "Day 3: New Delhi Sightseeing – India Gate, Qutub Minar, Lotus Temple",
              detail:
                "Begin your day with India Gate and Rashtrapati Bhavan drive-past, followed by Qutub Minar and Humayun’s Tomb. Later, visit Lotus Temple and end the day shopping at Dilli Haat. Overnight stay at Delhi.",
            },
            {
              day: "Day 4: Departure from Delhi",
              detail:
                "After breakfast, check out from your hotel and transfer to airport or railway station with unforgettable memories of Delhi’s heritage and hospitality.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Delhi",
          end: "Delhi",
        },
        {
          id: "pkg2",
          name: "4 Nights 5 Days Golden Triangle Tour (Delhi–Agra–Jaipur)",
          description: "Premium stays, private car, and guided city tours.",
          days: 5,
          nights: 4,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Discover India’s most iconic travel circuit with this 4 Nights 5 Days Golden Triangle Tour. Journey through Delhi, Agra, and Jaipur — the trio that showcases India’s royal heritage, Mughal architecture, and cultural brilliance. Witness the Taj Mahal at sunrise, stroll through Jaipur’s palaces, and uncover the grandeur of Delhi’s monuments. This tour perfectly blends history, luxury, and local experiences.",
          shortItinerary: [
            "Day 1: Arrival at Delhi – City Tour",
            "Day 2: Delhi to Agra – Visit Taj Mahal & Agra Fort",
            "Day 3: Agra to Jaipur – Fatehpur Sikri Enroute",
            "Day 4: Jaipur Sightseeing – Amber Fort, City Palace, Hawa Mahal",
            "Day 5: Return to Delhi – Departure",
          ],
          expect: [
            "Handpicked hotels with breakfast",
            "Private AC car with driver",
            "Expert multilingual guides",
            "Heritage, culture & cuisine blend",
            "Ideal for first-time India travelers",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Delhi – City Tour",
              detail:
                "Arrive at Delhi and start sightseeing with India Gate, Qutub Minar, and Lotus Temple. Drive past Parliament House and President’s House. Overnight stay at Delhi.",
            },
            {
              day: "Day 2: Delhi to Agra – Visit Taj Mahal & Agra Fort",
              detail:
                "Drive to Agra (approx. 4 hours). Visit the breathtaking Taj Mahal, followed by Agra Fort and Mehtab Bagh. Enjoy shopping for marble handicrafts. Overnight stay at Agra.",
            },
            {
              day: "Day 3: Agra to Jaipur – Fatehpur Sikri Enroute",
              detail:
                "After breakfast, drive to Jaipur (approx. 5 hours). Enroute, explore Fatehpur Sikri — the deserted Mughal city. On arrival, check in and relax. Overnight stay at Jaipur.",
            },
            {
              day: "Day 4: Jaipur Sightseeing – Amber Fort, City Palace, Hawa Mahal",
              detail:
                "Visit Amber Fort, enjoy an elephant/jeep ride to the top, and explore the City Palace Museum, Jantar Mantar, and Hawa Mahal. Shop for handicrafts and jewelry at local markets. Overnight stay at Jaipur.",
            },
            {
              day: "Day 5: Return to Delhi – Departure",
              detail:
                "After breakfast, drive back to Delhi (approx. 5 hours) for your onward journey with royal memories of the Golden Triangle.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Delhi",
          end: "Jaipur",
        },
      ],
    },
    {
      id: "kerala",
      name: "Kerala",
      packages: [
        {
          id: "pkg1",
          name: "3 Days 2 Nights Munnar & Alleppey Romantic Getaway",
          // price: "₹14,499",
          description: "Hill station exploration + backwater houseboat stay.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Enjoy a romantic escape through Kerala’s misty hills and tranquil backwaters. Begin your journey in Munnar, surrounded by lush tea gardens and cool breezes, followed by a serene houseboat stay on the Alleppey backwaters. Perfect for couples seeking a balance of nature, comfort, and relaxation.",
          shortItinerary: [
            "Day 1: Arrival at Kochi – Transfer to Munnar (4–5 Hours’ Drive)",
            "Day 2: Munnar Sightseeing – Transfer to Alleppey",
            "Day 3: Alleppey Houseboat Stay – Departure",
          ],
          expect: [
            "Comfortable transport & stays included",
            "Private houseboat experience",
            "Romantic tea garden walks",
            "Scenic waterfalls & viewpoints",
            "Authentic Kerala cuisine",
            "Backwater cruise in Alleppey",
            "Professional local guides",
            "Value-for-money honeymoon package",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Kochi – Transfer to Munnar (4–5 Hours’ Drive)",
              detail:
                "Arrive at Kochi Airport or Railway Station, meet your tour representative, and drive through the scenic hills to Munnar. En route, visit Valara and Cheeyappara waterfalls. Check in at your resort, relax, and enjoy the pleasant climate. Evening at leisure. Overnight stay in Munnar.",
            },
            {
              day: "Day 2: Munnar Sightseeing – Transfer to Alleppey",
              detail:
                "After breakfast, explore Munnar’s top attractions — Tea Museum, Mattupetty Dam, Echo Point, and Kundala Lake. Later, proceed to Alleppey. On arrival, check in to your private houseboat and enjoy cruising through lush paddy fields and coconut lagoons. Overnight stay on the houseboat with dinner.",
            },
            {
              day: "Day 3: Alleppey Houseboat Stay – Departure",
              detail:
                "Enjoy a traditional Kerala breakfast on the deck as you cruise back to Alleppey jetty. Check out and transfer to Kochi for departure with wonderful memories of your Kerala romantic escape.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Kochi",
          end: "Kochi",
        },
        {
          id: "pkg2",
          name: "4 Days 3 Nights Kerala Nature & Backwater Tour",
          // price: "₹18,999",
          description:
            "Munnar hills + Thekkady wildlife + Alleppey backwaters.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Discover Kerala’s incredible diversity — misty mountains, spice-scented plantations, and peaceful backwaters. This 4 Days 3 Nights journey through Munnar, Thekkady, and Alleppey gives you the best of hill stations, wildlife, and backwater charm — ideal for couples, families, or nature lovers.",
          shortItinerary: [
            "Day 1: Arrival at Kochi – Transfer to Munnar",
            "Day 2: Munnar Sightseeing – Transfer to Thekkady",
            "Day 3: Thekkady to Alleppey – Backwater Cruise",
            "Day 4: Alleppey to Kochi – Departure",
          ],
          expect: [
            "Comfortable stays & transfers",
            "Hill stations, wildlife & backwaters in one tour",
            "Boating at Periyar Lake",
            "Tea gardens and spice plantations",
            "Private houseboat stay at Alleppey",
            "Friendly local driver & guide",
            "Authentic Kerala meals",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Kochi – Transfer to Munnar",
              detail:
                "Arrive in Kochi and enjoy a scenic drive to Munnar through rolling hills and waterfalls. Visit spice gardens en route. Check in at your hotel and relax amidst tea-scented air. Overnight stay in Munnar.",
            },
            {
              day: "Day 2: Munnar Sightseeing – Transfer to Thekkady",
              detail:
                "After breakfast, explore Eravikulam National Park, Tea Museum, and Mattupetty Dam. Later, drive to Thekkady (approx. 3.5 hours). In the evening, enjoy boating at Periyar Lake and visit the local spice market. Overnight stay at Thekkady.",
            },
            {
              day: "Day 3: Thekkady to Alleppey – Backwater Cruise",
              detail:
                "After breakfast, drive to Alleppey. Check into a traditional Kerala houseboat and enjoy the calm of the backwaters. Watch the sunset over palm-fringed lagoons while savoring local cuisine. Overnight stay on the houseboat.",
            },
            {
              day: "Day 4: Alleppey to Kochi – Departure",
              detail:
                "After breakfast, disembark from the houseboat and drive back to Kochi for your departure. Take home unforgettable memories of your Kerala nature and backwater tour.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Kochi",
          end: "Kochi",
        },
      ],
    },
    {
      id: "himachal",
      name: "Himachal Pradesh",
      packages: [
        {
          id: "pkg1",
          name: "4 Nights 5 Days Shimla & Manali Tour",
          // price: "₹17,999",
          description:
            "Enjoy a refreshing Himachal getaway covering Shimla’s colonial charm and Manali’s mountain beauty. Perfect mix of adventure, romance, and scenic landscapes.",
          days: 5,
          nights: 4,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Discover the timeless charm of Himachal Pradesh with this 4 Nights 5 Days Shimla and Manali tour. Experience the scenic beauty of pine-covered hills, snow-capped mountains, colonial architecture, and peaceful valleys. Begin your journey in Shimla — the ‘Queen of Hills’, known for its British-era buildings, Mall Road shopping, and scenic Kufri excursions. Then continue to Manali, the adventure capital, surrounded by stunning peaks, waterfalls, and apple orchards. Visit Solang Valley for thrilling snow activities and enjoy leisure walks along the Beas River. Perfect for couples, families, and nature lovers — this trip offers relaxation, adventure, and unforgettable mountain memories.",
          shortItinerary: [
            "Day 1: Arrival in Shimla – Local Sightseeing",
            "Day 2: Excursion to Kufri and Nearby Attractions",
            "Day 3: Shimla to Manali – Scenic Drive via Kullu Valley",
            "Day 4: Manali Local Sightseeing & Solang Valley Visit",
            "Day 5: Departure from Manali",
          ],
          expect: [
            "Transport and comfortable accommodation organized",
            "Experienced local drivers and guides",
            "Scenic views of the Himalayas throughout the trip",
            "Opportunity for adventure sports in Solang Valley",
            "Exploration of colonial heritage in Shimla",
            "Easy to plan and great value for money",
            "Perfect for couples, friends, and families",
            "Memorable landscapes and snow experiences",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Shimla – Local Sightseeing",
              detail:
                "Arrive in Shimla, the capital of Himachal Pradesh. Check into your hotel and freshen up. Begin with local sightseeing — visit the Ridge, Christ Church, Scandal Point, and the famous Mall Road for shopping. Stroll through the bustling Lakkar Bazaar for souvenirs and enjoy a cozy dinner with stunning hill views. Overnight stay at Shimla.",
            },
            {
              day: "Day 2: Excursion to Kufri and Nearby Attractions",
              detail:
                "After breakfast, enjoy a day trip to Kufri, a scenic hill station just 16 km from Shimla, famous for its snow activities, Himalayan Nature Park, and panoramic mountain views. Visit the Green Valley and Jakhoo Temple, offering stunning vistas of the surrounding hills. Return to Shimla in the evening for leisure and overnight stay.",
            },
            {
              day: "Day 3: Shimla to Manali – Scenic Drive via Kullu Valley",
              detail:
                "Check out from the hotel after breakfast and drive to Manali (approx. 7–8 hours). En route, visit the beautiful Kullu Valley and Pandoh Dam. Experience breathtaking views of the Beas River and enjoy optional river rafting in Kullu. Arrive in Manali by evening, check in to your hotel, and relax. Overnight stay at Manali.",
            },
            {
              day: "Day 4: Manali Local Sightseeing & Solang Valley Visit",
              detail:
                "After breakfast, explore Manali’s popular attractions — Hadimba Devi Temple, Vashisht Hot Springs, Van Vihar, and Tibetan Monastery. In the afternoon, proceed to Solang Valley, known for adventure sports like skiing, paragliding, and snow scooter rides (seasonal). Return to Manali and enjoy the vibrant Mall Road in the evening. Overnight stay at Manali.",
            },
            {
              day: "Day 5: Departure from Manali",
              detail:
                "After breakfast, check out and depart for your onward journey. Relive the memories of snow-capped mountains, pine forests, and unforgettable Himachali experiences. End of the tour.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Shimla",
          end: "Manali",
        },
        {
          id: "pkg2",
          name: "5 Nights 6 Days Manali, Solang & Kasol Adventure Tour",
          // price: "₹19,999",
          description:
            "Experience the best of Himachal with Manali’s snowy peaks, Solang Valley adventures, and Kasol’s riverside serenity — a perfect blend of thrill and peace.",
          days: 6,
          nights: 5,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Embark on a 5 Nights 6 Days adventure tour through Manali, Solang Valley, and Kasol — Himachal’s most picturesque and adventurous destinations. Enjoy snow sports in Solang Valley, soak in hot springs at Vashisht, explore the charming village of Kasol along the Parvati River, and visit Manikaran Sahib for its spiritual peace. This tour combines the thrill of mountain adventure with the serenity of Himalayan landscapes, making it ideal for young travelers, couples, and backpackers seeking both excitement and tranquility.",
          shortItinerary: [
            "Day 1: Arrival in Manali – Local Sightseeing",
            "Day 2: Solang Valley Adventure Activities",
            "Day 3: Excursion to Rohtang Pass / Atal Tunnel (Subject to Permits)",
            "Day 4: Manali to Kasol – En Route Visit Manikaran Sahib",
            "Day 5: Kasol Exploration and Riverside Walk",
            "Day 6: Departure from Kasol / Manali",
          ],
          expect: [
            "Comfortable stays with scenic views",
            "Adventurous snow activities in Solang Valley",
            "Peaceful riverside stay at Kasol",
            "Visits to temples, monasteries, and local cafes",
            "Professional drivers and support throughout the trip",
            "Ideal blend of nature, spirituality, and adventure",
            "Perfect for couples, friends, and explorers",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Manali – Local Sightseeing",
              detail:
                "Arrive in Manali and check in to your hotel. Begin local sightseeing with visits to Hadimba Devi Temple, Vashisht Temple & Hot Springs, Van Vihar, and the Tibetan Monastery. In the evening, stroll along Mall Road and enjoy dinner at a cozy café. Overnight stay at Manali.",
            },
            {
              day: "Day 2: Solang Valley Adventure Activities",
              detail:
                "After breakfast, head to Solang Valley for a day filled with adventure. Try skiing, paragliding, snow scooter rides, or ropeway experiences depending on the season. Enjoy breathtaking views of the surrounding snow peaks. Return to Manali for leisure and overnight stay.",
            },
            {
              day: "Day 3: Excursion to Rohtang Pass / Atal Tunnel (Subject to Permits)",
              detail:
                "Enjoy a scenic drive towards Rohtang Pass or Atal Tunnel (depending on availability and weather). Witness stunning glaciers, mountain peaks, and adventure points along the way. Enjoy snow play and photography before returning to Manali for dinner and overnight stay.",
            },
            {
              day: "Day 4: Manali to Kasol – En Route Visit Manikaran Sahib",
              detail:
                "After breakfast, check out and drive to Kasol (approx. 3–4 hours). En route, visit the sacred Manikaran Sahib Gurudwara known for its natural hot springs. On arrival in Kasol, check in at your hotel or riverside camp. Spend the evening exploring cafes, local markets, and the beautiful Parvati River. Overnight stay at Kasol.",
            },
            {
              day: "Day 5: Kasol Exploration and Riverside Walk",
              detail:
                "After breakfast, enjoy a relaxed day exploring the scenic beauty of Kasol. Take a riverside walk, hike to Chalal village, or relax in cozy cafes. Enjoy the peaceful mountain ambiance before returning to your accommodation for overnight stay.",
            },
            {
              day: "Day 6: Departure from Kasol / Manali",
              detail:
                "After breakfast, check out and depart towards Manali or your onward destination. Trip ends with beautiful memories of snow peaks, adventure, and the serene Himalayan vibe.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Manali",
          end: "Kasol",
        },
      ],
    },
    {
      id: "rajasthan",
      name: "Rajasthan",
      packages: [
        {
          id: "pkg1",
          name: "4 Nights 5 Days Jaipur & Udaipur Heritage Tour",
          // price: "₹18,499",
          description: "Royal palaces, lakes, forts, and Rajasthani culture.",
          days: 5,
          nights: 4,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Immerse yourself in Rajasthan’s royal charm with this 4 Nights 5 Days Jaipur & Udaipur Heritage Tour. Explore the majestic Amber Fort and City Palace of Jaipur, stroll through the pink city’s bazaars, and admire the shimmering lakes of Udaipur — the Venice of the East. This tour combines history, architecture, and culture, offering a perfect escape into the grandeur of royal India.",
          shortItinerary: [
            "Day 1: Arrival in Jaipur – Local Sightseeing – Overnight Stay",
            "Day 2: Jaipur Forts & Palaces Tour – Overnight Stay",
            "Day 3: Drive to Udaipur via Chittorgarh Fort – Overnight Stay",
            "Day 4: Udaipur Sightseeing – City Palace, Lake Pichola – Overnight Stay",
            "Day 5: Departure from Udaipur",
          ],
          expect: [
            "Comfortable transport and stay included",
            "Guided tours of major heritage sites",
            "Authentic Rajasthani cuisine experiences",
            "Easy to Plan and Book",
            "Best in Hospitality and Safety",
            "Cultural performances and local crafts",
            "Perfect for couples, families, or culture lovers",
            "Great Value for Money",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Jaipur – Local Sightseeing – Overnight Stay",
              detail:
                "Arrive in Jaipur, the Pink City of India. Check in at your hotel and freshen up. Visit the iconic Hawa Mahal, City Palace, and Jantar Mantar. Stroll through the local bazaars and enjoy traditional Rajasthani cuisine in the evening. Overnight stay in Jaipur.",
            },
            {
              day: "Day 2: Jaipur Forts & Palaces Tour – Overnight Stay",
              detail:
                "After breakfast, head to Amber Fort, a stunning hilltop fort offering panoramic views. Stop at Jal Mahal for photos, and later visit Nahargarh and Jaigarh Forts. Evening free for shopping and leisure. Overnight stay in Jaipur.",
            },
            {
              day: "Day 3: Drive to Udaipur via Chittorgarh Fort – Overnight Stay",
              detail:
                "Depart for Udaipur after breakfast. En route, explore the grand Chittorgarh Fort, one of India’s largest. Continue to Udaipur, check into your hotel, and relax by the lakeside. Overnight stay in Udaipur.",
            },
            {
              day: "Day 4: Udaipur Sightseeing – City Palace, Lake Pichola – Overnight Stay",
              detail:
                "Start your day with a visit to the magnificent City Palace, followed by Jagdish Temple and Saheliyon-ki-Bari. In the evening, enjoy a serene boat ride on Lake Pichola as the sun sets over the Aravalli hills. Overnight stay in Udaipur.",
            },
            {
              day: "Day 5: Departure from Udaipur",
              detail:
                "After breakfast, check out from your hotel. Depending on your flight/train schedule, you may visit the local markets or Fateh Sagar Lake before departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Jaipur",
          end: "Udaipur",
        },
        {
          id: "pkg2",
          name: "5 Nights 6 Days Jaipur, Jodhpur & Jaisalmer Desert Tour",
          // price: "₹21,999",
          description:
            "Discover Rajasthan’s desert charm, blue city vibes, and golden sands.",
          days: 6,
          nights: 5,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Embark on this 5 Nights 6 Days Rajasthan Desert Adventure covering Jaipur, Jodhpur, and Jaisalmer. Witness royal palaces, desert dunes, camel safaris, and vibrant markets. Perfect for travelers seeking a blend of history, culture, and thrilling experiences in India’s most colorful state.",
          shortItinerary: [
            "Day 1: Arrival in Jaipur – City Tour – Overnight Stay",
            "Day 2: Jaipur Forts Tour – Drive to Jodhpur – Overnight Stay",
            "Day 3: Jodhpur Sightseeing – Mehrangarh Fort – Overnight Stay",
            "Day 4: Drive to Jaisalmer – Evening at Sam Sand Dunes – Overnight Stay in Camp",
            "Day 5: Jaisalmer Sightseeing – Havelis & Fort – Overnight Stay",
            "Day 6: Departure from Jaisalmer",
          ],
          expect: [
            "Comfortable AC transport and hotels included",
            "Local guides at heritage sites",
            "Camel safari and bonfire experience",
            "Cultural dance & music performances in desert camp",
            "Authentic Rajasthani meals",
            "Heritage sightseeing and adventure mix",
            "Professional trip coordination",
            "Great Value for Money",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Jaipur – City Tour – Overnight Stay",
              detail:
                "Arrive in Jaipur and explore City Palace, Hawa Mahal, and Jantar Mantar. Visit local markets and try Rajasthani street food. Overnight stay in Jaipur.",
            },
            {
              day: "Day 2: Jaipur Forts Tour – Drive to Jodhpur – Overnight Stay",
              detail:
                "After breakfast, visit Amber Fort and Jal Mahal. Later, drive to Jodhpur (approx. 6 hrs). Check into the hotel and relax. Overnight stay in Jodhpur.",
            },
            {
              day: "Day 3: Jodhpur Sightseeing – Mehrangarh Fort – Overnight Stay",
              detail:
                "Visit the majestic Mehrangarh Fort and Jaswant Thada. Explore the blue lanes of Jodhpur and Umaid Bhawan Palace. Overnight stay in Jodhpur.",
            },
            {
              day: "Day 4: Drive to Jaisalmer – Evening at Sam Sand Dunes – Overnight Stay in Camp",
              detail:
                "Depart for Jaisalmer. Upon arrival, check into your desert camp at Sam Sand Dunes. Enjoy camel rides, sunset over the dunes, and a cultural evening with Rajasthani music and dance. Overnight stay in tented camp.",
            },
            {
              day: "Day 5: Jaisalmer Sightseeing – Havelis & Fort – Overnight Stay",
              detail:
                "Explore Jaisalmer Fort, Patwon-ki-Haveli, and Gadsisar Lake. In the evening, stroll through local markets for handicrafts and souvenirs. Overnight stay in Jaisalmer.",
            },
            {
              day: "Day 6: Departure from Jaisalmer",
              detail:
                "After breakfast, check out and transfer to Jaisalmer station or airport for your onward journey with beautiful memories of Rajasthan.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Jaipur",
          end: "Jaisalmer",
        },
      ],
    },
    {
      id: "gujarat",
      name: "Gujarat",
      packages: [
        {
          id: "pkg1",
          name: "4 Nights 5 Days Ahmedabad & Dwarka Heritage Tour",
          description:
            "Explore the spiritual and cultural essence of Gujarat — from the sacred Dwarkadhish Temple to the modern charm of Ahmedabad.",
          days: 5,
          nights: 4,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "This 4 Nights 5 Days Ahmedabad & Dwarka Heritage Tour takes you through Gujarat’s spiritual heart and vibrant heritage. Visit ancient temples, Sabarmati Ashram, Somnath, and Dwarka — a perfect mix of devotion, history, and scenic drives along the Arabian coast.",
          shortItinerary: [
            "Day 1: Arrival in Ahmedabad – Sabarmati Ashram & Local Sightseeing",
            "Day 2: Ahmedabad to Dwarka – En Route Jamnagar Visit",
            "Day 3: Dwarka Sightseeing – Dwarkadhish Temple, Bet Dwarka, Rukmini Temple",
            "Day 4: Dwarka to Somnath – Temple Visit & Beach Walk",
            "Day 5: Return to Ahmedabad – Departure",
          ],
          expect: [
            "Visit to Dwarkadhish & Somnath Temples",
            "Cultural exploration of Ahmedabad",
            "Scenic coastal drives",
            "Comfortable transport and accommodation",
            "Ideal for family and spiritual travelers",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Ahmedabad – Sabarmati Ashram & Local Sightseeing",
              detail:
                "Arrive in Ahmedabad and check into your hotel. Visit the famous Sabarmati Ashram, Kankaria Lake, and Akshardham Temple. Explore local markets and stay overnight in Ahmedabad.",
            },
            {
              day: "Day 2: Ahmedabad to Dwarka – En Route Jamnagar Visit",
              detail:
                "After breakfast, drive to Dwarka (approx. 8 hrs). Stop at Jamnagar to visit Bala Hanuman Temple. Continue to Dwarka, check-in, and relax by the evening. Overnight stay at Dwarka.",
            },
            {
              day: "Day 3: Dwarka Sightseeing – Dwarkadhish Temple, Bet Dwarka, Rukmini Temple",
              detail:
                "Visit Dwarkadhish Temple early morning, followed by Bet Dwarka (boat ride) and Rukmini Temple. In the evening, attend the evening aarti at Dwarkadhish Temple. Overnight stay at Dwarka.",
            },
            {
              day: "Day 4: Dwarka to Somnath – Temple Visit & Beach Walk",
              detail:
                "Drive to Somnath via Porbandar. Visit Sudama Temple and Kirti Mandir. At Somnath, explore the famous Somnath Temple and take a peaceful walk at Somnath Beach. Overnight stay at Somnath.",
            },
            {
              day: "Day 5: Return to Ahmedabad – Departure",
              detail:
                "After breakfast, drive back to Ahmedabad. Depending on your schedule, explore local sites or markets before departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Ahmedabad",
          end: "Somnath",
        },
        {
          id: "pkg2",
          name: "5 Nights 6 Days Gujarat Wildlife & White Desert Adventure",
          description:
            "Experience the wild and white sides of Gujarat — Gir National Park and the Rann of Kutch.",
          days: 6,
          nights: 5,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Embark on a 5 Nights 6 Days adventure across Gujarat’s natural and cultural landscapes — from spotting Asiatic lions in Gir National Park to witnessing the stunning White Rann desert of Kutch under moonlight. Ideal for photographers, families, and explorers.",
          shortItinerary: [
            "Day 1: Arrival in Ahmedabad – Drive to Gir National Park",
            "Day 2: Gir Safari Experience – Diu Beach Visit",
            "Day 3: Gir to Bhuj – Local Exploration",
            "Day 4: Great Rann of Kutch – White Desert & Cultural Evening",
            "Day 5: Mandvi Beach & Vijay Vilas Palace",
            "Day 6: Return to Ahmedabad – Departure",
          ],
          expect: [
            "Lion Safari at Gir National Park",
            "White Rann of Kutch exploration",
            "Mandvi Beach relaxation",
            "Cultural dance & music in Kutch",
            "Perfect for adventure & nature lovers",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Ahmedabad – Drive to Gir National Park",
              detail:
                "Arrive at Ahmedabad and drive to Gir (approx. 8 hrs). Check-in to your lodge and relax amidst nature. Overnight stay near Gir.",
            },
            {
              day: "Day 2: Gir Safari Experience – Diu Beach Visit",
              detail:
                "Early morning safari at Gir National Park to spot the Asiatic lions. Later, visit Diu Beach and Fort before returning to Gir for overnight stay.",
            },
            {
              day: "Day 3: Gir to Bhuj – Local Exploration",
              detail:
                "After breakfast, drive to Bhuj. Visit Aina Mahal, Prag Mahal, and Kutch Museum. Overnight stay in Bhuj.",
            },
            {
              day: "Day 4: Great Rann of Kutch – White Desert & Cultural Evening",
              detail:
                "Drive to Dhordo village and explore the mesmerizing White Rann. Enjoy sunset views followed by a cultural dance and music evening. Overnight stay in a traditional Kutchi hut.",
            },
            {
              day: "Day 5: Mandvi Beach & Vijay Vilas Palace",
              detail:
                "Head to Mandvi for a relaxing day by the beach. Visit Vijay Vilas Palace and enjoy local seafood delicacies. Overnight stay in Mandvi or Bhuj.",
            },
            {
              day: "Day 6: Return to Ahmedabad – Departure",
              detail:
                "After breakfast, drive back to Ahmedabad with unforgettable memories of Gujarat’s culture and wilderness.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Ahmedabad",
          end: "Kutch",
        },
      ],
    },
    {
      id: "uttarakhand",
      name: "Uttarakhand",
      packages: [
        {
          id: "pkg1",
          name: "3 Nights 4 Days Mussoorie & Dehradun Escape",
          description:
            "Discover the charming hill stations of Dehradun and Mussoorie. Visit Kempty Falls, Lal Tibba, Robber’s Cave, and explore the scenic beauty of the Doon Valley — a perfect short getaway to the Queen of Hills.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "A refreshing hill station retreat in the heart of Uttarakhand. Experience the misty charm of Mussoorie and the tranquil vibes of Dehradun with scenic drives and local exploration.",
          shortItinerary: [
            "Day 1: Arrival in Dehradun – Sightseeing & Robber’s Cave visit",
            "Day 2: Transfer to Mussoorie – Visit Kempty Falls & Mall Road",
            "Day 3: Explore Gun Hill, Lal Tibba & Company Garden",
            "Day 4: Departure from Dehradun",
          ],
          expect: [
            "Refreshing hill views and waterfalls",
            "Local sightseeing in Dehradun and Mussoorie",
            "Leisure time at Mall Road and scenic photo spots",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival in Dehradun & Local Sightseeing",
              title: "Arrival in Dehradun & Local Sightseeing",
              detail:
                "Arrive in Dehradun, check in to your hotel, and relax. Later, visit Robber’s Cave, Tapkeshwar Temple, and enjoy a walk along Rajpur Road. Overnight stay in Dehradun.",
            },
            {
              day: "Day 2 Dehradun to Mussoorie – Waterfalls & Mall Road",
              title: "Dehradun to Mussoorie – Waterfalls & Mall Road",
              detail:
                "After breakfast, drive to Mussoorie (approx. 2 hours). Visit Kempty Falls, Company Garden, and Mall Road for shopping and local treats. Overnight stay in Mussoorie.",
            },
            {
              day: "Day 3 Mussoorie Exploration",
              title: "Mussoorie Exploration",
              detail:
                "Visit Gun Hill Point for panoramic views, Lal Tibba for sunrise, and Mussoorie Lake. Spend the evening relaxing in your hotel or exploring cafes around the town.",
            },
            {
              day: "Day 4 Departure",
              title: "Departure",
              detail:
                "After breakfast, check out and drive back to Dehradun for departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Dehradun",
          end: "Dehradun",
        },
        {
          id: "pkg2",
          name: "6 Nights 7 Days Nainital – Ranikhet – Jim Corbett Adventure",
          description:
            "Experience the pristine lakes of Nainital, the serene hills of Ranikhet, and the thrilling wildlife of Jim Corbett National Park. A perfect combination of adventure, nature, and relaxation amidst the Himalayas.",
          days: 7,
          nights: 6,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "A complete Uttarakhand circuit offering lakes, wildlife, and hill serenity. From boating in Nainital to jungle safaris in Corbett, this journey captures the state’s best attractions.",
          shortItinerary: [
            "Day 1: Arrival at Nainital – Local Lake Tour",
            "Day 2: Nainital Sightseeing – Snow View & Naina Devi Temple",
            "Day 3: Drive to Ranikhet – Visit Jhula Devi Temple",
            "Day 4: Ranikhet Exploration – Chaubatia & Golf Ground",
            "Day 5: Drive to Jim Corbett – Evening at Leisure",
            "Day 6: Jungle Safari & Nature Walk",
            "Day 7: Departure from Corbett",
          ],
          expect: [
            "Scenic lake views and peaceful hill towns",
            "Wildlife safari adventure in Corbett",
            "Blend of relaxation and exploration in the Himalayas",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival in Nainital & Lake Tour",
              title: "Arrival in Nainital & Lake Tour",
              detail:
                "Arrive at Nainital and check into your hotel. Enjoy boating on Naini Lake and visit nearby lakes like Bhimtal and Sattal. Overnight stay in Nainital.",
            },
            {
              day: "Day 2 Explore Nainital",
              title: "Explore Nainital",
              detail:
                "Visit Snow View Point, Naina Devi Temple, Eco Cave Garden, and Tiffin Top. Enjoy shopping at Mall Road in the evening. Overnight in Nainital.",
            },
            {
              day: "Day 3 Drive to Ranikhet",
              title: "Drive to Ranikhet",
              detail:
                "After breakfast, drive to Ranikhet (approx. 2.5 hours). Visit Jhula Devi Temple and enjoy panoramic views of the Himalayas. Overnight stay in Ranikhet.",
            },
            {
              day: "Day 4 Ranikhet Sightseeing",
              title: "Ranikhet Sightseeing",
              detail:
                "Explore Chaubatia Gardens, Golf Ground, and local markets. Spend a peaceful evening amidst pine forests.",
            },
            {
              day: "Day 5 Drive to Jim Corbett",
              title: "Drive to Jim Corbett",
              detail:
                "Proceed to Jim Corbett National Park (approx. 3 hours). Check-in at resort and enjoy the scenic forest surroundings. Overnight stay near Corbett.",
            },
            {
              day: "Day 6 Jungle Safari & Nature Trails",
              title: "Jungle Safari & Nature Trails",
              detail:
                "Early morning safari in Jim Corbett National Park to spot tigers, elephants, and other wildlife. Later, visit Corbett Museum and Garjia Temple. Overnight stay.",
            },
            {
              day: "Day 7 Departure",
              title: "Departure",
              detail:
                "After breakfast, check out and proceed for departure from Corbett.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Kathgodam",
          end: "Kathgodam",
        },
      ],
    },
    {
      id: "varanasi",
      name: "Varanasi",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Varanasi Spiritual Getaway",
          description:
            "Witness the divine beauty of the Ganges, evening Aarti, and sacred temples in the spiritual capital of India.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Experience the soul of India in this short yet spiritually fulfilling 2 Nights 3 Days Varanasi getaway. Visit the iconic Kashi Vishwanath Temple, witness the mesmerizing Ganga Aarti at Dashashwamedh Ghat, and enjoy a peaceful morning boat ride on the Ganges. This journey offers tranquility, devotion, and cultural immersion in the world’s oldest living city.",
          shortItinerary: [
            "Day 1: Arrival in Varanasi – Evening Ganga Aarti – Overnight Stay",
            "Day 2: Kashi Vishwanath Temple & City Sightseeing – Overnight Stay",
            "Day 3: Morning Boat Ride & Departure",
          ],
          expect: [
            "Evening Ganga Aarti at Dashashwamedh Ghat",
            "Guided visit to Kashi Vishwanath Temple",
            "Morning boat ride on the Ganges",
            "Visit to Sarnath or local temples",
            "Comfortable accommodation & local transport",
            "Peaceful spiritual experience",
            "Perfect weekend pilgrimage",
            "Best for families & spiritual seekers",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Varanasi – Evening Ganga Aarti – Overnight Stay",
              detail:
                "Arrive in Varanasi and check into your hotel. In the evening, head to Dashashwamedh Ghat to witness the grand Ganga Aarti — a sight of thousands of lamps illuminating the river. Overnight stay in Varanasi.",
            },
            {
              day: "Day 2: Kashi Vishwanath Temple & City Sightseeing – Overnight Stay",
              detail:
                "After breakfast, visit the Kashi Vishwanath Temple, Annapurna Temple, and Bharat Mata Temple. Later, explore Banaras Hindu University and the silk weaving center. Evening at leisure. Overnight stay in Varanasi.",
            },
            {
              day: "Day 3: Morning Boat Ride & Departure",
              detail:
                "Wake up early for a sunrise boat ride on the Ganges, watching the ghats come alive with rituals. Return to the hotel, have breakfast, and check out for departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Varanasi",
          end: "Varanasi",
        },
        {
          id: "pkg2",
          name: "4 Nights 5 Days Varanasi – Sarnath – Prayagraj Pilgrimage",
          description:
            "A divine journey through sacred cities — Varanasi, Sarnath, and Prayagraj, offering a blend of spirituality and heritage.",
          days: 5,
          nights: 4,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Embark on this 4 Nights 5 Days spiritual odyssey through Varanasi, Sarnath, and Prayagraj. Witness the powerful Ganga Aarti, explore the Buddhist heritage of Sarnath, and visit the holy confluence at Triveni Sangam in Prayagraj. Perfect for those seeking peace, devotion, and a connection with India’s ancient soul.",
          shortItinerary: [
            "Day 1: Arrival in Varanasi – Ganga Aarti – Overnight Stay",
            "Day 2: Varanasi Temples Tour – Overnight Stay",
            "Day 3: Excursion to Sarnath – Overnight Stay in Varanasi",
            "Day 4: Drive to Prayagraj – Triveni Sangam Visit – Overnight Stay",
            "Day 5: Prayagraj Sightseeing – Departure",
          ],
          expect: [
            "Evening Ganga Aarti on the Ganges",
            "Visit Kashi Vishwanath & Annapurna Temples",
            "Excursion to Sarnath – Dhamek Stupa, Museum",
            "Holy dip at Triveni Sangam in Prayagraj",
            "Comfortable AC transfers & hotels",
            "Authentic local meals & cultural walks",
            "Professional guide and safe arrangements",
            "Ideal for pilgrimage groups & families",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Varanasi – Ganga Aarti – Overnight Stay",
              detail:
                "Arrive in Varanasi and check into your hotel. In the evening, attend the divine Ganga Aarti at Dashashwamedh Ghat. Overnight stay in Varanasi.",
            },
            {
              day: "Day 2: Varanasi Temples Tour – Overnight Stay",
              detail:
                "After breakfast, visit the Kashi Vishwanath Temple, Tulsi Manas Mandir, Bharat Mata Temple, and the Ghats. Enjoy a boat ride in the evening. Overnight stay in Varanasi.",
            },
            {
              day: "Day 3: Excursion to Sarnath – Overnight Stay in Varanasi",
              detail:
                "Drive to Sarnath (10 km) to visit the Dhamek Stupa, Chaukhandi Stupa, and Sarnath Museum — the site where Buddha gave his first sermon. Return to Varanasi for an overnight stay.",
            },
            {
              day: "Day 4: Drive to Prayagraj – Triveni Sangam Visit – Overnight Stay",
              detail:
                "Depart early for Prayagraj (approx. 4 hours). Take a holy dip at the Triveni Sangam — the confluence of Ganga, Yamuna, and Saraswati. Visit Anand Bhavan and Allahabad Fort. Overnight stay in Prayagraj.",
            },
            {
              day: "Day 5: Prayagraj Sightseeing – Departure",
              detail:
                "After breakfast, explore more of Prayagraj if time permits and then depart for your onward journey with divine memories.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Varanasi",
          end: "Prayagraj",
        },
      ],
    },
    {
      id: "rameswaram",
      name: "Rameswaram",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Rameswaram Temple & Beach Getaway",
          description:
            "A short and soulful getaway to Rameswaram — one of India’s holiest pilgrimage sites. Visit the revered Ramanathaswamy Temple, explore Dhanushkodi Beach, and feel the divine calm of this coastal paradise.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "This 2 Nights 3 Days Rameswaram Temple & Beach Getaway is perfect for devotees and travelers seeking peace and spirituality. From the ancient corridors of Ramanathaswamy Temple to the serene shores of Dhanushkodi, this trip blends divinity with natural beauty.",
          shortItinerary: [
            "Day 1: Arrival at Madurai – Transfer to Rameswaram – Temple Visit",
            "Day 2: Dhanushkodi Beach & Adam’s Bridge Sightseeing",
            "Day 3: Visit Ramar Patham – Departure",
          ],
          expect: [
            "Darshan at Ramanathaswamy Temple",
            "Visit Dhanushkodi – the ghost town",
            "Peaceful beach walks and sunrises",
            "Local South Indian cuisine",
            "Perfect for families & spiritual seekers",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Madurai – Transfer to Rameswaram – Temple Visit",
              detail:
                "Arrive at Madurai and drive to Rameswaram (approx. 3 hrs). Check into the hotel and visit the famous Ramanathaswamy Temple known for its long corridors and sacred wells. Enjoy evening prayers at the temple and stay overnight.",
            },
            {
              day: "Day 2: Dhanushkodi Beach & Adam’s Bridge Sightseeing",
              detail:
                "After breakfast, visit Dhanushkodi – the mythical place where Lord Rama built the bridge to Lanka. Explore Adam’s Bridge and the ruins of old Dhanushkodi town. Evening free for leisure at Rameswaram beach.",
            },
            {
              day: "Day 3: Visit Ramar Patham – Departure",
              detail:
                "In the morning, visit Ramar Patham – believed to have Lord Rama’s footprints. Enjoy scenic views from the hilltop before departing to Madurai or your onward destination.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Madurai",
          end: "Rameswaram",
        },
        {
          id: "pkg2",
          name: "3 Nights 4 Days Rameswaram & Dhanushkodi Spiritual Retreat",
          description:
            "Experience Rameswaram’s spiritual essence and coastal charm. Visit the ancient Ramanathaswamy Temple, Adam’s Bridge, Dhanushkodi ruins, and Ramar Patham while enjoying peaceful sunrises and seaside tranquility.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "This 3 Nights 4 Days Rameswaram & Dhanushkodi Spiritual Retreat is designed for travelers who wish to experience devotion and tranquility together. Witness temple rituals, explore Dhanushkodi’s mystique, and visit nearby spiritual landmarks.",
          shortItinerary: [
            "Day 1: Arrival in Madurai – Drive to Rameswaram – Temple Visit",
            "Day 2: Dhanushkodi Excursion & Adam’s Bridge",
            "Day 3: Ramar Patham – Kothandaramaswamy Temple – Local Exploration",
            "Day 4: Return to Madurai – Departure",
          ],
          expect: [
            "Detailed temple visits with spiritual experience",
            "Trip to Dhanushkodi’s historical ruins",
            "Peaceful beach walks and sunrise views",
            "Guided local sightseeing and cultural immersion",
            "Ideal for pilgrims and families",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Madurai – Drive to Rameswaram – Temple Visit",
              detail:
                "Arrive in Madurai and proceed to Rameswaram. After check-in, visit the sacred Ramanathaswamy Temple and take part in the evening aarti. Overnight stay in Rameswaram.",
            },
            {
              day: "Day 2: Dhanushkodi Excursion & Adam’s Bridge",
              detail:
                "After breakfast, enjoy an excursion to Dhanushkodi — visit the old church, railway ruins, and Adam’s Bridge viewpoint. Return to Rameswaram by evening for leisure and shopping.",
            },
            {
              day: "Day 3: Ramar Patham – Kothandaramaswamy Temple – Local Exploration",
              detail:
                "Visit Ramar Patham and Kothandaramaswamy Temple, both sacred to Lord Rama. Later, explore Rameswaram’s local markets and beaches. Overnight stay in Rameswaram.",
            },
            {
              day: "Day 4: Return to Madurai – Departure",
              detail:
                "After breakfast, check out and drive back to Madurai. En route, stop for optional sightseeing or temple visits before departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Madurai",
          end: "Rameswaram",
        },
      ],
    },
    {
      id: "goa",
      name: "Goa",
      packages: [
        {
          id: "basic",
          name: "3 Nights 4 Days North Goa Beach Getaway",
          description:
            "Enjoy the vibrant beaches, nightlife, and adventure of North Goa. Perfect for travelers who love sun, sand, sea, and a dash of excitement. Explore the most happening beaches, taste Goan seafood, and relax under palm trees.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "North Goa is the lively heart of the state, famous for its beaches, forts, and vibrant markets. This package blends leisure and adventure with comfortable stays and local experiences.",
          shortItinerary: [
            "Day 1: Arrival in Goa, leisure at Baga Beach",
            "Day 2: Sightseeing – Calangute, Fort Aguada, Candolim, Aguada Lighthouse",
            "Day 3: Island Trip or Water Sports (Parasailing, Jet Ski, Banana Ride)",
            "Day 4: Visit Anjuna Flea Market and departure",
          ],
          expect: [
            "Stay near the beach in North Goa",
            "Guided sightseeing with private transport",
            "Water sports and optional island trip",
            "Sunset at Fort Aguada and vibrant nightlife",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival in Goa | Baga Beach Evening",
              title: "Arrival in Goa | Baga Beach Evening",
              detail:
                "Arrive at Dabolim Airport or Madgaon station and transfer to your hotel. After check-in, relax and head to Baga Beach for a beautiful sunset. Enjoy the cafes and beachside dinner.",
            },
            {
              day: "Day 2 North Goa Sightseeing",
              title: "North Goa Sightseeing",
              detail:
                "Visit Calangute Beach, Candolim Beach, Fort Aguada, and the lighthouse. Stop by the Aguada Fort viewpoint for ocean views. Evening free for local markets and shacks.",
            },
            {
              day: "Day 3 Adventure & Island Fun",
              title: "Adventure & Island Fun",
              detail:
                "Head for an optional island trip to Grand Island or try exciting water sports like parasailing, jet-ski, and banana rides. Relax by the pool or explore the vibrant night scene.",
            },
            {
              day: "Day 4 Local Market & Departure",
              title: "Local Market & Departure",
              detail:
                "Visit the famous Anjuna Flea Market or Mapusa Market for souvenirs. After breakfast, check out and proceed for your onward journey.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Goa Airport",
          end: "Goa Airport",
        },
        {
          id: "premium",
          name: "4 Nights 5 Days North & South Goa Complete Experience",
          description:
            "A luxury Goa vacation blending North’s liveliness with South’s serenity. Enjoy beaches, churches, waterfalls, and cruises while staying at premium resorts.",
          days: 5,
          nights: 4,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Experience the best of Goa with curated activities and handpicked stays. Explore both North and South, from Baga to Palolem, and from forts to spice plantations.",
          shortItinerary: [
            "Day 1: Arrival and leisure at Calangute Beach",
            "Day 2: North Goa exploration (Forts, Beaches, Markets)",
            "Day 3: South Goa sightseeing (Colva, Palolem, Basilica of Bom Jesus)",
            "Day 4: Dudhsagar Waterfalls & Spice Plantation visit",
            "Day 5: Morning cruise & departure",
          ],
          expect: [
            "Luxury stay in beach resorts",
            "Candlelight dinner or sunset cruise",
            "Cultural and heritage exploration",
            "Private AC cab with guided tours",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival & Beach Leisure",
              title: "Arrival & Beach Leisure",
              detail:
                "Arrive in Goa, check-in at your resort. Spend the evening relaxing at Calangute Beach or enjoy a beachside dinner with live music.",
            },
            {
              day: "Day 2 North Goa Sightseeing",
              title: "North Goa Sightseeing",
              detail:
                "Explore Baga, Candolim, and Fort Aguada. Visit the Aguada Lighthouse and Anjuna Market. Enjoy optional water sports in the evening.",
            },
            {
              day: "Day 3 South Goa Heritage Tour",
              title: "South Goa Heritage Tour",
              detail:
                "Visit Basilica of Bom Jesus, Se Cathedral, Miramar Beach, and Colva. Spend the afternoon at serene Palolem Beach for sunset views.",
            },
            {
              day: "Day 4 Dudhsagar Waterfall & Spice Plantation",
              title: "Dudhsagar Waterfall & Spice Plantation",
              detail:
                "Enjoy a full-day trip to Dudhsagar Waterfalls followed by a visit to a local spice plantation. Taste authentic Goan lunch and learn spice cultivation.",
            },
            {
              day: "Day 5 Morning Cruise & Departure",
              title: "Morning Cruise & Departure",
              detail:
                "After breakfast, enjoy a morning Mandovi River cruise or shopping at Panjim market. Depart with beautiful memories.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Goa Airport",
          end: "Goa Airport",
        },
      ],
    },
    {
      id: "gangtok-darjeeling",
      name: "Gangtok & Darjeeling",
      packages: [
        {
          id: "pkg1",
          name: "4 Nights 5 Days Gangtok & Darjeeling Delight",
          description:
            "A refreshing Himalayan getaway combining the serene monasteries of Gangtok and the colonial charm of Darjeeling. Enjoy views of Kanchenjunga, visit Tsomgo Lake, and sip the world-famous Darjeeling tea.",
          days: 5,
          nights: 4,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Experience the serenity and scenic beauty of the Eastern Himalayas with this 4 Nights 5 Days tour of Gangtok and Darjeeling. Explore monasteries, lakes, tea gardens, and viewpoints offering mesmerizing sunrise views of Kanchenjunga. Ideal for couples, families, and nature lovers seeking a peaceful mountain retreat.",
          shortItinerary: [
            "Day 1: Arrival at NJP/Bagdogra – Transfer to Gangtok – Overnight Stay",
            "Day 2: Gangtok Local Sightseeing – Overnight Stay",
            "Day 3: Excursion to Tsomgo Lake & Baba Mandir – Overnight Stay in Gangtok",
            "Day 4: Transfer to Darjeeling – Evening Leisure – Overnight Stay",
            "Day 5: Tiger Hill Sunrise & Darjeeling Sightseeing – Departure",
          ],
          expect: [
            "Comfortable transport and hotel accommodation",
            "Scenic mountain drives with breathtaking views",
            "Visit to Tsomgo Lake and Baba Mandir",
            "Tea garden walks and Himalayan toy train experience",
            "Perfect for couples, families, and explorers",
            "Guided sightseeing with local insights",
            "Delicious local Sikkimese and Tibetan food",
            "Safe and well-coordinated travel experience",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at NJP/Bagdogra – Transfer to Gangtok – Overnight Stay",
              detail:
                "Upon arrival at NJP Railway Station or Bagdogra Airport, meet our representative and drive to Gangtok (approx. 120 km, 4-5 hrs). Check in at your hotel and enjoy a relaxing evening amidst the hills. Overnight stay in Gangtok.",
            },
            {
              day: "Day 2: Gangtok Local Sightseeing – Overnight Stay",
              detail:
                "After breakfast, explore the key attractions of Gangtok including Tashi View Point, Ganesh Tok, Hanuman Tok, Do Drul Chorten Stupa, Enchey Monastery, and the Flower Exhibition Centre. Evening free for shopping at MG Marg. Overnight stay in Gangtok.",
            },
            {
              day: "Day 3: Excursion to Tsomgo Lake & Baba Mandir – Overnight Stay in Gangtok",
              detail:
                "Enjoy a full-day excursion to the beautiful Tsomgo Lake (12,400 ft) and Baba Harbhajan Singh Mandir. The journey through snow-capped mountains is unforgettable. Return to Gangtok by evening and rest. Overnight stay in Gangtok.",
            },
            {
              day: "Day 4: Transfer to Darjeeling – Evening Leisure – Overnight Stay",
              detail:
                "After breakfast, drive to Darjeeling (approx. 4 hrs). Check into your hotel and relax. Evening free to explore the Mall Road or enjoy a peaceful walk amidst pine trees. Overnight stay in Darjeeling.",
            },
            {
              day: "Day 5: Tiger Hill Sunrise & Darjeeling Sightseeing – Departure",
              detail:
                "Early morning visit to Tiger Hill to witness the spectacular sunrise over Mt. Kanchenjunga. Later, visit Batasia Loop, Ghoom Monastery, Himalayan Mountaineering Institute, and Tea Garden. After breakfast, drive back to NJP/Bagdogra for your onward journey.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Bagdogra",
          end: "Darjeeling",
        },
        {
          id: "pkg2",
          name: "6 Nights 7 Days Complete Sikkim & Darjeeling Experience",
          description:
            "A luxury mountain holiday covering the highlights of Sikkim and Darjeeling — Gangtok, Tsomgo Lake, Baba Mandir, Pelling, and Tiger Hill. Ideal for travelers who seek both relaxation and adventure in the Himalayas.",
          days: 7,
          nights: 6,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "This 7-day Sikkim & Darjeeling tour takes you across the serene landscapes of Gangtok, Pelling, and Darjeeling. Visit ancient monasteries, tranquil lakes, cascading waterfalls, and colonial tea estates — a perfect blend of spirituality and natural beauty.",
          shortItinerary: [
            "Day 1: Arrival at NJP/Bagdogra – Transfer to Gangtok – Overnight Stay",
            "Day 2: Excursion to Tsomgo Lake & Baba Mandir – Overnight Stay",
            "Day 3: Transfer to Pelling via Ravangla – Overnight Stay",
            "Day 4: Pelling Sightseeing – Overnight Stay",
            "Day 5: Transfer to Darjeeling – Evening Leisure – Overnight Stay",
            "Day 6: Darjeeling Sightseeing – Tiger Hill – Overnight Stay",
            "Day 7: Departure from NJP/Bagdogra",
          ],
          expect: [
            "Luxury accommodation in scenic locations",
            "Comfortable AC vehicle for all transfers",
            "Excursions to Tsomgo Lake and Pelling waterfalls",
            "Guided visits to monasteries and tea gardens",
            "Breathtaking sunrise at Tiger Hill",
            "Perfect blend of culture, adventure, and leisure",
            "24/7 travel assistance and coordination",
            "Safe and hygienic travel experience",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at NJP/Bagdogra – Transfer to Gangtok – Overnight Stay",
              detail:
                "Arrive at Bagdogra/NJP and proceed to Gangtok. On arrival, check into your hotel and relax. Evening at leisure. Overnight stay in Gangtok.",
            },
            {
              day: "Day 2: Excursion to Tsomgo Lake & Baba Mandir – Overnight Stay",
              detail:
                "After breakfast, head out for a scenic drive to Tsomgo Lake and Baba Mandir. Optional trip to Nathula Pass (as per permit availability). Return to Gangtok for overnight stay.",
            },
            {
              day: "Day 3: Transfer to Pelling via Ravangla – Overnight Stay",
              detail:
                "Drive to Pelling via picturesque Ravangla. En route visit Buddha Park. On arrival in Pelling, check in and enjoy the serene mountain atmosphere. Overnight stay in Pelling.",
            },
            {
              day: "Day 4: Pelling Sightseeing – Overnight Stay",
              detail:
                "After breakfast, explore Pelling attractions like Rimbi Waterfall, Khecheopalri Lake, Kanchenjunga Falls, and Pemayangtse Monastery. Overnight stay in Pelling.",
            },
            {
              day: "Day 5: Transfer to Darjeeling – Evening Leisure – Overnight Stay",
              detail:
                "After breakfast, drive to Darjeeling (approx. 4 hrs). On arrival, check into your hotel and relax. Explore the Mall Road or enjoy local cafes. Overnight stay in Darjeeling.",
            },
            {
              day: "Day 6: Darjeeling Sightseeing – Tiger Hill – Overnight Stay",
              detail:
                "Early morning visit to Tiger Hill to view the sunrise over Kanchenjunga. Later visit Ghoom Monastery, Batasia Loop, Himalayan Mountaineering Institute, and Tea Garden. Overnight stay in Darjeeling.",
            },
            {
              day: "Day 7: Departure from NJP/Bagdogra",
              detail:
                "After breakfast, transfer to NJP/Bagdogra for your return journey with wonderful Himalayan memories.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Bagdogra",
          end: "Darjeeling",
        },
      ],
    },
    {
      id: "bangalore",
      name: "Bangalore",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Bangalore City & Garden Tour",
          description:
            "A short and refreshing city break exploring Bangalore’s lush gardens, royal palaces, and modern landmarks.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Experience the vibrant charm of Bangalore — the Silicon Valley of India — where tradition meets innovation. This 2 Nights 3 Days City & Garden Tour covers the city’s top attractions including Lalbagh, Cubbon Park, Bangalore Palace, ISKCON Temple, and Vidhana Soudha. Perfect for travelers seeking a balance of nature, architecture, and city life.",
          shortItinerary: [
            "Day 1: Arrival in Bangalore – Local Sightseeing – Overnight Stay",
            "Day 2: Lalbagh Botanical Garden, Bangalore Palace & ISKCON Temple",
            "Day 3: Cubbon Park, Vidhana Soudha & Departure",
          ],
          expect: [
            "Visit the iconic Lalbagh Botanical Garden",
            "Explore the royal Bangalore Palace",
            "Peaceful time at ISKCON Temple",
            "Stroll through Cubbon Park",
            "Ideal for couples and families",
            "Perfect weekend city escape",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Bangalore – Local Sightseeing – Overnight Stay",
              detail:
                "Arrive in Bangalore and check into your hotel. Begin your day visiting Lalbagh Botanical Garden — a paradise of greenery and rare plant species. In the evening, explore MG Road for shopping and local dining. Overnight stay in Bangalore.",
            },
            {
              day: "Day 2: Lalbagh Botanical Garden, Bangalore Palace & ISKCON Temple",
              detail:
                "After breakfast, visit Bangalore Palace, inspired by England’s Windsor Castle. Later, head to ISKCON Temple for a serene spiritual experience. Spend your evening at UB City or Church Street for leisure. Overnight stay in Bangalore.",
            },
            {
              day: "Day 3: Cubbon Park, Vidhana Soudha & Departure",
              detail:
                "Visit the peaceful Cubbon Park and admire the grandeur of Vidhana Soudha — the state legislature building. Depending on your departure time, enjoy a visit to the National Gallery of Modern Art before heading home.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Bangalore",
          end: "Bangalore",
        },
        {
          id: "pkg2",
          name: "3 Nights 4 Days Bangalore, Mysore & Srirangapatna Tour",
          description:
            "A delightful cultural and heritage trip through Karnataka’s jewels — Bangalore, Mysore, and the historic town of Srirangapatna.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Uncover the perfect blend of culture, history, and architecture with this 3 Nights 4 Days Bangalore–Mysore–Srirangapatna tour. From royal palaces and sacred temples to ancient forts and scenic viewpoints, this journey is a perfect escape into Karnataka’s regal past.",
          shortItinerary: [
            "Day 1: Arrival in Bangalore – City Tour",
            "Day 2: Drive to Mysore – Chamundi Hills – Mysore Palace",
            "Day 3: Srirangapatna Sightseeing – Mysore Zoo – Brindavan Gardens",
            "Day 4: Return to Bangalore – Departure",
          ],
          expect: [
            "Visit Mysore Palace and Chamundi Hills",
            "Explore historic Srirangapatna fort and temples",
            "Evening light show at Brindavan Gardens",
            "Relaxed city experiences in Bangalore",
            "Perfect for families and heritage lovers",
            "Comfortable transfers and guided visits",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Bangalore – City Tour",
              detail:
                "Arrive in Bangalore and check into your hotel. Visit Lalbagh Botanical Garden, Cubbon Park, Vidhana Soudha, and Bangalore Palace. Evening leisure at UB City Mall or Brigade Road. Overnight stay in Bangalore.",
            },
            {
              day: "Day 2: Drive to Mysore – Chamundi Hills – Mysore Palace",
              detail:
                "After breakfast, drive to Mysore (approx. 3 hrs). Visit Chamundi Hills Temple and the grand Mysore Palace — a masterpiece of Indo-Saracenic architecture. Explore local markets in the evening. Overnight stay in Mysore.",
            },
            {
              day: "Day 3: Srirangapatna Sightseeing – Mysore Zoo – Brindavan Gardens",
              detail:
                "After breakfast, head to Srirangapatna — the historic capital of Tipu Sultan. Visit Ranganathaswamy Temple, Tipu’s Summer Palace, and Gumbaz. In the evening, enjoy the musical fountain show at Brindavan Gardens. Overnight stay in Mysore.",
            },
            {
              day: "Day 4: Return to Bangalore – Departure",
              detail:
                "Drive back to Bangalore after breakfast. Depending on your schedule, visit ISKCON Temple or shop for souvenirs before your return journey.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Bangalore",
          end: "Bangalore",
        },
      ],
    },
    {
      id: "kolkata",
      name: "Kolkata",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Kolkata Heritage & Culture Tour",
          description:
            "Discover the soul of Kolkata — its colonial charm, vibrant culture, and timeless heritage in this short city tour.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Kolkata, often called the City of Joy, is known for its rich colonial history, literature, food, and spirituality. This package is perfect for travelers who want to experience the art, heritage, and warmth of this vibrant city in a short span.",
          shortItinerary: [
            "Day 1: Arrival & Local Sightseeing",
            "Day 2: Heritage Tour & Cultural Evening",
            "Day 3: Temples & Departure",
          ],
          expect: [
            "Visit iconic landmarks like Victoria Memorial, Howrah Bridge, and St. Paul’s Cathedral",
            "Experience local culture at College Street & Indian Coffee House",
            "Seek blessings at Kalighat and Dakshineswar temples",
            "Enjoy Kolkata’s street food and tram rides",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival & City Highlights",
              title: "Arrival & City Highlights",
              detail:
                "Arrive in Kolkata and transfer to your hotel. Visit Victoria Memorial, Howrah Bridge, and Eden Gardens. In the evening, explore Park Street — Kolkata’s nightlife and dining hub.",
            },
            {
              day: "Day 2 Colonial Heritage & Culture",
              title: "Colonial Heritage & Culture",
              detail:
                "Begin your day with St. Paul’s Cathedral and Indian Museum. Later, visit College Street and the famous Indian Coffee House. Experience a traditional Bengali dinner with live Rabindra Sangeet performance.",
            },
            {
              day: "Day 3 Spiritual Trail & Departure",
              title: "Spiritual Trail & Departure",
              detail:
                "Visit Dakshineswar Kali Temple and Belur Math on the banks of the Hooghly River. Later, transfer to the airport or railway station for departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Kolkata",
          end: "Kolkata",
        },
        {
          id: "pkg2",
          name: "3 Nights 4 Days Kolkata & Sunderbans Adventure",
          description:
            "A perfect mix of culture and wilderness — from the colonial charm of Kolkata to the exotic mangrove forests of the Sunderbans.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "This tour combines Kolkata’s urban elegance with the thrill of nature. Explore the city's heritage before heading to the world’s largest mangrove forest — the Sunderbans, where tigers roam through tidal waterways.",
          shortItinerary: [
            "Day 1: Arrival & Kolkata Sightseeing",
            "Day 2: Sunderbans Jungle Cruise",
            "Day 3: Village Walk & Tiger Reserve Visit",
            "Day 4: Return to Kolkata & Departure",
          ],
          expect: [
            "Experience Kolkata’s heritage and charm",
            "Sail through the Sunderbans mangrove creeks",
            "Spot exotic wildlife including the Royal Bengal Tiger (if lucky)",
            "Enjoy local village hospitality and folk performances",
          ],
          itinerary: [
            {
              day: "Day 1 Welcome to Kolkata",
              title: "Welcome to Kolkata",
              detail:
                "Arrive and check in at the hotel. Visit Howrah Bridge, Victoria Memorial, and Marble Palace. Stroll along the Hooghly River and enjoy local sweets like Rasgulla and Mishti Doi.",
            },
            {
              day: "Day 2 Journey to Sunderbans",
              title: "Journey to Sunderbans",
              detail:
                "Early morning transfer to Godkhali Jetty. Board your boat for the Sunderbans cruise. Explore narrow creeks and witness the serene beauty of the delta. Stay overnight at a jungle resort.",
            },
            {
              day: "Day 3 Sunderbans Exploration",
              title: "Sunderbans Exploration",
              detail:
                "Visit Sajnekhali Watch Tower and Dobanki Canopy Walk. Enjoy birdwatching and keep an eye out for crocodiles and tigers. In the evening, enjoy a folk dance show by local villagers.",
            },
            {
              day: "Day 4 Return to Kolkata",
              title: "Return to Kolkata",
              detail:
                "After breakfast, take a return boat ride to Godkhali and drive back to Kolkata. Transfer to airport or railway station for departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Kolkata",
          end: "Kolkata",
        },
      ],
    },
    {
      id: "varanasi",
      name: "Varanasi",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Varanasi Spiritual Experience",
          description:
            "Witness the divine aura of Varanasi with sacred rituals, serene ghats, and ancient temples in this short spiritual getaway.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Varanasi — the spiritual capital of India — is a city that awakens the soul. With this package, experience the Ganga Aarti, temple visits, and peaceful morning boat rides on the holy river.",
          shortItinerary: [
            "Day 1: Arrival & Evening Ganga Aarti",
            "Day 2: Morning Boat Ride & Temple Tour",
            "Day 3: Sarnath Excursion & Departure",
          ],
          expect: [
            "Witness the mesmerizing Ganga Aarti at Dashashwamedh Ghat",
            "Explore Kashi Vishwanath Temple and ancient ghats",
            "Take a serene sunrise boat ride on the Ganges",
            "Visit Sarnath — the place where Buddha gave his first sermon",
          ],
          itinerary: [
            {
              day: "Day 1",
              title: "Arrival & Evening Aarti",
              details:
                "Arrive in Varanasi and check into your hotel. In the evening, visit Dashashwamedh Ghat to witness the famous Ganga Aarti — a spiritual ceremony that fills the air with chants and lamps.",
            },
            {
              day: "Day 2",
              title: "Temple Tour & Local Exploration",
              details:
                "Start your day with a sunrise boat ride on the Ganges. Later, visit Kashi Vishwanath Temple, Bharat Mata Temple, and Banaras Hindu University. Explore local markets for silk sarees and street food.",
            },
            {
              day: "Day 3",
              title: "Sarnath & Departure",
              details:
                "After breakfast, drive to Sarnath — an important Buddhist site. Visit Dhamek Stupa and Archaeological Museum. Return to Varanasi for your onward journey.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Varanasi",
          end: "Varanasi",
        },
        {
          id: "pkg2",
          name: "3 Nights 4 Days Varanasi–Prayagraj–Ayodhya Pilgrimage Tour",
          description:
            "A divine circuit covering three sacred cities — Varanasi, Prayagraj, and Ayodhya — where spirituality and history blend seamlessly.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Immerse yourself in India’s holiest pilgrimage route. This journey takes you through the spiritual heart of North India — from the ghats of Varanasi to the Sangam of Prayagraj and the birthplace of Lord Rama in Ayodhya.",
          shortItinerary: [
            "Day 1: Arrival & Ganga Aarti at Varanasi",
            "Day 2: Prayagraj Visit (Triveni Sangam)",
            "Day 3: Ayodhya Temple Tour",
            "Day 4: Return to Varanasi & Departure",
          ],
          expect: [
            "Experience the divine Ganga Aarti in Varanasi",
            "Take a holy dip at Triveni Sangam in Prayagraj",
            "Visit Ram Janmabhoomi Temple and Hanuman Garhi in Ayodhya",
            "Enjoy peaceful spiritual vibes and ancient architecture",
          ],
          itinerary: [
            {
              day: "Day 1",
              title: "Arrival in Varanasi",
              details:
                "Arrive and check into your hotel. In the evening, witness the spiritual Ganga Aarti at Dashashwamedh Ghat. Overnight stay in Varanasi.",
            },
            {
              day: "Day 2",
              title: "Excursion to Prayagraj",
              details:
                "Early morning drive to Prayagraj. Visit the sacred Triveni Sangam — the confluence of Ganga, Yamuna, and Saraswati rivers. Explore Anand Bhavan and return to Varanasi by evening.",
            },
            {
              day: "Day 3",
              title: "Visit to Ayodhya",
              details:
                "Drive to Ayodhya, the birthplace of Lord Rama. Visit Ram Janmabhoomi Temple, Hanuman Garhi, and Kanak Bhawan. Return to Varanasi for overnight stay.",
            },
            {
              day: "Day 4",
              title: "Departure",
              details:
                "Enjoy a relaxed morning. After breakfast, check out and transfer to airport or railway station for departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Varanasi",
          end: "Varanasi",
        },
      ],
    },
    {
      id: "hyderabad",
      name: "Hyderabad",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Hyderabad Heritage & City Tour",
          description:
            "Explore Hyderabad’s royal charm with visits to Charminar, Golconda Fort, Chowmahalla Palace, and Mecca Masjid. Enjoy authentic Hyderabadi biryani and experience the old-world beauty of the City of Pearls.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Uncover Hyderabad’s vibrant mix of history, culture, and flavors on this 2 Nights 3 Days Heritage Tour. Visit ancient forts, royal palaces, and local markets while tasting the city’s world-famous biryani. A perfect short trip for couples, families, or solo travelers.",
          shortItinerary: [
            "Day 1: Arrival – Charminar, Mecca Masjid & Laad Bazaar – Overnight Stay",
            "Day 2: Golconda Fort, Qutb Shahi Tombs & Chowmahalla Palace – Overnight Stay",
            "Day 3: Birla Mandir, Hussain Sagar Lake & Departure",
          ],
          expect: [
            "Comfortable transport and accommodation",
            "Guided heritage tours",
            "Visits to major landmarks and bazaars",
            "Authentic Hyderabadi cuisine",
            "Photography-friendly spots",
            "Flexible itinerary with local experiences",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Charminar, Mecca Masjid & Laad Bazaar – Overnight Stay",
              detail:
                "Arrive in Hyderabad and check into your hotel. Begin your sightseeing with the iconic Charminar and nearby Mecca Masjid. Explore the colorful Laad Bazaar known for bangles and pearls. Overnight stay in Hyderabad.",
            },
            {
              day: "Day 2: Golconda Fort, Qutb Shahi Tombs & Chowmahalla Palace – Overnight Stay",
              detail:
                "After breakfast, visit the majestic Golconda Fort and Qutb Shahi Tombs. Later, explore Chowmahalla Palace, the seat of Nizami splendor. Enjoy evening leisure time at Necklace Road. Overnight stay in Hyderabad.",
            },
            {
              day: "Day 3: Birla Mandir, Hussain Sagar Lake & Departure",
              detail:
                "Visit the peaceful Birla Mandir and take a boat ride at Hussain Sagar Lake. Explore the Lumbini Park before departure with sweet memories of Hyderabad’s royal charm.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Hyderabad",
          end: "Hyderabad",
        },
        {
          id: "pkg2",
          name: "3 Nights 4 Days Hyderabad–Ramoji Film City–Heritage Experience",
          description:
            "A complete Hyderabad experience covering the city’s history, entertainment, and modern charm with visits to Ramoji Film City, Golconda Fort, Salar Jung Museum, and Hussain Sagar Lake.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Enjoy an unforgettable 3 Nights 4 Days vacation in Hyderabad — explore Ramoji Film City, witness the grandeur of Golconda Fort, and admire the rich art collections at Salar Jung Museum. This tour perfectly blends culture, fun, and relaxation.",
          shortItinerary: [
            "Day 1: Arrival & Hyderabad City Tour – Overnight Stay",
            "Day 2: Full Day Ramoji Film City Tour – Overnight Stay",
            "Day 3: Golconda Fort, Salar Jung Museum & Hussain Sagar – Overnight Stay",
            "Day 4: Shopping & Departure",
          ],
          expect: [
            "Comfortable transport and stays",
            "Entry tickets to Ramoji Film City",
            "Guided sightseeing and photography points",
            "Cultural and modern city experiences",
            "Family-friendly itinerary",
            "Authentic food and souvenirs",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival & Hyderabad City Tour – Overnight Stay",
              detail:
                "Arrive in Hyderabad and explore Charminar, Mecca Masjid, and Laad Bazaar. Check into your hotel and enjoy leisure time at Necklace Road or Hussain Sagar Lake.",
            },
            {
              day: "Day 2: Full Day Ramoji Film City Tour – Overnight Stay",
              detail:
                "After breakfast, spend the full day at Ramoji Film City — Asia’s largest film studio complex. Enjoy live shows, theme rides, and movie sets. Return to hotel for overnight stay.",
            },
            {
              day: "Day 3: Golconda Fort, Salar Jung Museum & Hussain Sagar – Overnight Stay",
              detail:
                "Visit Golconda Fort, Salar Jung Museum, and Chowmahalla Palace. In the evening, enjoy a boat ride at Hussain Sagar Lake and visit Lumbini Park’s laser show. Overnight stay in Hyderabad.",
            },
            {
              day: "Day 4: Shopping & Departure",
              detail:
                "Explore local markets for pearls and bangles. Enjoy breakfast and check out. Drop-off at the airport or station for onward journey.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Hyderabad",
          end: "Hyderabad",
        },
      ],
    },
    {
      id: "chennai",
      name: "Chennai",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Chennai City & Marina Beach Tour",
          description:
            "A short and refreshing city getaway to experience Chennai’s blend of culture, heritage, and coastal charm.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "This Chennai city tour is ideal for travelers who want to experience the essence of Tamil Nadu’s capital in a short span. Explore famous landmarks like Marina Beach, Fort St. George, Santhome Cathedral, and Kapaleeshwarar Temple, while also enjoying the city’s delicious South Indian cuisine.",
          shortItinerary: [
            "Day 1: Arrival in Chennai – Marina Beach & City Walk",
            "Day 2: Temple Visits & Cultural Tour",
            "Day 3: Shopping & Departure",
          ],
          expect: [
            "Walk along the world-famous Marina Beach.",
            "Admire the ancient Dravidian architecture at Kapaleeshwarar Temple.",
            "Visit Fort St. George and St. Mary’s Church — British-era heritage sites.",
            "Shop for silk sarees and handicrafts at T. Nagar market.",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival & Beachside Stroll",
              title: "Arrival & Beachside Stroll",
              detail:
                "Arrive in Chennai, check-in to your hotel, and relax. In the evening, enjoy a scenic walk at Marina Beach followed by dinner at a local restaurant.",
            },
            {
              day: "Day 2 Cultural Exploration",
              title: "Cultural Exploration",
              detail:
                "Visit Kapaleeshwarar Temple, Fort St. George, Santhome Cathedral, and the Government Museum. In the evening, attend a classical dance performance or explore the city lights.",
            },
            {
              day: "Day 3 Shopping & Departure",
              title: "Shopping & Departure",
              detail:
                "After breakfast, explore T. Nagar and Pondy Bazaar for shopping before heading to the airport or railway station.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Chennai",
          end: "Chennai",
        },
        {
          id: "pkg2",
          name: "3 Nights 4 Days Chennai–Mahabalipuram–Kanchipuram Heritage Tour",
          description:
            "A culturally enriching South Indian circuit that unveils Tamil Nadu’s timeless temples and coastal beauty.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Experience the ancient heritage of Tamil Nadu with this classic triangle tour connecting Chennai, Mahabalipuram, and Kanchipuram. Witness world-famous Dravidian temples, intricate stone carvings, and the coastal charm of Mahabalipuram’s shore temples.",
          shortItinerary: [
            "Day 1: Arrival in Chennai & Sightseeing",
            "Day 2: Chennai to Mahabalipuram – Rock-Cut Marvels",
            "Day 3: Mahabalipuram to Kanchipuram – Temple Tour",
            "Day 4: Return to Chennai & Departure",
          ],
          expect: [
            "UNESCO World Heritage temples of Mahabalipuram.",
            "Ancient silk weaving centers of Kanchipuram.",
            "Historic sites like Fort St. George and Santhome Basilica.",
            "Relaxation along the Bay of Bengal coastline.",
          ],
          itinerary: [
            {
              day: "Day 1 Welcome to Chennai",
              title: "Welcome to Chennai",
              detail:
                "Arrive in Chennai and explore Fort St. George, Marina Beach, and Kapaleeshwarar Temple. Overnight stay in Chennai.",
            },
            {
              day: "Day 2 Transfer to Mahabalipuram",
              title: "Transfer to Mahabalipuram",
              detail:
                "Drive to Mahabalipuram (1.5 hours). Visit Shore Temple, Arjuna’s Penance, and Five Rathas. Enjoy seafood by the beach. Overnight stay in Mahabalipuram.",
            },
            {
              day: "Day 3 Explore Kanchipuram – City of Temples",
              title: "Explore Kanchipuram – City of Temples",
              detail:
                "Travel to Kanchipuram (2 hours). Visit Ekambareswarar Temple, Kailasanathar Temple, and silk saree workshops. Overnight stay in Chennai.",
            },
            {
              day: "Day 4 Return & Departure",
              title: "Return & Departure",
              detail:
                "After breakfast, return to Chennai for your onward journey with fond memories.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Chennai",
          end: "Chennai",
        },
      ],
    },
    {
      id: "agra",
      name: "Agra",
      packages: [
        {
          id: "pkg1",
          name: "2 Nights 3 Days Agra Heritage Tour",
          description:
            "A short yet immersive journey through Agra’s architectural marvels, Mughal history, and local flavors.",
          days: 3,
          nights: 2,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "This compact Agra tour offers you the chance to witness the beauty of the Taj Mahal, explore the grandeur of Agra Fort, and walk through the vibrant streets of this historic Mughal city. Perfect for weekend travelers and history lovers.",
          shortItinerary: [
            "Day 1: Arrival in Agra & Agra Fort Visit",
            "Day 2: Taj Mahal Sunrise Tour & Local Sights",
            "Day 3: Fatehpur Sikri Excursion & Departure",
          ],
          expect: [
            "Marvel at the sunrise view of the Taj Mahal.",
            "Discover Mughal architecture at Agra Fort.",
            "Explore Fatehpur Sikri — a UNESCO World Heritage site.",
            "Enjoy local delicacies like Agra petha and Mughlai dishes.",
          ],
          itinerary: [
            {
              day: " Day 1 Arrival & Fort Tour",
              title: "Arrival & Fort Tour",
              detail:
                "Arrive in Agra and check into your hotel. Visit Agra Fort in the afternoon and enjoy sunset views of the Taj Mahal from Mehtab Bagh.",
            },
            {
              day: "Day 2 Taj Mahal & Local Exploration",
              title: "Taj Mahal & Local Exploration",
              detail:
                "Early morning visit to the Taj Mahal for a sunrise experience. Later, explore Itmad-ud-Daulah’s Tomb, the local markets, and sample traditional Mughlai cuisine.",
            },
            {
              day: "Day 3 Fatehpur Sikri & Departure",
              title: "Fatehpur Sikri & Departure",
              detail:
                "After breakfast, drive to Fatehpur Sikri to visit Buland Darwaza and Jodha Bai’s Palace. Return to Agra and proceed for your onward journey.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Agra",
          end: "Agra",
        },
        {
          id: "pkg2",
          name: "3 Nights 4 Days Golden Triangle Tour (Delhi–Agra–Jaipur)",
          description:
            "India’s most popular travel circuit — a perfect blend of history, architecture, and culture across three iconic cities.",
          days: 4,
          nights: 3,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "Explore the legendary cities of Delhi, Agra, and Jaipur in this golden triangle route. Witness Mughal and Rajput grandeur, colorful bazaars, and architectural wonders that define India’s heritage.",
          shortItinerary: [
            "Day 1: Arrival in Delhi & City Tour",
            "Day 2: Delhi to Agra – Taj Mahal Visit",
            "Day 3: Agra to Jaipur via Fatehpur Sikri",
            "Day 4: Jaipur Sightseeing & Departure",
          ],
          expect: [
            "Visit the Taj Mahal, Red Fort, Qutub Minar, and Amber Fort.",
            "Experience three royal cities in one trip.",
            "Shop for handicrafts, jewels, and traditional Indian attire.",
            "Enjoy authentic North Indian cuisine and cultural performances.",
          ],
          itinerary: [
            {
              day: "Day 1 Delhi Arrival & Tour",
              title: "Delhi Arrival & Tour",
              detail:
                "Arrive in Delhi and visit India Gate, Rashtrapati Bhavan, Qutub Minar, and Lotus Temple. Overnight stay in Delhi.",
            },
            {
              day: "Day 2 Delhi to Agra",
              title: "Delhi to Agra",
              detail:
                "Drive to Agra (4 hours). Visit the Taj Mahal and Agra Fort. In the evening, explore local markets and dine at a rooftop restaurant.",
            },
            {
              day: "Day 3 Agra to Jaipur via Fatehpur Sikri",
              title: "Agra to Jaipur via Fatehpur Sikri",
              detail:
                "After breakfast, depart for Jaipur with an en-route visit to Fatehpur Sikri. Arrive in Jaipur and relax at the hotel.",
            },
            {
              day: "Day 4 Jaipur Sightseeing & Departure",
              title: "Jaipur Sightseeing & Departure",
              detail:
                "Visit Amber Fort, City Palace, and Hawa Mahal. Later, transfer to the airport or railway station for departure.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Delhi",
          end: "Jaipur",
        },
      ],
    },
    {
      id: "4dham",
      name: "Char Dham Yatra",
      packages: [
        {
          id: "pkg1",
          name: "12 Nights 13 Days Char Dham Pilgrimage Tour",
          description:
            "Embark on a sacred journey to the four divine abodes of Lord Vishnu — Badrinath, Dwarka, Puri, and Rameswaram — representing the spiritual corners of India.",
          days: 13,
          nights: 12,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "The Char Dham Yatra is a revered pilgrimage covering India’s four sacred shrines — Badrinath in the North, Dwarka in the West, Puri in the East, and Rameswaram in the South. This 13-day journey offers a spiritually uplifting experience, blending divine darshans, cultural heritage, and serene natural beauty. Perfect for devotees and travelers seeking peace, purpose, and connection with the divine.",
          shortItinerary: [
            "Day 1: Arrival in Delhi & Spiritual Orientation",
            "Day 2: Delhi to Haridwar – Gateway to Devotion",
            "Day 3: Haridwar to Badrinath – Himalayan Drive",
            "Day 4: Badrinath Temple Visit & Local Sights",
            "Day 5: Fly to Dwarka via Ahmedabad",
            "Day 6: Dwarka & Bet Dwarka Visit",
            "Day 7: Dwarka to Puri (Flight via Bhubaneswar)",
            "Day 8: Puri Jagannath Temple & Konark Excursion",
            "Day 9: Fly to Madurai & Drive to Rameswaram",
            "Day 10: Rameswaram Temple Darshan & Dhanushkodi",
            "Day 11: Return to Madurai & Leisure",
            "Day 12: Fly to Delhi",
            "Day 13: Departure with Blessings",
          ],
          expect: [
            "Seek blessings at all four sacred Vishnu temples — Badrinath, Dwarka, Puri, and Rameswaram.",
            "Witness the Ganga Aarti at Haridwar and the Jagannath Rath Yatra traditions at Puri.",
            "Experience the divine energy of the Himalayas and coastal serenity of Rameswaram.",
            "Immerse yourself in India’s diverse spiritual cultures and temple architecture.",
            "Travel seamlessly with comfortable transfers and guided temple visits.",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival in Delhi",
              title: "Arrival in Delhi & Orientation",
              detail:
                "Arrive in Delhi and check in to your hotel. Attend an evening briefing about the Char Dham Yatra and visit Akshardham Temple. Overnight stay in Delhi.",
            },
            {
              day: "Day 2 Delhi to Haridwar",
              title: "Haridwar – Gateway to the Gods",
              detail:
                "Drive to Haridwar (5-6 hrs). Visit Har Ki Pauri and witness the mesmerizing Ganga Aarti in the evening. Overnight stay in Haridwar.",
            },
            {
              day: "Day 3 Haridwar to Badrinath",
              title: "Journey to Badrinath",
              detail:
                "Early morning scenic drive through the Himalayas to Badrinath. En route, stop at Devprayag and Rudraprayag — confluences of sacred rivers. Overnight stay in Badrinath.",
            },
            {
              day: "Day 4 Badrinath Temple Visit",
              title: "Divine Badrinath Darshan",
              detail:
                "Attend early morning prayers at the Badrinath Temple, dedicated to Lord Vishnu. Visit Mana Village — the last Indian village before the Tibet border. Evening at leisure.",
            },
            {
              day: "Day 5 Fly to Dwarka",
              title: "Badrinath to Dwarka via Ahmedabad",
              detail:
                "Fly from Dehradun to Ahmedabad and transfer to Dwarka (8 hrs). Rest upon arrival and prepare for next day’s temple visit.",
            },
            {
              day: "Day 6 Dwarka & Bet Dwarka Visit",
              title: "Sacred Dwarka Exploration",
              detail:
                "Visit the Dwarkadhish Temple, Nageshwar Jyotirlinga, and Bet Dwarka Island. Attend evening aarti on the Dwarka Ghat. Overnight stay in Dwarka.",
            },
            {
              day: "Day 7 Fly to Puri",
              title: "Dwarka to Puri via Bhubaneswar",
              detail:
                "Fly to Bhubaneswar and drive to Puri. Relax by the beach or attend the evening aarti at Jagannath Temple.",
            },
            {
              day: "Day 8 Puri & Konark Excursion",
              title: "Divine Puri & Sun Temple Visit",
              detail:
                "Attend morning darshan at Jagannath Temple. Later, visit Konark Sun Temple and Chandrabhaga Beach. Overnight stay in Puri.",
            },
            {
              day: "Day 9 Puri to Rameswaram",
              title: "Fly to Madurai & Drive to Rameswaram",
              detail:
                "Fly to Madurai and drive to Rameswaram. Check into your hotel and rest after a long travel day.",
            },
            {
              day: "Day 10 Rameswaram Temple Visit",
              title: "Rameswaram Darshan & Dhanushkodi",
              detail:
                "Visit the Ramanathaswamy Temple for early morning rituals. Explore Dhanushkodi Beach and the ancient floating stone bridge site. Overnight stay in Rameswaram.",
            },
            {
              day: "Day 11 Return to Madurai",
              title: "Madurai Sightseeing & Leisure",
              detail:
                "Drive back to Madurai and explore Meenakshi Temple and the local markets. Overnight stay in Madurai.",
            },
            {
              day: "Day 12 Fly Back to Delhi",
              title: "Return to Delhi",
              detail:
                "Board your flight to Delhi. Evening free for shopping or optional visit to India Gate and local temples.",
            },
            {
              day: "Day 13 Departure",
              title: "Farewell with Blessings",
              detail:
                "After breakfast, transfer to the airport for your onward journey. Depart with divine memories and blessings from the four sacred dhams.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Delhi",
          end: "Delhi",
        },
      ],
    },
    {
      id: "jyotirlinga-yatra",
      name: "12 Jyotirlinga Yatra",
      packages: [
        {
          id: "pkg1",
          name: "18 Nights 19 Days 12 Jyotirlinga Darshan Yatra",
          description:
            "A sacred pilgrimage across India visiting all 12 Jyotirlingas of Lord Shiva — from Somnath in the West to Rameswaram in the South, this divine circuit unites the soul with the essence of devotion and spirituality.",
          days: 19,
          nights: 18,
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          intro:
            "The 12 Jyotirlinga Yatra is one of the holiest pilgrimages for devotees of Lord Shiva. Each Jyotirlinga represents a unique manifestation of the Lord, spread across India’s spiritual landscape. This 19-day journey takes you through all twelve temples — Somnath, Mallikarjun, Mahakaleshwar, Omkareshwar, Kedarnath, Bhimashankar, Kashi Vishwanath, Trimbakeshwar, Baidyanath, Nageshwar, Rameswaram, and Grishneshwar — blending devotion, culture, and heritage into one unforgettable experience.",
          shortItinerary: [
            "Day 1: Arrival in Somnath (Gujarat)",
            "Day 2: Somnath Temple Darshan & Transfer to Dwarka",
            "Day 3: Visit Nageshwar Jyotirlinga & Fly to Hyderabad",
            "Day 4: Mallikarjun Temple (Srisailam) Visit",
            "Day 5: Fly to Indore & Drive to Omkareshwar",
            "Day 6: Omkareshwar & Mahakaleshwar Darshan (Ujjain)",
            "Day 7: Fly to Pune & Drive to Bhimashankar",
            "Day 8: Bhimashankar Darshan & Drive to Nashik",
            "Day 9: Trimbakeshwar Temple Visit",
            "Day 10: Fly to Varanasi – Kashi Vishwanath Temple",
            "Day 11: Fly to Deoghar – Baidyanath Temple",
            "Day 12: Baidyanath Darshan & Fly to Delhi",
            "Day 13: Delhi to Haridwar – Drive to Kedarnath Base",
            "Day 14: Kedarnath Temple Darshan",
            "Day 15: Return from Kedarnath & Fly to Madurai",
            "Day 16: Rameswaram Temple Visit",
            "Day 17: Fly to Aurangabad – Grishneshwar Temple",
            "Day 18: Leisure & Reflection in Aurangabad",
            "Day 19: Departure from Mumbai",
          ],
          expect: [
            "Seek blessings at all 12 Jyotirlingas of Lord Shiva across India.",
            "Experience the divine vibration of each temple steeped in ancient legends.",
            "Enjoy seamless travel with flights, transfers, and guided temple visits.",
            "Witness India’s diversity — from Himalayan shrines to coastal temples.",
            "Ideal for devotees, spiritual travelers, and cultural explorers.",
          ],
          itinerary: [
            {
              day: "Day 1 Arrival in Somnath",
              title: "Somnath Temple Darshan",
              detail:
                "Arrive in Somnath, Gujarat. Visit the first Jyotirlinga — Somnath Temple, located on the shores of the Arabian Sea. Attend evening aarti. Overnight stay in Somnath.",
            },
            {
              day: "Day 2 Dwarka & Nageshwar Visit",
              title: "Nageshwar Jyotirlinga",
              detail:
                "Drive to Dwarka and visit the Nageshwar Jyotirlinga Temple, one of the 12 sacred Shiva shrines. Explore Dwarkadhish Temple and Gomti Ghat. Overnight in Dwarka.",
            },
            {
              day: "Day 3 Fly to Hyderabad",
              title: "Journey to Srisailam",
              detail:
                "Fly to Hyderabad and drive to Srisailam. En route, visit scenic views of the Krishna River valley. Overnight stay in Srisailam.",
            },
            {
              day: "Day 4 Mallikarjun Temple",
              title: "Mallikarjun Jyotirlinga Darshan",
              detail:
                "Attend morning darshan at Mallikarjun Temple, situated on the banks of the Krishna River. Explore nearby sacred sites before returning to Hyderabad. Overnight in Hyderabad.",
            },
            {
              day: "Day 5 Fly to Indore",
              title: "Omkareshwar Temple Visit",
              detail:
                "Fly to Indore and drive to Omkareshwar (3 hrs). Visit the temple situated on an island in the Narmada River shaped like the Hindu symbol 'Om'. Overnight stay in Omkareshwar.",
            },
            {
              day: "Day 6 Ujjain Mahakaleshwar",
              title: "Mahakaleshwar Jyotirlinga Darshan",
              detail:
                "Drive to Ujjain (3 hrs). Attend early morning Bhasma Aarti at Mahakaleshwar Temple, one of the most revered Jyotirlingas. Evening leisure. Overnight in Ujjain.",
            },
            {
              day: "Day 7 Pune & Bhimashankar",
              title: "Bhimashankar Jyotirlinga Darshan",
              detail:
                "Fly to Pune and drive to Bhimashankar (4 hrs). Visit the Bhimashankar Temple nestled in the Sahyadri Hills. Overnight stay in Pune.",
            },
            {
              day: "Day 8 Nashik Trimbakeshwar",
              title: "Trimbakeshwar Jyotirlinga Darshan",
              detail:
                "Drive to Nashik and visit the Trimbakeshwar Temple, located near the origin of the Godavari River. Explore Panchavati and Sita Gufa. Overnight stay in Nashik.",
            },
            {
              day: "Day 9 Varanasi – Kashi Vishwanath",
              title: "Sacred Ganga & Vishwanath Darshan",
              detail:
                "Fly to Varanasi and visit the Kashi Vishwanath Temple. Take an evening boat ride on the Ganges and witness the famous Ganga Aarti. Overnight in Varanasi.",
            },
            {
              day: "Day 10 Deoghar – Baidyanath Temple",
              title: "Baidyanath Jyotirlinga Darshan",
              detail:
                "Fly to Deoghar and visit Baidyanath Dham, one of the most powerful Shiva shrines. Attend rituals and explore nearby Basukinath Temple. Overnight in Deoghar.",
            },
            {
              day: "Day 11 Kedarnath",
              title: "Journey to Kedarnath",
              detail:
                "Fly to Dehradun and drive to Sonprayag. Trek or take a helicopter to Kedarnath for darshan at the Himalayan Jyotirlinga. Overnight stay near Kedarnath.",
            },
            {
              day: "Day 12 Return from Kedarnath",
              title: "Back to Rishikesh",
              detail:
                "Return from Kedarnath to Rishikesh via Rudraprayag. Rest and enjoy Ganga Aarti at Parmarth Niketan Ashram. Overnight in Rishikesh.",
            },
            {
              day: "Day 13 Rameswaram Temple",
              title: "Rameswaram Jyotirlinga Darshan",
              detail:
                "Fly to Madurai and drive to Rameswaram. Visit Ramanathaswamy Temple, where Lord Rama worshipped Shiva. Overnight stay in Rameswaram.",
            },
            {
              day: "Day 14 Grishneshwar Temple",
              title: "Grishneshwar Jyotirlinga Darshan",
              detail:
                "Fly to Aurangabad and visit Grishneshwar Temple near the Ellora Caves, marking the completion of your 12 Jyotirlinga pilgrimage. Overnight in Aurangabad.",
            },
            {
              day: "Day 15 Reflection & Departure",
              title: "Departure from Mumbai",
              detail:
                "Drive to Mumbai and spend time reflecting on your spiritual journey. Depart with divine blessings and unforgettable experiences.",
            },
          ],
          gallery: [d1, d2, d3, d4, d5, d6, d7, d8],
          start: "Somnath (Gujarat)",
          end: "Mumbai (Maharashtra)",
        },
      ],
    },
  ],
};
