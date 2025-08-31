const portfolioData = {
  welcome: {
    greeting: "Hello, I'am Nefu",
    roles: ["Prompt Engineer", "Frontend Developer", "Backend Developer", "API Developer", "NefuSoft Developer"]
  },
  about: {
    photo: "https://nefu.life/M8QieI.png",
    description: "I am a passionate and dedicated developer with a strong foundation in web technologies. My journey in programming started with a curiosity for how things work on the internet, which quickly evolved into a full-fledged passion for building elegant and functional web applications. I thrive in challenging environments and am always eager to learn and adapt to new technologies. My goal is to create seamless user experiences by writing clean, efficient, and maintainable code.",
    details: [
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>', text: "17 Years Old" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-map-pin"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>', text: "Central Java, Indonesia 🇮🇩" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-briefcase"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>', text: "SMK Negeri 01 PABELAN" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>', text: "Male" }
    ]
  },
  skills: {
    frontend: [
      { name: "Next.js", level: "75%" },
      { name: "React.js", level: "80%" },
      { name: "JavaScript (ES6+)", level: "85%" },
      { name: "HTML5", level: "95%" },
      { name: "CSS3 & SASS", level: "90%" }
    ],
    backend: [
      { name: "Node.js", level: "70%" },
      { name: "CodeIgniter", level: "40%" },
      { name: "PHP", level: "60%" },
      { name: "Express.js", level: "65%" },
      { name: "MongoDB", level: "55%" }
    ]
  },
  istri: [
    {
      name: "Elaina",
      image: "https://nefu.life/VB6WiG.jpg",
      series: "Majo no Tabitabi",
      description: "A talented and curious witch who travels the world, documenting her adventures and encounters in a personal journal. She is confident, sometimes arrogant, but generally good-natured."
    },
    {
      name: "Alya",
      image: "https://nefu.life/YzcXdv.jpg",
      series: "Tokidoki Bosotto Russia-go de Dereru Tonari no Alya-san",
      description: "Alisa Mikhailovna Kujou, known as Alya, is a half-Russian, half-Japanese high school student. She is considered the school idol due to her beauty and intelligence, but often shows a softer, vulnerable side."
    },
    {
      name: "Setsuna",
      image: "https://nefu.life/cKA_lT.jpg",
      series: "Redo of Healer",
      description: "Setsuna is a demi-human from the ice wolf tribe. Initially enslaved and distrustful, she becomes a loyal and formidable warrior after being saved, dedicating her life to her master."
    }
  ],
  contact: {
    intro: "I'm always excited to connect with new people. Whether you have a project in mind, a question about my work, or just want to say hi, feel free to reach out. I'll get back to you as soon as I can.",
    channels: [
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-link-2"><path d="M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3"></path><line x1="8" y1="12" x2="16" y2="12"></line></svg>', text: "Profile", handle: "nefu.life/nefu", url: "https://nefu.life/nefu" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-github"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>', text: "GitHub", handle: "alip-jmbd", url: "https://github.com/alip-jmbd" },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-message-circle"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>', text: "WhatsApp", handle: "NefuSoft", url: "https://wa.me/639972976240" }
    ]
  }
};