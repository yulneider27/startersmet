// Content bank for the Speaking module (MET Starters).
// Each test = 1 image-description task + 2 free-response prompts, 60s each.
// Images are still hosted on the original GHL CDN (filesafe.space) from the
// landing pages this was migrated from — swap these URLs once assets move
// to permanent storage (see master doc §11, "Audios / Imágenes: definir hosting").

const speakingContent = {
  1: {
    theme: "Beach & swimming pool",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf478f7fc91d351098ae.png" },
      { type: "text", content: "2. Tell me about the last time you went to a beach or swimming pool." },
      { type: "text", content: "3. Do you prefer going to the beach or going to a swimming pool?" },
    ],
  },
  2: {
    theme: "Cooking & cleaning",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf47f7d455340c704db5.png" },
      { type: "text", content: "2. Tell me about the last time you cooked a meal or cleaned your home." },
      { type: "text", content: "3. Do you prefer cooking or cleaning?" },
    ],
  },
  3: {
    theme: "Walking & public transportation",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4782125b9874c8e12b.png" },
      { type: "text", content: "2. Tell me about the last time you walked around your city or neighborhood." },
      { type: "text", content: "3. Do you prefer walking or taking public transportation?" },
    ],
  },
  4: {
    theme: "Concerts & live music",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4760b8c350d3e07b75.png" },
      { type: "text", content: "2. Tell me about the last time you went to a concert or listened to live music." },
      { type: "text", content: "3. Do you prefer listening to live music or recorded music?" },
    ],
  },
  5: {
    theme: "Playground & children",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf47c56db4013f68e23d.png" },
      { type: "text", content: "2. Tell me about the last time you went to a playground or spent time with children." },
      { type: "text", content: "3. Do you prefer playing outside or playing indoors?" },
    ],
  },
  6: {
    theme: "Air travel",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf47138c806d2dd2f32c.png" },
      { type: "text", content: "2. Tell me about the last time you traveled by plane or visited an airport." },
      { type: "text", content: "3. Do you prefer traveling by plane or traveling by car?" },
    ],
  },
  7: {
    theme: "Market & food shopping",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf478f7fc91d351098af.png" },
      { type: "text", content: "2. Tell me about the last time you bought fruit or food at a market." },
      { type: "text", content: "3. Do you prefer buying food at a supermarket or at a street market?" },
    ],
  },
  8: {
    theme: "Shared workspace",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4782125b9874c8e134.png" },
      { type: "text", content: "2. Tell me about the last time you worked or studied in a shared space." },
      { type: "text", content: "3. Do you prefer working alone or working with other people around you?" },
    ],
  },
  9: {
    theme: "Lunch at school/work",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4760b8c350d3e07b7a.png" },
      { type: "text", content: "2. Tell me about the last time you ate lunch at school, work, or another public place." },
      { type: "text", content: "3. Do you prefer bringing food from home or buying food outside?" },
    ],
  },
  10: {
    theme: "Hotels & travel",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4782125b9874c8e132.png" },
      { type: "text", content: "2. Tell me about the last time you stayed at a hotel or visited one." },
      { type: "text", content: "3. Do you prefer staying at a hotel or staying with family or friends when you travel?" },
    ],
  },
  11: {
    theme: "TV & family time",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4760b8c350d3e07b7c.png" },
      { type: "text", content: "2. Tell me about the last time you watched TV or spent time with your family at home." },
      { type: "text", content: "3. Do you prefer watching TV with other people or watching TV alone?" },
    ],
  },
  12: {
    theme: "Weddings & celebrations",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4782125b9874c8e13b.png" },
      { type: "text", content: "2. Tell me about the last time you went to a wedding or a special celebration." },
      { type: "text", content: "3. Do you prefer big celebrations or small celebrations?" },
    ],
  },
  13: {
    theme: "Parks",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4921edbf4eefd0c962.png" },
      { type: "text", content: "2. Tell me about the last time you went to a park." },
      { type: "text", content: "3. Do you prefer relaxing at a park or exercising at a park?" },
    ],
  },
  14: {
    theme: "Outdoors at night",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4706993a27a319fc52.png" },
      { type: "text", content: "2. Tell me about the last time you spent time outside at night." },
      { type: "text", content: "3. Do you prefer spending time outdoors during the day or at night?" },
    ],
  },
  15: {
    theme: "Shopping (mall vs online)",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf47fa8afa3be0bbffa2.png" },
      { type: "text", content: "2. Tell me about the last time you went shopping at a mall or a store." },
      { type: "text", content: "3. Do you prefer shopping at a mall or shopping online?" },
    ],
  },
  16: {
    theme: "Presentations",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04cf4782125b9874c8e13a.png" },
      { type: "text", content: "2. Tell me about the last time you gave a presentation or spoke in front of other people." },
      { type: "text", content: "3. Do you prefer giving a presentation alone or with a team?" },
    ],
  },
  17: {
    theme: "Public transportation (subway/bus)",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6995d3a3dde40bd241e1ea90.jpg" },
      { type: "text", content: "2. Tell me about the last time you used public transportation." },
      { type: "text", content: "3. Do you prefer taking the subway or taking the bus?" },
    ],
  },
  18: {
    theme: "Movies",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04d110c56db4013f68f9d0.png" },
      { type: "text", content: "2. Tell me about the last time you went to the movies." },
      { type: "text", content: "3. Do you prefer watching movies at home or at a movie theater?" },
    ],
  },
  19: {
    theme: "Parks & biking",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04d110601d54df8246b3c2.png" },
      { type: "text", content: "2. Tell me about the last time you went to a park or spent time outdoors." },
      { type: "text", content: "3. Do you prefer riding a bike or walking in a park?" },
    ],
  },
  20: {
    theme: "Creative classes",
    questions: [
      { type: "image", prompt: "1. Look at the picture and describe what you see.", content: "https://assets.cdn.filesafe.space/qd5L6lyiuTgdwPw9ZDK2/media/6a04d12b06993a27a31a6941.png" },
      { type: "text", content: "2. Tell me about the last time you took a class or learned something creative." },
      { type: "text", content: "3. Do you prefer painting or taking pictures?" },
    ],
  },
};

export default speakingContent;
