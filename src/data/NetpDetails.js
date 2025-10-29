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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
          start: "Delhi",
          end: "Jaipur",
        },
        // {
        //   id: "pkg3",
        //   name: "2 Nights 3 Days Delhi & Agra Express Tour",
        //   description:
        //     "Quick getaway with guided sightseeing & private transfers.",
        //   days: 3,
        //   nights: 2,
        //   banner:
        //     "https://upload.wikimedia.org/wikipedia/commons/6/6e/Agra_Fort_2012.jpg",
        //   intro:
        //     "Perfect for short trips, this 2 Nights 3 Days Delhi & Agra Express Tour offers a glimpse into North India’s historical treasures. Explore the best of Delhi’s landmarks before heading to Agra to witness the majestic Taj Mahal and Agra Fort. Ideal for weekend travelers or business visitors seeking a cultural retreat.",
        //   shortItinerary: [
        //     "Day 1: Arrival at Delhi – City Tour",
        //     "Day 2: Delhi to Agra – Taj Mahal & Agra Fort Visit",
        //     "Day 3: Return to Delhi – Departure",
        //   ],
        //   expect: [
        //     "Time-efficient tour with major highlights",
        //     "Private air-conditioned car",
        //     "Flexible and customizable itinerary",
        //     "Expert-guided monument visits",
        //   ],
        //   itinerary: [
        //     {
        //       day: "Day 1: Arrival at Delhi – City Tour",
        //       detail:
        //         "Arrive at Delhi, visit India Gate, Qutub Minar, and Lotus Temple. Evening free for shopping or exploring local food at Connaught Place. Overnight stay at Delhi.",
        //     },
        //     {
        //       day: "Day 2: Delhi to Agra – Taj Mahal & Agra Fort Visit",
        //       detail:
        //         "After breakfast, drive to Agra (approx. 4 hours). Visit the Taj Mahal, then explore Agra Fort. Evening at leisure. Overnight stay at Agra.",
        //     },
        //     {
        //       day: "Day 3: Return to Delhi – Departure",
        //       detail:
        //         "Post breakfast, drive back to Delhi for departure with beautiful memories of India’s heritage.",
        //     },
        //   ],
        //   gallery: [
        //     "https://upload.wikimedia.org/wikipedia/commons/6/6e/Agra_Fort_2012.jpg",
        //     "https://upload.wikimedia.org/wikipedia/commons/f/f0/Taj_Mahal_2012.jpg",
        //     "https://upload.wikimedia.org/wikipedia/commons/3/3e/India_Gate_in_New_Delhi_03-2016_img3.jpg",
        //   ],
        //   start: "Delhi",
        //   end: "Agra",
        // },
        // {
        //   id: "pkg4",
        //   name: "5 Nights 6 Days Delhi, Agra & Mathura–Vrindavan Tour",
        //   description:
        //     "Spiritual & heritage journey with cultural experiences.",
        //   days: 6,
        //   nights: 5,
        //   banner:
        //     "https://upload.wikimedia.org/wikipedia/commons/4/4f/Banke_Bihari_Temple_Vrindavan.jpg",
        //   intro:
        //     "Dive deep into India’s spiritual and architectural wonders with this 5 Nights 6 Days Delhi, Agra & Mathura–Vrindavan Tour. Explore Delhi’s grand monuments, Agra’s timeless Taj Mahal, and the divine charm of Mathura–Vrindavan, the land of Lord Krishna. This journey blends devotion, history, and culture — ideal for families and spiritual seekers.",
        //   shortItinerary: [
        //     "Day 1: Arrival at Delhi – Leisure Day",
        //     "Day 2: Delhi Sightseeing – Heritage Tour",
        //     "Day 3: Drive to Agra – Taj Mahal & Agra Fort",
        //     "Day 4: Agra to Mathura – Explore Krishna Temples",
        //     "Day 5: Vrindavan Sightseeing – Prem Mandir, Banke Bihari Temple",
        //     "Day 6: Return to Delhi – Departure",
        //   ],
        //   expect: [
        //     "Comfortable AC transport & hotels",
        //     "Spiritual visits with local guides",
        //     "Heritage & devotion in one trip",
        //     "Family-friendly itinerary",
        //   ],
        //   itinerary: [
        //     {
        //       day: "Day 1: Arrival at Delhi – Leisure Day",
        //       detail:
        //         "Arrive in Delhi and check into your hotel. Relax or explore nearby markets like Connaught Place. Overnight stay at Delhi.",
        //     },
        //     {
        //       day: "Day 2: Delhi Sightseeing – Heritage Tour",
        //       detail:
        //         "Visit India Gate, Qutub Minar, Red Fort, and Lotus Temple. Explore Akshardham Temple in the evening for a light show. Overnight stay at Delhi.",
        //     },
        //     {
        //       day: "Day 3: Drive to Agra – Taj Mahal & Agra Fort",
        //       detail:
        //         "Drive to Agra, visit the Taj Mahal and Agra Fort. Evening at leisure or visit Mehtab Bagh for a sunset view. Overnight stay at Agra.",
        //     },
        //     {
        //       day: "Day 4: Agra to Mathura – Explore Krishna Temples",
        //       detail:
        //         "After breakfast, head to Mathura (approx. 1.5 hours). Visit Krishna Janmabhoomi Temple, Dwarkadheesh Temple, and Vishram Ghat. Overnight stay at Mathura.",
        //     },
        //     {
        //       day: "Day 5: Vrindavan Sightseeing – Prem Mandir, Banke Bihari Temple",
        //       detail:
        //         "Explore the divine Vrindavan — visit ISKCON Temple, Prem Mandir, and Banke Bihari Temple. Enjoy evening aarti before returning to your hotel. Overnight stay at Vrindavan.",
        //     },
        //     {
        //       day: "Day 6: Return to Delhi – Departure",
        //       detail:
        //         "After breakfast, drive back to Delhi for your onward journey with memories of devotion and heritage.",
        //     },
        //   ],
        //   gallery: [
        //     "https://upload.wikimedia.org/wikipedia/commons/4/4f/Banke_Bihari_Temple_Vrindavan.jpg",
        //     "https://upload.wikimedia.org/wikipedia/commons/f/f0/Taj_Mahal_2012.jpg",
        //     "https://upload.wikimedia.org/wikipedia/commons/b/b4/Akshardham_Temple_Delhi_India.jpg",
        //     "https://upload.wikimedia.org/wikipedia/commons/d/d4/Prem_Mandir_Vrindavan.jpg",
        //   ],
        //   start: "Delhi",
        //   end: "Vrindavan",
        // },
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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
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
          gallery: [ d1,d2,d3,d4,d5,d6,d7,d8],
          start: "Jaipur",
          end: "Jaisalmer",
        },
      ],
    },
  ],
};
