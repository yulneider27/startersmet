// Content bank for the Reading module (MET Starters).
// 20 tests total: 1-10 = A2 level, 11-20 = B1 level (mirrors the Grammar A2/B1 split).
// Each test has 2 parts: Part 1 = single short passage (5 questions),
// Part 2 = multi-text set (10 questions, incl. cross-text synthesis).
// timeLimitSeconds is fixed at 2700 (45 min) for every test, per the source material.

const readingContent = {
  1: {
    title: "MET READING PRACTICE - A2 TEST 1",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: Barry the Rescue Dog",
        level: "A2 — personal narrative / animal story",
        text: [
          "Many years ago, in the cold mountains of Switzerland, there was a special kind of dog called the St. Bernard. These dogs were very large and strong. Their job was to help travelers who got lost in the snow.",
          "The most famous of these dogs was named Barry. Barry lived in the mountains in the early 1800s. He had a very good nose and could smell people buried under thick snow. When Barry found a lost person, he barked loudly to call for help from the monks who lived nearby. He also lay down next to the cold person to give them warm body heat.",
          "During his life, Barry saved 40 different people in the mountains. One time, he found a young boy asleep in a dangerous ice cave. Barry woke the boy up and let the boy ride on his back all the way to safety. Today, Barry is remembered as a hero, and you can even see a statue of him in a museum.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["St. Bernard dogs are famous because of their thick, warm fur.", "A brave dog named Barry saved many people in the snow.", "Monks in Switzerland trained dogs to find lost travelers.", "A young boy got lost inside a dangerous ice cave."], ans: 1 },
          { q: "2. According to the passage, how did Barry find lost people?", opts: ["He listened carefully for their voices.", "He followed their footprints in the snow.", "He used his good nose to smell them.", "He waited for the monks to find them first."], ans: 2 },
          { q: "3. In paragraph 2, the word barked most nearly means:", opts: ["made a loud, sharp sound to get attention", "growled quietly at strangers", "whined because he was hungry", "howled sadly at the moon"], ans: 0 },
          { q: "4. How did Barry help the young boy in the ice cave?", opts: ["He barked loudly and waited for the monks to arrive alone.", "He warmed the boy with his body until morning came.", "He woke the boy up and carried him on his back to safety.", "He guided the boy to walk carefully out of the cave."], ans: 2 },
          { q: "5. What can be inferred about the monks who lived near Barry?", opts: ["They were afraid to go outside in the snow.", "They depended on Barry's help to find lost travelers.", "They did not like dogs very much.", "They only traveled to Switzerland in summer."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: Mario's Cooking School & Cooking at Home",
        level: "A2 — ad / magazine article / interview set",
        sections: [
          {
            label: "Section A: Ad — Mario's Cooking School",
            paragraphs: [
              "Do you want to learn how to cook delicious Italian food? Come to Mario's Cooking School! We offer beginner classes every Tuesday evening from 6:00 PM to 8:00 PM. In our classes, you will learn how to make fresh pasta, tomato sauce, and homemade pizza. The cost is $30 per class, and all ingredients are included. You get to eat everything you make! Call us today to reserve your spot.",
            ],
          },
          {
            label: "Section B: Cooking at Home — Healthy Life Magazine",
            paragraphs: [
              "Many people love going to restaurants because it is easy and fast. However, cooking your own food at home has many big benefits. First, cooking at home saves you a lot of money. Restaurant food is expensive because you pay for the food, the cook, and the waiter. When you buy your own vegetables and meat at the supermarket, it costs much less.",
              "Second, homemade food is usually healthier. In a restaurant, cooks often use a lot of salt, sugar, and oil to make the food taste good. When you cook at home, you control exactly what goes into your meal. You can use fresh vegetables and less oil. Finally, cooking can be a fun and relaxing hobby after a long day at work.",
            ],
          },
          {
            label: "Section C: Interview — Tom's New Hobby",
            paragraphs: [
              "Tom is a 25-year-old mechanic. Last month, he started taking classes at Mario's Cooking School. \"Before the classes, I only ate fast food,\" Tom laughed. \"I tried to cook once, but I burned the chicken, and my house smelled terrible for a week. I was afraid of the kitchen.\"",
              "Now, Tom feels different. \"Mario is a great teacher. He showed me that making pasta is actually very easy. Last weekend, I didn't go to a restaurant. Instead, I invited my friends to my house and cooked pizza for them. They loved it! I save so much money now, and I feel much healthier.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the ad?", opts: ["To advertise discounted meals at an Italian restaurant.", "To invite people to take a beginner cooking class.", "To find experienced chefs for a new kitchen.", "To offer free pasta delivery to homes."], ans: 1 },
          { q: "2. (Section A) According to Section A, what do students do at the end of the class?", opts: ["They pay an extra fee for the ingredients.", "They take the leftover food home in a box.", "They eat the food they made in class.", "They wash the pots and pans before leaving."], ans: 2 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Restaurants always use the freshest vegetables available.", "Waiters are the main reason restaurant food costs so much.", "Cooking at home saves money and is often healthier.", "Cooking at home takes too much time to be worthwhile."], ans: 2 },
          { q: "4. (Section B) In paragraph 1, the word benefits most nearly means:", opts: ["good things or advantages", "extra costs you must pay", "small risks or dangers", "difficult chores to finish"], ans: 0 },
          { q: "5. (Section B) According to Section B, why is restaurant food often unhealthy?", opts: ["They do not let customers pick their own ingredients.", "They use large amounts of salt, sugar, and oil.", "They buy their meat and vegetables at high prices.", "They cook the food more slowly than home cooks do."], ans: 1 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To compare being a mechanic with being a chef.", "To share how a man learned to enjoy cooking.", "To criticize Mario's teaching methods.", "To advertise a new fast-food restaurant nearby."], ans: 1 },
          { q: "7. (Section C) Why was Tom afraid of the kitchen before his classes?", opts: ["He once cut his hand badly while cooking.", "He burned his chicken and the smell lasted a week.", "He could not afford a good stove.", "He did not enjoy the taste of Italian food."], ans: 1 },
          { q: "8. (Section C) According to Tom, what did he do last weekend?", opts: ["He went to a restaurant with Mario.", "He worked a double shift at the garage.", "He made pizza at home for his friends.", "He burned another meal in his kitchen."], ans: 2 },
          { q: "9. (Texts B and C) What connects Tom's story in Section C to the ideas in Section B?", opts: ["Tom shows that restaurant meals are healthier than home meals.", "Tom's experience shows that home cooking can save money and improve health, just as Section B describes.", "Tom explains why restaurant staff need to use less salt.", "Tom describes how supermarkets choose their prices."], ans: 1 },
          { q: "10. (Texts A and C) Based on the three sections, where did Tom learn how to make the pizza he served his friends?", opts: ["From an article in Healthy Life Magazine.", "From his friends who came to his house.", "From eating at fast-food restaurants for years.", "From the Tuesday evening classes at Mario's."], ans: 3 },
        ],
      },
    ],
  },
  2: {
    title: "MET READING PRACTICE - A2 TEST 2",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Clever Crows",
        level: "A2 — nature / animal behavior story",
        text: [
          "Crows are black birds that live all over the world. Most people think birds are not very smart, but crows are highly intelligent. They can solve problems, play games, and even use tools, which is something very few animals can do.",
          "In Japan, scientists watched crows do something amazing. The crows found nuts with very hard shells. The birds wanted to eat the nuts, but they could not break the shells with their beaks. So, the crows flew to a busy street and dropped the nuts onto the road. They waited for cars to drive over the nuts and break the shells.",
          "However, walking on the street to eat the broken nut was dangerous because of the traffic. To stay safe, the crows learned to wait next to a pedestrian crosswalk. When the traffic light turned red and the cars stopped, the crows walked onto the street with the people, safely ate their food, and flew away before the light turned green again.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Crows in Japan are afraid of moving cars.", "Crows are intelligent birds that solve problems using their environment.", "Crosswalks were built in Japan to protect birds.", "Nuts with hard shells cannot be eaten by any bird."], ans: 1 },
          { q: "2. According to the passage, what was the crows' problem?", opts: ["They could not find enough nuts to eat in the city.", "They were afraid to fly near busy streets.", "They could not break open the hard shells of the nuts.", "They did not know which nuts were safe to eat."], ans: 2 },
          { q: "3. In paragraph 3, the word safely most nearly means:", opts: ["without being hurt or harmed", "without being seen by anyone", "very slowly and carefully", "with a lot of difficulty"], ans: 0 },
          { q: "4. How did the crows make sure they didn't get hit by cars?", opts: ["They only dropped their nuts very early in the morning.", "They waited beside the crosswalk until the traffic light turned red.", "They asked pedestrians to carry the nuts for them.", "They built small nests in the middle of the road."], ans: 1 },
          { q: "5. What can be inferred about crows from this story?", opts: ["Crows cannot see the color red at all.", "Crows learned to understand a pattern in human traffic signals.", "Crows are the only birds that live in Japanese cities.", "Crows dislike the taste of nuts compared to other food."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: City Park Garden Club",
        level: "A2 — notice / blog article / interview set",
        sections: [
          {
            label: "Section A: Notice — City Park Garden Club",
            paragraphs: [
              "Do you love plants? Join the new City Park Garden Club! The city has given us a large piece of land next to the library to start a community garden. We will plant tomatoes, carrots, flowers, and much more. The club meets every Saturday morning at 9:00 AM. Membership is $10 a month, which pays for the seeds and water. Whether you are an expert gardener or a complete beginner, everyone is welcome. Come get your hands dirty and grow fresh food with your neighbors!",
            ],
          },
          {
            label: "Section B: The Magic of Growing Food — Green Earth Blog",
            paragraphs: [
              "Today, most people buy their vegetables in a plastic bag at the supermarket. But starting your own garden is becoming very popular again. Growing your own food has two main benefits. First, home-grown vegetables usually taste much better than supermarket vegetables. Tomatoes from a store are picked early and travel in trucks for many days. A tomato from your garden is fresh and full of flavor.",
              "Second, gardening is great exercise and good for your mind. Digging in the dirt and watering plants helps people relax and forget about their stress. Doctors say that spending time outside in the sun and fresh air makes people happier.",
            ],
          },
          {
            label: "Section C: Interview — Sarah's Big Carrots",
            paragraphs: [
              "Sarah is a 30-year-old nurse. Her job is very busy and stressful. Two months ago, she joined the City Park Garden Club. \"I didn't know anything about plants,\" Sarah smiled. \"But the other people in the club helped me. I decided to plant carrots. I went to the park every Saturday to water them and pull out the bad weeds.\"",
              "Last week, Sarah finally pulled her carrots out of the ground. \"They were huge!\" she said. \"I took them home and made a salad. They were the sweetest carrots I have ever eaten. But the best part is how I feel. After a long week at the hospital, digging in the quiet garden makes all my stress disappear.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell fresh vegetables grown in the park.", "To invite neighbors to join a new community garden.", "To ask for money to build a bigger library.", "To warn visitors about wild animals in the park."], ans: 1 },
          { q: "2. (Section A) According to Section A, what does the $10 fee pay for?", opts: ["Books borrowed from the library.", "The piece of land next to the library.", "Seeds and water for the plants.", "Garden tools and gloves for members."], ans: 2 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Vegetables from trucks always taste better than home-grown ones.", "Growing your own food tastes better and is good for your health.", "Only expert gardeners can grow good tomatoes at home.", "Supermarkets should stop selling fresh vegetables."], ans: 1 },
          { q: "4. (Section B) In paragraph 1, the word flavor most nearly means:", opts: ["how something tastes", "how something smells", "how heavy something is", "how something looks"], ans: 0 },
          { q: "5. (Section B) According to Section B, why do store tomatoes taste different?", opts: ["They are picked early and travel for many days before selling.", "They are grown using only artificial light.", "They are picked only during the winter season.", "They are transported in very cold trucks."], ans: 0 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain the daily duties of a hospital nurse.", "To share how gardening helped a busy nurse relax.", "To complain about the weeds in the community garden.", "To compare carrots with other vegetables."], ans: 1 },
          { q: "7. (Section C) Why did Sarah join the garden club?", opts: ["She wanted to save money on groceries.", "She wanted to relax and reduce stress from her job.", "She wanted to sell vegetables to her neighbors.", "She wanted to learn how to become a chef."], ans: 1 },
          { q: "8. (Section C) According to Sarah, how did her carrots taste?", opts: ["They were bitter and hard to eat.", "They had almost no flavor at all.", "They were the sweetest she had ever eaten.", "They tasted similar to store-bought carrots."], ans: 2 },
          { q: "9. (Texts B and C) What connects Sarah's experience in Section C to the ideas in Section B?", opts: ["Sarah proves that gardening makes people more tired at work.", "Sarah's stress disappeared while gardening, just as Section B describes.", "Sarah explains why supermarket vegetables travel in trucks.", "Sarah shows that carrots are harder to grow than tomatoes."], ans: 1 },
          { q: "10. (Texts A and C) Based on the three sections, where did Sarah grow her big carrots?", opts: ["Inside her small apartment.", "At the hospital where she works.", "On the piece of land next to the library.", "In a large field outside the city."], ans: 2 },
        ],
      },
    ],
  },
  3: {
    title: "MET READING PRACTICE - A2 TEST 3",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Ice Hotel",
        level: "A2 — travel / unusual places story",
        text: [
          "If you want a very unusual vacation, you can visit Jukkasjärvi, a small village in Sweden. Every winter, artists build a massive hotel there. However, they do not use wood, bricks, or metal. They build the entire hotel out of snow and ice.",
          "The Ice Hotel has bedrooms, a restaurant, and even a cinema. Everything inside, including the chairs, tables, and beds, is carved from blocks of ice taken from the nearby river. Because the hotel is made of ice, the temperature inside is always very cold, usually around -5 degrees Celsius. To stay warm at night, guests sleep inside thick sleeping bags placed on top of animal skins.",
          "The most interesting thing about the Ice Hotel is that it does not last forever. When spring arrives in April and the sun gets warmer, the hotel slowly melts. The ice turns back into water and flows into the river. Then, the next winter, artists return to the village and build a brand-new Ice Hotel with a completely different design.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Sweden is famous for its warm weather in spring.", "A hotel in Sweden is rebuilt from ice and snow every winter.", "Artists in Sweden are known for making wooden furniture.", "Sleeping in a cold climate can be dangerous for tourists."], ans: 1 },
          { q: "2. According to the passage, what happens to the hotel in April?", opts: ["It is taken apart piece by piece by the artists.", "It slowly melts and flows back into the nearby river.", "It becomes too crowded for new guests to visit.", "It is covered with a special protective paint."], ans: 1 },
          { q: "3. In paragraph 2, the word carved most nearly means:", opts: ["cut and shaped", "melted into a new form", "polished until shiny", "painted a bright color"], ans: 0 },
          { q: "4. How do guests stay warm when they sleep in the Ice Hotel?", opts: ["They use small electric heaters next to their beds.", "They wear heavy winter coats and boots to sleep.", "They sleep in thick sleeping bags placed on animal skins.", "They stay awake all night drinking hot drinks."], ans: 2 },
          { q: "5. What can be inferred about the Ice Hotel?", opts: ["It looks exactly the same design every single year.", "The hotel cannot be visited once summer arrives.", "It is built in the middle of a large, busy city.", "The ice used comes from the ocean nearby."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: The LingoFast App",
        level: "A2 — ad / magazine article / user review set",
        sections: [
          {
            label: "Section A: Ad — The LingoFast App",
            paragraphs: [
              "Do you want to learn a new language, but don't have time for a school class? Download LingoFast today! Our mobile app makes learning Spanish, French, or Japanese easy and fun. With LingoFast, you play short, 10-minute games on your phone. You can practice speaking, reading, and listening while you are on the bus or waiting in line. The app is free to download, but the \"Premium\" version with no ads costs $5 a month. Start learning today and talk to the world!",
            ],
          },
          {
            label: "Section B: Why Learn Another Language? — Global Travel Magazine",
            paragraphs: [
              "Learning a second language is hard work, but it changes your life. When you only speak one language, you can only communicate with people from your own culture. When you learn a new language, a whole new world opens up. The biggest benefit is for travel. If you visit a foreign country and speak the local language, your trip is much easier. You can ask for directions, read restaurant menus, and buy train tickets without feeling confused.",
              "Also, speaking a second language helps you make new friends. Local people always appreciate it when tourists try to speak their language. It shows respect. Even if you make mistakes, they will smile and help you. Learning a language is not just about words; it is about connecting with people.",
            ],
          },
          {
            label: "Section C: User Review — My Trip to Mexico",
            paragraphs: [
              "I always wanted to visit Mexico, but I didn't know any Spanish. Three months before my trip, I downloaded the LingoFast app. I used the free version and played the games for 15 minutes every morning while eating breakfast. When I arrived in Mexico City last week, I was nervous.",
              "I walked into a small cafe to buy lunch. Instead of pointing at the pictures, I ordered my food in Spanish. The waiter smiled and asked me where I was from in Spanish. I understood him! We had a short conversation. My Spanish wasn't perfect, but I felt so proud. The app didn't make me an expert, but it gave me the confidence to talk. It was the best part of my vacation. — Mark, LingoFast User",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the ad?", opts: ["To advertise in-person classes at a language school.", "To promote a mobile app for learning new languages.", "To hire new teachers for an online course.", "To complain about the high price of cell phones."], ans: 1 },
          { q: "2. (Section A) According to Section A, how much does the Premium version cost?", opts: ["It is completely free, like the basic version.", "$10 a month, twice the price of the basic app.", "$5 a month for the version without ads.", "$50 a year, paid all at once."], ans: 2 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Without a translator, it is impossible to travel abroad.", "Tourists must speak perfectly or local people get upset.", "Learning a language makes travel easier and helps you connect with people.", "Reading restaurant menus is the main reason to learn a language."], ans: 2 },
          { q: "4. (Section B) In paragraph 1, the word confused most nearly means:", opts: ["not understanding what is happening", "feeling embarrassed in public", "feeling impatient to leave", "missing home very much"], ans: 0 },
          { q: "5. (Section B) According to Section B, how do local people feel when tourists try to speak their language?", opts: ["They get very angry at the mistakes.", "They ignore the tourists completely.", "They appreciate it and try to help.", "They tell the tourists to go home."], ans: 2 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To complain about the quality of Mexican food.", "To explain the technical steps of downloading an app.", "To share a positive experience using the language app before a trip.", "To request a refund for the Premium subscription."], ans: 2 },
          { q: "7. (Section C) How did Mark practice Spanish before his trip?", opts: ["He read large grammar books at the library.", "He went to a night class at his local school.", "He played games on the app for 15 minutes every morning.", "He talked to his friends in Spanish every night."], ans: 2 },
          { q: "8. (Section C) According to Mark, what happened in the cafe?", opts: ["He got angry because the waiter didn't understand him.", "He ordered his food in Spanish and talked to the waiter.", "He only pointed at the pictures on the menu.", "He dropped his phone on the floor."], ans: 1 },
          { q: "9. (Texts B and C) What connects Mark's experience in Section C to the ideas in Section B?", opts: ["Mark shows that local people get upset when tourists make mistakes.", "Mark's short conversation shows how a little language skill helps you connect with people, as Section B describes.", "Mark explains the technical price difference between app versions.", "Mark complains that ordering food in Spanish felt too difficult."], ans: 1 },
          { q: "10. (Texts A and C) Based on the three sections, did Mark see ads while practicing his Spanish?", opts: ["Yes, because he used the free version of the app.", "No, because he paid $5 a month for the Premium version.", "No, because the app has no ads at all.", "Yes, because he was watching TV while eating breakfast."], ans: 0 },
        ],
      },
    ],
  },
  4: {
    title: "MET READING PRACTICE - A2 TEST 4",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The First Sandwich",
        level: "A2 — history / origin story",
        text: [
          "Today, people all over the world eat sandwiches for lunch. But where did this famous food come from? The story begins in England in the 1700s with a man named John Montagu. He was an important man, known as the 4th Earl of Sandwich.",
          "John Montagu loved to play card games with his friends. He played for many hours at a time. One day, he was very hungry, but he did not want to stop his game to eat a meal with a fork and knife. He also did not want to get his cards dirty with meat.",
          "So, John had a clever idea. He asked his cook to put a piece of meat between two pieces of bread. This way, he could hold his food in one hand and play cards with his other hand. His hands stayed perfectly clean. Soon, his friends saw this and asked the cook to give them \"the same as Sandwich.\" That is how the popular food got its name.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["A nobleman refused to ever eat meat again.", "A clever idea born from a card game created a famous food.", "It is important to always wash your hands before a meal.", "English cooks in the 1700s were famous worldwide."], ans: 1 },
          { q: "2. According to the passage, why didn't John Montagu want to stop playing cards?", opts: ["He was losing the game to his friends.", "He did not want to stop to eat with a fork and knife.", "He was not hungry enough to eat a big meal.", "He was waiting for his cook to buy more bread."], ans: 1 },
          { q: "3. In paragraph 2, the word clean most nearly means:", opts: ["not dirty", "very shiny and new", "completely empty", "freshly washed with soap"], ans: 0 },
          { q: "4. What did John's friends ask the cook to give them?", opts: ["A new card game to play.", "A clean fork and knife.", "A big piece of cooked meat.", "The same food as Sandwich."], ans: 3 },
          { q: "5. What can be inferred about the sandwich?", opts: ["It could only be eaten by wealthy noblemen like Sandwich.", "It was designed to help busy people eat quickly and cleanly.", "It was meant to be eaten slowly over several hours.", "It was the very first food ever prepared in England."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: City Soccer Club",
        level: "A2 — notice / magazine article / interview set",
        sections: [
          {
            label: "Section A: Notice — City Soccer Club",
            paragraphs: [
              "Do you want to play sports and have fun? Join the City Soccer Club! We meet every Saturday morning at 10:00 AM at Central Park. Adults (18 years and older) of all levels are welcome to join. You do not need to be an expert to play with us. It is completely free to play every week, but if you want to join a team, you must pay $20 to buy the official blue club uniform. Send us an email today to sign up!",
            ],
          },
          {
            label: "Section B: The Benefits of Team Sports — Health Today Magazine",
            paragraphs: [
              "Playing a sport like soccer or basketball is a great way to exercise. Running and jumping help you build strong muscles and a healthy heart. But did you know that playing on a team is also very good for your mind?",
              "When you play a team sport, you learn how to work with other people to win a game. You cannot do everything alone. You have to pass the ball and communicate with your teammates. Also, joining a team is the easiest way to make new friends. Many adults feel lonely because they only go to work and go home. When you play on a team, you meet people who like the same things you do. You start to feel like you belong to a big family.",
            ],
          },
          {
            label: "Section C: Interview — Mike's New Friends",
            paragraphs: [
              "Mike is 30 years old. He moved to the city last year for a new job. I asked Mike about his first few months in the city. \"I didn't know anyone here,\" Mike said. \"I felt very lonely. I only went to the office and then watched TV at home. Then, I saw a notice for the City Soccer Club on the internet.\"",
              "Mike decided to send an email and join the club. \"It changed my life,\" he smiled. \"At first, I was a terrible player, but nobody cared. We just wanted to have fun. Now I have 15 new friends. We play soccer on Saturdays, and then we go eat pizza together. I finally feel at home in this city.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell soccer equipment to local schools.", "To invite adults to join a casual soccer group.", "To warn residents about noise in Central Park.", "To recruit a professional coach for the team."], ans: 1 },
          { q: "2. (Section A) According to Section A, what do people have to buy to join a team?", opts: ["A blue uniform for $20.", "A new soccer ball.", "A ticket for Central Park.", "A pair of new shoes."], ans: 0 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Soccer is a much better sport than basketball.", "Only fast runners can have a healthy heart.", "Team sports benefit both your physical health and your mental well-being.", "Most adults are too exhausted after work to exercise."], ans: 2 },
          { q: "4. (Section B) In paragraph 2, the word communicate most nearly means:", opts: ["talk and share information", "compete against each other", "wait quietly on the side", "train alone every day"], ans: 0 },
          { q: "5. (Section B) According to Section B, why do team sports help adults who feel lonely?", opts: ["They can go home early from work.", "They learn how to play basketball alone.", "They meet people and make new friends.", "They spend more time at the office."], ans: 2 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain the official rules of playing soccer.", "To share how joining a team helped a lonely man make friends.", "To review the television shows available in the city.", "To ask readers to donate money for team pizza nights."], ans: 1 },
          { q: "7. (Section C) Why was Mike lonely when he first arrived in the city?", opts: ["He hated his new job at the office.", "He lost his television.", "He was a terrible soccer player.", "He moved to a new place and didn't know anyone."], ans: 3 },
          { q: "8. (Section C) According to Mike, what does the team do after playing soccer?", opts: ["They go to the office to work.", "They watch TV together at Mike's house.", "They go eat pizza together.", "They practice for 15 more hours."], ans: 2 },
          { q: "9. (Texts B and C) What connects Mike's story in Section C to the ideas in Section B?", opts: ["Mike shows that team sports are only enjoyable for expert players.", "Mike's experience shows how joining a team helped him overcome loneliness, as Section B describes.", "Mike explains the exact rules for passing the ball during a match.", "Mike proves that working at an office is the best way to make friends."], ans: 1 },
          { q: "10. (Texts A and C) Based on the three sections, what did Mike buy when he joined a team in the club?", opts: ["A new television.", "A ticket to the city.", "A box of pizza.", "A blue uniform for $20."], ans: 3 },
        ],
      },
    ],
  },
  5: {
    title: "MET READING PRACTICE - A2 TEST 5",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: Saving the Iron Tower",
        level: "A2 — history / landmark story",
        text: [
          "The Eiffel Tower is a very famous building in Paris, France. Millions of tourists visit it every year. But did you know that the city of Paris almost destroyed it?",
          "In 1889, a man named Gustave Eiffel built the tower for a large world fair. The government wanted a special and exciting monument to show visitors. It was the tallest building in the world at that time.",
          "However, many people who lived in Paris did not like the tower. They looked at the giant iron structure and thought it was very ugly. They said it ruined the beautiful city. The original plan was to keep the tower for only 20 years and then destroy it in 1909.",
          "But Gustave Eiffel did not want his tower to be destroyed. Because the tower was so tall, he proved that it was the perfect place to put an antenna. The French military used the tower to send radio signals far away. Because it became very useful for radios, the government decided to save it. Today, the people of France are very proud of their iron tower.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Gustave Eiffel invented the world's first radio in Paris.", "The story of how a famous tower was built and later saved from destruction.", "Tourists prefer large monuments over small buildings.", "Iron is considered the strongest building material available."], ans: 1 },
          { q: "2. According to the passage, why was the tower built in 1889?", opts: ["To send radio signals to other countries.", "To stop people from visiting the city.", "To be a special monument for a world fair.", "To give the military a place to sleep."], ans: 2 },
          { q: "3. In paragraph 3, the word ugly most nearly means:", opts: ["not beautiful to look at", "very old and historic", "extremely tall and heavy", "built with cheap materials"], ans: 0 },
          { q: "4. Why did the government decide to save the tower in 1909?", opts: ["Tourists paid enough money to convince the government.", "Gustave Eiffel personally purchased the tower from the city.", "City officials simply forgot about the original 20-year plan.", "It proved very useful for sending military radio signals."], ans: 3 },
          { q: "5. What can be inferred about the people of Paris?", opts: ["The public's opinion changed from disliking it to being proud of it.", "People in Paris have never used radios in their homes.", "Most residents still want the tower removed today.", "Visitors are no longer allowed to see the tower."], ans: 0 },
        ],
      },
      {
        title: "Passage 2: Town Recycling",
        level: "A2 — notice / blog article / interview set",
        sections: [
          {
            label: "Section A: Notice — Green Town Recycling",
            paragraphs: [
              "Help us keep our town clean! Starting next week, the Green Town Recycling Program will begin. We will give every house a large blue bin. Please put your paper, plastic bottles, and glass inside the blue bin. Do NOT put old food or regular garbage inside it. Put the blue bin outside your house every Thursday morning before 7:00 AM. Our special green trucks will collect the materials for free. Let's work together to protect our beautiful earth!",
            ],
          },
          {
            label: "Section B: Why Recycling Matters — Earth Today Blog",
            paragraphs: [
              "When we throw things in the normal trash, the trucks take them to a large garbage dump. Garbage dumps are big holes in the ground full of trash. They are bad for the earth, they smell terrible, and they take up a lot of space. When we recycle, we do something wonderful.",
              "We take old plastic, paper, and glass and turn them into new things. For example, recycled plastic bottles can be used to make new bottles, toys, or even warm clothes. Recycling helps the planet in many ways. It means we don't have to cut down as many trees to make paper. It also saves a lot of energy and keeps our oceans clean. Everyone should recycle because it is an easy way to be a hero for the earth.",
            ],
          },
          {
            label: "Section C: Interview — The Miller Family",
            paragraphs: [
              "The Miller family started using the blue recycling bin last month. I asked Mrs. Miller how her family feels about the new program. \"It is very easy,\" Mrs. Miller said. \"We wash our glass bottles and put them in the blue bin. Even my two young kids love helping. They know they are saving the planet.\"",
              "Mrs. Miller noticed a big change in her house. \"Before the program, we had three big bags of normal trash every week. Now, we only have one bag of trash. Everything else goes into the blue recycling bin. I feel very happy when I see the green truck take our recycling away on Thursday mornings.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell recycling bins to interested families.", "To explain how the new town recycling program works.", "To warn drivers about the new green trucks.", "To encourage people to leave trash in the street."], ans: 1 },
          { q: "2. (Section A) According to Section A, what should people NOT put in the blue bin?", opts: ["Old food.", "Plastic bottles.", "Paper.", "Glass."], ans: 0 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Garbage trucks make too much noise early in the morning.", "Toys made from recycled plastic are unsafe for children.", "Recycling helps the planet by reusing materials and saving resources.", "Making warm clothing from plastic is very expensive."], ans: 2 },
          { q: "4. (Section B) In paragraph 2, the phrase turn them into most nearly means:", opts: ["change them into something new", "wash them until clean", "sell them for money", "hide them safely away"], ans: 0 },
          { q: "5. (Section B) According to Section B, what can old plastic bottles be used for?", opts: ["Making new trees for the forest.", "Making new toys and warm clothes.", "Making cheap paper for schools.", "Making big holes in the ground."], ans: 1 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To give step-by-step instructions for washing glass jars.", "To share a family's positive experience with the new recycling program.", "To complain about the noise made by the green trucks.", "To warn parents about the dangers of broken glass."], ans: 1 },
          { q: "7. (Section C) What do the Millers do with their glass bottles before recycling them?", opts: ["They break them into tiny pieces.", "They hide them in a bag.", "They give them to their neighbors.", "They wash them."], ans: 3 },
          { q: "8. (Section C) According to Mrs. Miller, how many bags of normal trash does her family have now?", opts: ["Three bags, just like before.", "Ten bags every single week.", "Only one bag of trash.", "Zero bags of any kind."], ans: 2 },
          { q: "9. (Texts A and C) What connects the Miller family's experience in Section C to the ideas in Section A?", opts: ["The Millers refuse to follow the new bin rules described in Section A.", "The Millers are successfully following the recycling program described in Section A.", "The Millers drive one of the green trucks mentioned in Section A.", "The Millers were fined for putting food in their bin, against the rules of Section A."], ans: 1 },
          { q: "10. (Texts B and C) Based on Section B, why are the Millers \"saving the planet\" in Section C?", opts: ["Because they are buying more plastic bottles.", "Because they are keeping their old food inside the house.", "Because they are stopping the trucks from coming on Thursdays.", "Because they are sending less trash to the dump and saving resources."], ans: 3 },
        ],
      },
    ],
  },
  6: {
    title: "MET READING PRACTICE - A2 TEST 6",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The First Hot Air Balloon",
        level: "A2 — history / invention story",
        text: [
          "Today, many people fly in airplanes to travel around the world. But before airplanes were invented, two brothers in France built something amazing: the first hot air balloon.",
          "In 1783, two brothers named Joseph and Jacques Montgolfier built a huge balloon made of paper and cloth. They filled it with hot air from a fire. Hot air is lighter than cold air, so the balloon slowly rose up into the sky.",
          "The brothers wanted to test if it was safe before a human tried it. So, for the very first flight, they did not send a person. Instead, they put a sheep, a duck, and a rooster inside a basket under the balloon. The animals flew for about eight minutes before landing safely in a field.",
          "The King of France watched the flight and was very impressed. A few months later, two brave men flew in a hot air balloon for the first time. This exciting invention showed the world that humans could finally travel through the sky.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Two brothers built the world's very first airplane.", "Animals safely completed the first-ever flight in a hot air balloon.", "Sheep and ducks are naturally better at flying than other animals.", "Burning wood inside a basket is extremely dangerous."], ans: 1 },
          { q: "2. According to the passage, why did the balloon rise into the sky?", opts: ["Hot air is lighter than cold air.", "The King of France pushed it upward.", "The animals inside made it lighter.", "The paper material floats naturally."], ans: 0 },
          { q: "3. Who flew in the very first hot air balloon flight?", opts: ["The Montgolfier brothers themselves.", "The King of France and his family.", "A sheep, a duck, and a rooster.", "Two brave men from the village."], ans: 2 },
          { q: "4. In paragraph 3, the phrase basket under the balloon most nearly means:", opts: ["a container that hung below the balloon", "a type of cloth used to make the balloon", "a fire used to heat the air inside", "a field where the balloon landed"], ans: 0 },
          { q: "5. What can be inferred about why the brothers used animals first?", opts: ["They wanted to know if flying was safe before risking a person.", "They did not have enough money to find a human passenger.", "The King of France ordered them to use animals instead.", "Animals were lighter and easier to fit inside the basket."], ans: 0 },
        ],
      },
      {
        title: "Passage 2: Town Cake Contest",
        level: "A2 — notice / blog article / interview set",
        sections: [
          {
            label: "Section A: Notice — Sweet Town Baking Contest",
            paragraphs: [
              "Do you love to bake? Join our Sweet Town Baking Contest! Bakers of all ages and skill levels are welcome to enter. Bring your best homemade cake to the Town Hall before 10:00 AM on Saturday. Our friendly judges will taste every cake and choose three winners. The first-place winner will receive a $100 prize and a trophy. This is a fun way to share your baking with the whole community!",
            ],
          },
          {
            label: "Section B: The Joy of Baking — Home Life Magazine",
            paragraphs: [
              "Many people say that baking is more than just making food. It is a relaxing hobby that helps people forget about their busy lives. When you bake, you must measure your sugar and flour very carefully. This careful process helps your mind slow down and focus on one simple task.",
              "Baking also brings people together. A homemade cake is something special that you can share with your family, friends, or neighbors. Giving someone a slice of your cake is a small act of kindness. Many bakers say that seeing someone smile after eating their cake makes all the hard work worth it.",
            ],
          },
          {
            label: "Section C: Interview — The Young Baker",
            paragraphs: [
              "I spoke with Emily, a sixteen-year-old student, about her hobby. \"I started baking last year when I was stressed about school exams,\" Emily said. \"Measuring the sugar and flour carefully helped me relax and stop worrying for a while.\"",
              "Emily recently entered the Sweet Town Baking Contest with her chocolate cake. \"I was so surprised when they called my name as the winner! I shared a big piece of my winning cake with all my friends at school the next day. Seeing them enjoy it made me even happier than winning the prize money.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell homemade cakes to the community.", "To invite bakers of all levels to enter a contest.", "To ask the supermarket to lower its prices.", "To complain about how contest judges are chosen."], ans: 1 },
          { q: "2. (Section A) According to Section A, when must bakers bring their cakes?", opts: ["Before 10:00 AM on Saturday.", "After 10:00 PM on Friday.", "Any time during the week.", "Before the judges arrive on Sunday."], ans: 0 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Cooking dinner is always more enjoyable than baking.", "Sugar and flour are unhealthy ingredients to use often.", "Baking is a relaxing hobby that also makes people happy.", "A cake should never be shared with more than one person."], ans: 2 },
          { q: "4. (Section B) In paragraph 2, the word sharing most nearly means:", opts: ["giving part of something to others", "keeping something only for yourself", "buying something at a store", "throwing something in the trash"], ans: 0 },
          { q: "5. (Section B) According to Section B, what helps a baker's mind slow down?", opts: ["Measuring ingredients carefully.", "Baking as fast as possible.", "Eating cake while baking.", "Watching cooking videos."], ans: 0 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain study tips for stressful school exams.", "To interview the teenager who won the baking contest.", "To complain about waking up early on weekends.", "To advertise Emily's cake for sale at the supermarket."], ans: 1 },
          { q: "7. (Section C) According to Section C, what kind of cake did Emily bake?", opts: ["Vanilla cake.", "Chocolate cake.", "Strawberry cake.", "Lemon cake."], ans: 1 },
          { q: "8. (Section C) How did Emily feel when they called her name as the winner?", opts: ["Very surprised.", "Slightly bored.", "A little angry.", "Completely calm."], ans: 0 },
          { q: "9. (Sections B and C) What connects Emily's story in Section C to the ideas in Section B?", opts: ["Emily proves that baking is too stressful for teenagers.", "Emily shared her winning cake with friends, reflecting Section B's idea about sharing.", "Emily explains why sugar and flour must be measured exactly.", "Emily shows that cooking dinner is easier than baking a cake."], ans: 1 },
          { q: "10. (Texts A and C) Based on Section A, was Emily's cake ready before the contest deadline?", opts: ["No, she arrived after the judges had already left.", "No, she forgot to bring her cake at all.", "Yes, she brought it in time and it won a prize.", "Yes, but the judges did not taste it."], ans: 2 },
        ],
      },
    ],
  },
  7: {
    title: "MET READING PRACTICE - A2 TEST 7",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: How Penguins Stay Warm",
        level: "A2 — science / animal story",
        text: [
          "Emperor penguins are amazing birds. They live in Antarctica, which is the coldest place on Earth. The wind is terrible, and the land is covered in ice. But these penguins do not freeze. How do they stay warm in such a dangerous place?",
          "First, penguins have special bodies. They have a thick layer of fat under their skin. They also have thousands of small, tight feathers that keep the cold water and wind away from their skin. It is like wearing a very warm, waterproof coat.",
          "However, their bodies are not enough when the winter wind is blowing hard. To survive, the penguins use a smart trick. Hundreds of penguins stand very close together in a large circle. This is called a \"huddle.\" By standing together, they share their body heat, making the middle of the circle very warm.",
          "The penguins on the outside of the circle take the cold wind. But they do not stay there forever. The penguins slowly move. The ones on the outside move to the warm inside, and the ones on the inside move out. By working together, the whole group survives the freezing winter.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Emperor penguins are the only birds that can fly in Antarctica.", "Antarctica is too dangerous for birds to live.", "Wind and ice are bad for penguin feathers.", "How penguins use their bodies and teamwork to stay warm in the cold."], ans: 3 },
          { q: "2. According to the passage, what acts like a \"waterproof coat\" for the penguin?", opts: ["A special jacket made of fat.", "The thick ice on the ground.", "Their small, tight feathers.", "The warm wind in the winter."], ans: 2 },
          { q: "3. In paragraph 3, the word huddle most nearly means:", opts: ["stand very close together in a group", "spread far apart across the ice", "sleep alone away from the group", "search underwater for food"], ans: 0 },
          { q: "4. What happens to the penguins on the outside of the circle?", opts: ["They slowly move to the warm middle of the circle.", "They leave the group and build a house.", "They freeze because nobody helps them.", "They eat fish while the other penguins sleep."], ans: 0 },
          { q: "5. What can be inferred about Emperor penguins?", opts: ["They hate being close to other penguins.", "They prefer to live in hot weather.", "They would die if they did not have thick fat and feathers.", "They use the sun to stay warm in the winter."], ans: 2 },
        ],
      },
      {
        title: "Passage 2: The New Pool",
        level: "A2 — notice / magazine article / interview set",
        sections: [
          {
            label: "Section A: Notice — City Indoor Swimming Pool",
            paragraphs: [
              "Great news for the community! The new City Indoor Swimming Pool opens this Friday. Because the pool is indoors, the water is warm, and you can swim all year, even when it is snowing outside! The pool is open every day from 8:00 AM to 8:00 PM. A daily ticket for an adult is $5. Children under 10 years old swim for free. We also have a special area with shallow water for beginners. Remember to bring your own towel and swimming cap.",
            ],
          },
          {
            label: "Section B: The Best Exercise for Your Body — Health and Fitness News",
            paragraphs: [
              "Many people want to exercise, but running or lifting weights can hurt their knees or backs. For these people, swimming is the perfect solution. Doctors say that swimming is one of the best exercises you can do. When you swim, the water holds your body up. This means there is no heavy impact on your bones and joints. You can move your arms and legs without feeling pain. This makes swimming very safe for older people or people recovering from injuries.",
              "Also, swimming is a full-body workout. When you swim, you use your arms, back, stomach, and legs all at the same time. It makes your heart strong and builds healthy muscles. Because you are in the water, you don't feel sweaty, which makes the exercise feel very refreshing.",
            ],
          },
          {
            label: "Section C: Interview — Grandpa's New Routine",
            paragraphs: [
              "Mr. Benson is 68 years old. Walking used to be his favorite activity, but recently, his knees started to hurt. Last Friday, he visited the new City Indoor Pool with his 8-year-old grandson, Leo. \"I couldn't walk in the park anymore without pain,\" Mr. Benson said. \"But in the water, I feel like a young man. The warm water makes my knees feel great, and I can move without hurting.\"",
              "Mr. Benson loves the new facility. \"Leo and I go every Sunday now,\" he smiled. \"Leo plays in the shallow area, and I swim slowly in the deep area. It is a wonderful way to spend time with my grandson and get my exercise. I feel much stronger than I did a month ago.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell swimming caps and towels.", "To warn people about swimming when it is snowing.", "To announce the opening of a new indoor pool.", "To ask adults for $5 to fix the old pool."], ans: 2 },
          { q: "2. (Section A) According to Section A, who does not have to pay to swim?", opts: ["All adults.", "Children under 10 years old.", "People who bring their own towel.", "Beginners in the shallow water."], ans: 1 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Running is the only exercise that builds strong muscles.", "Doctors recommend avoiding all forms of exercise after an injury.", "Swimming is a safe, full-body exercise with many health benefits.", "You must already be very fit before you try swimming."], ans: 2 },
          { q: "4. (Section B) In paragraph 1, the word injuries most nearly means:", opts: ["physical damage or pain to the body", "a type of healthy exercise", "heavy equipment used at the gym", "a long-distance running race"], ans: 0 },
          { q: "5. (Section B) According to Section B, why is swimming safe for your joints?", opts: ["Because you have to wear a swimming cap.", "Because the water is always very hot.", "Because the water holds your body up and reduces impact.", "Because you don't use your legs when you swim."], ans: 2 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To complain about the pain in Mr. Benson's knees.", "To share a grandfather's positive experience at the new pool.", "To argue that children should not play in the shallow area.", "To explain how to build a swimming pool for a grandson."], ans: 1 },
          { q: "7. (Section C) Why did Mr. Benson stop walking in the park?", opts: ["His knees started to hurt when he walked.", "He lost his favorite walking shoes.", "The park was closed because of the snow.", "His grandson did not like the park."], ans: 0 },
          { q: "8. (Section C) According to Mr. Benson, what does he do on Sundays?", opts: ["He sleeps all day because his knees hurt.", "He goes walking in the park alone.", "He watches his grandson play soccer.", "He goes swimming with his grandson, Leo."], ans: 3 },
          { q: "9. (Sections B and C) How does Mr. Benson's story in Section C relate to the ideas in Section B?", opts: ["Mr. Benson shows that swimming can be uncomfortable for older adults.", "Mr. Benson's experience shows how swimming reduces joint pain, just as Section B explains.", "Mr. Benson explains why running is better exercise than swimming.", "Mr. Benson proves that only children should use the shallow pool area."], ans: 1 },
          { q: "10. (Sections A and C) Based on Section A, how much does a ticket cost for Leo, the 8-year-old grandson?", opts: ["$5", "It is free.", "$10", "He cannot enter the pool."], ans: 1 },
        ],
      },
    ],
  },
  8: {
    title: "MET READING PRACTICE - A2 TEST 8",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Angry Chef and the Potato Chip",
        level: "A2 — history / invention story",
        text: [
          "Today, potato chips are one of the most popular snacks in the world. People eat them at parties, in lunchboxes, and while watching movies. But this famous food was actually invented by accident because a chef was very angry!",
          "In 1853, a chef named George Crum worked in a restaurant in New York. One day, a customer ordered a plate of fried potatoes. When the food arrived, the customer was unhappy. He complained that the potatoes were too thick and too soft. He sent the food back to the kitchen.",
          "George Crum made a second plate, but the customer sent it back again. Now, George was very angry. He decided to teach the complaining customer a lesson. He cut the potatoes extremely thin, like pieces of paper. Then, he fried them in hot oil until they were hard and covered them with a lot of salt. He thought the customer would hate them.",
          "Surprisingly, the customer loved the hard, salty potatoes! He asked for more. Soon, other people in the restaurant wanted to try the \"thin potatoes.\" George Crum's angry mistake became a huge success, and the potato chip was born.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Potatoes are very hard to grow in New York.", "How an angry chef accidentally invented the potato chip.", "Why you should never complain in a restaurant.", "The best way to eat thick and soft potatoes."], ans: 1 },
          { q: "2. According to the passage, why was the customer unhappy with the first plate?", opts: ["The potatoes were cold and had no salt.", "The potatoes were cut into squares.", "The potatoes were too expensive.", "The potatoes were too thick and soft."], ans: 3 },
          { q: "3. In paragraph 3, the word thin most nearly means:", opts: ["flat and not thick", "crispy and salty", "round and soft", "large and heavy"], ans: 0 },
          { q: "4. How did George Crum prepare the final plate of potatoes?", opts: ["He boiled them in water and added sugar.", "He cut them thick and baked them in the oven.", "He cut them flat, fried them hard, and added salt.", "He refused to cook anything and told the customer to leave."], ans: 2 },
          { q: "5. What can be inferred about George Crum's feelings at the end of the story?", opts: ["He was angry that the customer left the restaurant.", "He did not expect the customer to like the salty potatoes.", "He wanted to throw the potatoes in the garbage.", "He planned to invent the potato chip all along."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: The Book Club",
        level: "A2 — notice / magazine article / interview set",
        sections: [
          {
            label: "Section A: Notice — Neighborhood Book Club",
            paragraphs: [
              "Do you enjoy reading good stories? Join the Oak Street Book Club! We are a group of neighbors who love to read and talk about books. We meet on the first Thursday of every month at 7:00 PM at the local library. Each month, we pick a new fiction book to read. At the meeting, we drink tea and discuss the story, the characters, and what we liked or didn't like. Joining the club is totally free! Just bring your library card and your love for reading.",
            ],
          },
          {
            label: "Section B: Paper vs. Screens — The Reading Corner",
            paragraphs: [
              "Today, many people read books on their smartphones or electronic tablets. Digital books are easy to carry and you can buy them instantly on the internet. However, many experts say that reading a real, paper book is much better for your brain.",
              "First, screens produce a bright blue light. If you read on a phone before bed, this blue light tricks your brain into thinking it is daytime. This makes it very hard to fall asleep. Paper books do not emit light, so reading a real book helps you relax and sleep better at night. Second, scientists have found that people remember stories better when they read paper books. Feeling the paper pages and physically turning them helps the brain connect with the story. So, the next time you want to read, put down your phone and pick up a real book!",
            ],
          },
          {
            label: "Section C: Interview — A Busy Mom's Break",
            paragraphs: [
              "Karen is a mother of two small children. She works all day and is usually very tired at night. Two months ago, she joined the Oak Street Book Club. \"I used to go to bed and look at social media on my phone for an hour,\" Karen explained. \"I couldn't sleep, and my eyes hurt. Since I joined the club, I have a reason to read paper books again. I read one chapter in bed every night, and I fall asleep much faster now.\"",
              "Karen also loves the meetings. \"When you have kids, you only talk about cartoons and toys,\" she laughed. \"Going to the library once a month gives me a chance to talk to other adults about interesting stories. It is my favorite night of the month.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell expensive tea to the library.", "To force teenagers to read fiction books for school.", "To warn people to be quiet on Oak Street.", "To invite neighbors to a group that discusses books together."], ans: 3 },
          { q: "2. (Section A) According to Section A, when does the book club meet?", opts: ["On the first Thursday of every month.", "Every Saturday morning at 7:00 AM.", "Once a year at the local library.", "Every Friday evening."], ans: 0 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Smartphones are now the only way people read books.", "Libraries should stop buying paper books completely.", "Reading paper books offers real benefits that screens do not.", "Blue light from phones makes people feel hungry at night."], ans: 2 },
          { q: "4. (Section B) In paragraph 1, the word screens most nearly means:", opts: ["large wooden doors", "the glass part of a phone or computer that shows images", "a thick paper book", "a cup of hot tea"], ans: 1 },
          { q: "5. (Section B) According to Section B, why are paper books better for sleeping?", opts: ["Because they are heavy and make your arms tired.", "Because they are very boring to read.", "Because they smell good and calm you down.", "Because they do not emit bright blue light like phones."], ans: 3 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a busy mom's positive experience with the book club.", "To explain how to use social media on a phone.", "To complain about the children watching too many cartoons.", "To ask the library for more toys for kids."], ans: 0 },
          { q: "7. (Section C) What did Karen do before bed before she joined the club?", opts: ["She cleaned her house for an hour.", "She drank hot tea and went straight to sleep.", "She looked at her phone and her eyes hurt.", "She read three paper books."], ans: 2 },
          { q: "8. (Section C) According to Karen, what is the best part about the meetings?", opts: ["She gets to bring her kids to the library.", "She gets to talk to other adults about interesting stories.", "She gets to buy cheap smartphones.", "She gets to watch cartoons on the big TV."], ans: 1 },
          { q: "9. (Sections B and C) How does Karen's story in Section C relate to the ideas in Section B?", opts: ["Karen proves that paper books are too heavy to read in bed.", "Karen now sleeps better since switching to paper books, supporting Section B's claim.", "Karen explains the technical difference between e-readers and tablets.", "Karen shows that talking about cartoons is more interesting than books."], ans: 1 },
          { q: "10. (Sections A and C) Based on the three sections, where does Karen go on the first Thursday of the month?", opts: ["To the local library.", "To a fast-food restaurant.", "To buy a new smartphone.", "To her children's school."], ans: 0 },
        ],
      },
    ],
  },
  9: {
    title: "MET READING PRACTICE - A2 TEST 9",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The First Marathon",
        level: "A2 — history / legend story",
        text: [
          "Every year, thousands of people run in marathon races. A marathon is a very long run of 42 kilometers (26.2 miles). Running that far is extremely difficult, but people train for months to finish the race. The name \"marathon\" actually comes from a famous story in ancient history.",
          "More than 2,500 years ago in ancient Greece, there was a big battle in a city called Marathon. The Greek army fought a large enemy and won the battle. The Greek leaders wanted to send the good news to the city of Athens, which was far away.",
          "They chose a soldier named Pheidippides to carry the message. Pheidippides ran from the city of Marathon all the way to Athens. He did not have running shoes or water bottles, and he ran the whole distance without stopping to rest.",
          "When he finally arrived in Athens, he yelled, \"We won!\" Because he was so exhausted from the long run, he fell to the ground and died. When the modern Olympic Games began in 1896, the organizers wanted to honor this brave soldier. They created a long race and called it the \"Marathon.\"",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["The Greek army lost a big battle in Athens.", "Running 42 kilometers is dangerous and should be stopped.", "The story of a brave soldier gave the famous running race its name.", "People in ancient Greece had very good running shoes."], ans: 2 },
          { q: "2. According to the passage, why did Pheidippides run to Athens?", opts: ["To tell the people that the Greek army won the battle.", "To escape from the enemy army.", "To win a gold medal in the Olympic Games.", "To deliver water to the leaders in the city."], ans: 0 },
          { q: "3. In paragraph 4, the word exhausted most nearly means:", opts: ["extremely tired", "extremely thirsty", "extremely proud", "extremely fast"], ans: 0 },
          { q: "4. What happened when Pheidippides arrived in Athens?", opts: ["He drank a lot of water and went to sleep.", "He delivered his message and then died.", "He took a horse and rode back to Marathon.", "He was given a pair of modern running shoes."], ans: 1 },
          { q: "5. What can be inferred about the modern marathon race?", opts: ["It is only run by soldiers in the army.", "It is shorter than the run Pheidippides did.", "It was created as a way to remember a historical event.", "It is a race where people must carry a heavy message."], ans: 2 },
        ],
      },
      {
        title: "Passage 2: The Express Bus",
        level: "A2 — notice / blog article / interview set",
        sections: [
          {
            label: "Section A: Notice — New Airport Express Bus",
            paragraphs: [
              "Good news for city travelers! Starting next Monday, the city is offering a new \"Airport Express Bus.\" This yellow bus will take you directly from the Downtown Train Station to the City Airport without stopping anywhere else. The trip takes exactly 45 minutes. The bus leaves every 30 minutes, starting at 5:00 AM until 11:00 PM. A ticket costs only $8. Please buy your ticket at the machine inside the train station before getting on the bus. Large suitcases are allowed.",
            ],
          },
          {
            label: "Section B: The Magic of Public Transportation — City Living Blog",
            paragraphs: [
              "Driving a car might seem like the easiest way to get around the city, but it causes many problems. There are too many cars on the street, which creates terrible traffic. Also, cars produce gas that pollutes the air. That is why public transportation, like buses and trains, is so important.",
              "When 40 people ride a bus, it means there are 40 fewer cars on the road. This helps reduce traffic jams, so everyone gets to where they are going faster. It also makes the air much cleaner to breathe. Public transportation is also much cheaper. If you drive to the airport, you have to pay for expensive gas, and you have to pay $20 a day just to park your car! Riding a bus is cheap, and you can sit back, read a book, and relax while someone else drives.",
            ],
          },
          {
            label: "Section C: Interview — David's Smooth Trip",
            paragraphs: [
              "David is a university student. He works at a coffee shop inside the City Airport on weekends. I asked David about his trip to work. \"Before the new yellow bus, getting to work was horrible,\" David said. \"I had to drive my old car. The traffic was bad, and I was always stressed before my shift started. Plus, parking at the airport took half of the money I made that day!\"",
              "Last week, David started using the new Airport Express Bus. \"It is amazing,\" he smiled. \"I pay $8, and I don't have to worry about traffic. While the bus drives, I open my laptop and study for my university classes. I arrive at the coffee shop relaxed and ready to work.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To announce a new, fast bus route to the airport.", "To sell yellow buses to city drivers.", "To warn people about the expensive train tickets.", "To ask for help carrying large suitcases."], ans: 0 },
          { q: "2. (Section A) According to Section A, how often does the bus leave the station?", opts: ["Once a day.", "Every 45 minutes.", "Every 5 hours.", "Every 30 minutes."], ans: 3 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Driving a car is always faster than taking the bus.", "Reading in a car is dangerous for drivers.", "Public transportation reduces traffic, helps the air, and saves money.", "The city should build more parking lots for cars."], ans: 2 },
          { q: "4. (Section B) In paragraph 2, the word reduce most nearly means:", opts: ["make smaller or less", "make larger or more", "make faster or quicker", "make cleaner or purer"], ans: 0 },
          { q: "5. (Section B) According to Section B, what is one financial problem with driving to the airport?", opts: ["You have to pay a lot of money to park your car.", "You have to buy expensive suitcases.", "The airport does not allow cars to enter.", "You have to pay the bus driver a tip."], ans: 0 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To complain about the bad coffee at the airport.", "To explain how to buy a cheap old car.", "To argue that university is too expensive for students.", "To share a student's positive experience using the new bus."], ans: 3 },
          { q: "7. (Section C) Why does David go to the airport on weekends?", opts: ["He likes to watch the airplanes take off.", "He works at a coffee shop there.", "He flies to his university in another city.", "He visits his family in a different country."], ans: 1 },
          { q: "8. (Section C) According to David, what does he do while he rides the new bus?", opts: ["He talks to the bus driver about traffic.", "He sleeps because he is very tired.", "He opens his laptop and studies for his classes.", "He counts the money he made at the coffee shop."], ans: 2 },
          { q: "9. (Sections B and C) How does David's story in Section C connect to Section B?", opts: ["David shows that riding the bus causes more stress than driving.", "David's relaxed, productive commute reflects the benefits described in Section B.", "David explains why gas prices have increased this year.", "David proves that parking at the airport is actually very cheap."], ans: 1 },
          { q: "10. (Section A) Based on Section A, what is the longest time David has to wait if he misses a bus?", opts: ["45 minutes.", "5 hours.", "8 minutes.", "30 minutes."], ans: 3 },
        ],
      },
    ],
  },
  10: {
    title: "MET READING PRACTICE - A2 TEST 10",
    level: "A2",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Giant Trees",
        level: "A2 — science / nature story",
        text: [
          "In the mountains of California, there is a forest filled with the biggest trees in the world. They are called Giant Sequoias. Some of these trees are as tall as a 20-story building, and their trunks are so wide that a car could drive through them.",
          "Giant Sequoias are also some of the oldest living things on Earth. Many of them have lived for more than 2,000 years. They survive for so long because they have very special bark (the outside skin of the tree). Their bark is very thick and protects the tree from insects and diseases.",
          "The most surprising fact about Giant Sequoias is that they actually need fire to survive. When a small forest fire burns the ground, it does not hurt the big trees because of their thick bark. Instead, the heat from the fire opens the tree's hard seeds, allowing them to fall to the earth. The fire also burns away dead leaves and small plants on the ground, making clean space for the new baby trees to grow. Without fire, the forest could not make new trees!",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["California has too many dangerous forest fires.", "Insects and diseases are destroying the world's forests.", "Cars should not drive through the forest in California.", "Information about the giant sequoia trees and how fire helps them."], ans: 3 },
          { q: "2. According to the passage, where do the Giant Sequoias live?", opts: ["In the desert.", "In the mountains of California.", "In a big city.", "Next to a hot volcano."], ans: 1 },
          { q: "3. In paragraph 2, the word bark most nearly means:", opts: ["the outside skin of the tree", "the sound a dog makes", "a small green leaf", "a large green car"], ans: 0 },
          { q: "4. How does a small fire help the trees?", opts: ["It kills the tall trees so new ones can take their place.", "It scares away the tourists who damage the forest.", "It opens the seeds and makes clean space for baby trees to grow.", "It brings rain clouds to the mountains."], ans: 2 },
          { q: "5. What can be inferred about small fires in the Sequoia forest?", opts: ["They are the worst enemy of the giant trees.", "They destroy the thick bark of the old trees.", "They make the weather too hot for seeds to grow.", "They are actually a necessary and helpful part of nature."], ans: 3 },
        ],
      },
      {
        title: "Passage 2: The Photo Walk",
        level: "A2 — notice / magazine article / interview set",
        sections: [
          {
            label: "Section A: Notice — City Park Photo Walk",
            paragraphs: [
              "Do you like taking pictures? Join us for the \"Beginner Photo Walk\" this Sunday at 10:00 AM in City Park. A professional photographer will walk with the group and teach you how to take beautiful photos of trees, flowers, and animals. You do not need a fancy, expensive camera; you can bring a simple camera or just use your smartphone! The walk is completely free. We will meet by the large fountain at the entrance. Wear comfortable shoes and get ready to capture the beauty of nature!",
            ],
          },
          {
            label: "Section B: Seeing the World Differently — The Hobby Magazine",
            paragraphs: [
              "Taking photographs is a very popular hobby, and today, almost everyone has a camera in their pocket. But photography is not just about posting pictures on the internet. It is a hobby that changes the way you look at the world. When you walk without a camera, you usually look straight ahead and think about your problems.",
              "But when you have a camera in your hands, you start to pay attention. You notice the beautiful light shining through a leaf. You see the interesting colors of a bird. Photography forces you to slow down. Instead of rushing through your day, you stop to look at small details. This mindfulness helps reduce stress. It teaches your brain to find beauty in everyday life, even in simple things like a rain puddle or an old door.",
            ],
          },
          {
            label: "Section C: Interview — Leo's Old Camera",
            paragraphs: [
              "Leo is a 15-year-old student. Last Sunday, he attended the Beginner Photo Walk in City Park. I asked him about his experience. \"Most people brought their smartphones,\" Leo said. \"But I brought my grandfather's old camera. It uses real film, so I only have 24 pictures. I can't just take a hundred photos and delete the bad ones.\"",
              "Because he only had 24 pictures, Leo had to be careful. \"I had to look really closely before I pushed the button,\" he explained. \"I didn't take pictures of the big trees. I took a photo of a tiny green bug sitting on a yellow flower. I also took a photo of the interesting shadows on the ground. The walk taught me how to stop and really look at nature.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell expensive cameras to beginners.", "To invite people to a free photography walk in the park.", "To warn people about taking photos of animals.", "To ask the city to fix the large fountain in the park."], ans: 1 },
          { q: "2. (Section A) According to Section A, what equipment do you need to bring?", opts: ["You can use any simple camera or a smartphone.", "You must buy a heavy, professional camera.", "You need to bring a large picture of a tree.", "You must wear expensive clothes."], ans: 0 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Smartphones have ruined the art of professional photography.", "You must travel to foreign countries to take good photos.", "Taking photos helps you slow down and see the beauty in everyday details.", "Taking photos is a very stressful and difficult job."], ans: 2 },
          { q: "4. (Section B) In paragraph 2, the word details most nearly means:", opts: ["small and important things", "large, wide landscapes", "loud and sudden noises", "objects far in the distance"], ans: 0 },
          { q: "5. (Section B) According to Section B, what happens when you walk with a camera?", opts: ["You walk much faster and get good exercise.", "You pay attention and notice beautiful things around you.", "You drop the camera in a rain puddle.", "You only think about your problems at work."], ans: 1 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a teenager's experience using an old camera in the park.", "To explain how to fix a broken smartphone screen.", "To complain about the bugs on the flowers in City Park.", "To argue that real film is too expensive for students."], ans: 0 },
          { q: "7. (Section C) What kind of camera did Leo bring to the walk?", opts: ["A new, very expensive digital camera.", "His smartphone.", "His grandfather's old film camera.", "A camera he bought at the park."], ans: 2 },
          { q: "8. (Section C) According to Leo, what did he take a picture of?", opts: ["The large fountain at the entrance.", "The professional photographer leading the group.", "The big trees in the middle of the park.", "A tiny green bug on a yellow flower."], ans: 3 },
          { q: "9. (Sections B and C) How does Leo's story in Section C relate to the ideas in Section B?", opts: ["Leo proves that film cameras are too complicated for teenagers to use.", "Leo slowed down and noticed small details, just as Section B describes.", "Leo explains the best way to post nature photos on social media.", "Leo shows that walking in a park is more tiring than staying home."], ans: 1 },
          { q: "10. (Sections A and C) Based on Section A, did Leo follow the rules for the photo walk?", opts: ["Yes, because he brought his own camera and didn't need a fancy one.", "No, because he did not use a smartphone.", "No, because he refused to take pictures of trees.", "Yes, because he paid the photographer for the lesson."], ans: 0 },
        ],
      },
    ],
  },
  11: {
    title: "MET READING PRACTICE - B1 TEST 1",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Accidental Invention",
        level: "B1 — history / invention story",
        text: [
          "Percy Spencer was an engineer working with radar technology in 1945. One day, while he was standing next to a machine that sent out radio waves, he noticed something strange. A chocolate bar in his pocket had completely melted.",
          "Curious about what happened, Spencer decided to do an experiment. He brought some corn kernels and placed them near the machine. Within minutes, the corn began to pop, creating the world's first microwave popcorn. He realized that the invisible radio waves were producing heat inside the food.",
          "Soon after, Spencer's company built the first microwave oven. However, it did not look like the microwaves we use today. The first model was almost six feet tall, weighed over 700 pounds, and cost about $5,000. Because it was so huge and expensive, only large restaurants and ships bought it.",
          "It took many years of improvements to make the machine smaller and cheaper. By the 1970s, smaller microwaves were finally sold for family kitchens. Today, this accidental discovery has become one of the most common and necessary appliances in the world.",
        ],
        questions: [
          { q: "1. What is the main purpose of the passage?", opts: ["To explain how to make popcorn safely in a microwave.", "To warn people about the dangers of radio waves.", "To describe the life of Percy Spencer as a radar engineer.", "To tell the story of how the microwave oven was discovered and changed over time."], ans: 3 },
          { q: "2. What caused Percy Spencer to start experimenting with radio waves?", opts: ["He wanted to invent a cooking machine for large restaurants.", "He realized that a candy bar had melted in his pocket.", "His boss told him to create a new kitchen appliance.", "He needed a faster way to cook his family's dinner."], ans: 1 },
          { q: "3. In paragraph 3, the word huge most nearly means:", opts: ["extremely tall", "remarkably wide", "very big", "extremely narrow"], ans: 2 },
          { q: "4. What can be inferred about the first microwave oven?", opts: ["It was very popular in regular family kitchens in 1945.", "It was much smaller than the radar machines.", "It was created intentionally to cook chocolate.", "It was too large and costly for normal people to buy."], ans: 3 },
          { q: "5. According to the passage, what did Spencer test immediately after the chocolate bar?", opts: ["He tested corn to see if it would pop.", "He tested a new radar machine.", "He tested a small microwave for his house.", "He tested an expensive machine on a ship."], ans: 0 },
        ],
      },
      {
        title: "Passage 2: A Greener Way to Travel",
        level: "B1 — notice / article / interview set",
        sections: [
          {
            label: "Section A: City Announcement — Ride the City!",
            paragraphs: [
              "Welcome to CityWheels, the new public bicycle program in our town! Starting next Monday, you can find our bright blue bicycles at 50 different stations across the city. Using CityWheels is easy. Just download our mobile app, scan the code on the bicycle, and start riding. The first 30 minutes of every ride are completely free! After that, it costs just $1 per hour. When you are finished, simply park the bike at any official station. Leave your car at home and enjoy the ride!",
            ],
          },
          {
            label: "Section B: Why You Should Ride a Bike",
            paragraphs: [
              "Riding a bicycle is becoming very popular in modern cities, and for good reasons. First, it is an excellent way to exercise. Biking every day strengthens your heart, builds muscle, and helps you stay in shape without paying for an expensive gym. Second, bicycles are great for the environment. Cars produce a lot of air pollution, which makes the air dirty and unhealthy to breathe. Bicycles do not need gas and produce zero pollution. Finally, biking saves money. Drivers have to pay for gas, car repairs, and parking spaces. A bicycle requires very little maintenance, and parking is usually free. By choosing a bike, you protect your health, the planet, and your wallet.",
            ],
          },
          {
            label: "Section C: A Commuter's Story — Sarah's Morning",
            paragraphs: [
              "For five years, Sarah drove her car to work every morning. \"The traffic was terrible,\" Sarah explains. \"It took me 45 minutes to drive just a few miles. I always arrived at the office feeling stressed and tired.\" Last month, Sarah decided to change her routine. She stopped driving and started riding a bicycle to work. \"Now, my trip only takes 20 minutes,\" she says with a smile. \"I use the bike lanes, so I never get stuck in traffic.\" Sarah also noticed a change in how she feels. \"I have more energy during the day, and I am saving a lot of money. I don't think I will ever go back to driving to work.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of Section A?", opts: ["To introduce a new public bicycle-sharing system to city residents.", "To compare the price of bicycles with the price of gym memberships.", "To explain the steps for repairing a bicycle at an official station.", "To list the bike lanes that are currently closed for repairs."], ans: 0 },
          { q: "2. (Section A) According to Section A, how much does a 20-minute ride cost?", opts: ["It costs exactly $1.", "It costs the price of the mobile app.", "It depends on where you park the bike.", "It is completely free."], ans: 3 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["The physical, environmental, and financial benefits of riding a bike.", "The reasons why gym memberships are too expensive.", "The negative health effects of driving cars in the city.", "The best ways to avoid traffic jams in modern cities."], ans: 0 },
          { q: "4. (Section B) In Section B, paragraph 2, the word pollution most nearly means:", opts: ["heavy traffic", "dirty and harmful air", "expensive gas", "loud city noises"], ans: 1 },
          { q: "5. (Section B) According to Section B, why do bicycle riders save money?", opts: ["Because bicycles are always faster than cars.", "Because gyms are giving free memberships to bikers.", "Because bicycle parking is very expensive.", "Because they do not have to buy gas or pay for parking spaces."], ans: 3 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To complain about the bad drivers in Sarah's city.", "To explain how to build safe bike lanes.", "To share a personal story about switching from driving to biking.", "To advertise a new type of car that avoids traffic."], ans: 2 },
          { q: "7. (Section C) How long does Sarah's trip to work take now?", opts: ["20 minutes", "30 minutes", "45 minutes", "One hour"], ans: 0 },
          { q: "8. (Section C) What can be inferred about Sarah?", opts: ["She plans to buy a faster car next month.", "She misses driving to work in the morning.", "She works in an office that is 45 miles away.", "She feels much happier and healthier since she started biking."], ans: 3 },
          { q: "9. (Cross-Text) What does Sarah's story in Section C add to the claims made in Section B?", opts: ["It shows that biking only works for people who live extremely close to their office.", "It shows that gym memberships are actually cheaper than owning a bicycle.", "It gives a concrete, personal example of the time, money, and energy benefits described in Section B.", "It proves that bike lanes are more dangerous than the main road."], ans: 2 },
          { q: "10. (Cross-Text) Based on the three sections, what is the most likely way Sarah gets her bicycle?", opts: ["She bought it from a large car company.", "She borrows it from a coworker.", "She uses the mobile app mentioned in Section A.", "She found a broken bike and fixed it."], ans: 2 },
        ],
      },
    ],
  },
  12: {
    title: "MET READING PRACTICE - B1 TEST 2",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Lines in the Sand",
        level: "B1 — history / mystery story",
        text: [
          "In the desert of southern Peru, there is a giant mystery drawn into the earth. Known as the Nazca Lines, these enormous drawings cover hundreds of square miles. If you stand on the ground, you can only see shallow paths in the dirt. However, if you fly in an airplane high above the desert, you can see clear pictures of a spider, a monkey, a hummingbird, and many geometric shapes.",
          "The Nazca people created these lines more than 2,000 years ago. Their method was actually very simple. The desert is covered with dark, red rocks. The Nazca people carefully moved these dark rocks away to reveal the lighter sand underneath. Because it almost never rains in this part of the desert, the lines have survived perfectly for thousands of years.",
          "The biggest question for scientists is why the Nazca people made them. Since the creators did not have airplanes, they could not see the complete pictures from the sky. Some researchers believe the lines were used as an astronomical calendar to track the sun and stars. Others think they were part of religious ceremonies to ask the gods for water, which was very rare and precious in the desert. Today, the Nazca Lines remain one of the most fascinating historical sites in the world.",
        ],
        questions: [
          { q: "1. What is the main purpose of the passage?", opts: ["To explain how to fly airplanes over the desert in Peru.", "To argue that aliens created the drawings in the sand.", "To describe a famous historical mystery and how it was made.", "To warn tourists about the lack of water in the southern desert."], ans: 2 },
          { q: "2. According to the passage, how did the Nazca people create the drawings?", opts: ["They painted the light sand with a special dark red liquid.", "They moved dark rocks to show the light sand underneath.", "They used simple airplanes to help them draw perfect shapes.", "They built giant walls out of red rocks to form animal shapes."], ans: 1 },
          { q: "3. In paragraph 1, the word enormous most nearly means:", opts: ["remarkably small", "extremely narrow", "astonishingly ancient", "very large"], ans: 3 },
          { q: "4. Why do scientists find the Nazca Lines confusing?", opts: ["The Nazca people created pictures they could never see from the air.", "The rain keeps destroying the lines every year.", "The drawings only show geometric shapes and no animals.", "The local people refuse to explain what the lines mean."], ans: 0 },
          { q: "5. What can be inferred about the climate of the Nazca desert?", opts: ["It is frequently flooded by heavy rains.", "It is extremely dry, which helped preserve the drawings.", "It is covered in snow during the winter months.", "It is too dangerous for scientists to explore."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: The Four-Day Work Week Pilot",
        level: "B1 — company email / article / interview set",
        sections: [
          {
            label: "Section A: Company Email — The Four-Day Work Week Pilot",
            paragraphs: [
              "To all employees: Starting next month, TechNova Solutions will begin a pilot program for a four-day work week. Employees will work from Monday to Thursday, receiving Friday off. You will still receive 100% of your current salary. Our goal is to improve your work-life balance without losing productivity. During this three-month test, management will closely monitor project deadlines and client satisfaction. If the results are positive, this schedule will become permanent. Please attend the meeting on Wednesday to learn the new rules for scheduling meetings.",
            ],
          },
          {
            label: "Section B: Article — Working Less, Doing More",
            paragraphs: [
              "Many companies around the world are rethinking the traditional five-day work week. Surprisingly, studies show that giving employees an extra day off does not reduce the amount of work they complete. In fact, it often increases it. When employees have three days to rest, they return to the office feeling fresh and energetic. Because they have less time in the office, they become more focused. They spend less time chatting by the coffee machine and more time completing tasks. Furthermore, a four-day work week is excellent for a company's budget. Closing the office for an extra day saves a significant amount of money on electricity, heating, and office supplies. It is also great for the environment, as employees drive their cars one less day per week, reducing traffic pollution.",
            ],
          },
          {
            label: "Section C: Interview — Sarah's New Schedule",
            paragraphs: [
              "Sarah Jenkins is a software designer at TechNova Solutions. She has been participating in the four-day work week pilot for two months. \"At first, I was worried,\" Sarah admits. \"I thought I would have to work 12 hours a day from Monday to Thursday to finish my projects. But we changed how we work. We canceled long, unnecessary meetings, which gave me hours of extra time.\" Sarah loves her new three-day weekends. \"I use Fridays to go grocery shopping, visit the doctor, and clean my house,\" she says. \"Then, I can actually relax and enjoy Saturday and Sunday with my family. When I come back to work on Monday, I feel ready to focus. I am definitely producing better software now than I did before.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the email?", opts: ["To reduce every employee's salary by twenty percent starting immediately.", "To describe a temporary trial of a shorter, four-day work schedule.", "To cancel all future meetings at TechNova Solutions permanently.", "To ask employees to volunteer for extra work on Fridays."], ans: 1 },
          { q: "2. (Section A) According to the email, what will happen if the pilot program is successful?", opts: ["Employees will receive a large financial bonus.", "The company will stop having meetings on Wednesdays.", "Employees will have to work on the weekends.", "The four-day schedule will become the official company policy."], ans: 3 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["A shorter work week offers benefits for both employees and companies.", "Traditional five-day work weeks are the only way to make money.", "Employees are lazy and waste too much time drinking coffee.", "Companies should close their offices completely to save electricity."], ans: 0 },
          { q: "4. (Section B) In paragraph 2, the word focused most nearly means:", opts: ["tired and bored", "confused by instructions", "paying close attention", "angry at coworkers"], ans: 2 },
          { q: "5. (Section B) According to Section B, how does a four-day work week help the environment?", opts: ["Companies stop buying paper and office supplies.", "Employees produce less pollution because they drive less.", "Companies spend their extra money planting trees.", "Employees have more time to clean up local parks."], ans: 1 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain how to design software for international companies.", "To share an employee's personal experience with the new schedule.", "To complain about the long hours required in the tech industry.", "To ask management to cancel the new pilot program immediately."], ans: 1 },
          { q: "7. (Section C) Why was Sarah initially worried about the new schedule?", opts: ["She was afraid her salary would be reduced by 20%.", "She thought she would have to work on Saturdays.", "She feared she would have to work very long hours during the four days.", "She did not want to miss the long meetings with her coworkers."], ans: 2 },
          { q: "8. (Section C) According to Sarah, what does she do on Fridays?", opts: ["She finishes the software projects she couldn't finish on Thursday.", "She sleeps all day because she is exhausted.", "She attends necessary meetings with her managers.", "She does practical chores so she can relax on the weekend."], ans: 3 },
          { q: "9. (Cross-Text) How does Sarah's interview in Section C relate to the ideas in Section B?", opts: ["Sarah shows that employees actually get less work done with an extra day off.", "Sarah explains why her company decided to remove Friday meetings completely.", "Sarah demonstrates that a four-day week only works for software designers.", "Sarah's experience with the schedule reflects the focus and productivity gains described in Section B."], ans: 3 },
          { q: "10. (Cross-Text) Who would most likely be happy with Sarah's performance in Section C?", opts: ["The management team mentioned in Section A.", "The doctors she visits on Fridays.", "The employees who want a longer five-day week.", "The people who organize long, unnecessary meetings."], ans: 0 },
        ],
      },
    ],
  },
  13: {
    title: "MET READING PRACTICE - B1 TEST 3",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Science of \"Chunking\"",
        level: "B1 — psychology / self-help",
        text: [
          "Have you ever tried to memorize a long string of numbers, like a new credit card or a bank account? It is usually very difficult to remember more than seven numbers at once. Psychologists call this the \"magical number seven,\" which is the average limit of human short-term memory.",
          "However, there is a simple mental trick that can help you remember much more information. This technique is called \"chunking.\" Instead of trying to remember ten individual numbers, you group them together into smaller \"chunks.\" For example, if you need to remember the numbers 4-7-1-9-2-8, you might group them into two chunks: 471 and 928. Now, your brain only has to remember two things instead of six.",
          "This technique is exactly why phone numbers are written with dashes between the numbers. Without the dashes, the number 5558675309 looks like a confusing mathematical code. But when it is written as 555-867-5309, it becomes three easy chunks.",
          "Chunking is not just for numbers. You can use it to learn new vocabulary words by grouping them by category, or to memorize a shopping list by organizing items into \"dairy,\" \"fruits,\" and \"cleaning supplies.\" By understanding how our short-term memory works, we can train our brains to hold more information with much less effort.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Telephone numbers are too long for the average person to remember.", "A mental strategy called chunking helps people remember more information.", "The human brain is getting worse at remembering numbers due to technology.", "Psychologists have discovered that memory limits cannot be changed."], ans: 1 },
          { q: "2. According to the passage, what is the average limit of human short-term memory?", opts: ["Around two items", "Exactly ten items", "Around seven items", "Unlimited items"], ans: 2 },
          { q: "3. In paragraph 2, the word trick most nearly means:", opts: ["a magic show", "a helpful strategy", "a dangerous lie", "a mathematical error"], ans: 1 },
          { q: "4. Why does the author mention a shopping list in the final paragraph?", opts: ["To prove that chunking can only be used with food items.", "To explain why people forget to buy milk at the grocery store.", "To give an example of how chunking can be applied to everyday life.", "To argue that making lists is a waste of time."], ans: 2 },
          { q: "5. What can be inferred about the dashes in phone numbers?", opts: ["They were added by mistake by early telephone companies.", "They were intentionally designed to help the human brain group the numbers.", "They are used to make the numbers look like a secret code.", "They slow down the brain's ability to read the numbers quickly."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: Urban Beekeeping",
        level: "B1 — workshop notice / article / interview set",
        sections: [
          {
            label: "Section A: Workshop Announcement — Urban Beekeeping 101",
            paragraphs: [
              "Are you interested in nature? Do you want to produce your own fresh honey? Join the City Agricultural Center this Sunday for our introductory workshop: Urban Beekeeping 101. Participants will learn how to safely set up a beehive on a city roof, balcony, or small garden. We will teach you about protective clothing, bee behavior, and the equipment you need to get started. The fee is $25, which includes a beginner's guidebook. Space is limited, so please register on our website today. Please note: If you are allergic to bee stings, you should not attend this workshop.",
            ],
          },
          {
            label: "Section B: Why Cities Need Bees",
            paragraphs: [
              "When most people think of bees, they imagine open countryside and large farms. However, urban beekeeping—keeping bees inside a city—is becoming a popular and vital practice. Bees are essential for the environment because they are pollinators. As they fly from plant to plant looking for nectar, they transfer pollen, which allows plants to produce fruits, vegetables, and seeds. Without bees, many of the foods we love would disappear. Unfortunately, in rural farming areas, bees are facing major problems. The heavy use of chemical pesticides on large farms is causing bee populations to decline. Surprisingly, cities can be a safer place for them. In a city, bees can visit hundreds of different flowers in public parks, private gardens, and balcony pots where toxic agricultural chemicals are rarely used. As a result, city bees are often healthier and produce unique, delicious honey.",
            ],
          },
          {
            label: "Section C: Interview — Life on the Roof",
            paragraphs: [
              "Mark Davis is a high school teacher, but on the weekends, he wears a white suit and a net over his face. Mark has three beehives on the roof of his apartment building in downtown Chicago. \"I started this hobby three years ago,\" Mark says. \"My neighbors were nervous at first. They thought the bees would attack them. But honeybees are actually very gentle. They only care about finding flowers and making honey.\" Mark checks on his bees every Saturday. He makes sure the queen is healthy and collects the extra honey. \"Last year, I collected 40 pounds of honey,\" he smiles. \"I gave jars to all my neighbors. Once they tasted it, they stopped complaining about the bees on the roof. Now, they actually plant extra flowers on their balconies to help feed my bees.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the announcement?", opts: ["To compare the price of city honey with honey from the countryside.", "To describe the medical treatment needed for a bee sting.", "To invite people to a class about keeping bees in the city.", "To list every ingredient used in agricultural pesticides."], ans: 2 },
          { q: "2. (Section A) According to Section A, what is included in the $25 fee?", opts: ["A complete beehive and a queen bee.", "A protective suit and gloves.", "A jar of fresh city honey.", "An informational book for beginners."], ans: 3 },
          { q: "3. (Section B) What is the main focus of Section B?", opts: ["Why urban environments can be surprisingly beneficial for bee populations.", "The exact chemical ingredients used in agricultural pesticides.", "How to plant the best flowers to attract bees to your balcony.", "The reasons why bees are becoming dangerous to city humans."], ans: 0 },
          { q: "4. (Section B) In paragraph 3, the word decline most nearly means:", opts: ["grow stronger", "decrease in number", "fly higher", "change color"], ans: 1 },
          { q: "5. (Section B) According to Section B, why are rural farms becoming dangerous for bees?", opts: ["There are too many other insects eating the flowers.", "Farmers use chemicals that are harmful to the bees.", "The bees cannot find enough nectar in the countryside.", "The winter weather is much colder on large farms."], ans: 1 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a personal story about a successful urban beekeeper.", "To explain the rules for living in an apartment building in Chicago.", "To argue that high school teachers make the best farmers.", "To describe the medical treatment for a honeybee sting."], ans: 0 },
          { q: "7. (Section C) Why were Mark's neighbors initially nervous?", opts: ["They thought the roof would break under the weight of the hives.", "They were afraid Mark would charge them money for the honey.", "They believed the bees would be aggressive and sting them.", "They did not want Mark to plant flowers on their balconies."], ans: 2 },
          { q: "8. (Section C) According to Mark, what changed his neighbors' minds about the bees?", opts: ["He paid them money to keep quiet.", "He gave them delicious honey from the hives.", "He proved that he was a licensed teacher.", "He moved the hives to a local public park."], ans: 1 },
          { q: "9. (Cross-Text) How does Mark's story in Section C connect to the information in Section B?", opts: ["Mark is a practical example of the urban beekeeping trend described in Section B.", "Mark shows that rural farms are actually safer for bees than cities.", "Mark explains why pesticides are necessary for growing healthy flowers.", "Mark proves that his neighbors never changed their opinion about his hobby."], ans: 0 },
          { q: "10. (Cross-Text) Based on the three sections, what equipment is Mark wearing when he checks his roof?", opts: ["A heavy coat and winter boots.", "A gas mask to protect against pesticides.", "Protective clothing and a face net.", "A business suit and a tie."], ans: 2 },
        ],
      },
    ],
  },
  14: {
    title: "MET READING PRACTICE - B1 TEST 4",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Mistake That Stuck",
        level: "B1 — history / invention story",
        text: [
          "In 1968, Dr. Spencer Silver was a chemist working for the 3M company. His boss gave him a very specific job: to invent a super-strong glue for building airplanes. However, Silver's experiment failed. Instead of a super-strong glue, he accidentally created a very weak glue. It was sticky enough to hold a piece of paper to a wall, but it could be removed easily without leaving any marks. Silver knew it was a unique invention, but no one could think of a good way to use it.",
          "Six years later, another scientist at the company named Art Fry was singing in his church choir. Fry was frustrated because the small paper bookmarks he used to keep his place in his music book kept falling out. Suddenly, he remembered Dr. Silver's weak glue.",
          "Fry put a little bit of the weak glue on the back of his bookmarks. It worked perfectly. The bookmark stayed in the book, but he could pull it off without tearing the paper. Fry realized this could be a fantastic office product. After some testing, the company officially sold the product as the \"Post-it Note.\" Today, it is hard to find an office or a school anywhere in the world that does not use these colorful, sticky pieces of paper.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Dr. Spencer Silver was a terrible chemist who made many mistakes.", "A failed experiment eventually led to the invention of a famous office product.", "Church choirs need special equipment to keep their music books organized.", "3M is a company that builds airplanes and scientific tools."], ans: 1 },
          { q: "2. According to the passage, what was Dr. Silver originally trying to invent?", opts: ["A colorful bookmark for a church choir.", "A weak glue that leaves no marks on walls.", "A very strong glue to be used in airplane construction.", "A new type of paper for office workers."], ans: 2 },
          { q: "3. In paragraph 2, the word frustrated most nearly means:", opts: ["extremely happy", "highly confused", "annoyed and upset", "completely relaxed"], ans: 2 },
          { q: "4. Why was Art Fry's use of the glue successful?", opts: ["It held his bookmark in place without damaging the book's pages.", "It permanently attached his music book to the church wall.", "It was much cheaper than the bookmarks he usually bought.", "It made his music book look more colorful and professional."], ans: 0 },
          { q: "5. What can be inferred about the \"Post-it Note\"?", opts: ["It was immediately popular the day Dr. Silver invented the glue.", "It took several years and a second person to find a practical use for it.", "It is only used by musicians and church choirs today.", "It is considered a dangerous product because the glue is toxic."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: The Rise of E-Sports",
        level: "B1 — tournament announcement / article / interview set",
        sections: [
          {
            label: "Section A: Tournament Announcement — The Global Gaming Cup",
            paragraphs: [
              "Calling all gamers! The annual Global Gaming Cup is returning to the City Arena on November 15th. This year, over 50 professional teams from around the world will compete in popular video games for a massive prize pool of $1 million. Fans can buy tickets to watch the action live on the giant stadium screens, meet their favorite players, and buy exclusive team merchandise. Standard tickets are $40 for the weekend. VIP tickets are $150 and include front-row seats and a backstage pass. Don't miss the biggest \"e-sports\" event of the year!",
            ],
          },
          {
            label: "Section B: The Rise of E-Sports",
            paragraphs: [
              "Ten years ago, playing video games was mostly seen as a casual hobby to do in your living room. Today, competitive gaming, known as \"e-sports,\" has transformed into a billion-dollar global industry. Just like traditional sports such as soccer or basketball, e-sports require intense practice, strategy, and teamwork. Professional gamers train for up to ten hours a day. They have coaches, nutritionists, and sponsors who pay them large salaries. The biggest change is the audience. Millions of people now prefer to watch other people play video games online rather than watch traditional sports on television. Major e-sports tournaments easily fill huge stadiums with screaming fans. The excitement is identical to a rock concert or a championship football game. For the younger generation, e-sports are not just games; they are the future of digital entertainment.",
            ],
          },
          {
            label: "Section C: Interview — Life Behind the Screen",
            paragraphs: [
              "Leo \"Shadow\" Chen is the captain of a top e-sports team. At only 21 years old, he travels the world competing in tournaments. I asked Leo what his daily life is really like. \"People think my life is easy because I just sit and play games,\" Leo laughs. \"But it is mentally exhausting. We practice specific strategies over and over again. My hands and wrists hurt, and the pressure to win is huge because we have sponsors relying on us.\" Despite the stress, Leo loves his career. \"Walking into a stadium and hearing 20,000 people chanting your team's name is the best feeling in the world,\" he says. However, Leo knows he cannot play forever. \"Your reaction time gets slower as you get older. Most players retire by age 25. After I retire, I want to become a team coach to help the next generation.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To compare ticket prices between e-sports and traditional football games.", "To explain the rules that professional teams must follow during matches.", "To recruit new coaches and nutritionists for professional teams.", "To advertise a live competitive gaming event happening in November."], ans: 3 },
          { q: "2. (Section A) According to Section A, what is included with a VIP ticket?", opts: ["A chance to play in the tournament.", "A free video game console.", "Front-row seats and a backstage pass.", "A discount on team merchandise."], ans: 2 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Video games are a waste of time and stop kids from playing soccer.", "Competitive gaming has grown from a simple hobby into a massive, professional industry.", "Coaches and nutritionists are stealing money from professional gamers.", "Television companies are losing money because no one watches traditional sports."], ans: 1 },
          { q: "4. (Section B) In paragraph 2, the word intense most nearly means:", opts: ["lazy", "extreme or very strong", "completely fake", "relaxing"], ans: 1 },
          { q: "5. (Section B) According to Section B, how do professional gamers prepare for tournaments?", opts: ["They sleep for ten hours to rest their eyes.", "They watch traditional sports like basketball to learn strategies.", "They practice for many hours a day with the help of coaches.", "They buy expensive tickets to watch other teams play."], ans: 2 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To complain about the low salaries in the e-sports industry.", "To give a realistic view of a professional gamer's life and challenges.", "To teach readers how to win at popular video games.", "To argue that teenagers should drop out of school to play games."], ans: 1 },
          { q: "7. (Section C) Why does Leo say his job is mentally exhausting?", opts: ["He has to carry heavy computers around the world.", "He dislikes his sponsors and coaches.", "He has to practice repetitive strategies under a lot of pressure.", "He has to answer thousands of emails from his fans."], ans: 2 },
          { q: "8. (Section C) According to Leo, why do most players retire early?", opts: ["Their reaction times decrease as they get older.", "They get bored of playing the same video games.", "Their sponsors stop paying them after age 25.", "They want to go back to a traditional university."], ans: 0 },
          { q: "9. (Cross-Text) How does Leo's interview in Section C support the claims made in Section B?", opts: ["Leo shows that e-sports players face less pressure than traditional athletes.", "Leo's description of his training and stress confirms the intensity of e-sports described in Section B.", "Leo explains why nutritionists are not necessary for professional gamers.", "Leo proves that most players continue competing well past age 30."], ans: 1 },
          { q: "10. (Cross-Text) Based on the three sections, where will Leo most likely be on November 15th?", opts: ["Resting in his living room.", "Retiring from his team.", "Competing at the City Arena.", "Buying a standard ticket for $40."], ans: 2 },
        ],
      },
    ],
  },
  15: {
    title: "MET READING PRACTICE - B1 TEST 5",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The City Farmers",
        level: "B1 — science / agriculture",
        text: [
          "By the year 2050, scientists predict that the world's population will reach almost 10 billion people. To feed everyone, we will need much more food. However, traditional farming requires massive amounts of land and water, and we are running out of both. To solve this problem, engineers have developed a completely new way to grow food: vertical farming.",
          "Instead of planting crops in wide, open fields, vertical farms grow food indoors, stacking plants on shelves that reach up to the ceiling. Because these farms are located inside large buildings or warehouses, farmers do not have to worry about bad weather, insects, or changing seasons. They can grow fresh vegetables 24 hours a day, 365 days a year.",
          "Vertical farms use special LED lights instead of the sun. They also use a system called hydroponics, which grows plants in nutrient-rich water instead of soil. This method is incredibly efficient. A vertical farm uses 90% less water than a traditional outdoor farm.",
          "Furthermore, vertical farms can be built right in the middle of large cities. This means the food does not have to be transported in trucks for thousands of miles. The vegetables can go straight from the indoor farm to the local supermarket in just a few hours. While it is currently expensive to build these high-tech farms, many experts believe they are the future of human agriculture.",
        ],
        questions: [
          { q: "1. What is the main purpose of the passage?", opts: ["To explain a modern solution to the problem of food production and limited space.", "To warn people about the dangerous chemicals used in indoor farms.", "To argue that traditional farmers should lose their jobs by 2050.", "To describe the health benefits of eating fresh vegetables every day."], ans: 0 },
          { q: "2. In paragraph 2, what does the word stacking most nearly mean?", opts: ["destroying completely", "placing things on top of each other", "painting with bright colors", "throwing things away"], ans: 1 },
          { q: "3. According to the passage, why do vertical farms use 90% less water?", opts: ["They only grow plants that naturally live in dry deserts.", "They recycle rainwater that falls on the roof of the building.", "They use a system called hydroponics instead of traditional soil.", "They do not give the plants water during the winter months."], ans: 2 },
          { q: "4. What is one major benefit of building vertical farms inside cities?", opts: ["It forces city residents to work in agriculture.", "It reduces the need to transport food over long distances.", "It helps reduce traffic noise in busy neighborhoods.", "It makes the city buildings look more attractive to tourists."], ans: 1 },
          { q: "5. What can be inferred about vertical farming from the text?", opts: ["It is a very cheap and simple method that anyone can do at home.", "It completely relies on natural sunlight and heavy rain to succeed.", "It is a highly controlled environment that ignores external weather.", "It produces vegetables that taste worse than traditional vegetables."], ans: 2 },
        ],
      },
      {
        title: "Passage 2: Beach Clean-Up and Plastic Pollution",
        level: "B1 — local news / article / interview set",
        sections: [
          {
            label: "Section A: Local News — Beach Clean-Up Day",
            paragraphs: [
              "The Coastal Protection Society is hosting a \"Beach Clean-Up Day\" this Saturday at Sunny Cove Beach. Over the last month, recent storms have washed tons of plastic trash and ocean debris onto our shores. We need at least 200 volunteers to help collect the garbage. The event runs from 8:00 AM to 12:00 PM. Garbage bags and protective gloves will be provided to all volunteers. After the clean-up, there will be a free barbecue lunch for everyone who participated. Let's work together to make our beach safe for families and marine life again!",
            ],
          },
          {
            label: "Section B: The Problem with Plastic — Environmental Weekly",
            paragraphs: [
              "Walking along the beach, it is common to find plastic bottles, bags, and food wrappers mixed in with the seashells. Ocean pollution is one of the biggest environmental challenges of our time. Millions of tons of plastic enter the ocean every year, mostly blowing in from city streets or flowing down rivers. Unlike paper or wood, plastic does not break down quickly. A single plastic bottle can last in the ocean for over 400 years.",
              "As the sun and waves hit the plastic, it breaks into tiny pieces called \"microplastics.\" These microplastics are extremely dangerous to marine life. Fish, sea turtles, and seabirds often mistake the bright pieces of plastic for food. When they eat the plastic, it makes them sick and can cause them to starve. Cleaning up the beaches is an excellent first step, but experts say the real solution is for humans to drastically reduce the amount of plastic they use every day.",
            ],
          },
          {
            label: "Section C: Interview — Making a Difference",
            paragraphs: [
              "Emma Hayes is an 18-year-old student who organizes clean-up events in her town. Last Saturday, Emma and her friends filled 30 bags with plastic trash. \"It can be depressing when you see how much garbage is on the sand,\" Emma says. \"We found toothbrushes, plastic bags, and hundreds of bottle caps. But doing something about it feels empowering. You realize that your actions have an immediate result.\"",
              "Emma knows that picking up trash is not the final answer. \"My friends and I stopped using single-use plastics,\" she explains. \"We carry reusable water bottles and cloth bags for shopping. If everyone made small changes in their daily habits, we wouldn't have to clean the beach every weekend.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To ask the community to help remove trash from Sunny Cove Beach.", "To explain the long-term chemical effects of plastic on the human body.", "To compare the cost of plastic bags to the cost of reusable ones.", "To describe the different types of storms that hit the coast."], ans: 0 },
          { q: "2. (Section A) According to Section A, what will the volunteers receive for their help?", opts: ["A free pair of beach shoes.", "A free barbecue lunch.", "A financial payment of $200.", "A membership to the Coastal Protection Society."], ans: 1 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["The negative impacts of plastic pollution on the ocean and marine life.", "The different types of birds that live near the ocean.", "The history of how plastic bottles were invented.", "The chemical process of turning paper into ocean debris."], ans: 0 },
          { q: "4. (Section B) In paragraph 2, what does the phrase break down most nearly mean?", opts: ["stop working", "start crying", "decompose or disappear", "build up quickly"], ans: 2 },
          { q: "5. (Section B) According to Section B, why are microplastics dangerous to sea turtles?", opts: ["They are very sharp and cut the turtles' feet.", "The turtles mistake them for food and eat them.", "They trap the turtles so they cannot swim.", "They make the ocean water too hot for the turtles."], ans: 1 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To complain about the lack of government funding for beaches.", "To share the perspective of a teenager fighting against ocean pollution.", "To advertise a new brand of reusable water bottles.", "To explain the scientific reasons why plastic breaks into microplastics."], ans: 1 },
          { q: "7. (Section C) How does Emma feel when she actually cleans the beach?", opts: ["She feels empowered because she sees the immediate results of her work.", "She feels extremely angry at her friends for leaving trash on the sand.", "She feels exhausted and wants to quit organizing events.", "She feels confused about where the garbage comes from."], ans: 0 },
          { q: "8. (Section C) According to Emma, how can people prevent the beach from getting dirty in the future?", opts: ["By forcing the city to hire more professional cleaners.", "By paying teenagers to pick up the garbage.", "By completely staying away from the beach.", "By changing their daily habits and using fewer single-use plastics."], ans: 3 },
          { q: "9. (Cross-Text) How do Emma's actions in Section C align with the advice given in Section B?", opts: ["Emma shows that cleaning beaches is more effective than reducing plastic use.", "Emma proves that microplastics are not actually dangerous to marine animals.", "Emma's decision to stop using single-use plastics reflects the long-term solution suggested in Section B.", "Emma explains why storms are the main cause of ocean pollution."], ans: 2 },
          { q: "10. (Cross-Text) Who would most likely attend the event announced in Section A?", opts: ["Emma and her friends.", "People who produce plastic bottles.", "Tourists who hate barbecue food.", "Scientists who study outer space."], ans: 0 },
        ],
      },
    ],
  },
  16: {
    title: "MET READING PRACTICE - B1 TEST 6",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The History of the Umbrella",
        level: "B1 — history / object story",
        text: [
          "When it starts to rain, most people reach for an umbrella to stay dry. However, the umbrella was not originally invented for the rain. More than 4,000 years ago in ancient Egypt and China, the first umbrellas were created to protect rich and important people from the hot sun. In fact, the word \"umbrella\" comes from the Latin word umbra, which means \"shade\" or \"shadow.\"",
          "For many centuries, carrying an umbrella was seen as a symbol of power and wealth, and they were mostly used by women. They were made from materials like paper, feathers, and silk, which would easily break if they got wet. It was not until the Romans and Greeks started using them that people began to realize umbrellas could protect against bad weather.",
          "In the 18th century, an Englishman named Jonas Hanway changed how people viewed the umbrella. During this time in England, it rained very often, but men did not use umbrellas because they thought it looked strange. Hanway did not care what people thought. He carried his heavy wooden umbrella everywhere he went in London. At first, people laughed at him in the streets. But after a few years, other men realized how useful it was to stay dry. Today, umbrellas are made from strong, modern materials and are used by everyone around the world.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Jonas Hanway was a famous English king who hated the rain.", "Umbrellas are mostly used by wealthy women in modern times.", "The umbrella has a long history and its purpose has changed over time.", "Ancient Chinese umbrellas were much stronger than modern umbrellas."], ans: 2 },
          { q: "2. According to the passage, what was the original purpose of the umbrella?", opts: ["To keep people dry during heavy storms.", "To protect important people from the hot sun.", "To show people the meaning of Latin words.", "To serve as a weapon for Roman soldiers."], ans: 1 },
          { q: "3. In paragraph 1, the word shade most nearly means:", opts: ["a dark area protected from the sun", "a heavy wooden stick", "a beautiful silk dress", "a large rain storm"], ans: 0 },
          { q: "4. Why did people laugh at Jonas Hanway in London?", opts: ["He was wearing clothes made out of feathers and paper.", "He was carrying an umbrella, which was very unusual for a man at the time.", "He was trying to sell cheap umbrellas to people on the street.", "He told people that the rain was actually good for their health."], ans: 1 },
          { q: "5. What can be inferred about the first umbrellas used in Egypt and China?", opts: ["They were extremely cheap and easy to buy.", "They were useless in the rain because of the materials they were made from.", "They were small enough to fit inside a person's pocket.", "They were heavily used by poor people working in the fields."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: Community Solar Power",
        level: "B1 — notice / article / interview set",
        sections: [
          {
            label: "Section A: Neighborhood Notice — Community Solar Power",
            paragraphs: [
              "Attention Pineville Residents! Are you tired of paying high electricity bills? Join us next Tuesday at 7:00 PM at the Community Center to learn about the \"Pineville Solar Project.\" We are planning to install solar panels on the roof of the local school. Instead of putting panels on every individual house, our neighborhood can share the electricity produced by this one large system. By participating, you can help protect the environment and lower your monthly electric bill. Refreshments will be served.",
            ],
          },
          {
            label: "Section B: The Power of the Sun",
            paragraphs: [
              "Most of the electricity we use today comes from burning fossil fuels like coal and gas. This process releases harmful pollution into the air and contributes to global warming. However, many towns are switching to a cleaner option: solar power. Solar panels are special devices that capture sunlight and turn it into electricity. They are completely silent, produce zero air pollution, and rely on a source of energy that will never run out—the sun.",
              "While installing solar panels can be very expensive for a single family, \"community solar\" programs offer a brilliant solution. In these programs, a large group of panels is built in one central location. Anyone in the town can pay a small fee to join the program. The electricity generated by the panels goes into the local power grid, and members receive a discount on their energy bills.",
            ],
          },
          {
            label: "Section C: Interview — A Brighter Future",
            paragraphs: [
              "Mr. Davis has lived in Pineville for twenty years. Last month, he joined the new Pineville Solar Project. I visited his home to ask about his experience. \"I always wanted to use solar energy,\" Mr. Davis explained. \"But I have a large oak tree in my yard. The tree blocks the sun, so putting panels on my own roof was impossible. When I heard about the community project at the school, I signed up immediately.\"",
              "Mr. Davis showed me his latest electricity bill. \"Look at this,\" he smiled. \"My bill is 30% lower than it was last year. I didn't have to build anything on my house, but I am still helping to stop pollution. I hope more neighborhoods copy this idea. It brings the community together and protects the planet.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To compare the price of solar panels sold by different companies.", "To invite residents to a meeting about sharing solar energy as a neighborhood.", "To explain how coal and gas are burned to create electricity.", "To announce that electricity prices will increase next year."], ans: 1 },
          { q: "2. (Section A) According to Section A, where will the solar panels be installed?", opts: ["On the roof of the community center.", "Inside the local electricity factory.", "On the roof of the local school.", "On every individual house in Pineville."], ans: 2 },
          { q: "3. (Section B) What is the main focus of Section B?", opts: ["The benefits of solar power and how community programs work.", "The scientific process of burning coal and gas.", "The exact cost of installing solar panels on your house.", "The reasons why solar panels are too noisy for quiet towns."], ans: 0 },
          { q: "4. (Section B) In paragraph 2, the phrase run out most nearly means:", opts: ["disappear completely", "grow faster", "get hotter", "move quickly"], ans: 0 },
          { q: "5. (Section B) According to Section B, why is community solar a good idea for single families?", opts: ["It allows them to burn fossil fuels safely in their homes.", "It gives them free electricity for the rest of their lives.", "It allows them to enjoy solar power without the high cost of buying their own panels.", "It forces the local school to pay for everyone's electricity."], ans: 2 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To argue that large trees should be cut down to capture sunlight.", "To explain the complicated machines used to read electricity bills.", "To complain about the high taxes in the town of Pineville.", "To share a resident's successful experience with the community solar project."], ans: 3 },
          { q: "7. (Section C) Why was Mr. Davis unable to put solar panels on his own house?", opts: ["He thought the panels were too ugly for his neighborhood.", "A large tree in his yard blocked the sunlight from reaching his roof.", "The community center told him it was illegal to have them.", "He did not know how to install them properly."], ans: 1 },
          { q: "8. (Section C) How does Mr. Davis feel about the Pineville Solar Project?", opts: ["He is angry because his electric bill is 30% higher.", "He is confused about where his electricity comes from.", "He is happy because he saves money and helps the environment.", "He is sad because he had to cut down his favorite tree."], ans: 2 },
          { q: "9. (Cross-Text) How does Mr. Davis's interview in Section C relate to the ideas in Section B?", opts: ["Mr. Davis shows that community solar only works for people without any trees nearby.", "Mr. Davis proves that owning private solar panels is always cheaper than sharing them.", "Mr. Davis explains the technical process of converting sunlight into electricity.", "Mr. Davis's lower electricity bill is a concrete example of the savings described in Section B."], ans: 3 },
          { q: "10. (Cross-Text) Who would most likely attend the meeting announced in Section A?", opts: ["People who want to sell coal and gas to the school.", "Residents like Mr. Davis who want to lower their electricity bills.", "Teachers who are angry about the solar panels on the school.", "Construction workers looking for a job at the power plant."], ans: 1 },
        ],
      },
    ],
  },
  17: {
    title: "MET READING PRACTICE - B1 TEST 7",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: How Dolphins Sleep",
        level: "B1 — science / animal story",
        text: [
          "Sleeping is essential for all animals to survive, but sleeping underwater can be very dangerous. If a mammal, like a human or a dog, falls asleep in the water, they will drown because they need to breathe air. So, how do dolphins, which are marine mammals, manage to sleep without drowning?",
          "Dolphins have developed a fascinating biological trick called \"unihemispheric sleep.\" This means that they only let one half of their brain sleep at a time. The other half stays completely awake. When the left side of a dolphin's brain is sleeping, its right eye stays open. When the right side of the brain sleeps, the left eye stays open.",
          "This amazing ability serves two very important purposes. First, the awake half of the brain remembers to tell the dolphin's body to swim to the surface and breathe air. Without this conscious thought, the dolphin would sink. Second, the open eye constantly watches the ocean for predators, like sharks.",
          "A dolphin will sleep like this for a few hours, and then it will switch sides, allowing the other half of its brain to rest. Because of this unique system, dolphins are never completely unconscious. They are always half-awake, making sure they stay safe and breathing in the deep ocean.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Dolphins are the most dangerous predators in the deep ocean.", "Dolphins sleep in a very specific way to survive in the water.", "Humans and dogs can learn how to sleep safely underwater.", "Dolphins have very large brains that do not need to rest."], ans: 1 },
          { q: "2. According to the passage, what happens during \"unihemispheric sleep\"?", opts: ["The dolphin sleeps with both eyes closed for a few minutes.", "The dolphin swims to the bottom of the ocean to hide from sharks.", "One half of the dolphin's brain sleeps while the other half stays awake.", "The dolphin stops breathing completely until it wakes up."], ans: 2 },
          { q: "3. In paragraph 3, the word conscious most nearly means:", opts: ["deep and heavy", "aware and awake", "fast and dangerous", "lost and confused"], ans: 1 },
          { q: "4. Why does a sleeping dolphin keep one eye open?", opts: ["To watch for danger, such as sharks.", "To look for small fish to eat while it rests.", "To communicate with other dolphins using visual signs.", "To make sure it does not hit boats on the surface."], ans: 0 },
          { q: "5. What can be inferred about mammals like humans and dogs?", opts: ["They sleep exactly like dolphins when they are tired.", "They are completely unconscious when they sleep.", "They can survive underwater for many hours.", "They use the left side of their brains more than the right side."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: The Modern Library",
        level: "B1 — announcement / article / interview set",
        sections: [
          {
            label: "Section A: Library Announcement — The Grand Reopening",
            paragraphs: [
              "The City Public Library is excited to announce our grand reopening next Monday! Over the past six months, we have updated our building to serve you better. While we still have thousands of traditional books, we have added a brand-new \"Digital Tech Center.\" This area includes 50 new computers, free high-speed Wi-Fi, and a digital learning room. We will also begin offering free weekly classes on computer skills and resume writing. Join us on Monday morning for coffee, cake, and a tour of our modern new space.",
            ],
          },
          {
            label: "Section B: Libraries in the Modern Age — Education Weekly",
            paragraphs: [
              "Ten years ago, many people believed that public libraries would disappear. Because almost everyone has a smartphone and can read information on the internet, critics argued that physical buildings full of paper books were no longer necessary. However, libraries did not disappear; they evolved. Today, modern libraries are more than just quiet places to read. They have become vital community centers. For many people who cannot afford expensive internet connections or computers at home, the library is their only way to search for jobs, do school homework, or learn new digital skills. Furthermore, libraries now offer e-books and digital audiobooks. You don't even have to walk into the building to borrow a book; you can download it directly to your phone using your library card. By accepting new technology, libraries have proven that they are still very important for modern society.",
            ],
          },
          {
            label: "Section C: Interview — The Changing Job of a Librarian",
            paragraphs: [
              "Mrs. Carter has been a librarian at the City Public Library for 30 years. I sat down with her to discuss the recent changes to the building. \"When I started this job, my main task was organizing paper books and telling people to be quiet,\" she laughed. \"But today, my job is completely different. I spend half of my day helping older people learn how to send emails, or helping teenagers format their school reports on the computers.\"",
              "I asked Mrs. Carter if she missed the old days. \"Not at all,\" she replied. \"The goal of a library has always been to help people find information. In the past, that information was printed on paper. Today, it is on a screen. The format has changed, but our mission to help the community is exactly the same. Seeing a grandmother video-call her family for the first time using our Wi-Fi is the best part of my day.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To compare the City Public Library with libraries in other cities.", "To explain how to apply for a job as a professional librarian.", "To invite the public to see the library's updated building and new technology.", "To list the fines charged for returning books late."], ans: 2 },
          { q: "2. (Section A) According to Section A, what is located in the new Digital Tech Center?", opts: ["Coffee, cake, and traditional books.", "50 new computers and free high-speed Wi-Fi.", "A large collection of old magazines.", "A playground for small children."], ans: 1 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Paper books are too expensive for libraries to buy today.", "Smartphones have completely destroyed the need for public libraries.", "Public libraries have adapted to modern technology to remain useful.", "Library buildings should be transformed into large computer stores."], ans: 2 },
          { q: "4. (Section B) In paragraph 2, the word vital most nearly means:", opts: ["extremely important", "very quiet", "surprisingly empty", "somewhat dangerous"], ans: 0 },
          { q: "5. (Section B) According to Section B, how can people borrow books without going into the library building?", opts: ["By asking a librarian to deliver them in a car.", "By downloading e-books directly to their smartphones.", "By buying them on the internet.", "By paying for a special home internet connection."], ans: 1 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To complain about the teenagers making noise in the library.", "To explain the best way to format a school report.", "To share a librarian's perspective on how her job has changed.", "To argue that librarians should earn more money."], ans: 2 },
          { q: "7. (Section C) How does Mrs. Carter spend a lot of her time today?", opts: ["Helping people use computers and digital technology.", "Organizing old paper books on the shelves.", "Reading stories to young children.", "Telling visitors to be quiet in the reading rooms."], ans: 0 },
          { q: "8. (Section C) According to Mrs. Carter, what has NOT changed about the library?", opts: ["The type of books people read.", "The number of computers in the building.", "The noise level in the reading areas.", "The main mission of helping people find information."], ans: 3 },
          { q: "9. (Cross-Text) How does Mrs. Carter's interview in Section C support the main idea of Section B?", opts: ["Her daily work is a real example of the library's evolving role described in Section B.", "It shows that older visitors refuse to use any of the new computers.", "It proves that paper books are no longer available at the library.", "It explains why the library had to close for six months to renovate."], ans: 0 },
          { q: "10. (Cross-Text) What new feature from Section A allows the grandmother in Section C to make her video-call?", opts: ["The traditional paper books.", "The free high-speed Wi-Fi.", "The free coffee and cake.", "The resume writing class."], ans: 1 },
        ],
      },
    ],
  },
  18: {
    title: "MET READING PRACTICE - B1 TEST 8",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Mystery of the Ghost Ship",
        level: "B1 — history / mystery story",
        text: [
          "In December 1872, an American ship called the Mary Celeste was discovered floating alone in the middle of the Atlantic Ocean. When a British ship approached it, the sailors realized something was terribly wrong. They climbed aboard the Mary Celeste and found that it was completely empty. The captain, his wife, his young daughter, and the crew of seven sailors had vanished without a trace.",
          "The condition of the ship made the mystery even stranger. The ship had not sunk, and it was in good condition to sail. There was plenty of food and water on board, enough to last for six months. The cargo, which consisted of 1,700 barrels of industrial alcohol, was almost completely untouched. Furthermore, the personal belongings of the crew, including their money and clothes, were still in their rooms.",
          "However, the ship's single lifeboat was missing. A rope was found hanging into the water, suggesting that the crew had tied the lifeboat to the ship and climbed inside. But why would experienced sailors abandon a perfectly good ship in the middle of the ocean?",
          "For over a century, people have suggested many theories. Some believe a giant sea monster attacked them. Others think there was a small explosion from the alcohol, which terrified the captain and made him order the crew into the lifeboat. Unfortunately, the people on the Mary Celeste were never seen again, and their true fate remains one of history's greatest unsolved mysteries.",
        ],
        questions: [
          { q: "1. What is the main purpose of the passage?", opts: ["To explain how to safely sail a ship across the Atlantic Ocean.", "To describe the historical mystery of a ship found without its crew.", "To argue that sea monsters exist in the deep ocean.", "To warn sailors about the dangers of carrying industrial alcohol."], ans: 1 },
          { q: "2. According to the passage, what did the sailors find when they boarded the Mary Celeste?", opts: ["A completely destroyed ship with no food or water.", "The captain sleeping inside his private room.", "A ship in good condition with nobody on board.", "A broken lifeboat floating near the ship."], ans: 2 },
          { q: "3. In paragraph 1, the word vanished most nearly means:", opts: ["yelled loudly", "disappeared", "survived", "worked hard"], ans: 1 },
          { q: "4. Why did people think the crew left in the lifeboat?", opts: ["The lifeboat was missing and a rope was hanging into the water.", "There was a message written on the wall explaining their escape.", "The British sailors saw them rowing the lifeboat away.", "The crew took all their money and clothes with them."], ans: 0 },
          { q: "5. What can be inferred about the theory of the small alcohol explosion?", opts: ["It completely burned the ship to the ground.", "It scared the crew enough to make them leave a safe ship.", "It was proven to be true by modern scientists.", "It killed the crew instantly before they could escape."], ans: 1 },
        ],
      },
      {
        title: "Passage 2: Indoor Climbing",
        level: "B1 — gym announcement / article / interview set",
        sections: [
          {
            label: "Section A: Gym Announcement — Summit Indoor Climbing",
            paragraphs: [
              "Looking for a new way to exercise? \"Summit Indoor Climbing\" is officially opening its doors this Saturday! We are the city's first gym dedicated entirely to bouldering—a type of rock climbing that does not use ropes. Our walls are 15 feet high, and the floor is covered in thick, soft mats to keep you safe. Climbing is a great full-body workout for people of all ages. We have beginner walls for new climbers and difficult routes for experts. Come on Saturday for a 50% discount on your first day pass. Climbing shoes are available to rent at the front desk.",
            ],
          },
          {
            label: "Section B: More Than Just a Workout — Fitness Today Magazine",
            paragraphs: [
              "Indoor rock climbing is quickly becoming one of the most popular sports in the world. Many people are tired of running on treadmills or lifting heavy weights in traditional gyms, so they are turning to climbing walls for exercise. Physically, climbing is fantastic. It builds strong muscles in the arms, back, and legs.",
              "But experts say the real benefit of bouldering is mental. When a climber looks at a wall, they cannot just climb straight up. The colored rocks are arranged in specific paths called \"problems.\" The climber must use their brain to figure out the best way to move their hands and feet to reach the top. Because of this, climbing feels like a physical puzzle. It requires intense focus. When a person is trying to solve a climbing problem, they forget about their stress at work or school. This combination of physical effort and mental focus leaves people feeling both exhausted and incredibly happy.",
            ],
          },
          {
            label: "Section C: Interview — Overcoming the Fear",
            paragraphs: [
              "David Harris is a 35-year-old accountant. He started climbing at \"Summit Indoor Climbing\" two months ago. I asked David why he chose such an extreme hobby. \"Honestly, I have always been terrified of heights,\" David admitted. \"Even standing on a chair made me nervous. I decided I wanted to conquer that fear, so I came to the gym. On my first day, I only climbed three feet up the wall before I jumped back down to the mats.\"",
              "David explained that the supportive atmosphere helped him. \"Nobody laughed at me. The other climbers cheered for me and showed me where to put my feet. Last week, I finally reached the top of a 15-foot wall. When I looked down, I wasn't scared; I was just proud of myself. Climbing didn't just make me physically stronger; it gave me the confidence to face my fears.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the main purpose of the announcement?", opts: ["To compare bouldering with traditional rope climbing in the mountains.", "To advertise the opening of a new gym for indoor rock climbing.", "To explain the medical risks of exercising without a personal trainer.", "To list the requirements for becoming a professional climbing instructor."], ans: 1 },
          { q: "2. (Section A) According to Section A, what is \"bouldering\"?", opts: ["A type of climbing that requires long ropes.", "A type of climbing that does not use ropes.", "A special shoe used for hiking in the mountains.", "A discount given to experts on Saturdays."], ans: 1 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Running on a treadmill is the worst form of exercise.", "Indoor climbing offers excellent physical and mental benefits.", "Indoor climbing is only for people with very strong arms.", "Colored rocks are very expensive for gyms to buy."], ans: 1 },
          { q: "4. (Section B) In paragraph 2, the word figure out most nearly means:", opts: ["quickly run away", "buy something online", "solve or understand", "paint a picture"], ans: 2 },
          { q: "5. (Section B) According to Section B, why does climbing feel like a \"physical puzzle\"?", opts: ["Because climbers must figure out the specific path to the top.", "Because the rocks are shaped like numbers and letters.", "Because gyms force climbers to take a math test before climbing.", "Because people often get lost inside the large gyms."], ans: 0 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain how to become an accountant.", "To criticize the loud and annoying climbers at the gym.", "To share a personal story about gaining confidence through climbing.", "To argue that climbing is too dangerous for people who are scared of heights."], ans: 2 },
          { q: "7. (Section C) Why did David jump down on his first day?", opts: ["His climbing shoes were too small.", "He was terrified of heights and got nervous.", "The gym was closing for the night.", "Another climber pushed him off the wall."], ans: 1 },
          { q: "8. (Section C) According to David, how did the other climbers react to him?", opts: ["They ignored him completely.", "They laughed at him for being scared.", "They were supportive and cheered for him.", "They told him to leave the gym immediately."], ans: 2 },
          { q: "9. (Cross-Text) How does David's experience in Section C connect to the information in Section B?", opts: ["David shows that climbing builds arm strength but has no effect on stress.", "David's growing confidence illustrates the mental benefits of climbing described in Section B.", "David proves that beginners should avoid climbing until they lose their fear of heights.", "David explains why traditional gyms are more effective than climbing gyms."], ans: 1 },
          { q: "10. (Cross-Text) Based on the three sections, what caught David when he jumped off the wall on his first day?", opts: ["The thick, soft mats mentioned in Section A.", "The long climbing ropes mentioned in Section A.", "The other climbers who were cheering for him.", "The running treadmills mentioned in Section B."], ans: 0 },
        ],
      },
    ],
  },
  19: {
    title: "MET READING PRACTICE - B1 TEST 9",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Lines That Changed Shopping",
        level: "B1 — history / invention story",
        text: [
          "If you pick up a box of cereal, a book, or a bottle of water in a store, you will see a small white square with black lines and numbers printed on it. This is called a barcode. Today, barcodes are scanned billions of times a day at supermarket checkouts, but their invention was actually inspired by a trip to the beach.",
          "In 1948, a graduate student named Norman Woodland was trying to find a way to automatically read product information at the grocery store. At the time, cashiers had to type the price of every single item by hand, which took a long time and caused many mistakes. Woodland was relaxing on the beach in Miami, thinking about Morse code—a system of dots and dashes used for communication. He dragged his fingers through the sand, pulling the dots and dashes downwards to create thick and thin lines. Suddenly, he had the idea for the barcode.",
          "Woodland and his friend Bernard Silver spent years developing the technology. However, computers and lasers in the 1950s were too large and expensive to read the codes easily. It took more than 20 years for technology to catch up with their brilliant idea. Finally, in 1974, a pack of chewing gum became the very first item to be officially scanned with a barcode in a supermarket in Ohio. This simple invention completely revolutionized global shopping, making checkouts fast, accurate, and highly efficient.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Chewing gum was the most popular item in supermarkets in 1974.", "Cashiers in the 1940s made too many mistakes because they were lazy.", "A simple idea on a beach led to an invention that changed shopping forever.", "Morse code is still the best way to communicate in modern supermarkets."], ans: 2 },
          { q: "2. According to the passage, how did cashiers ring up items before barcodes?", opts: ["They took pictures of the items with large cameras.", "They had to manually type the price of every single item.", "They used thick and thin lines drawn on the boxes.", "They asked the customers to tell them the total price."], ans: 1 },
          { q: "3. In paragraph 3, the word revolutionized most nearly means:", opts: ["completely changed", "broke down", "slowly ignored", "fought against"], ans: 0 },
          { q: "4. Why did it take more than 20 years for the barcode to be used in stores?", opts: ["The supermarkets did not want to sell chewing gum.", "The technology needed to read the codes was too expensive and large.", "Norman Woodland lost his original drawing in the sand.", "People preferred waiting in long lines at the store."], ans: 1 },
          { q: "5. What can be inferred about Norman Woodland's inspiration?", opts: ["He stole the idea from another student at his university.", "He invented the barcode while eating cereal in the kitchen.", "He used an existing system of communication (Morse code) to create something new.", "He was working as a cashier when he had the idea."], ans: 2 },
        ],
      },
      {
        title: "Passage 2: Shelter Dog Walkers Needed",
        level: "B1 — shelter request / article / interview set",
        sections: [
          {
            label: "Section A: Shelter Request — Volunteer Dog Walkers Needed!",
            paragraphs: [
              "The Sunny Paws Animal Shelter currently has over 50 dogs waiting to find their forever homes. However, we do not have enough staff to give every dog the daily exercise they need. We are urgently looking for volunteer dog walkers! Volunteers must be at least 16 years old and attend a short training session this Thursday at 5:00 PM. We need people who can commit to walking dogs for just two hours a week. Getting the dogs out of their cages helps them stay healthy and happy. If you love animals and want to help your community, please sign up at our front desk today.",
            ],
          },
          {
            label: "Section B: The Importance of a Walk — Animal Care Magazine",
            paragraphs: [
              "When a dog lives in an animal shelter, life can be very stressful. Shelters are often loud, and the dogs spend most of their day inside small cages. While the shelter staff provides excellent food and medical care, dogs need more than just survival basics; they need physical exercise and mental stimulation. Taking a shelter dog for a walk provides incredible benefits.",
              "Physically, the exercise helps the dogs maintain a healthy weight and burns off extra energy. Without this exercise, dogs can become frustrated and start chewing on their cages or barking constantly. More importantly, walking provides socialization. When volunteers walk the dogs, the animals learn how to walk nicely on a leash and how to interact politely with different humans. This makes the dogs much more attractive to families who visit the shelter looking to adopt a pet. Simply put, a well-behaved, happy dog is adopted much faster than a stressed one.",
            ],
          },
          {
            label: "Section C: Interview — A Teenager's Best Friend",
            paragraphs: [
              "Chloe is a 17-year-old high school student who spends her Saturday mornings volunteering at Sunny Paws Animal Shelter. I met Chloe while she was walking a large, energetic dog named Buster. \"I started volunteering because I need community service hours for my college application,\" Chloe admitted. \"But after the first week, I fell in love with it. Some of these dogs are so scared when they first arrive. Taking them outside to smell the grass and feel the sun changes their whole personality.\"",
              "Chloe explained that the volunteer work also benefits her. \"High school is really stressful right now with exams. But when I am walking Buster, I forget about my tests. The dogs are just so happy to be outside with you. I always leave the shelter feeling calm. Even when I finish my required hours for college, I am going to keep coming back.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To recruit volunteers to help exercise the dogs at the shelter.", "To explain the medical procedures used at the animal shelter.", "To compare the adoption fees for different breeds of dogs.", "To announce that the shelter will stop accepting new dogs."], ans: 0 },
          { q: "2. (Section A) According to Section A, what must volunteers do before they can walk the dogs?", opts: ["Bring their own food for the animals.", "Pay a fee of $50 at the front desk.", "Adopt at least one dog from the shelter.", "Attend a short training session on Thursday."], ans: 3 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Animal shelters do not give dogs enough food or water.", "Volunteers should take the dogs home instead of walking them.", "Walking shelter dogs provides essential physical and behavioral benefits.", "Dogs prefer to stay inside their cages where it is quiet."], ans: 2 },
          { q: "4. (Section B) In paragraph 2, the word frustrated most nearly means:", opts: ["annoyed and stressed", "happy and relaxed", "deeply asleep", "highly intelligent"], ans: 0 },
          { q: "5. (Section B) According to Section B, how does socialization help the dogs?", opts: ["It teaches them how to bark loudly at strangers.", "It teaches them to chew on their cages instead of furniture.", "It teaches them to behave well, making it easier for them to be adopted.", "It teaches them how to find their way back to the shelter if they get lost."], ans: 2 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a teenager's positive experience volunteering at the shelter.", "To complain about the stressful exams in high school.", "To argue that teenagers are not responsible enough to walk dogs.", "To explain the medical needs of a dog named Buster."], ans: 0 },
          { q: "7. (Section C) Why did Chloe originally start volunteering at the shelter?", opts: ["She wanted to adopt a large dog named Buster.", "She needed community service hours for her college application.", "Her parents forced her to get a job on the weekends.", "She wanted to become a professional animal doctor."], ans: 1 },
          { q: "8. (Section C) According to Chloe, how does walking the dogs help her personally?", opts: ["It allows her to skip her high school exams.", "It helps her relieve stress and feel calm.", "It pays her enough money to buy a new car.", "It gives her a quiet place to study for her tests."], ans: 1 },
          { q: "9. (Cross-Text) How does Chloe's interview in Section C relate to the ideas in Section B?", opts: ["Chloe shows that only college students are allowed to volunteer at shelters.", "Chloe proves that dogs prefer staying in their cages rather than going outside.", "Chloe's calmer mood after walking Buster reflects the personal benefits described in Section B.", "Chloe explains the specific diet that shelter dogs are given each day."], ans: 2 },
          { q: "10. (Cross-Text) Based on the three sections, what requirement from Section A did Chloe meet to become a volunteer?", opts: ["She is at least 16 years old.", "She adopted a dog from the shelter.", "She brought her own dog to the training session.", "She works at the shelter full-time."], ans: 0 },
        ],
      },
    ],
  },
  20: {
    title: "MET READING PRACTICE - B1 TEST 10",
    level: "B1",
    timeLimitSeconds: 2700,
    parts: [
      {
        title: "Passage 1: The Tomato Timer Strategy",
        level: "B1 — self-help / productivity story",
        text: [
          "Do you ever sit down to study or work, but find yourself checking your phone or watching videos instead? Staying focused is a major challenge in the modern world. In the late 1980s, a university student named Francesco Cirillo was struggling to study for his exams. He felt easily distracted and overwhelmed by the amount of work he had to do. To fix his problem, he invented a time-management system that is now used by millions of people: The Pomodoro Technique.",
          "The word \"pomodoro\" means tomato in Italian. Cirillo named his system after the small, tomato-shaped kitchen timer he used to track his work. The technique is incredibly simple. You set a timer for 25 minutes and work on a single task with zero distractions. You cannot check your email or look at your phone. When the timer rings, you take a short, 5-minute break to rest your brain.",
          "This 30-minute cycle is called one \"Pomodoro.\" After completing four Pomodoros, you take a longer break of 15 to 30 minutes. The psychology behind the technique is highly effective. Looking at three hours of studying can feel impossible, making you want to procrastinate. However, anyone can focus for just 25 minutes. By breaking a massive project into small, manageable pieces, the Pomodoro Technique reduces anxiety and trains the brain to ignore distractions.",
        ],
        questions: [
          { q: "1. What is the main idea of the passage?", opts: ["Tomatoes are the best food to eat when studying for an exam.", "A student invented a simple, time-based strategy to improve focus and productivity.", "University exams in the 1980s were much harder than they are today.", "Cell phones have completely destroyed the human ability to learn."], ans: 1 },
          { q: "2. According to the passage, what exactly is one \"Pomodoro\"?", opts: ["A 5-minute period of intense studying followed by a 25-minute break.", "A 3-hour study session with no breaks allowed.", "A 25-minute period of focused work followed by a 5-minute break.", "A small tomato eaten before taking a difficult university exam."], ans: 2 },
          { q: "3. In paragraph 3, the word procrastinate most nearly means:", opts: ["finish quickly", "delay or put off doing something", "complain loudly", "study efficiently"], ans: 1 },
          { q: "4. How does the Pomodoro Technique help reduce anxiety?", opts: ["It breaks a massive project down into small, manageable pieces.", "It allows students to check their phones every five minutes.", "It requires students to study with their friends in groups.", "It completely eliminates the need to take exams."], ans: 0 },
          { q: "5. What can be inferred about Francesco Cirillo before he invented the technique?", opts: ["He was already a famous psychologist working at a university.", "He was completely failing all of his classes.", "He was struggling with his attention and avoiding his work.", "He was an expert at cooking Italian food."], ans: 2 },
        ],
      },
      {
        title: "Passage 2: The Tiny House Expo",
        level: "B1 — festival announcement / article / interview set",
        sections: [
          {
            label: "Section A: Festival Announcement — The Tiny House Expo",
            paragraphs: [
              "Have you ever dreamed of living a simpler life? Come to the County Fairgrounds this weekend for the 3rd Annual \"Tiny House Expo.\" Explore over 30 fully built tiny homes, all measuring under 400 square feet. Walk inside to see how clever design allows for a kitchen, bathroom, and bed in such a small space. Builders will be available to answer your questions about construction, plumbing, and legal parking rules. Tickets are $10 at the gate. Food trucks and live music will be available all afternoon.",
            ],
          },
          {
            label: "Section B: The Tiny House Movement — Modern Living Magazine",
            paragraphs: [
              "In recent years, a growing number of people are rejecting the idea that \"bigger is better.\" They are joining the Tiny House Movement, choosing to live in homes that are often the size of a standard parking space. But why would someone voluntarily live in such a cramped environment?",
              "For most, the main reason is financial freedom. Traditional houses are very expensive, requiring large mortgages that take 30 years to pay off. Tiny houses cost a fraction of the price, allowing owners to live without heavy debt. Because the space is so small, utility bills for electricity and heating are incredibly low. Additionally, tiny living forces people to declutter. You cannot buy unnecessary clothes, gadgets, or furniture because there is simply no room for them. Proponents of the movement argue that owning fewer things leads to a more peaceful, stress-free life, where experiences matter more than physical possessions.",
            ],
          },
          {
            label: "Section C: Interview — Living Large in a Small Space",
            paragraphs: [
              "Mark and Lisa are a married couple who sold their large suburban home two years ago to build a 250-square-foot tiny house on wheels. I visited them to see what tiny living is really like. \"The first month was really difficult,\" Lisa admitted. \"We bumped into each other constantly, and I missed having a large bathtub. We had to learn how to communicate better and give each other space by stepping outside.\"",
              "Despite the initial challenges, the couple loves their new lifestyle. \"We are debt-free,\" Mark explained. \"Because our house is on wheels, we can travel the country. If we get tired of the mountains, we just attach the house to our truck and drive to the beach.\" Lisa added, \"When you have a big house, you spend all weekend cleaning it. Now, it takes me 15 minutes to clean the entire house. It gives us so much free time to actually go outside and enjoy our lives.\"",
            ],
          },
        ],
        questions: [
          { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To explain the legal process required to build a traditional house.", "To invite the public to an event showcasing very small, fully built homes.", "To compare the price of tiny houses with the price of apartments.", "To warn visitors that parking a tiny house in the city is illegal."], ans: 1 },
          { q: "2. (Section A) According to Section A, what is the maximum size of the homes at the Expo?", opts: ["Under 10 square feet.", "Over 1,000 square feet.", "Under 400 square feet.", "Exactly 10 square feet."], ans: 2 },
          { q: "3. (Section B) What is the main idea of Section B?", opts: ["Traditional large houses are the only way to be happy.", "People are choosing to live in tiny houses for financial and psychological benefits.", "Electricity bills are getting too expensive for modern families to pay.", "People should throw away all their clothes and furniture immediately."], ans: 1 },
          { q: "4. (Section B) In paragraph 2, the word fraction most nearly means:", opts: ["a small part or amount", "a completely broken piece", "a mathematical test", "an expensive error"], ans: 0 },
          { q: "5. (Section B) According to Section B, how does a tiny house change a person's shopping habits?", opts: ["They buy more furniture to fill up the empty spaces.", "They stop shopping completely because stores are too far away.", "They buy fewer unnecessary things because there is no room to put them.", "They are forced to buy expensive, custom-made clothes."], ans: 2 },
          { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a real couple's experiences, both good and bad, of living in a tiny house.", "To explain the legal process of attaching a house to a truck.", "To argue that married couples should never live in small spaces.", "To complain about the difficulty of cleaning large suburban homes."], ans: 0 },
          { q: "7. (Section C) What was one of the challenges Lisa faced during her first month in the tiny house?", opts: ["She could not figure out how to drive the truck.", "She constantly bumped into Mark due to the small space.", "She had to pay a very large mortgage to the bank.", "She spent all weekend cleaning the house."], ans: 1 },
          { q: "8. (Section C) According to Mark, what is a major advantage of having a house on wheels?", opts: ["They can avoid paying for electricity.", "They can travel to different locations easily.", "They can hide from their annoying neighbors.", "They can drive the house directly into the supermarket."], ans: 1 },
          { q: "9. (Cross-Text) How does the interview in Section C support the points made in Section B?", opts: ["It shows that couples always disagree about giving up a traditional home.", "It proves that tiny houses are too small for more than one person to live in comfortably.", "It explains the specific materials used to build a house on wheels.", "Mark and Lisa's debt-free lifestyle is a real-life example of the financial freedom described in Section B."], ans: 3 },
          { q: "10. (Cross-Text) Based on the three sections, if Mark and Lisa went to the event in Section A, what could they do?", opts: ["They could answer people's questions about living in a space under 400 square feet.", "They could buy a massive 1,000-square-foot house.", "They could complain to the builders about their large mortgage.", "They could learn how to play live music."], ans: 0 },
        ],
      },
    ],
  },
};

export default readingContent;
