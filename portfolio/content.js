/*
  All site content lives in this file.

  To add a project, copy one block inside `projects` and change it:
    category — one of the ids in `categories` (the tabs, in the order listed there)
    videos   — one or more videos. Each one has either
                 youtube:   the video ID (https://youtu.be/AbC123xyz → "AbC123xyz")
                 instagram: the full reel link
                 file:      a video file inside assets/video/ (plays everywhere, also in Iran)
                 drive:     a Google Drive file ID (file must be shared "Anyone with the link")
               YouTube is preferred: it looks cleaner on the site.
    vertical — true for 9:16 videos (reels, micro dramas)
    cover    — image in assets/covers/ (best size: 1200×1500, 4:5)
    stat     — optional highlight shown on the card (e.g. view count)
    note     — optional extra context shown under the details
*/

window.SITE = {
  name: "Morteza Dehghani",
  title: "AI Filmmaker",
  tagline: "Micro dramas, commercials and wedding films, made with AI.",

  photo: "assets/img/avatar.jpg", // small round photo in the header

  contact: {
    email: "morteza58382@gmail.com",
    instagram: "mrtz_da", // username only, without @
  },

  categories: [
    { id: "micro-drama", label: "Micro Drama" },
    { id: "commercial", label: "Commercial" },
    { id: "animation", label: "Animation" },
    { id: "wedding", label: "Wedding" },
  ],

  projects: [
    {
      category: "wedding",
      title: "Mia & Kourosh",
      year: 2026,
      vertical: true,
      cover: "assets/covers/wedding-mia-kourosh.jpg",
      stat: "1.7M views",
      videos: [
        { instagram: "https://www.instagram.com/reel/DcRhpV-NnUO/" },
      ],
      summary: "I saw a few videos in this style on my Explore page and made one for an Iranian audience. It went far beyond what I expected: that one video brought in around 10 custom projects. One was played at a real wedding, and the guests' reaction video brought in even more orders. Some couples sent me voice messages in tears to thank me.",
      role: "Creator: idea, AI production and edit",
      did: ["Concept for an Iranian audience", "Generated every shot", "Animated policy-blocked shots locally", "Edit and delivery on tight deadlines"],
      tools: ["Google Flow", "Omni 1.1 Flash", "Nano Banana Pro", "MiniMax H3"],
      note: "These projects come with very tight deadlines (a partner's birthday in three days, a wedding next week) and personal budgets, so I deliberately put speed ahead of maximum quality. Where continuity isn't perfect, that comes from those constraints, not from the limit of what I can do.",
    },
    {
      category: "wedding",
      title: "Isfahan Wedding",
      year: 2026,
      vertical: true,
      cover: "assets/covers/wedding-isfahan.svg",
      videos: [{ instagram: "https://www.instagram.com/reel/DdhSYEkRDl1/" }],
      summary: "A custom film commissioned by a bride and groom for their wedding ceremony in Isfahan, Iran. Their story was turned into a short AI film and played for their guests on the wedding day.",
      role: "Creator: idea, AI production and edit",
      did: ["Story built around the couple", "Generated every shot", "Edit"],
    },
    {
      category: "wedding",
      title: "The Proposal",
      year: 2026,
      vertical: false,
      cover: "assets/covers/proposal.jpg",
      videos: [{ file: "assets/video/proposal.mp4" }],
      summary: "A custom film for a man who wanted to propose to his girlfriend. The two of them meet again and again across different eras, from the ancient world to the present day, until the story arrives at the proposal itself. The film was played on the night of the proposal at a villa, right before he asked the question.",
      role: "Creator: idea, AI production and edit",
      did: ["Story built around the couple", "Characters and worlds for each era", "Generated every shot", "Edit"],
    },
    {
      category: "commercial",
      title: "War Cup Campaign",
      client: "Al Jazeera",
      year: 2026,
      vertical: true,
      cover: "assets/covers/war-cup.jpg",
      videos: [
        { instagram: "https://www.instagram.com/reel/DZfpPH8uj8B/" },
        { instagram: "https://www.instagram.com/reel/DaC_e77EtjT/" },
        { instagram: "https://www.instagram.com/reel/DZenI8EMI5G/" },
      ],
      summary: "A World Cup video campaign produced for Al Jazeera through a partner agency. The name plays on \"World Cup\", and the campaign responds to FIFA president Gianni Infantino awarding the FIFA Peace Prize to Donald Trump. We were a team of four: we pitched around 20 scenarios, 12 were approved, and each of us produced 3 films in one month.",
      role: "Concept team · full production of my 3 films",
      did: ["Concept and scenario development", "AI image and video generation", "Edit", "Sound design", "Color grading"],
      tools: ["GPT Image 2", "Nano Banana Pro", "Kling 3", "Vidu"],
    },
    {
      category: "micro-drama",
      title: "Floor Zero",
      client: "MicroDrama app",
      year: 2026,
      vertical: true,
      cover: "assets/covers/micro-drama-1.svg",
      stat: "In production · 35 episodes",
      videos: [
        { label: "Episode 1", drive: "1XSJGA_0YzphfC30tzEU6HkS-cywoKmaC" },
        { label: "Episode 2", drive: "1jCAtMOZtquDNrK7Z5pIX_L1lWN6AvkmI" },
        { label: "Episode 3 · soon" },
      ],
      summary: "A vertical cyberpunk micro-drama series: 35 main episodes (up to 40 with side episodes), each 1 to 3 minutes long. The heir to a mega-corporation is framed for his father's murder and flees into the undercity of Neopolis, a vertical megacity layered by class. There he falls for Nora, an implant mechanic and street hacker, and is forced to choose between reclaiming his family's empire and saving the person he truly cares about. The upper city is clean, cold blue and white light; the undercity is broken neon in warm reds and purples.",
      role: "Story & concept with the production team · full AI production",
      did: ["Story and concept development", "Built all visual assets", "Generated all video", "Assembled shots on a timeline for the editor"],
      tools: ["GPT Image 2.5", "Seedance 2.5"],
      note: "These 2 episodes are not the final cut: the shots are assembled in order to show the direction and visuals, and the final edit is done by the editor. The series hasn't been released yet; release starts once 7 to 8 episodes are ready, then one new episode a week.",
    },
    {
      category: "micro-drama",
      title: "Game Over",
      year: 2026,
      vertical: true,
      cover: "assets/covers/game-over.jpg",
      stat: "Micro series · in production",
      videos: [
        { label: "Episode 1", file: "assets/video/game-over-ep1.mp4" },
        { label: "Episode 2", file: "assets/video/game-over-ep2.mp4" },
        { label: "More episodes · soon" },
      ],
      summary: "A vertical crime thriller. Hamed agrees to secretly film his friend Arash settling an old score in a car junkyard, but the fight turns deadly: a stranger on a motorcycle kills Arash and leaves Hamed unconscious in the dirt. When he wakes up, the body is gone, and a message lights up his phone: \"The game has begun.\" Photos arrive that make Hamed look like the killer, and when he reaches the police station, the stranger threatens Haniyeh, Arash's sister and the woman Hamed loves. From then on, every move is part of someone else's game.",
      role: "AI Video Creator",
      did: ["Generated all video", "Turned scenes filmed with real actors into AI shots with Genjutsu", "Worked alongside a director, two writers and an AI image artist"],
      tools: ["Seedream 5", "GPT Image 2.5", "Seedance 2.5", "Genjutsu"],
    },
    {
      category: "commercial",
      title: "Promptr Mineral Water: Recreation",
      client: "Personal practice",
      year: 2026,
      vertical: true,
      cover: "assets/covers/promptr.jpg",
      videos: [{ instagram: "https://www.instagram.com/reel/DaTK41cga9v/" }],
      summary: "A personal study: I rebuilt Promptr's mineral water ad entirely with AI, matching its framing, light and pacing as closely as I could. It was made for practice, not for a client, and was never paid. All credit for the idea, direction and sound goes to Promptr; the original audio track is used unchanged.",
      role: "AI recreation",
      did: ["Recreated the full ad with AI", "Matched framing, light and timing to the original"],
      note: "This exercise showed me how much great work depends on sound design and storytelling. Being AI-made doesn't carry a piece on its own; behind this ad are years of experience in ideation and storytelling, and you only truly understand that when you rebuild it shot by shot.",
    },
  ],
};
