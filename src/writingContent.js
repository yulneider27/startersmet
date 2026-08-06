// Content bank for the Writing module (MET Starters).
// Each test = 3 short-answer prompts + 1 extended (opinion) prompt.

const writingContent = {
  1: {
    tasks: [
      { type: "short", prompt: "What time do you usually wake up?" },
      { type: "short", prompt: "What do you usually do in the morning?" },
      { type: "short", prompt: "Tell us about a day when you were very busy." },
      { type: "extended", prompt: "Some people like to wake up early because they can do many things in the morning. Other people prefer to wake up late because they feel more rested. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  2: {
    tasks: [
      { type: "short", prompt: "What is your favorite food?" },
      { type: "short", prompt: "Do you prefer eating at home or eating in a restaurant? Why?" },
      { type: "short", prompt: "Tell us about a meal you had with your family or friends." },
      { type: "extended", prompt: "Some people think it is better to cook at home because it costs less money. Other people think it is better to eat in restaurants because it saves time. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  3: {
    tasks: [
      { type: "short", prompt: "What kind of weather do you like?" },
      { type: "short", prompt: "What do you usually do when it rains?" },
      { type: "short", prompt: "Tell us about a day when the weather changed your plans." },
      { type: "extended", prompt: "Some people like hot weather because they can go outside and enjoy the sun. Other people prefer cold weather because they feel more comfortable. What kind of weather do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  4: {
    tasks: [
      { type: "short", prompt: "What kind of music do you like?" },
      { type: "short", prompt: "When do you usually listen to music?" },
      { type: "short", prompt: "Tell us about a song or singer you enjoyed recently." },
      { type: "extended", prompt: "Some people like listening to music while they study or work. Other people think music makes it hard to concentrate. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  5: {
    tasks: [
      { type: "short", prompt: "Who do you spend the most time with in your family?" },
      { type: "short", prompt: "What activities do you like doing with your family?" },
      { type: "short", prompt: "Tell us about a special day you spent with your family." },
      { type: "extended", prompt: "Some people think families should eat dinner together every day. Other people think this is difficult because everyone has different schedules. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  6: {
    tasks: [
      { type: "short", prompt: "What kind of movies do you like?" },
      { type: "short", prompt: "Do you prefer watching movies at home or at the movie theater? Why?" },
      { type: "short", prompt: "Tell us about a movie you watched recently." },
      { type: "extended", prompt: "Some people prefer watching movies at home because it is cheaper and more comfortable. Other people prefer going to the movie theater because the experience is better. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  7: {
    tasks: [
      { type: "short", prompt: "Do you like animals? Why or why not?" },
      { type: "short", prompt: "What animal would you like to have as a pet?" },
      { type: "short", prompt: "Tell us about a pet you had or an animal you know." },
      { type: "extended", prompt: "Some people think having a pet is good because pets give people company. Other people think pets are difficult because they need time and money. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  8: {
    tasks: [
      { type: "short", prompt: "What kind of clothes do you like to wear?" },
      { type: "short", prompt: "Where do you usually buy your clothes?" },
      { type: "short", prompt: "Tell us about something you wore for a special day." },
      { type: "extended", prompt: "Some people like buying expensive clothes because they think the quality is better. Other people prefer buying cheaper clothes because they can save money. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  9: {
    tasks: [
      { type: "short", prompt: "What electronic device do you use the most?" },
      { type: "short", prompt: "What do you usually use your phone for?" },
      { type: "short", prompt: "Tell us about a time when technology helped you." },
      { type: "extended", prompt: "Some people think phones make life easier because people can communicate quickly. Other people think people use their phones too much. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  10: {
    tasks: [
      { type: "short", prompt: "How do you usually get to work or school?" },
      { type: "short", prompt: "What type of transportation do you like best? Why?" },
      { type: "short", prompt: "Tell us about a time when you were late because of transportation." },
      { type: "extended", prompt: "Some people prefer using public transportation because it costs less money. Other people prefer driving because it is faster and more comfortable. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  11: {
    tasks: [
      { type: "short", prompt: "What do you usually do on weekends?" },
      { type: "short", prompt: "Do you prefer quiet weekends or busy weekends? Why?" },
      { type: "short", prompt: "Tell us about a weekend you enjoyed." },
      { type: "extended", prompt: "Some people like to rest on weekends because they are tired from work or school. Other people like to go out and do many activities. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  12: {
    tasks: [
      { type: "short", prompt: "What sport do you like to watch or play?" },
      { type: "short", prompt: "Where can people play sports in your city?" },
      { type: "short", prompt: "Tell us about a time when you played or watched a sport." },
      { type: "extended", prompt: "Some people think children should play sports because sports help them stay healthy. Other people think children should spend more time studying. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  13: {
    tasks: [
      { type: "short", prompt: "How do you usually celebrate your birthday?" },
      { type: "short", prompt: "What kind of birthday gift do you like to receive?" },
      { type: "short", prompt: "Tell us about a birthday celebration you remember." },
      { type: "extended", prompt: "Some people like big birthday parties with many guests. Other people prefer small celebrations with family or close friends. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  14: {
    tasks: [
      { type: "short", prompt: "Do you like reading books? Why or why not?" },
      { type: "short", prompt: "What kind of books or stories do you like?" },
      { type: "short", prompt: "Tell us about something interesting you read recently." },
      { type: "extended", prompt: "Some people think reading books is better than watching videos because books help people learn more. Other people prefer videos because they are easier and faster. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  15: {
    tasks: [
      { type: "short", prompt: "What is your favorite room in your home?" },
      { type: "short", prompt: "What do you usually do in that room?" },
      { type: "short", prompt: "Tell us about something you changed in your home." },
      { type: "extended", prompt: "Some people prefer living in a house because there is more space. Other people prefer living in an apartment because it is easier to clean and take care of. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  16: {
    tasks: [
      { type: "short", prompt: "What kind of job would you like to have?" },
      { type: "short", prompt: "What is important in a good job?" },
      { type: "short", prompt: "Tell us about a person who works hard." },
      { type: "extended", prompt: "Some people prefer a job with more money. Other people prefer a job with more free time. What do you think is more important? Give reasons and examples to support your answer." },
    ],
  },
  17: {
    tasks: [
      { type: "short", prompt: "What subject did you like in school?" },
      { type: "short", prompt: "What makes a teacher a good teacher?" },
      { type: "short", prompt: "Tell us about a class you enjoyed." },
      { type: "extended", prompt: "Some students prefer studying alone because they can concentrate better. Other students prefer studying with classmates because they can help each other. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  18: {
    tasks: [
      { type: "short", prompt: "What place would you like to visit?" },
      { type: "short", prompt: "Do you prefer traveling by car, bus, or plane? Why?" },
      { type: "short", prompt: "Tell us about a trip you enjoyed." },
      { type: "extended", prompt: "Some people like traveling to big cities because there are many things to do. Other people prefer traveling to quiet places because they can rest. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
  19: {
    tasks: [
      { type: "short", prompt: "What do you usually spend money on?" },
      { type: "short", prompt: "Do you prefer saving money or spending money? Why?" },
      { type: "short", prompt: "Tell us about something you bought and liked." },
      { type: "extended", prompt: "Some people think it is better to save money for the future. Other people think it is important to enjoy life and spend money sometimes. What do you think? Give reasons and examples to support your answer." },
    ],
  },
  20: {
    tasks: [
      { type: "short", prompt: "Why are you learning English?" },
      { type: "short", prompt: "What is easy or difficult for you in English?" },
      { type: "short", prompt: "Tell us about a time when you used English." },
      { type: "extended", prompt: "Some students prefer learning English with a teacher because they can ask questions. Other students prefer learning with videos or apps because they can study anytime. What do you prefer? Give reasons and examples to support your answer." },
    ],
  },
};

export default writingContent;
