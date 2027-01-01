const en = {
  lang: 'English',
  app_title: 'Poker BTI',
  app_subtitle: "Poker Behavior Type Indicator",
  app_description:
    "Sixteen Texas Hold'em personalities. Twelve quick questions. Discover the poker player you really are.",
  home_cta_start: 'Take the Test',
  home_footnote: 'About 2 minutes · 12 questions',
  home_gallery_heading: 'Who sits at this table?',
  home_gallery_hint:
    'The first two letters of a type pick its suit: how many hands you play, and whether you bet or call.',

  families: {
    NS: {
      name: 'Sharks',
      style: 'Tight-aggressive',
      summary: 'Few hands, big bets.',
      guide_heading: 'Tight-aggressive players (TAG)',
      guide:
        "A tight-aggressive (TAG) player folds roughly four out of five starting hands and bets or raises with most of the rest. Coaches teach this style first because it keeps you out of marginal spots and still wins the pots where nobody has much. The weakness is that observant opponents learn to fold when a TAG bets.",
    },
    MS: {
      name: 'Firecrackers',
      style: 'Loose-aggressive',
      summary: 'Any hand, big bets.',
      guide_heading: 'Loose-aggressive players (LAG)',
      guide:
        "A loose-aggressive (LAG) player enters a lot of pots and attacks in most of them. LAGs win hands they have no business winning because their opponents miss the flop two times out of three. Played well, it's the hardest style to sit across from. Played badly, it's a maniac with a short stack.",
    },
    MC: {
      name: 'Stations',
      style: 'Loose-passive',
      summary: 'Any hand, and the answer is call.',
      guide_heading: 'Loose-passive players (calling stations)',
      guide:
        "A loose-passive player sees a lot of flops and calls a lot of bets. This is the calling station: hard to bluff, easy to bet for value. Most home games have at least two of them, which is why home games are fun.",
    },
    NC: {
      name: 'Rocks',
      style: 'Tight-passive',
      summary: 'Few hands, small pots.',
      guide_heading: 'Tight-passive players (nits and rocks)',
      guide:
        'A tight-passive player waits for premium cards, then checks and calls with them. At the table they are called nits or rocks. They rarely lose a big pot and rarely win one, because everyone folds the moment they put in a raise.',
    },
  },

  seo_home_title: 'Poker Personality Test: What Type of Player Are You?',
  seo_home_description:
    "Free 12-question poker personality test. Find out which of 16 Texas Hold'em player types you are, from nit to maniac. No sign-up, about 2 minutes.",
  seo_test_title: 'Take the Poker Personality Test: 12 Quick Questions',
  seo_test_description:
    'Fold or see a flop? Bet or check? Answer 12 short questions about how you play and get your poker player type, with strengths and leaks. Free.',
  seo_types_title: '16 Types of Poker Players: TAG, LAG, Nit, Calling Station',
  seo_types_description:
    'A guide to 16 poker player types across the four classic styles: tight-aggressive, loose-aggressive, tight-passive and loose-passive.',
  seo_type_title: (name: string, code: string, style: string) =>
    `${name} (${code}): ${style} poker player type`,
  seo_type_description: (name: string, code: string, style: string) =>
    `${name} (${code}) is a ${style.toLowerCase()} poker player. See the strengths, the leaks, how to improve, and how to play against one.`,

  nav_home: 'Home',
  nav_types: 'Player types',
  nav_breadcrumb_label: 'Breadcrumb',
  nav_learn: 'Learn',
  nav_videos: 'Famous hands',
  nav_news: 'News',
  nav_glossary: 'Glossary',
  nav_community: 'Community',
  nav_menu: 'Menu',
  nav_label: 'Main',

  format_date: (year: number, month: number, day: number) =>
    `${
      ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month - 1]
    } ${day}, ${year}`,
  content_updated: (date: string) => `Updated ${date}`,
  content_sources: 'Sources:',

  seo_learn_title: "Learn Texas Hold'em: Free Poker Strategy Guides",
  seo_learn_description:
    "Free Texas Hold'em guides: rules, hand rankings, positions, starting hands, pot odds, bluffing, tilt and bankroll. Short, in plain words, no sign-up.",
  learn_heading: "Learn Texas Hold'em",
  learn_intro:
    "Short guides you can read between hands. If you've never played, go through the basics in order. If you have, strategy is where the money is, and the last two are where most of it gets lost.",
  learn_start_here: 'Start here',
  learn_categories: {
    basics: { name: 'The basics', summary: 'Rules, hands, seats, and how to run a game that people come back to.' },
    strategy: { name: 'Strategy', summary: 'Which hands to play, what a call costs, and when to bet.' },
    mindset: { name: 'Head and wallet', summary: 'How to keep a bad night from becoming an expensive one.' },
  },
  guide_minutes: (minutes: number) => `${minutes} min read`,
  guide_toc: 'In this guide',
  guide_next: 'Next guide',
  guide_more: 'More guides',

  seo_videos_title: (count: number) => `${count} Famous Poker Hands on YouTube, Explained Card by Card`,
  seo_videos_description:
    "Moneymaker's bluff, aces losing to aces, a royal flush against four aces: watch the most famous poker hands on YouTube and see what each player was thinking.",
  videos_heading: 'Famous poker hands',
  videos_intro:
    "Every poker player ends up watching these sooner or later. Each page has the video, the cards, the betting on every street, and what you can take to your own table.",
  video_play: (title: string) => `Video: ${title}`,
  video_watch_on: (channel: string) => `Watch on YouTube (${channel})`,
  video_fallback: "Video won't load? The whole hand is written out below.",
  video_board: 'The board',
  video_won: 'Won the pot',
  video_pot: 'Pot',
  video_story_heading: 'What happened',
  video_lesson_heading: 'What to take from it',
  video_more: 'More famous hands',

  seo_news_title: 'Poker News: WSOP, WPT and the Stories Worth Knowing',
  seo_news_description:
    'Poker news without the filler: who won the WSOP and WPT, records, rule changes and cheating cases, each in a short paragraph with a link to the source.',
  news_heading: 'Poker news',
  news_intro: 'What happened in poker, a paragraph or two at a time. Every item links to where it was reported.',

  seo_glossary_title: (count: number) => `Poker Terms Glossary: ${count} Words Explained (With Chinese)`,
  seo_glossary_description: (count: number) =>
    `${count} poker terms in plain English, from ante to VPIP: nit, cooler, blocker, 3-bet, GTO and more, each with its Chinese name.`,
  glossary_heading: 'Poker glossary',
  glossary_intro: (count: number) =>
    `${count} words you'll hear at the table or in a video, each with its Chinese name for when your game is bilingual.`,
  glossary_filter: 'Find a term',
  glossary_no_match: (query: string) => `Nothing here matches "${query}".`,

  seo_community_title: 'Poker Community Guide: Forums, Channels, Books and Films',
  seo_community_description:
    'Where poker players hang out: forums, YouTube channels, news sites, free courses, books and films, with a line on what each one is good for.',
  community_heading: 'Where poker players hang out',
  community_intro:
    "Poker is more fun with people to argue with. These are the forums, channels, books and films we'd send a friend to. Nobody paid to be listed, and there are no links to real-money sites.",
  community_suggest_heading: "What's missing?",
  community_suggest_body: 'If your favorite channel, book or famous hand should be here, open an issue on GitHub and say why.',
  community_suggest_cta: 'Suggest something',

  home_hub_heading: 'Around the table',
  home_hub_intro: 'Hands worth rewatching, guides to get better, and what happened in poker lately.',
  home_hub_videos: 'Famous hands',
  home_hub_guides: 'Guides',
  home_hub_news: 'Latest news',
  home_hub_all_videos: 'All famous hands',
  home_hub_all_guides: 'All guides',
  home_hub_all_news: 'All news',
  home_hub_glossary: (count: number) => `Glossary: ${count} poker terms`,
  result_read_heading: (name: string) => `Guides for ${name}`,

  // Best to worst, like the HandRankings widget that shows them.
  hand_names: [
    'Royal flush',
    'Straight flush',
    'Four of a kind',
    'Full house',
    'Flush',
    'Straight',
    'Three of a kind',
    'Two pair',
    'One pair',
    'High card',
  ],
  hands_column_hand: 'Hand',
  hands_column_example: 'Example',
  hands_column_chance: 'Chance by the river',
  hands_one_in: (n: string) => `1 in ${n}`,
  chart_caption: 'Hands to raise first in, by seat',
  chart_early: 'Any seat',
  chart_cutoff: 'Cutoff or button',
  chart_button: 'Button only',
  chart_fold: 'Fold',
  chart_share: (percent: string) => `${percent} of hands`,
  seat_early: 'Act early: play tight',
  seat_late: 'Act late: play more hands',
  seat_blinds: 'Blinds: first to act after the flop',
  seat_dealer: 'Dealer button',

  social_card_heading: 'The poker personality test',
  home_how_heading: 'How the poker personality test works',
  home_how_body:
    "Each question asks what you'd do at the table: fold a mediocre hand or see a flop, bet or check, count outs or study a face. There are three questions for each of four dimensions, and the side you land on gives you a letter. Four letters make a type. NSGI, for example, is a Nit, a Shover, a GTO Gremlin and Ice, better known as The Cyborg.",
  home_types_cta: 'Compare all 16 types',
  home_faq_heading: 'Common questions',
  faq: [
    {
      question: 'What are the four main types of poker players?',
      answer:
        'Tight-aggressive (TAG), loose-aggressive (LAG), tight-passive (the nit or rock) and loose-passive (the calling station). Tight or loose is about how many hands you play. Aggressive or passive is about whether you bet and raise or check and call. Poker BTI splits each of the four into four more, based on how you decide and how you handle losing.',
    },
    {
      question: 'What is a nit in poker?',
      answer:
        'A nit plays very few hands and only puts money in with strong ones. In Poker BTI the first letter is N for Nit or M for Maniac, the player who will try almost any two cards.',
    },
    {
      question: 'Which type of poker player wins the most?',
      answer:
        "Over the long run, usually tight-aggressive players and disciplined loose-aggressive ones. Betting gives you two ways to win: you have the best hand, or everyone else folds. Staying calm after a loss is worth money in any style. The test describes how you play, though, and can't tell you how well.",
    },
    {
      question: 'Do I have to be good at poker to take the test?',
      answer:
        "No. If you know how a hand of Texas Hold'em works, you can answer all 12 questions. None of them has a right answer.",
    },
    {
      question: 'Is it free, and do I need an account?',
      answer:
        "It's free and there's no sign-up. Your answers are scored in your browser and you see your type right after the last question.",
    },
    {
      question: 'Is Poker BTI the same as MBTI?',
      answer:
        "No. It borrows the 16-type, four-letter format, but every letter is about poker and most of the jokes are at your expense. It isn't affiliated with the Myers-Briggs Type Indicator and it isn't a psychological assessment.",
    },
  ],

  types_heading: '16 types of poker players',
  types_intro:
    'Poker books sort players into four styles by how many hands they play and how hard they bet them. Poker BTI asks two more questions: do you decide with math or with reads, and what happens to you after a bad beat? That makes 16 types. Find yours below, or find the person who keeps taking your money.',
  types_cta_heading: 'Not sure which one you are?',
  test_cta_heading: 'What kind of player are you?',

  type_overline: 'Poker player type',
  type_style_heading: (style: string) => `Playing style: ${style.toLowerCase()}`,
  type_strengths_heading: 'Strengths',
  type_leaks_heading: 'Leaks',
  type_improve_heading: 'How to improve',
  type_versus_heading: (name: string) => `How to play against ${name}`,
  type_axes_heading: (code: string) => `What ${code} stands for`,

  wizard_progress: (current: number, total: number) =>
    `Question ${current} of ${total}`,
  wizard_prev: 'Previous',
  wizard_next: 'Next',
  wizard_finish: 'See My Type',
  wizard_pick_hint: 'Pick the option that feels most like you',

  loading_messages: [
    'Shuffling the deck...',
    'Counting your outs...',
    'Running solver sims...',
    'Reading the table...',
    'Dealing your archetype...',
  ],

  result_title: 'You are',
  result_subtitle: 'Your poker personality',
  result_retake: 'Retake the Test',
  result_share: 'Share',
  result_share_text: (code: string, name: string) =>
    `I'm ${code} — ${name}. What's your poker personality?`,

  share_button: 'Share',
  share_title: 'Share Poker BTI',
  share_link_label: 'Link',
  share_copy: 'Copy link',
  share_copied: 'Copied!',
  share_close: 'Close',
  share_scan_hint: 'Or scan the QR code',
  share_via: 'Share via',
  share_native: 'Share…',
  share_default_text:
    "Poker BTI — discover your Texas Hold'em personality in 12 questions.",
  share_on: (network: string) => `Share on ${network}`,
  share_networks: {
    wechat: 'WeChat',
    weibo: 'Weibo',
    qq: 'QQ',
    qzone: 'Qzone',
    douban: 'Douban',
  },
  share_wechat_copied: 'Message and link copied. Paste them into a WeChat chat.',
  share_wechat_scan:
    'To post to Moments, scan the QR code below with WeChat, then tap ··· at the top right.',
  share_wechat_in_app:
    'Tap ··· at the top right to send this page to a chat or share it on Moments.',

  footer_author: 'AUTHOR',
  footer_source: 'SOURCE',
  footer_note:
    "A hobby site. There's no gambling here and no real-money games. If you play elsewhere, follow your local law and only bring what you can afford to lose.",
  result_axes_heading: 'Your dimensions',
  result_family_heading: (family: string) => `More ${family} at the table`,

  axis_NM: 'Nit — Maniac',
  axis_SC: 'Shover — Caller',
  axis_GV: 'GTO Gremlin — Vibes Merchant',
  axis_IT: 'Ice — Tilt Monster',

  axis_NM_tagline: 'How wide is the range of hands you actually play?',
  axis_SC_tagline: 'When the chips go in, are you the one pushing them?',
  axis_GV_tagline: 'Do you decide with frequencies and math, or reads and feel?',
  axis_IT_tagline: 'After a brutal cooler, do you cool down — or boil over?',

  pole_N: 'Nit',
  pole_M: 'Maniac',
  pole_S: 'Shover',
  pole_C: 'Caller',
  pole_G: 'GTO Gremlin',
  pole_V: 'Vibes Merchant',
  pole_I: 'Ice',
  pole_T: 'Tilt Monster',

  pole_N_description:
    "You fold. You fold. You fold. AJo UTG? Fold. Suited connectors out of position? Pass. By the time you put chips in, the rest of the table has already decided you have it — and you usually do. Discipline isn't sexy, but neither is donking off a stack at 1AM.",
  pole_M_description:
    "Any two cards can win, and you intend to prove it. You open wide, defend wide, three-bet light, and refuse to let an orbit go by without applying pressure. Sometimes it's brilliant. Sometimes it's catastrophic. It is never boring.",
  pole_S_description:
    "Checking is for cowards. You bet for value, you bet for fold equity, you bet because the action checked to you and someone has to do something. Initiative is your love language, and the pot grows wherever you go.",
  pole_C_description:
    "Why raise when you can call? Why call when you can call smaller? You let opponents hang themselves, keep their ranges wide, and trust that good hands play themselves if you just stay out of the way. Pot control isn't a tactic — it's a lifestyle.",
  pole_G_description:
    "Ranges, frequencies, MDF, blockers, EV. Every spot is a solver tree, every river a value-to-bluff ratio. You don't care what villain has tonight — you care what villain should have, and you bet accordingly. Variance is just sampling noise.",
  pole_V_description:
    "He sighed before he checked. She glanced at her chips before she bet. The board feels like a trap. You read humans, not charts, and you trust that the table tells you more than any solver ever could. The numbers are a backup, not the boss.",
  pole_I_description:
    "Cooler? Same plan. Bad beat? Same plan. Two-outer on the river? Same plan. You wear variance like weather — annoying, occasionally severe, never personal. The longest session of your life and your face hasn't moved. Quiet machinery, humming along.",
  pole_T_description:
    "When the cards go sideways, so do you. You open wider, bet bigger, hero-call faster, and absolutely cannot let the last hand go. Sometimes the fire is fuel and you crush the next session. Sometimes the fire is a fire. Either way, it's loud.",

  questions: {
    q1: {
      question: "You look at your two cards. They're... okay. Not great. You:",
      options: [
        "Fold. Why pay to play 'meh'?",
        "Stay in. You only need one good card on the flop to be a hero.",
      ],
    },
    q2: {
      question: "Ten hands in a row, you've folded every single one. You:",
      options: [
        "Keep waiting. Patience is the entire game.",
        "Get in there already. You came to play, not to watch.",
      ],
    },
    q3: {
      question: "Your friend asks why you fold so much. You say:",
      options: [
        "\"Trust me, those hands were bad.\"",
        "Nothing. Because you don't fold that much. (You do.)",
      ],
    },
    q4: {
      question: "You actually flop something good. It's your turn to act. You:",
      options: [
        "Bet big. Make them pay to see what you've got.",
        "Bet small, or just check. Don't scare anyone off.",
      ],
    },
    q5: {
      question: "Everyone checks around to you. The pot is just sitting there. You:",
      options: [
        "Bet. Stop being polite. Take it.",
        "Check too. Free card, see what they do next.",
      ],
    },
    q6: {
      question: "Someone bets into you and your hand is 'maybe winning, maybe not.' You:",
      options: [
        "Raise. Make THEM sweat the decision for once.",
        "Just call. See one more card and figure it out.",
      ],
    },
    q7: {
      question: "Big decision, big pot. You figure it out by:",
      options: [
        "Doing math in your head — odds, outs, numbers.",
        "Staring at the other player. Are they sweating? They're sweating.",
      ],
    },
    q8: {
      question: "When you watch poker on YouTube, you're mostly there for:",
      options: [
        "Strategy explainers. Charts. \"Here's the correct play.\"",
        "The hero calls. The trash talk. The 'how did he KNOW.'",
      ],
    },
    q9: {
      question: "Opponent makes a weird-sized bet out of nowhere. Your first thought:",
      options: [
        "\"Hmm. What does that bet size mean? What hands does it make sense with?\"",
        "\"Something is off. He's either bluffing or holding the world.\"",
      ],
    },
    q10: {
      question: "The river card is THE worst card. You just lost a huge pot. You:",
      options: [
        "Shrug. Stack what's left. Next hand.",
        "Audible groan. Maybe a swear. Definitely thinking about it for the next hour.",
      ],
    },
    q11: {
      question: "You've been losing all night. The next hand, you:",
      options: [
        "Play exactly the same way you've been playing. It's just variance.",
        "Play looser, bet bigger. The chips are coming back. Now.",
      ],
    },
    q12: {
      question: "One player keeps beating you AND seems to be enjoying it a little too much. You:",
      options: [
        "Ignore them. Play your game. Their day will come.",
        "It's personal now. You will win a hand off them if it's the last thing you do.",
      ],
    },
  },

  types: {
    NSGI: {
      name: 'The Cyborg',
      tagline: 'Tight, aggressive, solver-pilled, dead inside.',
      description:
        "The platonic modern crusher. You don't have hands, you have ranges. You don't have feelings, you have EV. Every line is studied, every sizing is intentional, and every cooler is met with the same blank, beautiful nothing. Villains can't read you because there is nothing to read.",
      strengths: [
        'Knows the opening ranges for every position, so the easy mistakes never happen.',
        'Uses the same bet sizes for value and for bluffs.',
        'Plays hand 300 the same way as hand 1, even three buy-ins down.',
      ],
      leaks: [
        'Plays the balanced line against people who are begging to be exploited.',
        'Folds too much in soft live games where a wider range would make more.',
        'Regulars see the headphones and stop giving action.',
      ],
      improve:
        'Write down one adjustment per opponent each session: who gives up on the river, who never folds top pair. A solver strategy assumes a perfect opponent, and you rarely sit with one.',
      versus:
        "Don't get fancy. Steal the blinds when they fold too often, believe their river raises, and save your big pots for softer seats.",
    },
    NSGT: {
      name: 'The Cracked Quant',
      tagline: 'Plays GTO until KK loses to AA. Then prints flames.',
      description:
        "Same brain as the Cyborg, but with a heartbeat — and that heartbeat is a liability. You play perfectly for three hours, then a single cooler turns the table into a recital of unhinged 4-bet shoves. The math returns by next session. So does the cooler, probably.",
      strengths: [
        'Knows the right play and makes it for hours at a time.',
        'Reviews every session, including the ugly ones.',
        'Bets with a range that deserves respect.',
      ],
      leaks: [
        'One cooler can undo three hours of good decisions.',
        'Uses EV vocabulary to justify a revenge 4-bet.',
        'Keeps playing when their own study notes say to quit.',
      ],
      improve:
        'Set a stop-loss of two or three buy-ins before you sit down and follow it like a preflop chart. Your A-game already wins. The money leaks out in the forty minutes after a bad beat.',
      versus:
        'Stay out of their way until they lose a big pot, then widen your calling range. Their 4-bet shoves hold far more bluffs right after a cooler than they did an hour earlier.',
    },
    NSVI: {
      name: 'The Sniper',
      tagline: 'One orbit. One read. One trigger pull.',
      description:
        "Old-school live pro energy. Tight range, aggressive lines, ice cold — but the engine is humans, not solvers. You watch three orbits, find the soft spot, set up the trap, and pull the trigger once. Then you go back to being invisible.",
      strengths: [
        "Watches the hands they aren't in, which is most of them.",
        'Picks one target and waits for the right spot.',
        'Looks the same after a win and after a loss.',
      ],
      leaks: [
        'Three orbits is a small sample, and some of those reads are guesses.',
        'Misses thin value bets while waiting for the perfect hand.',
        'Loses much of the edge online, where there are no faces to read.',
      ],
      improve:
        "Check your reads against numbers. After each session, take the three biggest calls or folds you made on instinct and work out the pot odds. You'll find out which tells to trust.",
      versus:
        "When they wake up with a bet, leave; they've waited an hour for it. The rest of the time, raise their blinds. They'll usually let you have them.",
    },
    NSVT: {
      name: 'The Hero-Caller',
      tagline: 'He just knew. (Narrator: he did not.)',
      description:
        "Patient, aggressive, read-driven — and emotionally all-in on every read. When the hero call lands, it's the best feeling in poker. When it doesn't, your whole night becomes the next attempt to make it land. The story you tell about that one call from 2023 is genuinely a great story.",
      strengths: [
        'Makes the calls that keep serial bluffers honest.',
        'Starts with decent hands, so the big guesses come from a good place.',
        'Remembers how every regular at the table plays.',
      ],
      leaks: [
        'Remembers the hero calls that worked and forgets the others.',
        'Turns one missed read into a mission for the rest of the night.',
        'Pays off river bets from players who never bluff.',
      ],
      improve:
        'Log every hero call for a month, with the price you were getting and the result. Calling a pot-sized bet needs you to be right one time in three, so check whether you are.',
      versus:
        'Stop bluffing and bet big with your good hands. They want to look you up. Let them, and act a little nervous while they think.',
    },
    NCGI: {
      name: 'The Calculator',
      tagline: 'Folds correctly. Loses correctly. Files taxes correctly.',
      description:
        "Tight, passive, deeply correct, deeply unflappable. You play tiny pots with tiny edges, never bluff, never get bluffed off the nuts, and slowly drip up — or slowly drip down — at exactly the rate the math predicts. Some call it nittery; you call it sustainable.",
      strengths: [
        'Knows the pot odds and acts on them.',
        'Keeps losing nights small.',
        'Nearly impossible to tilt or talk into a bad spot.',
      ],
      leaks: [
        'Checks back hands that were worth two more bets.',
        'Never bluffs, so a raise tells the table everything.',
        'Gives most of a small edge back to the blinds and the rake.',
      ],
      improve:
        'Count the hands where you checked the river and won. Many of them were value bets you skipped. Bet half of them next session and see what gets called.',
      versus:
        'Bluff small and often, because they fold whenever the math says fold. When they raise, believe them.',
    },
    NCGT: {
      name: 'The Sad Solver',
      tagline: 'Right fold. Wrong vibes.',
      description:
        "You know the fold is correct. You make the fold. Then you complain about the fold for the next forty-five minutes, while ordering a cheeseburger and refreshing your tracking software. The decisions are good, the mood is medium, the chair is the chair.",
      strengths: [
        'Makes disciplined folds while hating every one of them.',
        'Keeps tracking data and looks at it.',
        'Rarely loses a whole stack with one pair.',
      ],
      leaks: [
        'Lets results set the mood, and the mood set the next session.',
        'Plays scared after a losing week, which makes a passive style more passive.',
        'Announces good folds out loud and gives away free information.',
      ],
      improve:
        'Grade the decision, not the result. Mark each big hand right or wrong before you find out what the opponent had, and let that score tell you whether it was a good night.',
      versus:
        'Keep betting when they look miserable. They know how to fold, and a run of lost pots makes them fold more. Show a bluff once in a while to keep the complaints coming.',
    },
    NCVI: {
      name: 'The Monk',
      tagline: 'Has not blinked since 2019.',
      description:
        "Tight, passive, intuition-driven, totally serene. You fold, you fold, you fold, you fold. Then quietly call down with the nuts. Then fold some more. The table forgets you exist; the rake notices you do. Inner peace, slim profit.",
      strengths: [
        'Has endless patience. Ten hours of folding is a relaxing evening.',
        'Gets forgotten, so nobody plans around them.',
        'Sees a lot from outside the pot.',
      ],
      leaks: [
        'Wins tiny pots with huge hands because everyone folds.',
        'Loses the stack one blind at a time.',
        'Calls with the nuts when a raise would get paid.',
      ],
      improve:
        "Raise the next three big hands you'd normally call with. Then try one bluff a night. After ten hours of folding, people will believe you.",
      versus:
        'Take their blinds every orbit. If they call you on two streets, slow down. If they raise the river, fold anything short of the nuts.',
    },
    NCVT: {
      name: 'The Whiner',
      tagline: 'The bad-beat story is already drafted.',
      description:
        "Tight-passive vibes player who absolutely cannot catch a break. Coolered preflop, sucked out on the river, dealt 7-2 for eighteen hands. Probably it's bad luck. Probably. The card distribution does not have a name; yours, by the end of the night, will be everyone's least favorite.",
      strengths: [
        'Starts with better cards than most of the table.',
        'Notices betting patterns, mostly while complaining about them.',
        'Loses less on a bad night than a loose player would.',
      ],
      leaks: [
        'Lets draws in cheaply, then blames the river.',
        'Takes ordinary variance as a personal attack.',
        'Tells everyone, in detail, which hands they fold and how they feel about it.',
      ],
      improve:
        'Raise your strong hands before the flop and make the draws pay. Pocket aces win about 85% of the time against one random hand and about 56% against four, so some of those bad beats were invited.',
      versus:
        "Draw when it's cheap, because they won't charge you full price, and bet your own hands for value. Be sympathetic about the last one. It keeps them in their seat.",
    },
    MSGI: {
      name: 'The Crusher',
      tagline: 'Modern LAG. HUD on. Brain on. Soul intact.',
      description:
        "The endgame. Wide ranges, aggressive lines, perfectly studied, unflappable under variance. You apply pressure that opponents technically know how to defend against but practically don't. Probably have a coach. Definitely have a HUD. Possibly have a girlfriend.",
      strengths: [
        "Wins pots without a hand by attacking opponents who can't have a strong one.",
        'Adjusts to each seat and has the stats to back it up.',
        'Treats a ten buy-in downswing as part of the job.',
      ],
      leaks: [
        'Bluffs calling stations because the spot looked good on paper.',
        'Has long downswings even when playing well.',
        'Ends up in thin spots out of position that a tighter player skips.',
      ],
      improve:
        "Filter your database for bluffs against loose-passive players. If that number is red, stop bluffing people who don't fold.",
      versus:
        'Call down lighter and let them keep firing. 4-bet more often than feels comfortable, and sit on their left if you can, so they act before you.',
    },
    MSGT: {
      name: 'The Heater Demon',
      tagline: '+12 buy-ins, -15 buy-ins, +0 regrets.',
      description:
        "Wide, aggressive, math-based — until the heater hits. You win twelve buy-ins in three hours, then donate fifteen trying to win the thirteenth. Tomorrow you'll review the hands, identify exactly where it went wrong, and do it again next week. Net: marginal. Vibes: immaculate.",
      strengths: [
        "Is terrifying when running well, and it's skill as much as luck.",
        'Builds huge pots with the best of it.',
        'Can name every mistake the next morning.',
      ],
      leaks: [
        'Never books a win; a bigger stack just means bigger bets.',
        'Moves up in stakes on the strength of one hot night.',
        'Finds the leak in review, then has the same leak next week.',
      ],
      improve:
        "Pick a quitting point for when you're up as well as for when you're down. A timer works better than willpower: after two hours, stand up, count the stack, and decide whether to sit again.",
      versus:
        'Stay out of the way during the heater unless you have a hand. When the stack starts shrinking, tighten up and let them push it to you.',
    },
    MSVI: {
      name: 'The Gunslinger',
      tagline: 'Stares down the river card before it lands.',
      description:
        "Live LAG energy. Wide range, big bets, longer stares. You three-bet the regs out of principle and stare down bluffs with the eyes of a man who's already seen the river card. When it works, the table goes quiet. When it doesn't, you reload and stare harder.",
      strengths: [
        'Makes opponents uncomfortable in every pot.',
        'Spots live tells and acts on them at once.',
        "Doesn't flinch when a big bluff gets called.",
      ],
      leaks: [
        'Forgets how wild their image has become, then bluffs into it.',
        'Trusts a stare over pot odds.',
        'Plays too many hands from early position.',
      ],
      improve:
        'Keep the aggression and add position. Fold the weak hands under the gun and open them on the button. The stare works better when you act last.',
      versus:
        'Let them do the betting. Medium-strength hands go up in value here, so call down more often and save your raises for hands that want all the money in.',
    },
    MSVT: {
      name: 'The Maniac',
      tagline: 'Shoves dark. Apologizes never.',
      description:
        "Pure chaos. Shoves dark. Bets pot on every street with absolutely anything. Buys in for max, rebuys in for max, would buy in again if the cashier let you. We do not understand you, but you make the game what it is, and on your night the chip leader board is yours alone.",
      strengths: [
        "Can't be put on a hand, because they haven't looked at it either.",
        'Makes the rest of the table play scared.',
        'Wins more than anyone in the room on the right night.',
      ],
      leaks: [
        'Bets without a plan for what happens after a call.',
        'Rebuys on impulse and writes none of it down.',
        'Loses to anyone patient enough to wait for a real hand and call.',
      ],
      improve:
        "Look at your cards before you shove. Then drop the worst third of the hands you play and keep the aggression for the rest. You'll still be the loudest player at the table, with something to show down.",
      versus:
        "Wait for a solid hand, then call. Don't try to out-bluff them, keep the pot small when you're weak, and bring enough buy-ins to survive the nights they get there.",
    },
    MCGI: {
      name: 'The Station Professor',
      tagline: 'Calls everything. Can explain every call. Still down.',
      description:
        "You call. You call again. You explain, with frequency charts, that each call was technically defensible — and they were. But the spreadsheet still says down. Sometimes the most beautifully reasoned losing player is the most painful one to play with.",
      strengths: [
        'Understands pot odds and can recite them mid-hand.',
        'Very hard to bluff.',
        'Stays calm and curious after losing.',
      ],
      leaks: [
        'Uses minimum defense frequency to call people who never bluff.',
        'Calls in spots where raising or folding would both be better.',
        'Plays too many hands, so the hard river decisions keep coming.',
      ],
      improve:
        "Before you call a river bet, name two hands this opponent would bluff with. If you can't, fold, whatever the frequency chart says.",
      versus:
        "Value bet three streets with top pair and never bluff. Ask them to explain the call afterward. You'll learn how they think, and they'll enjoy it.",
    },
    MCGT: {
      name: 'The Galaxy-Brain Donk',
      tagline: 'Had a blocker. To the wrong hand.',
      description:
        "\"I had a blocker.\" To the nut flush. While holding 7-2 offsuit. You combine wide ranges, passive lines, half-remembered solver vocab, and unstable emotions into a play style that nobody — including you — can explain. It works. Sometimes. Loudly.",
      strengths: [
        'Is impossible to predict, which does win pots.',
        'Wants to learn, judging by the vocabulary.',
        'Gets paid when the strange line turns out to be a monster.',
      ],
      leaks: [
        'Uses advanced concepts before the basic ones.',
        'Makes the call first and the reason second.',
        'Comes up with wilder theories the more frustrated they get.',
      ],
      improve:
        "Put blockers away for a month. Play a tight opening chart, bet when you have it, fold when you don't, then add back one concept at a time.",
      versus:
        "Keep it simple. Bet your good hands and skip the bluffs. Don't waste time working out what their line represents, because they haven't.",
    },
    MCVI: {
      name: 'The Zen Fish',
      tagline: 'Smiles, calls, tips the dealer.',
      description:
        "You came to play, not to win. Wide range, passive lines, no math, no anger, no problem. You smile when you suck out, smile when you get sucked out on, and tip the dealer either way. The most beloved player at the table — and the reason the regs come back.",
      strengths: [
        'Has more fun than anyone else at the table.',
        "Can't be tilted.",
        'Gets invited to every home game in town.',
      ],
      leaks: [
        'Plays nearly every hand that looks pretty.',
        'Calls with the best hand and leaves the pot small.',
        "Pays to see rivers that can't help.",
      ],
      improve:
        "Fold a few more hands before the flop, and raise when you're sure you're ahead. Those two changes save most of the money, and you can keep everything else.",
      versus:
        "Bet your good hands bigger than usual and don't bluff. Be nice about it. The game is better with them in it.",
    },
    MCVT: {
      name: 'The Action Junkie',
      tagline: 'Came to gamble. Is gambling. Will keep gambling.',
      description:
        "Action. More action. All the action. You call any bet, chase any draw, ride any vibe, and tilt the moment a hand doesn't go your way — and then immediately play the next one anyway. Bankroll management is a rumor. The next hand is everything.",
      strengths: [
        'Makes any table livelier within five minutes.',
        'Gets paid in full when the draw arrives.',
        'Never folds the winning hand by accident.',
      ],
      leaks: [
        "Chases gutshots at prices that don't pay.",
        'Answers a bad beat by playing even more hands.',
        'Has no idea how much the month cost.',
      ],
      improve:
        "Bring a fixed amount of cash, and when it's gone the night is over. Count your outs before you chase: four outs hit about 9% of the time on the next card. And if walking away feels hard every time, talk to someone; many countries have a free gambling helpline.",
      versus:
        "Bet big with made hands and charge full price for every draw. Don't bluff. You'll lose a few painful pots along the way, and they'll still be calling next hand.",
    },
  },
} as const;

export default en;
