import a1 from "../assets/op1.png";
import a2 from "../assets/op2.png";
import a3 from "../assets/op3.png";
import a4 from "../assets/op4.png";
import a5 from "../assets/op5.png";
import a6 from "../assets/op6.png";
import a7 from "../assets/op7.png";
import a8 from "../assets/op8.png";
import a9 from "../assets/op9.png";
import a10 from "../assets/op10.png";
import a11 from "../assets/op11.png";
import a12 from "../assets/op12.png";

// Import the tours data
export const toursData = {
  odisha: [
    {
      id: "puri-konark",
      name: "Puri - Konark",
      days: 3,
      nights: 2,
      start: "Puri",
      end: "Konark",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000 ",
      packages: {
        basic: {
          id: "basic",
          name: "2 Days Puri & Bhubaneswar Tour",
          days: 2,
          nights: 1,
          img: "https://bhubaneswartourism.in/images/places-to-visit/headers/puri-darshan-packages-header-bhubaneswar-tourism.jpg.jpg",
          start: "Puri",
          end: "Bhubaneswar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Explore the sacred Jagannath Temple in Puri, unwind at Puri Beach, and visit Bhubaneswar’s ancient temples.",
          intro:
            "This 2 Days Puri & Bhubaneswar Tour Package offers a short yet soulful escape to the cultural heart of Odisha. Experience the divinity of Lord Jagannath Temple in Puri, the serenity of the Golden Beach, and the architectural splendor of Bhubaneswar’s Lingaraj and Mukteswar Temples. Ideal for pilgrims and weekend travelers seeking a spiritual retreat.",
          shortItinerary: [
            "Day 1: Arrival at Bhubaneswar – Transfer to Puri",
            "Day 2: Puri – Bhubaneswar Sightseeing & Departure",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Bhubaneswar – Transfer to Puri",
              detail:
                "Upon arrival at Bhubaneswar Airport/Railway Station, meet our representative and drive to Puri. After check-in, visit the Jagannath Temple, Gundicha Temple, and Puri Beach for a peaceful evening by the sea. Overnight stay at Puri.",
            },
            {
              day: "Day 2: Puri – Bhubaneswar Sightseeing & Departure",
              detail:
                "After breakfast, drive back to Bhubaneswar. En route, visit Dhauli Shanti Stupa and Lingaraj Temple. Explore the Mukteswar and Rajarani Temples before your departure from Bhubaneswar.",
            },
          ],
          expect: ["Driver ", "Water bottles", "24*7 support"],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "3 Days Puri, Konark & Bhubaneswar Tour",
          days: 3,
          nights: 2,
          img: "https://media.istockphoto.com/id/1355442632/photo/richly-carved-chariot-wheel-with-eight-spokes-with-a-central-medallion-deities-and-erotic-and.jpg?s=612x612",
          start: "Puri",
          end: "Bhubaneswar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60",
          description:
            "Visit Puri’s Jagannath Temple, the Konark Sun Temple, and Bhubaneswar’s iconic Khandagiri and Lingaraj temples.",
          intro:
            "A perfect 3-day journey through Odisha’s spiritual and architectural treasures. From the divine Jagannath Temple in Puri to the world-famous Konark Sun Temple and Bhubaneswar’s Lingaraj Temple, this tour blends devotion, art, and history beautifully.",
          shortItinerary: [
            "Day 1: Arrival in Bhubaneswar – Transfer to Puri",
            "Day 2: Konark Sightseeing – Return to Puri",
            "Day 3: Bhubaneswar Sightseeing & Departure",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar to Puri",
              detail:
                "Arrive at Bhubaneswar and proceed to Puri. Visit Jagannath Temple and relax at Puri Beach. Overnight stay in Puri.",
            },
            {
              day: "Day 2: Puri – Konark Excursion",
              detail:
                "After breakfast, visit the UNESCO-listed Konark Sun Temple, Chandrabhaga Beach, and Ramachandi Temple. Return to Puri for overnight stay.",
            },
            {
              day: "Day 3: Puri – Bhubaneswar Sightseeing",
              detail:
                "Drive back to Bhubaneswar for temple visits including Lingaraj, Mukteswar, and Rajarani Temples. Drop-off at airport or railway station.",
            },
          ],
          expect: ["Driver ", "Water bottles", "24*7 support"],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        deluxe: {
          id: "deluxe",
          name: "4 Days Golden Triangle of Odisha Tour",
          days: 4,
          nights: 3,
          img: "https://images.unsplash.com/photo-1617217139357-b77ae58ad4b2?fm=jpg&q=60",
          start: "Puri",
          end: "Bhubaneswar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60",
          description:
            "Discover Odisha’s famous Golden Triangle – Puri, Konark, and Bhubaneswar – blending spirituality and culture.",
          intro:
            "Explore Odisha’s Golden Triangle with our 4 Days Puri-Konark-Bhubaneswar Tour. From ancient temples and heritage architecture to serene beaches, this journey brings together the best of spirituality and scenic beauty for a wholesome Odisha experience.",
          shortItinerary: [
            "Day 1: Arrival in Bhubaneswar – Puri Transfer",
            "Day 2: Puri & Konark Sightseeing",
            "Day 3: Bhubaneswar Temple Tour",
            "Day 4: Departure",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Bhubaneswar to Puri",
              detail:
                "Meet our representative at Bhubaneswar Airport / Railway Station and transfer to Puri. Visit Jagannath Temple and Puri Beach. Overnight stay at Puri.",
            },
            {
              day: "Day 2: Konark Excursion",
              detail:
                "After breakfast, proceed to Konark Sun Temple, Ramachandi Temple, and Chandrabhaga Beach. Return to Puri for overnight stay.",
            },
            {
              day: "Day 3: Bhubaneswar Local Sightseeing",
              detail:
                "Drive to Bhubaneswar and explore temples like Lingaraj, Mukteswar, and Rajarani, plus Dhauli Shanti Stupa and Udayagiri Caves. Overnight stay in Bhubaneswar.",
            },
            {
              day: "Day 4: Departure",
              detail:
                "After breakfast, transfer to Bhubaneswar Airport / Railway Station for onward journey.",
            },
          ],
          expect: ["Driver ", "Water bottles", "24*7 support"],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "6 Days Odisha Heritage & Coastal Tour",
          days: 6,
          nights: 5,
          img: "https://media.istockphoto.com/id/1218923068/photo/chilika-lake-one-of-the-most-favourite-tourist-spot-of-india.jpg?s=612x612",
          start: "Puri",
          end: "Gopalpur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60",
          description:
            "Experience Odisha in depth – Puri, Konark, Bhubaneswar, Chilika Lake, and the serene Gopalpur beach.",
          intro:
            "Embark on a 6-day immersive tour of Odisha’s heritage and coastal charm. Explore the divine temples of Puri and Bhubaneswar, marvel at the UNESCO World Heritage Site of Konark, cruise on the Chilika Lake to see dolphins, and unwind at the tranquil beaches of Gopalpur.",
          shortItinerary: [
            "Day 1: Arrival in Bhubaneswar – Puri Transfer",
            "Day 2: Puri Local Sightseeing",
            "Day 3: Puri – Konark – Bhubaneswar",
            "Day 4: Bhubaneswar Sightseeing",
            "Day 5: Chilika Lake – Gopalpur",
            "Day 6: Departure from Gopalpur",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar Arrival – Transfer to Puri",
              detail:
                "Meet our representative and drive to Puri. Visit Jagannath Temple and relax at Puri Beach. Overnight stay at Puri.",
            },
            {
              day: "Day 2: Puri Local Sightseeing",
              detail:
                "After breakfast, visit Gundicha Temple, Narendra Sarovar, and enjoy leisure time at Golden Beach. Overnight at Puri.",
            },
            {
              day: "Day 3: Puri – Konark – Bhubaneswar",
              detail:
                "Drive to Konark to visit the Sun Temple, Ramachandi Temple, and Chandrabhaga Beach. Proceed to Bhubaneswar for overnight stay.",
            },
            {
              day: "Day 4: Bhubaneswar Sightseeing",
              detail:
                "Explore Lingaraj Temple, Dhauli Shanti Stupa, and Khandagiri & Udayagiri Caves. Overnight stay in Bhubaneswar.",
            },
            {
              day: "Day 5: Bhubaneswar – Chilika – Gopalpur",
              detail:
                "After breakfast, drive to Chilika Lake at Satpada for a boat ride to spot Irrawaddy dolphins. Continue to Gopalpur for overnight stay.",
            },
            {
              day: "Day 6: Gopalpur – Departure",
              detail:
                "Enjoy a peaceful morning by the sea before your transfer to Bhubaneswar Airport / Railway Station for your onward journey.",
            },
          ],
          expect: ["Driver ", "Water bottles", "24*7 support"],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "chilika",
      name: "Chilika–Kalijai",
      days: 2,
      nights: 1,
      start: "Bhubaneswar",
      end: "Koraput",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night / 2 Days Chilika–Kalijai Tour Package",
          days: 2,
          nights: 1,
          img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Chilika_Lake_Boating.jpg",
          start: "Bhubaneswar",
          end: "Bhubaneswar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Short getaway covering Chilika Lake and Kalijai Island with scenic boating and birdwatching.",
          intro:
            "Escape into the serenity of Odisha’s coastal beauty with our 1 Night 2 Days Chilika–Kalijai Tour Package. This short yet memorable trip lets you explore Asia’s largest brackish water lagoon – Chilika Lake – famous for its dolphins, migratory birds, and the sacred Kalijai Temple located on an island. Ideal for weekend travellers, couples, and families, this tour offers a perfect blend of nature, spirituality, and relaxation. From boating across sparkling waters to witnessing the divine charm of Kalijai Devi, every moment promises peace and rejuvenation.",
          shortItinerary: [
            "Day 1: Bhubaneswar – Barkul – Kalijai Island Visit – Overnight at Barkul",
            "Day 2: Satapada Dolphin Spotting – Return to Bhubaneswar",
          ],
          expect: [
            "Comfortable transport and accommodation included",
            "Boating experience on Chilika Lake",
            "Visit to the famous Kalijai Temple Island",
            "Chance to see Irrawaddy Dolphins (Satapada)",
            "Experienced local guide assistance",
            "Peaceful natural surroundings and photography",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar – Barkul – Kalijai Island Visit",
              detail:
                "Depart from Bhubaneswar in the morning and drive towards Barkul (about 105 km / 2.5 hours). Upon arrival, check-in at the OTDC Panthanivas or a similar resort. After lunch, take a boat cruise on Chilika Lake to visit the sacred Kalijai Temple, located on an island amidst scenic waters. Spend time exploring the area, watching local fishermen, and enjoying the beautiful lake views. Evening free for leisure and relaxation. Overnight stay at Barkul.",
            },
            {
              day: "Day 2: Satapada Dolphin Spotting – Return to Bhubaneswar",
              detail:
                "After breakfast, proceed to Satapada (approx. 50 km) – another part of Chilika famous for its Irrawaddy Dolphins. Enjoy a boat ride through the lagoon and spot playful dolphins in their natural habitat. Visit Sea Mouth Point where Chilika meets the Bay of Bengal. After sightseeing and lunch, drive back to Bhubaneswar in the evening for departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "premium",
          name: "2 Nights / 3 Days Chilika–Kalijai & Satapada Tour Package",
          days: 3,
          nights: 2,
          img: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Satapada_boat_jetty%2C_Chilika_Lake.jpg",
          start: "Bhubaneswar",
          end: "Puri",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Explore Chilika Lake, Kalijai Temple, and Satapada dolphin point, along with Puri Beach and Jagannath Temple.",
          intro:
            "This 2 Nights 3 Days Chilika–Kalijai & Satapada Tour Package is designed for those who want to experience the natural, spiritual, and cultural essence of Odisha in one trip. From boating through the tranquil waters of Chilika Lake to seeking blessings at the Jagannath Temple in Puri, the journey offers an ideal mix of exploration and relaxation. Witness playful Irrawaddy Dolphins at Satapada, explore Kalijai Island’s mythology, and spend serene evenings by the golden Puri beach. Perfect for families, couples, and nature lovers seeking a wholesome Odisha travel experience.",
          shortItinerary: [
            "Day 1: Bhubaneswar – Barkul (Chilika Lake) – Kalijai Island Visit",
            "Day 2: Barkul – Satapada Dolphin Spotting – Puri Stay",
            "Day 3: Puri Sightseeing – Return to Bhubaneswar",
          ],
          expect: [
            "Comfortable transport and accommodation",
            "Visit to Kalijai Island & Satapada Dolphin Point",
            "Jagannath Temple & Puri Beach sightseeing",
            "Professional driver & tour guide",
            "Boat rides and local cuisine experiences",
            "Ideal for families & weekend getaways",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar – Barkul (Chilika Lake) – Kalijai Island Visit",
              detail:
                "Start early from Bhubaneswar (105 km / 2.5 hrs). Check in at Barkul. Post lunch, take a boat trip to Kalijai Island, the abode of Goddess Kalijai – a revered deity among fishermen. Enjoy scenic views of Chilika’s vast expanse. Return to the hotel for dinner and overnight stay at Barkul.",
            },
            {
              day: "Day 2: Barkul – Satapada Dolphin Spotting – Puri Stay",
              detail:
                "After breakfast, drive to Satapada (50 km) and enjoy a memorable boat ride to spot Irrawaddy Dolphins and the Sea Mouth point. Later, proceed to Puri (1 hr drive), check in at the hotel, and relax on the beach in the evening. Overnight stay at Puri.",
            },
            {
              day: "Day 3: Puri Sightseeing – Return to Bhubaneswar",
              detail:
                "In the morning, visit the iconic Jagannath Temple (non-Hindus can view from outside) and Gundicha Temple. Explore Puri Beach for some relaxation and local shopping. After lunch, drive back to Bhubaneswar and drop off at your destination.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights / 4 Days Chilika–Kalijai, Puri & Gopalpur Tour Package",
          days: 4,
          nights: 3,
          img: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Gopalpur_on_Sea_Beach.jpg",
          start: "Bhubaneswar",
          end: "Gopalpur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Comprehensive tour covering Chilika Lake, Kalijai Temple, Satapada dolphins, Puri, and Gopalpur Beach.",
          intro:
            "Embark on a complete coastal journey of Odisha with our 3 Nights 4 Days Chilika–Kalijai, Puri & Gopalpur Tour Package. Perfect for beach lovers and culture enthusiasts, this package blends nature, spirituality, and leisure. Visit the world-famous Jagannath Temple in Puri, explore Chilika’s dolphins and islands, and unwind on the serene Gopalpur Beach. This trip is a refreshing combination of divine heritage and marine beauty, offering travellers a rich and relaxing coastal experience.",
          shortItinerary: [
            "Day 1: Bhubaneswar – Barkul (Chilika) – Kalijai Temple Visit",
            "Day 2: Barkul – Satapada Dolphin Spotting – Puri Stay",
            "Day 3: Puri Sightseeing – Gopalpur Transfer",
            "Day 4: Gopalpur Beach Leisure – Departure",
          ],
          expect: [
            "Boating and dolphin watching at Chilika Lake",
            "Visit to Kalijai Island and Jagannath Temple",
            "Relaxation at Puri and Gopalpur beaches",
            "Comfortable stays and guided tours",
            "Perfect balance of culture and leisure",
            "Ideal for family vacations and couples",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar – Barkul (Chilika) – Kalijai Temple Visit",
              detail:
                "Depart from Bhubaneswar in the morning and reach Barkul. After lunch, enjoy a boat cruise on Chilika Lake to visit Kalijai Island and explore its tranquil surroundings. Return for dinner and overnight stay at Barkul.",
            },
            {
              day: "Day 2: Barkul – Satapada Dolphin Spotting – Puri Stay",
              detail:
                "After breakfast, drive to Satapada for dolphin spotting and explore the lagoon’s biodiversity. Later, drive to Puri and enjoy the beach in the evening. Overnight stay at Puri.",
            },
            {
              day: "Day 3: Puri Sightseeing – Gopalpur Transfer",
              detail:
                "Morning visit to Jagannath Temple and Gundicha Temple. After sightseeing, proceed to Gopalpur-on-Sea (approx. 180 km / 4 hrs). Enjoy sunset views by the beach and overnight stay at Gopalpur.",
            },
            {
              day: "Day 4: Gopalpur Beach Leisure – Departure",
              detail:
                "Relax on the calm beaches of Gopalpur, take a stroll through the fishing villages, and explore local seafood delicacies. Later, drive back to Bhubaneswar for departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium1: {
          id: "premium1",
          name: "4 Nights / 5 Days Chilika–Kalijai, Puri, Gopalpur & Berhampur Tour Package",
          days: 5,
          nights: 4,
          img: "https://upload.wikimedia.org/wikipedia/commons/7/79/Chilika_Lake_%28Odisha%29.jpg",
          start: "Bhubaneswar",
          end: "Berhampur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Deluxe package combining Chilika’s natural charm with temple visits in Puri and the coastal beauty of Gopalpur & Berhampur.",
          intro:
            "Discover the most picturesque and spiritual side of coastal Odisha with our 4 Nights 5 Days Chilika–Kalijai, Puri, Gopalpur & Berhampur Tour Package. This premium experience combines nature, heritage, and leisure – from the divine Jagannath Temple in Puri to the peaceful waters of Chilika and the relaxed seaside town of Gopalpur. Ideal for couples and families seeking a longer, more complete Odisha getaway filled with culture, sea, and sunshine.",
          shortItinerary: [
            "Day 1: Bhubaneswar – Barkul – Kalijai Temple Visit",
            "Day 2: Satapada Dolphin Spotting – Puri Stay",
            "Day 3: Puri Sightseeing – Gopalpur Transfer",
            "Day 4: Gopalpur & Berhampur Sightseeing",
            "Day 5: Gopalpur Leisure – Return to Bhubaneswar",
          ],
          expect: [
            "Chilika boating & dolphin viewing",
            "Kalijai Temple & Jagannath Temple visits",
            "Beach leisure in Puri and Gopalpur",
            "Comfortable stays with all transfers",
            "Local seafood & authentic Odia cuisine",
            "Ideal for couples, families & senior travellers",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar – Barkul – Kalijai Temple Visit",
              detail:
                "Depart from Bhubaneswar and reach Barkul by afternoon. After lunch, enjoy a scenic boat cruise to Kalijai Island. Visit the temple, interact with locals, and enjoy sunset photography. Overnight stay at Barkul.",
            },
            {
              day: "Day 2: Satapada Dolphin Spotting – Puri Stay",
              detail:
                "After breakfast, proceed to Satapada for dolphin watching and bird spotting. Later, drive to Puri (around 2 hrs) and check in at your hotel. Relax by the Puri Beach in the evening. Overnight stay at Puri.",
            },
            {
              day: "Day 3: Puri Sightseeing – Gopalpur Transfer",
              detail:
                "After breakfast, visit the Jagannath Temple, Gundicha Temple, and Lokanath Temple. After lunch, drive to Gopalpur-on-Sea (4 hrs). Enjoy a peaceful evening walk on the beach. Overnight stay at Gopalpur.",
            },
            {
              day: "Day 4: Gopalpur & Berhampur Sightseeing",
              detail:
                "After breakfast, explore Gopalpur Beach, Lighthouse, and fishing harbor. Then, drive to Berhampur for local shopping and temple visits (Thakurani Temple). Return to Gopalpur for overnight stay.",
            },
            {
              day: "Day 5: Gopalpur Leisure – Return to Bhubaneswar",
              detail:
                "Enjoy the morning at leisure on the beach or visit local markets. Later, drive back to Bhubaneswar for your onward journey.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "berhampur",
      name: "Berhampur",
      days: 2,
      nights: 1,
      start: "Chilika",
      end: "Satapada",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Gopalpur Beach & Tara Tarini Tour",
          days: 2,
          nights: 1,
          img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Gopalpur_on_sea_beach.jpg",
          start: "Berhampur",
          end: "Berhampur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short coastal and spiritual trip exploring Gopalpur Beach and the famous Tara Tarini Temple near Berhampur.",
          intro:
            "This 2-day Berhampur–Gopalpur–Tara Tarini package is perfect for travelers looking for a short coastal getaway with a touch of spirituality. Experience the calm waves at Gopalpur-on-Sea, witness the vibrant fishing harbor, and pay homage to the twin goddess temple of Tara Tarini perched on a scenic hilltop. Ideal for families and weekend travelers seeking a peaceful mix of sea, devotion, and nature.",
          shortItinerary: [
            "Day 1: Arrival at Berhampur – Visit Gopalpur Beach & Local Market",
            "Day 2: Tara Tarini Temple Darshan – Return Journey",
          ],
          expect: [
            "Clean and peaceful beaches",
            "Panoramic views from Tara Tarini Hilltop",
            "Local seafood delicacies",
            "Comfortable transport and stay",
            "Perfect for weekend getaways",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Berhampur – Gopalpur Beach & Local Market",
              detail:
                "Arrive at Berhampur and proceed to Gopalpur-on-Sea, one of Odisha’s most beautiful beaches. Check in to your beach resort. Relax by the sea, enjoy sunset views, and explore the local fishery harbor. Stroll through the local market and taste coastal cuisine. Overnight stay at Gopalpur.",
            },
            {
              day: "Day 2: Tara Tarini Temple Darshan – Return Journey",
              detail:
                "After breakfast, drive to the sacred Tara Tarini Temple, located atop a hill with scenic views of the Rushikulya River. Offer prayers and enjoy the cable car ride (optional). After lunch, return to Berhampur for your onward journey.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Gopalpur–Taptapani–Chilika Tour",
          days: 3,
          nights: 2,
          img: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Taptapani_hot_spring_Odisha.jpg",
          start: "Berhampur",
          end: "Berhampur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A relaxing journey covering Gopalpur Beach, Taptapani Hot Spring, and boating at Chilika Lake.",
          intro:
            "The 3-day Berhampur–Gopalpur–Taptapani–Chilika tour offers a perfect mix of relaxation and adventure. Unwind at Gopalpur’s serene coastline, rejuvenate in Taptapani’s natural hot sulfur springs, and enjoy a scenic boat ride at Chilika Lake, Asia’s largest lagoon. Ideal for couples, families, and small groups seeking an eco-spiritual retreat.",
          shortItinerary: [
            "Day 1: Arrival at Berhampur – Gopalpur Beach",
            "Day 2: Taptapani Hot Spring & Forest Drive",
            "Day 3: Chilika Lake (Rambha/Satapada) – Departure",
          ],
          expect: [
            "Relaxing hot spring experience",
            "Beach sunset views",
            "Scenic forest routes",
            "Boating at Chilika Lake",
            "Local seafood & nature walk",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Berhampur – Gopalpur Beach",
              detail:
                "Arrive at Berhampur and transfer to Gopalpur-on-Sea. Enjoy the peaceful seaside, visit the lighthouse, and experience the coastal charm. Overnight stay at Gopalpur.",
            },
            {
              day: "Day 2: Taptapani Hot Spring & Forest Drive",
              detail:
                "After breakfast, drive through lush green forests to Taptapani. Take a relaxing dip in the natural hot sulfur spring known for its healing properties. Visit nearby tribal villages and scenic hill views. Return to Gopalpur for overnight stay.",
            },
            {
              day: "Day 3: Chilika Lake (Rambha/Satapada) – Departure",
              detail:
                "Check out and proceed towards Chilika Lake. Enjoy boating to spot Irrawaddy dolphins and migratory birds at Nalaban or Kalijai Island. After lunch, return to Berhampur for departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Berhampur–Gopalpur–Chilika–Puri Tour",
          days: 4,
          nights: 3,
          img: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Tara_Tarini_Temple_Ganjam.jpg",
          start: "Berhampur",
          end: "Puri",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A complete coastal experience – explore Gopalpur Beach, Chilika Lake, and the holy city of Puri.",
          intro:
            "Experience Odisha’s coastal charm and spiritual essence with this 4-day Berhampur–Gopalpur–Chilika–Puri tour. Begin at the peaceful Gopalpur Beach, travel through scenic Chilika Lake to witness dolphins, and end your journey at the sacred Jagannath Temple in Puri. Ideal for those seeking a balance of relaxation, nature, and devotion.",
          shortItinerary: [
            "Day 1: Berhampur – Gopalpur Beach",
            "Day 2: Tara Tarini & Taptapani Hot Spring",
            "Day 3: Chilika Lake – Kalijai Island",
            "Day 4: Puri – Jagannath Temple & Departure",
          ],
          expect: [
            "Scenic drives & beachside stays",
            "Temple visits & spiritual experience",
            "Dolphin spotting at Chilika",
            "Smooth travel with local guides",
            "Ideal mix of nature and devotion",
          ],
          itinerary: [
            {
              day: "Day 1: Berhampur – Gopalpur Beach",
              detail:
                "Arrive at Berhampur and head to Gopalpur Beach. Relax, explore the fishing harbor, and watch the sunset. Overnight stay at Gopalpur.",
            },
            {
              day: "Day 2: Tara Tarini & Taptapani Hot Spring",
              detail:
                "After breakfast, visit the sacred Tara Tarini Temple. Later, continue towards Taptapani for a soothing dip in the natural hot spring. Overnight stay at Gopalpur.",
            },
            {
              day: "Day 3: Chilika Lake – Kalijai Island",
              detail:
                "Drive to Chilika Lake (Rambha/Satapada) and enjoy a boat ride to Kalijai Island. Spot dolphins and migratory birds. Proceed to Puri in the evening. Overnight stay at Puri.",
            },
            {
              day: "Day 4: Puri – Jagannath Temple & Departure",
              detail:
                "Early morning visit to Lord Jagannath Temple. After breakfast, relax on the beach or explore the local market before departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium1: {
          id: "premium1",
          name: "4 Nights 5 Days South Odisha Coastal Tour (Berhampur–Gopalpur–Chilika–Taptapani–Puri)",
          days: 5,
          nights: 4,
          img: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Gopalpur_Beach_Sunset.jpg",
          start: "Berhampur",
          end: "Puri",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "An extended coastal & spiritual circuit from Berhampur to Gopalpur, Taptapani, Chilika & Puri.",
          intro:
            "This 5-day South Odisha Coastal Tour offers an immersive journey combining spirituality, nature, and relaxation. Explore the tranquil beaches of Gopalpur, the therapeutic Taptapani hot spring, Chilika’s wildlife and dolphins, and the divine aura of Jagannath Temple in Puri. A complete Odisha experience perfect for explorers and families alike.",
          shortItinerary: [
            "Day 1: Arrival at Berhampur – Gopalpur Beach",
            "Day 2: Taptapani Hot Spring & Tara Tarini Temple",
            "Day 3: Chilika Lake – Rambha & Kalijai Island",
            "Day 4: Puri Sightseeing – Jagannath Temple & Beach",
            "Day 5: Departure",
          ],
          expect: [
            "Cultural & coastal exploration",
            "Dolphin and birdwatching",
            "Comfortable accommodation",
            "Spiritual sightseeing",
            "Value for money",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Berhampur – Gopalpur Beach",
              detail:
                "Arrive at Berhampur and proceed to Gopalpur Beach. Check into the resort, enjoy leisure at the beach, and witness a mesmerizing sunset. Overnight stay at Gopalpur.",
            },
            {
              day: "Day 2: Taptapani Hot Spring & Tara Tarini Temple",
              detail:
                "Visit Taptapani Hot Spring for a relaxing dip, followed by a visit to Tara Tarini Temple. Enjoy the forest drive back to Gopalpur. Overnight stay at Gopalpur.",
            },
            {
              day: "Day 3: Chilika Lake – Rambha & Kalijai Island",
              detail:
                "Proceed to Rambha or Satapada for a Chilika Lake boat cruise. Spot Irrawaddy dolphins and migratory birds at Nalaban. Visit Kalijai Temple Island and enjoy photography. Overnight stay at Puri.",
            },
            {
              day: "Day 4: Puri Sightseeing – Jagannath Temple & Beach",
              detail:
                "Morning darshan at Jagannath Temple followed by visits to Puri Beach and Gundicha Temple. Explore local markets for souvenirs. Overnight stay at Puri.",
            },
            {
              day: "Day 5: Departure",
              detail:
                "After breakfast, check out from hotel and transfer to Bhubaneswar or Berhampur for departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "koraput",
      name: "Koraput",
      days: 3,
      nights: 2,
      start: "Cuttack",
      end: "Simlipal",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "2 Nights 3 Days Koraput Tribal & Nature Tour",
          days: 3,
          nights: 2,
          img: "https://www.desiakoraput.com/wp-content/uploads/2020/01/odisha-tribal-tour-packages.jpg",
          start: "Koraput",
          end: "Koraput",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short escape into the tribal culture and serene landscapes of Koraput — ideal for travelers seeking culture, peace, and nature.",
          intro:
            "Discover the tribal heartland of Odisha with our 2 Nights 3 Days Koraput Tribal & Nature Tour. This journey blends culture and nature — from the scenic valleys of Koraput to tribal villages that preserve centuries-old traditions. Perfect for those seeking an offbeat yet peaceful experience surrounded by hills, waterfalls, and tribal hospitality.",
          shortItinerary: [
            "Day 1: Arrival at Koraput – Local Sightseeing – Overnight Stay at Koraput",
            "Day 2: Visit Tribal Villages & Duduma Waterfall – Overnight Stay at Koraput",
            "Day 3: Jagannath Temple Visit – Departure",
          ],
          expect: [
            "Cultural immersion with local tribal communities",
            "Scenic hill drives and waterfalls",
            "Comfortable stay and local meals",
            "Easy to Plan and Book",
            "Knowledgeable local guides",
            "Value for Money",
            "Offbeat and peaceful experience",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Koraput – Local Sightseeing – Overnight Stay at Koraput",
              detail:
                "Arrive at Koraput Railway Station and transfer to your hotel. After check-in, explore local attractions including Jagannath Temple (a unique non-Brahmin temple), Tribal Museum, and Kolab Reservoir, a picturesque picnic spot surrounded by hills. Enjoy the cool climate and evening leisure. Overnight stay at Koraput.",
            },
            {
              day: "Day 2: Visit Tribal Villages & Duduma Waterfall – Overnight Stay at Koraput",
              detail:
                "After breakfast, head towards Onukudelli to witness the weekly tribal market (depending on day). Interact with Bonda and Gadaba tribes, known for their unique culture and jewelry. Later, visit the majestic Duduma Waterfall on the Machkund River, one of Odisha’s most scenic sites. Return to Koraput for overnight stay.",
            },
            {
              day: "Day 3: Jagannath Temple Visit – Departure",
              detail:
                "After breakfast, visit Gupteswar Cave Temple nestled in dense forest near Jeypore (optional depending on timing). Afterward, transfer to Koraput Railway Station for onward journey.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Koraput & Deomali Hill Adventure Tour",
          days: 4,
          nights: 3,
          img: "https://thumbs.dreamstime.com/b/beautiful-deomali-hill-top-koraput-district-odisha-best-eco-tourism-odisha-india-beautiful-deomali-hill-top-koraput-219356069.jpg",
          start: "Koraput",
          end: "Deomali",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A blend of scenic mountain adventure and tribal exploration in Koraput and Deomali — Odisha’s highest peak.",
          intro:
            "This 3 Nights 4 Days Koraput & Deomali Hill Adventure Tour is a perfect balance of culture and nature. Experience the pristine beauty of Deomali Hills, Odisha’s highest peak, combined with tribal village visits and local heritage exploration. Ideal for travelers seeking adventure with comfort and authenticity.",
          shortItinerary: [
            "Day 1: Arrival at Koraput – Local Sightseeing – Overnight Stay",
            "Day 2: Onukudelli Tribal Market – Duduma Waterfall – Overnight Stay",
            "Day 3: Deomali Hill Trek & Picnic – Overnight Stay",
            "Day 4: Jagannath Temple Visit – Departure",
          ],
          expect: [
            "Guided tribal interaction",
            "Hilltop sunrise at Deomali",
            "Comfortable and safe travel",
            "Cultural photography opportunities",
            "Value for Money",
            "Offbeat yet accessible route",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Koraput – Local Sightseeing – Overnight Stay",
              detail:
                "Arrive in Koraput and check in at hotel. Visit Jagannath Temple, Tribal Museum, and Kolab Dam. Relax amid nature’s tranquility in the evening. Overnight stay at Koraput.",
            },
            {
              day: "Day 2: Onukudelli Tribal Market – Duduma Waterfall – Overnight Stay",
              detail:
                "Drive to Onukudelli for the famous weekly tribal market where Bonda, Paraja, and Gadaba tribes trade local produce. Visit the breathtaking Duduma Waterfall and explore nearby valleys. Return to Koraput for overnight stay.",
            },
            {
              day: "Day 3: Deomali Hill Trek & Picnic – Overnight Stay",
              detail:
                "After breakfast, drive to Deomali (approx. 50 km) for a scenic drive and short trek. Enjoy panoramic views, cool breeze, and picnic lunch. Return to Koraput in the evening. Overnight stay.",
            },
            {
              day: "Day 4: Jagannath Temple Visit – Departure",
              detail:
                "After breakfast, visit Gupteswar Temple if time permits. Later, drop at Koraput Railway Station for onward journey.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "bbsr",
      name: "Bhubaneswar",
      days: 3,
      nights: 2,
      start: "Bhubaneswar",
      end: "Bhubaneswar",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Bhubaneswar Temple & Caves Tour",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/02/Lingaraj-Temple-Bhubaneswar.jpg",
          start: "Bhubaneswar",
          end: "Bhubaneswar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short spiritual getaway exploring Bhubaneswar’s ancient temples and rock-cut caves.",
          intro:
            "This 1 Night 2 Days Bhubaneswar Temple & Caves Tour offers a quick yet fulfilling cultural experience. Explore the iconic Lingaraj Temple, Mukteshwar Temple, Rajarani Temple, and the Khandagiri-Udayagiri caves — perfect for those seeking a blend of history, spirituality, and architecture in the Temple City of India.",
          shortItinerary: [
            "Day 1: Arrival in Bhubaneswar – Temple Visits – Caves Exploration – Overnight Stay",
            "Day 2: Morning Heritage Walk – Shopping – Departure",
          ],
          expect: [
            "Visit iconic temples and ancient caves",
            "Short and convenient city tour",
            "Perfect for weekend travelers",
            "Comfortable stay and transport",
            "Guided temple insights",
            "Peaceful cultural experience",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Bhubaneswar – Temple Visits – Caves Exploration – Overnight Stay",
              detail:
                "Arrive at Bhubaneswar Railway Station/Airport and transfer to your hotel. After check-in, visit Lingaraj Temple, Mukteshwar Temple, and Rajarani Temple — marvels of Kalinga architecture. In the afternoon, explore the Khandagiri and Udayagiri caves to witness ancient Jain rock-cut carvings. Overnight stay in Bhubaneswar.",
            },
            {
              day: "Day 2: Morning Heritage Walk – Shopping – Departure",
              detail:
                "After breakfast, take a morning heritage walk near Old Town temples. Visit the Ekamra Haat for local crafts and souvenirs before departure. Drop at Airport/Railway Station with fond memories.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Bhubaneswar City Heritage & Nature Tour",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/02/Nandankanan-Zoological-Park-Bhubaneswar.jpg",
          start: "Bhubaneswar",
          end: "Bhubaneswar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Experience Bhubaneswar’s blend of spirituality, heritage, and natural beauty in one trip.",
          intro:
            "This 2 Nights 3 Days Bhubaneswar City Heritage & Nature Tour gives travelers the perfect mix of temples, caves, and wildlife. Visit Lingaraj, Rajarani, Mukteshwar, and ISKCON Temples, explore Khandagiri-Udayagiri caves, relax at Nandankanan Zoo, and feel the spiritual calm at Ram Mandir. A wholesome Bhubaneswar experience awaits.",
          shortItinerary: [
            "Day 1: Arrival – Temple Visits – Caves Exploration – Overnight Stay",
            "Day 2: Nandankanan Zoo – ISKCON Temple – Ram Mandir – Overnight Stay",
            "Day 3: Dhauli Shanti Stupa – Local Market – Departure",
          ],
          expect: [
            "Cultural and natural attractions in one package",
            "Temple visits and wildlife encounters",
            "Easy and family-friendly itinerary",
            "Guided local sightseeing",
            "Comfortable transport and stay",
            "Authentic Bhubaneswar experience",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Temple Visits – Caves Exploration – Overnight Stay",
              detail:
                "Arrive in Bhubaneswar and check in at hotel. Visit Lingaraj, Mukteshwar, and Rajarani Temples in the morning. Later, explore the Khandagiri & Udayagiri caves. Evening at leisure or optional light show visit. Overnight stay in Bhubaneswar.",
            },
            {
              day: "Day 2: Nandankanan Zoo – ISKCON Temple – Ram Mandir – Overnight Stay",
              detail:
                "After breakfast, visit Nandankanan Zoological Park to see white tigers, boating area, and botanical garden. In the afternoon, visit ISKCON Temple and Ram Mandir. Evening free for shopping or exploring local eateries. Overnight stay.",
            },
            {
              day: "Day 3: Dhauli Shanti Stupa – Local Market – Departure",
              detail:
                "After breakfast, drive to Dhauli Shanti Stupa, a peaceful Buddhist monument marking Emperor Ashoka’s transformation. Later, visit Ekamra Haat for crafts and souvenirs before departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Bhubaneswar Cultural & Spiritual Experience",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/02/Dhauli-Giri-Shanti-Stupa-Bhubaneswar.jpg",
          start: "Bhubaneswar",
          end: "Bhubaneswar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A complete Bhubaneswar city experience covering heritage temples, caves, zoo, and peace pagoda.",
          intro:
            "This 3 Nights 4 Days Bhubaneswar Cultural & Spiritual Experience is a deep dive into the soul of Odisha’s capital. Explore the city’s temples like Lingaraj, Rajarani, and Mukteshwar, stroll through ISKCON and Ram Mandir, enjoy Nandankanan’s natural beauty, and end with the serene Dhauli Shanti Stupa. Perfect for those who love history, spirituality, and calm exploration.",
          shortItinerary: [
            "Day 1: Arrival – Old Town Temples – Caves – Overnight Stay",
            "Day 2: Nandankanan Zoo – ISKCON Temple – Evening at Leisure",
            "Day 3: Rajarani & Mukteshwar – Dhauli Shanti Stupa – Shopping",
            "Day 4: Morning Heritage Walk – Departure",
          ],
          expect: [
            "All major temples and attractions covered",
            "Peaceful and immersive city experience",
            "Ideal for spiritual and heritage lovers",
            "Comfortable stay and expert guidance",
            "Local cuisine and handicraft shopping",
            "Slow-paced and relaxing schedule",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Old Town Temples – Caves – Overnight Stay",
              detail:
                "Arrive in Bhubaneswar, check in to hotel, and explore Lingaraj, Mukteshwar, and Rajarani Temples. Later, visit the Khandagiri and Udayagiri caves to learn about ancient Jain heritage. Overnight stay in Bhubaneswar.",
            },
            {
              day: "Day 2: Nandankanan Zoo – ISKCON Temple – Evening at Leisure",
              detail:
                "After breakfast, visit Nandankanan Zoological Park and Botanical Garden. In the afternoon, visit ISKCON Temple and enjoy a peaceful evening. Overnight stay.",
            },
            {
              day: "Day 3: Rajarani & Mukteshwar – Dhauli Shanti Stupa – Shopping",
              detail:
                "After breakfast, revisit or explore any missed temples. Later, head to Dhauli Shanti Stupa for serene views. In the evening, explore Ekamra Haat for traditional crafts and local delicacies. Overnight stay.",
            },
            {
              day: "Day 4: Morning Heritage Walk – Departure",
              detail:
                "Enjoy an optional morning heritage walk through Old Town. Breakfast at hotel, then transfer to Airport/Railway Station for onward journey.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "satapada",
      name: "Satapada",
      days: 4,
      nights: 3,
      start: "Bhubaneswar",
      end: "Satapada",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Satapada Dolphin & Lake Tour",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Satapada-Chilika-Lake.jpg",
          start: "Bhubaneswar",
          end: "Satapada",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short and refreshing trip to Satapada on Chilika Lake — enjoy boating, spot Irrawaddy dolphins, and relax by the lake’s serene beauty.",
          intro:
            "This 1 Night 2 Days Satapada Dolphin & Lake Tour is perfect for travelers seeking peace and nature. Explore Satapada’s calm waters, enjoy a scenic boat ride across Chilika Lake, and witness the playful Irrawaddy dolphins in their natural habitat. Ideal for couples, families, or solo nature lovers looking for a quick escape.",
          shortItinerary: [
            "Day 1: Arrival at Satapada – Boating & Dolphin Spotting – Lake View Stay",
            "Day 2: Birdwatching – Local Village Visit – Departure",
          ],
          expect: [
            "Boat ride in Chilika Lake",
            "Dolphin sightseeing experience",
            "Birdwatching and photography",
            "Peaceful lake stay with sunset view",
            "Local seafood and village exploration",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Satapada – Boating & Dolphin Spotting – Lake View Stay",
              detail:
                "Arrive at Satapada from Bhubaneswar and check in to a lakeside resort. After lunch, take a scenic boat ride across Chilika Lake to spot Irrawaddy dolphins near the sea mouth. Enjoy the serene sunset view over the lake. Overnight stay at Satapada.",
            },
            {
              day: "Day 2: Birdwatching – Local Village Visit – Departure",
              detail:
                "Early morning birdwatching around the lagoon and visit a nearby fishing village to witness local culture. Return to resort for breakfast and then depart for Bhubaneswar with beautiful memories.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Satapada & Chilika Nature Escape",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Chilika-Lake-Odisha.jpg",
          start: "Bhubaneswar",
          end: "Satapada",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A peaceful nature getaway combining the tranquil waters of Chilika Lake, Satapada dolphin sighting, and visits to nearby bird islands and fishing villages — perfect for families and nature lovers.",
          intro:
            "The 2 Nights 3 Days Satapada & Chilika Nature Escape is designed for travelers seeking a calm, immersive nature experience. From dolphin spotting and island boating to watching migratory birds and exploring local life — this trip is a perfect blend of adventure and relaxation around Chilika’s scenic beauty.",
          shortItinerary: [
            "Day 1: Arrival – Drive to Satapada – Boating & Dolphin Spotting",
            "Day 2: Chilika Bird Island – Local Villages – Leisure Time",
            "Day 3: Morning Walk – Return to Bhubaneswar",
          ],
          expect: [
            "Full-day lake adventure with boating",
            "Visit to Bird Island and Sea Mouth",
            "Nature walks and peaceful stays",
            "Local food and cultural experiences",
            "Perfect for couples or small families",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Drive to Satapada – Boating & Dolphin Spotting",
              detail:
                "Depart from Bhubaneswar to Satapada (approx. 120 km). Check in at your resort near Chilika Lake. Afternoon boating session to spot Irrawaddy dolphins and visit Sea Mouth. Return for dinner and overnight stay.",
            },
            {
              day: "Day 2: Chilika Bird Island – Local Villages – Leisure Time",
              detail:
                "After breakfast, enjoy a full-day boat excursion to Chilika’s Bird Island and Nalabana Sanctuary (seasonal). Interact with local fishermen and learn about their traditional methods. Return to resort for leisure and sunset by the lake.",
            },
            {
              day: "Day 3: Morning Walk – Return to Bhubaneswar",
              detail:
                "Enjoy an early morning nature walk along the lake shore. After breakfast, drive back to Bhubaneswar with a calm mind and heart full of nature’s charm.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Bhubaneswar–Satapada–Chilika Experience",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Chilika-Dolphin-Point.jpg",
          start: "Bhubaneswar",
          end: "Satapada",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Explore Bhubaneswar’s temples and then unwind at Satapada, home to the Irrawaddy dolphins of Chilika Lake. Enjoy scenic boat rides, birdwatching, and local seafood while surrounded by Odisha’s natural charm.",
          intro:
            "This 3 Nights 4 Days Bhubaneswar–Satapada–Chilika Experience combines cultural exploration with natural serenity. Begin with Bhubaneswar’s heritage temples, then head to Satapada to enjoy the calm waters, dolphins, and birdlife of Chilika. A perfect trip for those who love both spirituality and scenic relaxation.",
          shortItinerary: [
            "Day 1: Arrival in Bhubaneswar – City Sightseeing",
            "Day 2: Drive to Satapada – Boating & Dolphin Spotting",
            "Day 3: Explore Bird Island – Local Villages – Leisure Evening",
            "Day 4: Morning by the Lake – Return to Bhubaneswar",
          ],
          expect: [
            "Cultural sightseeing and nature retreat",
            "Temple visits and dolphin cruise combo",
            "Comfortable resort stays with scenic views",
            "Perfect for family and honeymoon trips",
            "Peaceful, slow-paced travel experience",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Bhubaneswar – City Sightseeing",
              detail:
                "Arrive in Bhubaneswar and explore key attractions like Lingaraj Temple, Rajarani Temple, and Mukteshwar Temple. Evening free for shopping or leisure. Overnight stay in Bhubaneswar.",
            },
            {
              day: "Day 2: Drive to Satapada – Boating & Dolphin Spotting",
              detail:
                "After breakfast, drive to Satapada (around 3 hours). Check in at resort and enjoy a boating tour on Chilika Lake to see Irrawaddy dolphins. Sunset view by the lake. Overnight stay at Satapada.",
            },
            {
              day: "Day 3: Explore Bird Island – Local Villages – Leisure Evening",
              detail:
                "After breakfast, go on a full-day boat trip to Bird Island and explore the unique ecosystem of Chilika. Interact with local fishermen, taste local seafood, and enjoy a relaxing evening by the lake. Overnight stay at Satapada.",
            },
            {
              day: "Day 4: Morning by the Lake – Return to Bhubaneswar",
              detail:
                "Enjoy a calm morning at the lakeside with breakfast. Optional short walk around local markets before departing to Bhubaneswar for your onward journey.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "gajapati",
      name: "Gajapati",
      days: 4,
      nights: 3,
      start: "Bhubaneswar",
      end: "Gajapati",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Gandahati Waterfall & Taptapani Trip",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Gandahati-Waterfall.jpg",
          start: "Bhubaneswar",
          end: "Gajapati",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short weekend getaway to experience the refreshing Gandahati Waterfall and the soothing hot springs of Taptapani — perfect for nature and relaxation lovers.",
          intro:
            "The 1 Night 2 Days Gandahati Waterfall & Taptapani Trip is a peaceful escape into nature. Witness the stunning cascade of Gandahati surrounded by dense forest and elephants, then unwind in the therapeutic Taptapani hot springs. Ideal for a short nature retreat from Bhubaneswar.",
          shortItinerary: [
            "Day 1: Drive from Bhubaneswar – Visit Taptapani & Gandahati Waterfall",
            "Day 2: Morning Nature Walk – Local Market – Return to Bhubaneswar",
          ],
          expect: [
            "Nature trek and photography at Gandahati Waterfall",
            "Relaxing dip in Taptapani hot springs",
            "Peaceful forest stay near Gajapati hills",
            "Local food and tribal craft shopping",
            "Perfect for quick weekend travelers",
          ],
          itinerary: [
            {
              day: "Day 1: Drive from Bhubaneswar – Visit Taptapani & Gandahati Waterfall",
              detail:
                "Depart early from Bhubaneswar to Taptapani (approx. 260 km). Visit the famous natural hot spring surrounded by forests. After lunch, continue to Gandahati Waterfall — enjoy the scenic beauty and sound of cascading water. Overnight stay at nearby eco-resort.",
            },
            {
              day: "Day 2: Morning Nature Walk – Local Market – Return to Bhubaneswar",
              detail:
                "Wake up to the sound of birds and take a short walk through the forest area. Visit a nearby tribal market for handicrafts. After breakfast, depart for Bhubaneswar with refreshing memories.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Gajapati Hills & Buddhist Peace Tour",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Jiranga-Monastery-Gajapati.jpg",
          start: "Bhubaneswar",
          end: "Gajapati",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A peaceful 3-day retreat through Gajapati’s scenic hills — visit the serene Jiranga Monastery, lush green Khasada Waterfall, and the sacred hot springs of Taptapani.",
          intro:
            "The 2 Nights 3 Days Gajapati Hills & Buddhist Peace Tour offers a mix of natural beauty and spirituality. Explore Jiranga Monastery, India’s largest Tibetan monastery in Eastern India, relax at Taptapani, and admire the charm of Gajapati’s hidden waterfalls and forests.",
          shortItinerary: [
            "Day 1: Drive from Bhubaneswar – Taptapani & Jiranga Visit",
            "Day 2: Mahendragiri Trek – Khasada Waterfall – Local Exploration",
            "Day 3: Gandahati Visit – Return to Bhubaneswar",
          ],
          expect: [
            "Visit to Jiranga (Little Tibet of Odisha)",
            "Mahendragiri Hill trek and temple exploration",
            "Relaxing Taptapani hot spring experience",
            "Scenic waterfalls and forest walks",
            "Perfect for nature and peace seekers",
          ],
          itinerary: [
            {
              day: "Day 1: Drive from Bhubaneswar – Taptapani & Jiranga Visit",
              detail:
                "Depart from Bhubaneswar and reach Taptapani for a refreshing dip in its hot springs. Continue to Jiranga (Chandragiri) and explore the magnificent Padmasambhava Mahavihara Monastery. Overnight stay at Jiranga or nearby eco-resort.",
            },
            {
              day: "Day 2: Mahendragiri Trek – Khasada Waterfall – Local Exploration",
              detail:
                "After breakfast, drive to Mahendragiri Hills — a sacred and scenic site linked to the Pandavas. Short trek and panoramic view of Eastern Ghats. Later, visit Khasada Waterfall and return for overnight stay.",
            },
            {
              day: "Day 3: Gandahati Visit – Return to Bhubaneswar",
              detail:
                "After breakfast, visit Gandahati Waterfall — known for its lush green surroundings and natural pools. Spend some time in nature before returning to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Mahendragiri–Jiranga–Sonpur Beach Trail",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Mahendragiri-Hills-Gajapati.jpg",
          start: "Bhubaneswar",
          end: "Sonpur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A perfect combination of hills, waterfalls, monasteries, and beaches — this premium 4-day package covers the best of Gajapati: Mahendragiri, Jiranga, Gandahati, Khasada, and ends with a relaxing time at Sonpur Beach.",
          intro:
            "The 3 Nights 4 Days Mahendragiri–Jiranga–Sonpur Beach Trail is a complete exploration of Gajapati’s diverse beauty. From the mythological Mahendragiri hills to the peaceful Jiranga monastery and hidden waterfalls — the tour ends with the sea breeze and golden sands of Sonpur Beach.",
          shortItinerary: [
            "Day 1: Bhubaneswar – Taptapani – Jiranga Visit",
            "Day 2: Mahendragiri Trek & Khasada Waterfall",
            "Day 3: Gandahati Waterfall – Balkumari Temple Visit – Drive to Sonpur Beach",
            "Day 4: Morning at Sonpur Beach – Return to Bhubaneswar",
          ],
          expect: [
            "Temple visits, waterfalls, and monastery exploration",
            "Mahendragiri hill views and sunrise experience",
            "Buddhist culture and nature trails",
            "Relaxing time at Sonpur Beach",
            "Perfect family and spiritual getaway",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar – Taptapani – Jiranga Visit",
              detail:
                "Depart from Bhubaneswar and stop at Taptapani for a hot spring bath. Continue towards Jiranga to explore the Padmasambhava Mahavihara Monastery and Tibetan settlement. Overnight stay at Jiranga.",
            },
            {
              day: "Day 2: Mahendragiri Trek & Khasada Waterfall",
              detail:
                "After breakfast, visit Mahendragiri Hills — a place of ancient temples and legends of Parashurama and Pandavas. Enjoy scenic hill views and trek trails. Post lunch, explore Khasada Waterfall and return for overnight stay.",
            },
            {
              day: "Day 3: Gandahati Waterfall – Balkumari Temple Visit – Drive to Sonpur Beach",
              detail:
                "After breakfast, head to Gandahati Waterfall surrounded by thick forest and elephant habitat. Later, visit the revered Balkumari Temple before proceeding to Sonpur Beach for a relaxing evening. Overnight stay at Sonpur.",
            },
            {
              day: "Day 4: Morning at Sonpur Beach – Return to Bhubaneswar",
              detail:
                "Enjoy sunrise at Sonpur Beach, a peaceful and less-crowded coastal gem. After breakfast, return to Bhubaneswar with memories of hills, waterfalls, and sea breeze.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "phulbani",
      name: "Phulbani",
      days: 4,
      nights: 3,
      start: "Bhubaneswar",
      end: "Phulbani",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Phulbani Hill & Nature Retreat",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/04/Daringbadi-Hill-Station.jpg",
          start: "Bhubaneswar",
          end: "Phulbani",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short and refreshing escape to the scenic hill station of Phulbani and Daringbadi — perfect for nature lovers seeking a peaceful weekend surrounded by forests, waterfalls, and hills.",
          intro:
            "This 1 Night 2 Days Phulbani Hill & Nature Retreat is an ideal weekend plan for couples, families, and solo travelers. Explore the beautiful Daringbadi Hill Station, pine forests, and the stunning Putudi Waterfall before returning refreshed.",
          shortItinerary: [
            "Day 1: Arrival at Phulbani – Visit Daringbadi Hill Station – Evening Walk",
            "Day 2: Visit Putudi Waterfall & Lord Jagannath Temple – Departure",
          ],
          expect: [
            "Hill station experience at Daringbadi",
            "Visit to scenic Putudi Waterfall",
            "Temple visit for spiritual calm",
            "Peaceful natural surroundings",
            "Perfect for a short weekend trip",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Phulbani – Visit Daringbadi Hill Station – Evening Walk",
              detail:
                "Arrive at Phulbani and drive to Daringbadi Hill Station. Explore pine forests, coffee gardens, and local viewpoints. Enjoy a peaceful evening walk and stay overnight in Daringbadi.",
            },
            {
              day: "Day 2: Visit Putudi Waterfall & Lord Jagannath Temple – Departure",
              detail:
                "After breakfast, visit the beautiful Putudi Waterfall and Lord Jagannath Temple for blessings. Return journey to Bhubaneswar with memories of a refreshing trip.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Phulbani & Daringbadi Nature Tour",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/04/Putudi-Waterfall-Phulbani.jpg",
          start: "Bhubaneswar",
          end: "Phulbani",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Explore Phulbani’s natural beauty and Daringbadi’s serene landscapes. This tour combines waterfalls, nature camps, and temple visits — a perfect family and nature escape.",
          intro:
            "This 2 Nights 3 Days Phulbani & Daringbadi Nature Tour offers a perfect balance of spirituality and scenic exploration. Visit Daringbadi, Putudi Waterfall, Belghar Nature Camp, and Lord Jagannath Temple while enjoying peaceful hill vibes.",
          shortItinerary: [
            "Day 1: Drive to Phulbani – Visit Temples & Local Market",
            "Day 2: Explore Daringbadi Hill Station, Belghar Nature Camp & Padmatala Sanctuary",
            "Day 3: Visit Putudi Waterfall – Return to Bhubaneswar",
          ],
          expect: [
            "Nature exploration at Daringbadi & Belghar",
            "Temple visits & spiritual experiences",
            "Waterfall and wildlife sightseeing",
            "Local culture and food",
            "Relaxing 2-night stay in the hills",
          ],
          itinerary: [
            {
              day: "Day 1: Drive to Phulbani – Visit Temples & Local Market",
              detail:
                "Pickup from Bhubaneswar and drive to Phulbani. Visit Lord Jagannath Temple and Barala Devi Temple. Explore the local market in the evening. Overnight stay at Phulbani.",
            },
            {
              day: "Day 2: Explore Daringbadi Hill Station, Belghar Nature Camp & Padmatala Sanctuary",
              detail:
                "After breakfast, drive to Daringbadi. Visit Belghar Nature Camp and Padmatala Sanctuary. Explore forest routes, tribal culture, and enjoy the cool mountain weather. Stay overnight at Daringbadi.",
            },
            {
              day: "Day 3: Visit Putudi Waterfall – Return to Bhubaneswar",
              detail:
                "Visit the beautiful Putudi Waterfall and local spice gardens before heading back to Bhubaneswar with unforgettable experiences.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Phulbani–Daringbadi–Belghar Adventure",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/04/Belghar-Nature-Camp.jpg",
          start: "Bhubaneswar",
          end: "Phulbani",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "An extended adventure through Odisha’s hill paradise — visit Phulbani, Daringbadi, Belghar Nature Camp, waterfalls, and tribal villages. A complete mix of nature, spirituality, and culture.",
          intro:
            "This 3 Nights 4 Days Phulbani–Daringbadi–Belghar Adventure brings together Odisha’s finest nature trails and tribal life. Explore hills, waterfalls, and wildlife, enjoy bonfires, and experience eco-camp living at Belghar.",
          shortItinerary: [
            "Day 1: Bhubaneswar to Phulbani – Temple Visits",
            "Day 2: Explore Daringbadi Hill Station, Waterfalls & Sanctuaries",
            "Day 3: Visit Belghar Nature Camp & Tribal Villages",
            "Day 4: Return Journey via Scenic Routes",
          ],
          expect: [
            "Hill station + nature camp stay",
            "Temple & waterfall combo experience",
            "Tribal village & wildlife encounters",
            "Campfire and cultural activities",
            "Full nature & relaxation package",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar to Phulbani – Temple Visits",
              detail:
                "Drive from Bhubaneswar to Phulbani. Visit Lord Jagannath Temple and Barala Devi Temple en route. Evening rest and stay at Phulbani.",
            },
            {
              day: "Day 2: Explore Daringbadi Hill Station, Waterfalls & Sanctuaries",
              detail:
                "Visit Daringbadi viewpoints, Putudi Waterfall, and Padmatala Sanctuary. Enjoy nature walks and explore spice gardens. Stay overnight at Daringbadi.",
            },
            {
              day: "Day 3: Visit Belghar Nature Camp & Tribal Villages",
              detail:
                "Morning drive to Belghar Nature Camp. Enjoy forest walks, elephant spotting, and tribal interactions. Evening campfire and dinner at eco-camp.",
            },
            {
              day: "Day 4: Return Journey via Scenic Routes",
              detail:
                "Enjoy a scenic drive through the hills back to Bhubaneswar. Optional visit to Balkumari Hill View Point before departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "sambalpur",
      name: "Sambalpur",
      days: 4,
      nights: 3,
      start: "Bhubaneswar",
      end: "Sambalpur",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Sambalpur City & Temple Tour",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Samaleswari-Temple-Sambalpur.jpg",
          start: "Bhubaneswar",
          end: "Sambalpur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short cultural and spiritual getaway to Sambalpur — explore ancient temples, enjoy scenic views of Hirakud Dam, and discover the city’s local charm.",
          intro:
            "This 1 Night 2 Days Sambalpur City & Temple Tour is perfect for those who wish to explore the essence of Western Odisha in a short time. Visit iconic temples like Samaleswari and Huma, take a glimpse of Hirakud Dam, and feel the city’s traditional energy.",
          shortItinerary: [
            "Day 1: Arrival in Sambalpur – Visit Samaleswari & Huma Temple",
            "Day 2: Visit Hirakud Dam – Budharaja Temple – Departure",
          ],
          expect: [
            "Spiritual visits to ancient temples",
            "Hirakud Dam sightseeing",
            "Local city exploration",
            "Perfect for short weekend trips",
            "Ideal for family or solo travelers",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Sambalpur – Visit Samaleswari & Huma Temple",
              detail:
                "Arrive at Sambalpur and check in to your hotel. Visit the famous Samaleswari Temple, the presiding deity of the region, followed by a visit to the unique leaning Huma Temple on the Mahanadi River. Evening leisure time at City Centre Mall.",
            },
            {
              day: "Day 2: Visit Hirakud Dam – Budharaja Temple – Departure",
              detail:
                "After breakfast, visit the iconic Hirakud Dam, one of the world’s longest earthen dams. Later, visit Budharaja Temple atop a hill for panoramic city views before departing for Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Sambalpur Nature & Heritage Tour",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Debrigarh-Wildlife-Sanctuary-Sambalpur.jpg",
          start: "Bhubaneswar",
          end: "Sambalpur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A delightful 3-day trip blending Sambalpur’s temples, wildlife sanctuaries, and scenic landscapes — perfect for nature and culture lovers.",
          intro:
            "The 2 Nights 3 Days Sambalpur Nature & Heritage Tour takes you through Western Odisha’s wonders — from the mighty Hirakud Dam to the Debrigarh Wildlife Sanctuary and Gudguda Waterfall. Enjoy the spiritual essence and serene surroundings.",
          shortItinerary: [
            "Day 1: Arrival in Sambalpur – Samaleswari & Huma Temple Visit",
            "Day 2: Debrigarh Sanctuary & Hirakud Dam Sightseeing",
            "Day 3: Gudguda Waterfall – Budharaja Temple – Departure",
          ],
          expect: [
            "Wildlife spotting in Debrigarh Sanctuary",
            "Visit to Hirakud Dam & Gudguda Waterfall",
            "Blend of nature, spirituality, and culture",
            "Perfect for couples and families",
            "Relaxing trip with scenic landscapes",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Sambalpur – Samaleswari & Huma Temple Visit",
              detail:
                "Arrive at Sambalpur and visit the revered Samaleswari Temple and Huma Temple. Evening free for shopping and exploring City Centre Mall. Overnight stay in Sambalpur.",
            },
            {
              day: "Day 2: Debrigarh Sanctuary & Hirakud Dam Sightseeing",
              detail:
                "After breakfast, explore Debrigarh Wildlife Sanctuary — home to deer, elephants, and birds. Later, enjoy scenic views of Hirakud Dam and nearby Ghanteswari Temple. Overnight stay in Sambalpur.",
            },
            {
              day: "Day 3: Gudguda Waterfall – Budharaja Temple – Departure",
              detail:
                "Visit Gudguda Waterfall in the morning for a refreshing nature experience. Later, visit Budharaja Temple for a city panoramic view and return journey to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Sambalpur Wildlife, Waterfall & Temple Expedition",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Huma-Temple-Sambalpur.jpg",
          start: "Bhubaneswar",
          end: "Sambalpur",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A complete Sambalpur experience — covering wildlife sanctuaries, temples, waterfalls, and city attractions. Immerse yourself in Odisha’s nature and culture.",
          intro:
            "This 3 Nights 4 Days Sambalpur Wildlife, Waterfall & Temple Expedition is an all-in-one experience. From Debrigarh and Khalasuni sanctuaries to Hirakud Dam and sacred temples, the tour captures Sambalpur’s diverse beauty — ideal for explorers and photographers.",
          shortItinerary: [
            "Day 1: Bhubaneswar to Sambalpur – Temple Visits & City Tour",
            "Day 2: Debrigarh Wildlife Sanctuary & Hirakud Dam",
            "Day 3: Gudguda Waterfall & Khalasuni Sanctuary",
            "Day 4: Deer Park – Budharaja Temple – Departure",
          ],
          expect: [
            "Wildlife adventures at Debrigarh & Khalasuni",
            "Temple & waterfall exploration",
            "Panoramic views of Hirakud Dam",
            "Local culture and peaceful stays",
            "Ideal for explorers, photographers & families",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar to Sambalpur – Temple Visits & City Tour",
              detail:
                "Arrive in Sambalpur from Bhubaneswar. Visit Samaleswari Temple, Huma Temple, and Ghanteswari Temple. Evening leisure at City Centre Mall. Overnight stay in Sambalpur.",
            },
            {
              day: "Day 2: Debrigarh Wildlife Sanctuary & Hirakud Dam",
              detail:
                "After breakfast, head to Debrigarh Wildlife Sanctuary for a morning safari and nature trail. Later, visit Hirakud Dam and enjoy boating or sunset views from Gandhi Minar. Stay overnight at Sambalpur.",
            },
            {
              day: "Day 3: Gudguda Waterfall & Khalasuni Sanctuary",
              detail:
                "Drive to Gudguda Waterfall for a scenic trek and picnic. Later, explore Khalasuni Wildlife Sanctuary known for its flora and fauna. Return to Sambalpur for overnight stay.",
            },
            {
              day: "Day 4: Deer Park – Budharaja Temple – Departure",
              detail:
                "Visit Sambalpur Deer Park and Budharaja Temple for a panoramic view of the city. Proceed for return journey to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "kalahandi",
      name: "Kalahandi",
      days: 4,
      nights: 3,
      start: "Bhubaneswar",
      end: "Kalahandi",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Kalahandi Waterfall & Temple Tour",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Phurlijharan-Waterfall-Kalahandi.jpg",
          start: "Bhubaneswar",
          end: "Bhawanipatna",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short getaway to explore Kalahandi’s scenic waterfalls and divine temples — a perfect weekend trip for nature and culture lovers.",
          intro:
            "This 1 Night 2 Days Kalahandi Waterfall & Temple Tour offers a refreshing blend of spirituality and scenic beauty. Explore Phurlijharan Waterfall, Maa Manikeswari Temple, and enjoy the peaceful vibes of Bhagirathi Park — ideal for quick relaxation.",
          shortItinerary: [
            "Day 1: Arrival – Phurlijharan Waterfall & Manikeswari Temple Visit",
            "Day 2: Bhagirathi Park – Local Sightseeing – Departure",
          ],
          expect: [
            "Visit to Phurlijharan Waterfall",
            "Darshan at Maa Manikeswari Temple",
            "Leisure time at Bhagirathi Park",
            "Local sightseeing and shopping",
            "Ideal short trip for families and couples",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Phurlijharan Waterfall & Manikeswari Temple Visit",
              detail:
                "Arrive at Bhawanipatna, visit the picturesque Phurlijharan Waterfall surrounded by lush forest. Later, seek blessings at Maa Manikeswari Temple. Evening leisure and overnight stay in Bhawanipatna.",
            },
            {
              day: "Day 2: Bhagirathi Park – Local Sightseeing – Departure",
              detail:
                "After breakfast, visit Bhagirathi Park for a relaxing walk. Explore local markets and return for departure to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Kalahandi Nature & Heritage Tour",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Karlapat-Wildlife-Sanctuary-Kalahandi.jpg",
          start: "Bhubaneswar",
          end: "Bhawanipatna",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Discover the best of Kalahandi — from scenic waterfalls to wildlife sanctuaries and sacred temples, experience Odisha’s hidden gem.",
          intro:
            "The 2 Nights 3 Days Kalahandi Nature & Heritage Tour gives travelers a perfect mix of adventure, spirituality, and nature. Visit Phurlijharan and Rabandhar waterfalls, Karlapat Wildlife Sanctuary, and Maa Manikeswari Temple. Ideal for families, explorers, and culture lovers.",
          shortItinerary: [
            "Day 1: Arrival – Manikeswari Temple & Phurlijharan Waterfall",
            "Day 2: Karlapat Sanctuary – Rabandhar Waterfall – Local Markets",
            "Day 3: Bhagirathi Park – Departure",
          ],
          expect: [
            "Waterfall trekking & photography",
            "Wildlife exploration in Karlapat Sanctuary",
            "Temple visit at Manikeswari",
            "Local village and market experience",
            "Perfect balance of nature and culture",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Manikeswari Temple & Phurlijharan Waterfall",
              detail:
                "Arrive in Bhawanipatna, visit the revered Maa Manikeswari Temple, then explore Phurlijharan Waterfall with its scenic beauty. Overnight stay in Bhawanipatna.",
            },
            {
              day: "Day 2: Karlapat Sanctuary – Rabandhar Waterfall – Local Markets",
              detail:
                "After breakfast, proceed to Karlapat Wildlife Sanctuary to witness elephants, deer, and various birds. Visit Rabandhar Waterfall for a peaceful nature break. Evening free for local market exploration. Overnight stay in Bhawanipatna.",
            },
            {
              day: "Day 3: Bhagirathi Park – Departure",
              detail:
                "After breakfast, visit Bhagirathi Park for relaxation and proceed for return journey to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Kalahandi Full Exploration Tour",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Rabandhar-Waterfall-Kalahandi.jpg",
          start: "Bhubaneswar",
          end: "Bhawanipatna",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "An immersive 4-day journey through Kalahandi — explore stunning waterfalls, wildlife sanctuaries, temples, and historical sites.",
          intro:
            "The 3 Nights 4 Days Kalahandi Full Exploration Tour lets travelers discover the best of nature and heritage — from Phurlijharan and Rabandhar waterfalls to Karlapat Wildlife and Ambapani Sanctuary. A complete offbeat Odisha experience for explorers and families alike.",
          shortItinerary: [
            "Day 1: Bhubaneswar to Bhawanipatna – Temple & City Tour",
            "Day 2: Karlapat Wildlife Sanctuary & Phurlijharan Waterfall",
            "Day 3: Ambapani Sanctuary – Rabandhar Waterfall – Gudahandi Visit",
            "Day 4: Bhagirathi Park – Junagarh Fort – Departure",
          ],
          expect: [
            "Visit to major waterfalls & wildlife sanctuaries",
            "Blend of spirituality and adventure",
            "Explore Gudahandi caves & Junagarh Fort",
            "Ideal for explorers and photographers",
            "Comfortable stays with scenic drives",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar to Bhawanipatna – Temple & City Tour",
              detail:
                "Arrive at Bhawanipatna and visit Maa Manikeswari Temple. Explore Bhagirathi Park and enjoy local cuisine. Overnight stay in Bhawanipatna.",
            },
            {
              day: "Day 2: Karlapat Wildlife Sanctuary & Phurlijharan Waterfall",
              detail:
                "After breakfast, explore Karlapat Sanctuary, known for its dense forest and wildlife. Visit Phurlijharan Waterfall and enjoy the tranquil setting. Overnight stay at Bhawanipatna.",
            },
            {
              day: "Day 3: Ambapani Sanctuary – Rabandhar Waterfall – Gudahandi Visit",
              detail:
                "Visit Ambapani Sanctuary in the morning, followed by Rabandhar Waterfall. Explore ancient Gudahandi caves and murals — an archaeological wonder. Return to hotel and overnight stay.",
            },
            {
              day: "Day 4: Bhagirathi Park – Junagarh Fort – Departure",
              detail:
                "After breakfast, visit Bhagirathi Park and Junagarh Fort before returning to Bhubaneswar with cherished memories of Kalahandi.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "balasore",
      name: "Balasore",
      days: 4,
      nights: 3,
      start: "Bhubaneswar",
      end: "Balasore",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Chandipur & Panchalingeswar Getaway",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/02/Chandipur-Sea-Beach.jpg",
          start: "Bhubaneswar",
          end: "Balasore",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short yet refreshing getaway to Balasore, exploring the mysterious Chandipur Beach and the serene Panchalingeswar Temple — ideal for a weekend retreat amidst sea breeze and hill-side spirituality.",
          intro:
            "This 1 Night 2 Days Chandipur & Panchalingeswar Getaway is perfect for travelers seeking peace and natural beauty. Witness the vanishing sea at Chandipur and the spiritual calm of Panchalingeswar nestled in the Nilgiri hills.",
          shortItinerary: [
            "Day 1: Arrival – Chandipur Beach Exploration",
            "Day 2: Visit Panchalingeswar Temple – Departure",
          ],
          expect: [
            "Unique vanishing sea at Chandipur Beach",
            "Spiritual visit to Panchalingeswar Temple",
            "Peaceful and scenic surroundings",
            "Perfect for weekend trips",
            "Ideal for couples and families",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Chandipur Beach Exploration",
              detail:
                "Arrive at Balasore and transfer to Chandipur. Enjoy the world-famous Chandipur Beach where the sea recedes up to 5 km during low tide. Evening leisure time and overnight stay near the beach.",
            },
            {
              day: "Day 2: Visit Panchalingeswar Temple – Departure",
              detail:
                "After breakfast, drive to Panchalingeswar Temple located amidst Nilgiri hills. Explore the scenic landscape and feel the tranquil ambiance. Return journey to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Balasore Beach & Nature Retreat",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Panchalingeswar-Temple.jpg",
          start: "Bhubaneswar",
          end: "Balasore",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A 3-day coastal and hill retreat that blends the charm of Chandipur Beach, the spirituality of Panchalingeswar, and the serenity of Kuldiha Wildlife Sanctuary.",
          intro:
            "The 2 Nights 3 Days Balasore Beach & Nature Retreat offers an ideal mix of nature, spirituality, and calm. Perfect for those who wish to unwind near the coast while exploring Odisha’s quiet hills and sanctuaries.",
          shortItinerary: [
            "Day 1: Arrival – Chandipur Beach Leisure",
            "Day 2: Panchalingeswar Temple & Kuldiha Sanctuary Visit",
            "Day 3: Nilgiri Hills Exploration – Departure",
          ],
          expect: [
            "Experience Chandipur’s receding beach",
            "Visit to Panchalingeswar Temple",
            "Wildlife spotting at Kuldiha Sanctuary",
            "Serene nature stay with hill views",
            "Perfect for families and couples",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival – Chandipur Beach Leisure",
              detail:
                "Arrive at Balasore, check in to your resort near Chandipur Beach. Enjoy the rare natural phenomenon of the receding sea and relax by the shore. Overnight stay.",
            },
            {
              day: "Day 2: Panchalingeswar Temple & Kuldiha Sanctuary Visit",
              detail:
                "Visit the scenic Panchalingeswar Temple situated amidst the Nilgiri Hills. Later, proceed to Kuldiha Wildlife Sanctuary, known for elephants, deer, and birds. Evening return and overnight stay.",
            },
            {
              day: "Day 3: Nilgiri Hills Exploration – Departure",
              detail:
                "Explore Nilgiri Hill viewpoints and local markets before departing for Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Balasore Heritage, Beach & Wildlife Expedition",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Kuldiha-Wildlife-Sanctuary.jpg",
          start: "Bhubaneswar",
          end: "Balasore",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A complete Balasore experience — from heritage temples and vanishing beaches to lush wildlife sanctuaries and serene hills.",
          intro:
            "This 3 Nights 4 Days Balasore Heritage, Beach & Wildlife Expedition covers everything — Chandipur’s magical beach, Panchalingeswar’s divine aura, Kuldiha Sanctuary’s natural beauty, and Nilgiri’s calm hills. A perfect blend of adventure, spirituality, and nature.",
          shortItinerary: [
            "Day 1: Bhubaneswar to Balasore – Chandipur Beach Evening",
            "Day 2: Panchalingeswar Temple & Nilgiri Hill Visit",
            "Day 3: Kuldiha Wildlife Sanctuary Safari",
            "Day 4: Khirachora Gopinath Temple – Departure",
          ],
          expect: [
            "Chandipur Beach sunset & low tide walk",
            "Wildlife safari at Kuldiha Sanctuary",
            "Divine Panchalingeswar Temple visit",
            "Peaceful Nilgiri Hill viewpoints",
            "Cultural heritage at Khirachora Gopinath Temple",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar to Balasore – Chandipur Beach Evening",
              detail:
                "Drive from Bhubaneswar to Balasore. Check in and spend your evening at Chandipur Beach, witnessing the unique receding sea. Overnight stay at Chandipur.",
            },
            {
              day: "Day 2: Panchalingeswar Temple & Nilgiri Hill Visit",
              detail:
                "After breakfast, visit Panchalingeswar Temple nestled in the Nilgiri hills. Later, enjoy scenic hill views and local village life. Overnight stay near Nilgiri.",
            },
            {
              day: "Day 3: Kuldiha Wildlife Sanctuary Safari",
              detail:
                "Early morning safari in Kuldiha Sanctuary, home to elephants, deer, peacocks, and diverse flora. Experience nature trails and forest serenity. Overnight at eco-resort.",
            },
            {
              day: "Day 4: Khirachora Gopinath Temple – Departure",
              detail:
                "Visit the famous Khirachora Gopinath Temple at Remuna, known for its sweet offering and ancient architecture. Return journey to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
    {
      id: "keonjhar",
      name: "Keonjhar",
      days: 4,
      nights: 3,
      start: "Bhubaneswar",
      end: "Keonjhar",
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
      packages: {
        basic: {
          id: "basic",
          name: "1 Night 2 Days Keonjhar Waterfall & Temple Tour",
          days: 2,
          nights: 1,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Sana-Ghagara-Waterfall-Keonjhar.jpg",
          start: "Keonjhar",
          end: "Keonjhar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A short and refreshing getaway to Keonjhar — visit the scenic Sana Ghagara and Bada Ghagara waterfalls, explore Gonasika Temple, and experience the origin of the sacred Baitarani River.",
          intro:
            "This 1 Night 2 Days Keonjhar Waterfall & Temple Tour offers a perfect short escape to nature lovers. Experience the soothing sounds of waterfalls, visit ancient temples like Gonasika (the birthplace of River Baitarani), and enjoy Keonjhar’s forest beauty — ideal for a weekend retreat.",
          shortItinerary: [
            "Day 1: Arrival in Keonjhar – Visit Sana Ghagara & Bada Ghagara Waterfalls",
            "Day 2: Gonasika Temple – Baitarani Source Visit – Departure",
          ],
          expect: [
            "Visit to Sana Ghagara and Bada Ghagara waterfalls",
            "Peaceful temple visit at Gonasika",
            "Nature walks through lush forests",
            "Ideal for quick weekend getaways",
            "Perfect for couples and families",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival in Keonjhar – Visit Sana Ghagara & Bada Ghagara Waterfalls",
              detail:
                "Arrive at Keonjhar and check in to your hotel. Visit the mesmerizing Sana Ghagara and Bada Ghagara waterfalls surrounded by dense forests. Enjoy a picnic or short trek near the area. Overnight stay at Keonjhar.",
            },
            {
              day: "Day 2: Gonasika Temple – Baitarani Source Visit – Departure",
              detail:
                "After breakfast, head towards Gonasika Temple, dedicated to Lord Mahadev, where River Baitarani originates from a cow’s mouth rock. Enjoy scenic views before returning for your departure.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        standard: {
          id: "standard",
          name: "2 Nights 3 Days Keonjhar Nature & Heritage Trail",
          days: 3,
          nights: 2,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Bada-Ghagara-Waterfall-Keonjhar.jpg",
          start: "Bhubaneswar",
          end: "Keonjhar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "Discover the charm of Keonjhar through its waterfalls, forest trails, and temples. Visit Sana Ghagara, Bada Ghagara, Murga Mahadev Temple, and Baladev Jew Temple for a perfect mix of nature and spirituality.",
          intro:
            "The 2 Nights 3 Days Keonjhar Nature & Heritage Trail is a relaxing and scenic journey through the heart of Keonjhar. Explore hidden gems like Murga Mahadev Temple, enjoy local tribal culture, and experience the waterfalls and forested landscapes that define this beautiful region.",
          shortItinerary: [
            "Day 1: Bhubaneswar to Keonjhar – Waterfalls Sightseeing",
            "Day 2: Murga Mahadev Temple – Baladev Jew Temple – Local Market Visit",
            "Day 3: Morning Nature Walk – Return to Bhubaneswar",
          ],
          expect: [
            "Beautiful views of Sana & Bada Ghagara waterfalls",
            "Peaceful visit to Murga Mahadev Temple",
            "Local tribal culture and craft exploration",
            "Perfect balance of nature and spirituality",
            "Relaxing and refreshing getaway",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar to Keonjhar – Waterfalls Sightseeing",
              detail:
                "Depart from Bhubaneswar early morning and reach Keonjhar by afternoon. After lunch, visit the twin waterfalls of Sana Ghagara and Bada Ghagara. Enjoy nature photography and relax near the falls. Overnight stay in Keonjhar.",
            },
            {
              day: "Day 2: Murga Mahadev Temple – Baladev Jew Temple – Local Market Visit",
              detail:
                "After breakfast, drive to Murga Mahadev Temple nestled amidst forests. Later visit Baladev Jew Temple and explore the local market for tribal crafts and handlooms. Evening leisure at hotel.",
            },
            {
              day: "Day 3: Morning Nature Walk – Return to Bhubaneswar",
              detail:
                "Take a morning walk near the hotel surroundings or a short visit to Gonasika hills. After breakfast, check out and proceed back to Bhubaneswar.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },

        premium: {
          id: "premium",
          name: "3 Nights 4 Days Keonjhar Hills, Waterfalls & Wildlife Expedition",
          days: 4,
          nights: 3,
          img: "https://odishatour.in/wp-content/uploads/2021/03/Hadagarh-Wildlife-Sanctuary-Keonjhar.jpg",
          start: "Bhubaneswar",
          end: "Keonjhar",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "An adventurous and scenic journey across Keonjhar — covering waterfalls like Sana and Bada Ghagara, temples like Gonasika and Murga Mahadev, plus an exciting trip to Hadagarh Wildlife Sanctuary and local tribal villages.",
          intro:
            "This 3 Nights 4 Days Keonjhar Hills, Waterfalls & Wildlife Expedition is designed for explorers and nature enthusiasts. Experience a mix of forests, waterfalls, temples, and tribal culture — a complete eco-adventure into the green heart of Odisha.",
          shortItinerary: [
            "Day 1: Bhubaneswar to Keonjhar – Waterfalls Sightseeing",
            "Day 2: Gonasika Temple – Source of Baitarani – Murga Mahadev Visit",
            "Day 3: Hadagarh Wildlife Sanctuary – Tribal Village Tour",
            "Day 4: Local Market Visit – Return to Bhubaneswar",
          ],
          expect: [
            "Explore waterfalls, wildlife, and temples",
            "Visit Hadagarh Wildlife Sanctuary",
            "Cultural experience with tribal communities",
            "Perfect for adventure and eco-travelers",
            "Comfortable forest resort stays",
          ],
          itinerary: [
            {
              day: "Day 1: Bhubaneswar to Keonjhar – Waterfalls Sightseeing",
              detail:
                "Depart from Bhubaneswar and reach Keonjhar by afternoon. Visit the famous Sana Ghagara and Bada Ghagara waterfalls for a scenic nature experience. Overnight stay at Keonjhar.",
            },
            {
              day: "Day 2: Gonasika Temple – Source of Baitarani – Murga Mahadev Visit",
              detail:
                "After breakfast, visit Gonasika Temple and the sacred origin point of River Baitarani. Later, explore Murga Mahadev Temple, located amid beautiful forest surroundings. Return to hotel for dinner and rest.",
            },
            {
              day: "Day 3: Hadagarh Wildlife Sanctuary – Tribal Village Tour",
              detail:
                "After breakfast, enjoy a day trip to Hadagarh Wildlife Sanctuary. Spot birds, deer, and local flora. Later, visit nearby tribal villages to experience local traditions and crafts. Overnight stay at Keonjhar.",
            },
            {
              day: "Day 4: Local Market Visit – Return to Bhubaneswar",
              detail:
                "Visit Keonjhar local markets for handicrafts and forest products. After breakfast, check out and return to Bhubaneswar with memories of nature and culture.",
            },
          ],
          gallery: [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12],
        },
      },
    },
  ],
};
