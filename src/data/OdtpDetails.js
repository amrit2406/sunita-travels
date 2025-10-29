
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          banner: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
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
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
        },

        premium1: {
          id: "premium1",
          name: "4 Nights 5 Days Koraput, Jeypore & Gupteswar Cave Tour",
          days: 5,
          nights: 4,
          img: "https://upload.wikimedia.org/wikipedia/commons/b/be/Gupteswar_cave_temple_Koraput.jpg",
          start: "Koraput",
          end: "Jeypore",
          banner:
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A spiritual and cultural exploration of Koraput’s heartland, featuring Gupteswar Cave, waterfalls, and tribal heritage.",
          intro:
            "Dive deep into southern Odisha’s hidden gems with our 4 Nights 5 Days Koraput, Jeypore & Gupteswar Cave Tour. This itinerary combines nature, spirituality, and culture with visits to hill temples, waterfalls, and tribal heartlands. Ideal for explorers and nature lovers.",
          shortItinerary: [
            "Day 1: Arrival at Koraput – Local Sightseeing – Overnight Stay",
            "Day 2: Duduma Waterfall & Onukudelli Tribal Market – Overnight Stay",
            "Day 3: Jeypore City Tour – Gupteswar Cave – Overnight Stay",
            "Day 4: Kolab Reservoir & Handicraft Village Visit – Overnight Stay",
            "Day 5: Departure from Koraput",
          ],
          expect: [
            "Beautiful landscapes and peaceful environment",
            "Cultural and tribal immersion",
            "Temple and cave exploration",
            "Comfortable guided experience",
            "Value for Money",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Koraput – Local Sightseeing – Overnight Stay",
              detail:
                "Arrive at Koraput and check in to hotel. Visit Jagannath Temple, Tribal Museum, and Kolab Dam. Overnight stay at Koraput.",
            },
            {
              day: "Day 2: Duduma Waterfall & Onukudelli Tribal Market – Overnight Stay",
              detail:
                "Drive to Onukudelli to witness the famous tribal market and visit the stunning Duduma Falls. Interact with local tribes. Overnight stay at Koraput.",
            },
            {
              day: "Day 3: Jeypore City Tour – Gupteswar Cave – Overnight Stay",
              detail:
                "Travel to Jeypore and explore Gupteswar Cave Temple situated amidst dense forests along the Sabari River. Evening visit to Jeypore Palace and local market. Overnight stay at Jeypore.",
            },
            {
              day: "Day 4: Kolab Reservoir & Handicraft Village Visit – Overnight Stay",
              detail:
                "Enjoy morning at Kolab Reservoir and later visit Raghurajpur-like local craft villages near Koraput to explore tribal crafts. Overnight stay at Koraput.",
            },
            {
              day: "Day 5: Departure from Koraput",
              detail:
                "After breakfast, check out and drop at Koraput Railway Station or nearby airport for onward journey.",
            },
          ],
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
        },

        premium2: {
          id: "premium2",
          name: "5 Nights 6 Days Koraput, Araku Valley & Vizag Tour",
          days: 6,
          nights: 5,
          img: "https://upload.wikimedia.org/wikipedia/commons/2/21/Araku_valley_view.jpg",
          start: "Koraput",
          end: "Vizag",
          banner: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000",
          description:
            "A complete hill and valley journey from Koraput to Araku and Vizag — blending Odisha’s tribal charm with Andhra’s scenic hills.",
          intro:
            "Enjoy an unforgettable 5 Nights 6 Days Koraput, Araku Valley & Vizag Tour — a journey through lush valleys, coffee plantations, waterfalls, and tribal cultures. Ideal for couples, families, and explorers looking for a mix of culture, adventure, and relaxation.",
          shortItinerary: [
            "Day 1: Arrival at Koraput – Sightseeing – Overnight Stay",
            "Day 2: Duduma Waterfall & Onukudelli – Overnight Stay",
            "Day 3: Deomali Hills – Transfer to Araku – Overnight Stay",
            "Day 4: Araku Sightseeing – Borra Caves – Overnight Stay",
            "Day 5: Drive to Vizag – Beach Sightseeing – Overnight Stay",
            "Day 6: Vizag City Tour – Departure",
          ],
          expect: [
            "Hill-to-coast scenic transition",
            "Guided tribal and cultural experiences",
            "Luxury stays and safe travel",
            "Value for Money",
            "Memorable landscapes and heritage sites",
          ],
          itinerary: [
            {
              day: "Day 1: Arrival at Koraput – Sightseeing – Overnight Stay",
              detail:
                "Arrive at Koraput and explore Jagannath Temple, Tribal Museum, and Kolab Dam. Overnight stay at Koraput.",
            },
            {
              day: "Day 2: Duduma Waterfall & Onukudelli – Overnight Stay",
              detail:
                "Visit the weekly Onukudelli Tribal Market (if open) and Duduma Waterfall. Enjoy scenic valley drives and return to Koraput. Overnight stay.",
            },
            {
              day: "Day 3: Deomali Hills – Transfer to Araku – Overnight Stay",
              detail:
                "Early breakfast followed by visit to Deomali Hill for a stunning view of Odisha’s highest peak. Continue journey towards Araku Valley. Overnight stay at Araku.",
            },
            {
              day: "Day 4: Araku Sightseeing – Borra Caves – Overnight Stay",
              detail:
                "Explore Araku Coffee Plantations, Tribal Museum, and Borra Caves, known for their limestone formations. Overnight stay at Araku.",
            },
            {
              day: "Day 5: Drive to Vizag – Beach Sightseeing – Overnight Stay",
              detail:
                "Drive from Araku to Vizag (approx. 3 hours). Visit Kailasagiri Hilltop Park, RK Beach, and Submarine Museum. Overnight stay in Vizag.",
            },
            {
              day: "Day 6: Vizag City Tour – Departure",
              detail:
                "Visit Simhachalam Temple and local shopping markets. Later, drop at Vizag Airport / Railway Station for onward journey.",
            },
          ],
          gallery: [ a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12],
        },
      },
    },
  ],
};
