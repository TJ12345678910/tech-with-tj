/* Real video list from YouTube Studio via vidIQ, fetched Dec 19, 2026 (newest first).
   Row: [videoId, title, date, type (L = long-form, S = Short), duration, views] */
const VIDEOS = [
  ["WGTWGapJoQs", "I Bought a Used Qidi Plus 4 on Facebook Marketplace!", "2026-12-17", "L", "13:44", 38],
  ["B_9Hg8FYVns", "I Bought $5 IEMs on TikTok Shop... Are They Actually Good?", "2026-12-10", "L", "5:05", 244],
  ["8KSvQe3jQ8o", "The Mic Arm Trick Every Small Creator Should Know", "2026-12-03", "L", "9:12", 255],
  ["kt1Orkb17Zw", "The Insta360 Mic Pro changes everything for my videos!", "2026-11-26", "L", "18:49", 122],
  ["XotR_a_rVCA", "I Found The Best Amazon Black Friday Deals (Don't Miss These!)", "2026-11-25", "L", "19:48", 228],
  ["gtfmimlhh48", "I Built a PC in the Montech King 65 Pro – Here’s How It Went", "2026-11-19", "L", "31:27", 355],
  ["2Xl1mAnvP6k", "The Ajazz Alux 68: Is It Actually Worth It?", "2026-11-12", "L", "11:20", 143],
  ["RiMqvMrkEo0", "I Added Apollo Automation to My Home Assistant Setup", "2026-11-05", "L", "15:52", 114],
  ["WteQIWI25C4", "Don't buy the Ajazz AK108 until you see this", "2026-10-29", "L", "9:15", 346],
  ["hJiNeXfGpoc", "FygoOS NAS Review: Is It Actually Good?", "2026-10-22", "L", "11:25", 1059],
  ["cLy5MZ5IqP8", "AirGradient One: Worth the hype for your smart home?", "2026-10-15", "L", "8:01", 472],
  ["I2jg6qGxLXY", "Getting Started with Home Assistant: Part 2", "2026-10-08", "L", "10:27", 213],
  ["j54U_-OZ1BQ", "The Best Deals I Found on Amazon Day 2", "2026-10-07", "L", "21:47", 373],
  ["iLW94z4im9s", "I Tested Redragon's New Studio Monitors!", "2026-10-07", "L", "10:28", 646],
  ["q4hSp11yk6Q", "Big Deals Day 2026: My Top Tech Picks You Need To See", "2026-10-07", "L", "28:54", 425],
  ["nPlKCqZ4DDE", "How to Build a Self-Hosted Smart Home (Part 1)", "2026-10-01", "L", "5:04", 1013],
  ["_ve4zXLa29o", "Can you get in trouble for this? S5 Max Review", "2026-09-24", "L", "8:57", 1380],
  ["S7xt1OE0fTU", "The Best Budget Keyboard You Can Buy Right Now", "2026-09-17", "L", "14:25", 1832],
  ["T3lmGYAxczY", "My First Year on YouTube: What I Learned", "2026-09-17", "L", "3:17", 11],
  ["pvptQV4q0Is", "Why I switched up my home lab #homelab #networking", "2026-09-10", "S", "0:34", 52],
  ["6Vey_SZhHs8", "Why I bought this Ethernet Switch #tech #networking #setup", "2026-09-10", "S", "0:35", 399],
  ["Uk0O9lTgWJU", "What's inside the Binardat switch box? #unboxing #gadgets", "2026-09-10", "S", "0:41", 106],
  ["AfhV_pTgKGE", "First Look at the Inardat Network Switch: What You Need to Know #inardat #networkswitch", "2026-09-10", "S", "0:58", 25],
  ["BbrKGHA8oqo", "Stop buying power bricks and try this instead #tech #poe #networking", "2026-09-10", "S", "0:39", 27],
  ["uNdOXKCzTZ0", "The one thing your network switch manual forgot to tell you #tech #networking #setup", "2026-09-10", "S", "0:47", 43],
  ["ssDZt13KIHw", "Is This Network Switch Quiet? No Fan Noise!", "2026-09-10", "S", "0:36", 36],
  ["pCAk0icTbhE", "PoE Power Up! See How it Powers My Raspberry Pi", "2026-09-10", "S", "1:00", 117],
  ["GK2dTTT6pkA", "PoE On A Raspberry Pi: Does It Actually Work? #raspberrypi #poe #experiment", "2026-09-10", "S", "0:49", 172],
  ["ggNNt8LSWp8", "Smart PoE: Power Only When You Need It!", "2026-09-10", "S", "0:39", 114],
  ["lq297LuQS_Y", "Why I Switched To This Network Gear! tech #upgrade #homeoffice", "2026-09-10", "S", "0:40", 17],
  ["4rtJyZv2ozQ", "Binardat 9 Port 2.5G PoE Switch Review: Worth It?", "2026-09-10", "L", "14:17", 892],
  ["uI7dXdZ1ev8", "The Beginner’s Guide to 3D Printer Filament", "2026-09-03", "L", "8:37", 271],
  ["-LC0jreTwZI", "Quick Setup: Light + Tripod for On-the-Go Vids!", "2026-08-31", "S", "0:31", 326],
  ["_zQcxyEVj8E", "One Cable to Rule Them All: My USB-C Setup!", "2026-08-31", "S", "0:33", 238],
  ["qsWksbnpA9s", "My ULTIMATE Packing for Short Tech Trips!", "2026-08-31", "S", "0:39", 524],
  ["sWY4PbUI3C0", "Unboxing My Travel Tech Bag Essentials!", "2026-08-31", "S", "0:35", 252],
  ["LFmcsYyHsiE", "Installing the SmallRig HawkLock Cage on My Sony a6700", "2026-08-27", "L", "9:47", 3074],
  ["Us_B9f-E0I8", "My honest thoughts on the Artis Nova Pro Omni #tech #review #shorts", "2026-08-22", "S", "0:37", 35],
  ["aAUy6L-Pb1U", "The most satisfying headset feature ever? #steelseries #shorts", "2026-08-22", "S", "0:57", 10],
  ["Y39SAGZtv-U", "The hidden power of the Artis Nova Pro base #gaming #tech #setup", "2026-08-22", "S", "0:47", 14],
  ["5-trKycYaCs", "Proof that this is the best sounding headset #audio #gaminggear #tech", "2026-08-22", "S", "1:29", 36],
  ["jwESzYNL_WI", "Why everyone is switching to the Artis Nova Pro Omni  #tech #trending #headphones", "2026-08-22", "S", "1:33", 23],
  ["Wn2b-meCIo0", "Everything inside the Artis Nova Pro Omni box #unboxing #artisnova #tech", "2026-08-22", "S", "0:32", 48],
  ["q_AHpenDiiI", "3D Printed SD Card Case | Protect Your Data #3dprinting #photography #gadgets", "2026-08-22", "S", "0:43", 12],
  ["fzJUn8rQx2M", "Cleaning supplies you need from Amazon #cleaning #amazonfinds #shorts", "2026-08-22", "S", "0:39", 26],
  ["6aRgvaeGWks", "Protect your gear like a pro #photography #cameratips #shorts", "2026-08-22", "S", "0:53", 12],
  ["afY8zhd13h4", "My honest thoughts on this small gadget #review #tech #gadget", "2026-08-22", "S", "1:01", 158],
  ["F97j3XiyEGA", "Why I switched to this K&F shoulder strap #photographygear #tech #shorts", "2026-08-22", "S", "0:38", 88],
  ["4N7BQuhqEbc", "Quick Release Camera Strap #cameragear #photography", "2026-08-22", "S", "0:45", 374],
  ["8CJKQk2gKXA", "This is why I bought the Sony A6700 #sony #cameragear #beginner", "2026-08-22", "S", "0:55", 99],
  ["z3WLTySIuIk", "The Sony screen flip that changed my game  #sonyalpha #vlog #techwithtj #3dprinting #podcast", "2026-08-22", "S", "0:31", 1135],
  ["NfzhJ7OE3dI", "Sony a6700 Unboxing: Everything I Bought for My First Setup", "2026-08-20", "L", "15:38", 432],
  ["K_NVQP3-sYE", "I Finally Got the CANVAS Upgrade for My Centauri Carbon!", "2026-08-13", "L", "20:24", 2214],
  ["nTREE8a2yA8", "SteelSeries Finally Got It Right with These Headphones", "2026-07-30", "L", "19:08", 2253],
  ["F9lVqk5Jldw", "Travel Tech That Doesn't Take Up Room", "2026-07-03", "L", "6:04", 69],
  ["If6THM4RXU8", "FIFINE H18 Lite Gaming Headset Review | Budget Open Back Headset", "2026-06-11", "L", "5:29", 112],
  ["diAa7n0CKNk", "FIFINE H18V Lite Gaming Headset Review - Open Back on a Budget", "2026-06-04", "L", "8:55", 244],
  ["r1RfVPRey0o", "Alienware AW3225QF Review: The Best OLED Monitor Under $1000?", "2026-05-28", "L", "11:43", 3004],
  ["fmPbT9S1qSA", "My New Room Setup Tour 2026 | Desk, Gear & Background Upgrade", "2026-05-21", "L", "4:45", 72],
  ["hO7tBwt-x8k", "Should You Buy the Blue Yeti X in 2026?", "2026-05-14", "L", "10:36", 513],
  ["ZOu86bmGWUA", "3-Year Elegoo Neptune 4 Plus Review | Still Worth Buying?", "2026-05-07", "L", "9:11", 4347],
  ["Kx7N6cxrPoI", "TJ Talks Tech Is On Pause + Big Channel Changes | TechWithTJ Update", "2026-04-30", "L", "3:48", 4],
  ["OTmuhaJ7dEE", "KTC M27P20 Pro Monitor Unboxing - First Look", "2026-04-30", "L", "15:38", 305],
  ["PyRz0DpUyWs", "Big Price Hikes + Best Tech Deals Right Now", "2026-04-20", "L", "8:35", 36],
  ["_vpLlYQdzms", "Tech I Regret Buying vs Tech Worth Every Penny", "2026-04-16", "L", "16:43", 134],
  ["CJz33cnfsz8", "Nothing Smart Glasses, France Ditches Windows, Anthropic Chips & Data Center Crisis!", "2026-04-13", "L", "10:05", 44],
  ["k4uo7C88Jss", "The Most Useful 3D Prints I've Ever Made", "2026-04-09", "L", "11:15", 163],
  ["5oTOhI0L964", "My Ultimate Tech Desk Setup for 2026", "2026-04-06", "L", "6:48", 289],
  ["a02W31GBWGk", "NVIDIA DLSS 5, MacBook Neo Chaos, and OpenAI's Biggest Mistake", "2026-04-02", "L", "8:57", 132],
  ["l12BBjfbDCU", "March 2026 update", "2026-03-30", "L", "4:01", 6],
  ["zQJZlLsGf_s", "Amazon Spring Sale 2026  Best Tech Deals You Can’t Miss!", "2026-03-26", "L", "28:06", 401],
  ["R1EVZL2rXR4", "Fifine H19 Hands-On: Better Than Expected?", "2026-03-23", "L", "13:37", 568],
  ["ZQ1gw_aka9o", "Make Your Old Laptop Feel Like a Mac with Pear OS", "2026-03-19", "L", "14:41", 5120],
  ["nMpk19mnhBU", "Best Quiet Mechanical Keyboard? MX Mechanical Mini Review", "2026-03-16", "L", "7:14", 3337],
  ["_mNjnEKgm8M", "Apple’s NEW MacBook Neo, M5 Chips, Samsung S26 & XR Glasses | TJ Talks Tech Ep 4", "2026-03-12", "L", "19:02", 44],
  ["yFpsSwIUN6g", "Logitech MX Master 3 – Aging Like Fine Wine?", "2026-03-09", "L", "10:37", 214],
  ["pV7K-5EEotA", "Can the Maono PD200W Replace Your Current Mic?", "2026-03-05", "L", "12:45", 48],
  ["zGRVedxwnBA", "Logitech G915 Review – Still Worth It in 2026?", "2026-03-02", "L", "7:41", 450],
  ["iejQbo3EimE", "I Moved My TrueNAS Build to a New Case (And You Should Too)", "2026-02-26", "L", "50:21", 391],
  ["VsUB6ayVhl4", "February 2026 Channel Update | New Schedule + Big Changes", "2026-02-25", "L", "7:14", 20],
  ["ul7ylbKnFGg", "I've Used The Mountain Everest Max For 4 Years – Here's The Truth", "2026-02-23", "L", "11:04", 81],
  ["W5lc7H9VA0w", "Big Tech’s AI Bet Is Backfiring", "2026-02-19", "L", "14:54", 5],
  ["ozeb-rbRXjQ", "Don't Buy a Keyboard Until You Watch This (GMMK Pro Review)", "2026-02-12", "L", "7:37", 245],
  ["githU_xFKzw", "Is Apple’s Creator Studio a Smart Move for Creators?", "2026-02-12", "L", "8:09", 102],
  ["-MhIMzm2Lqs", "My Thoughts on AI and Rising RAM Prices", "2026-02-05", "L", "8:27", 88],
  ["6ovN2-vt3SE", "I Tested the Fanttik V10 Apex for a Week – Here’s the Truth", "2026-02-05", "L", "11:53", 442],
  ["c9JHvo2Dgi4", "FIFINE Tank 6 Unboxing", "2026-02-01", "S", "0:57", 209],
  ["KI-HD7-Itso", "FIFINE Tank 6 USB Test", "2026-02-01", "S", "0:40", 79],
  ["NnuH-QFeXaw", "FIFINE Tank 6 XLR Test | How It Sounds Through an Audio Mixer", "2026-02-01", "S", "0:32", 254],
  ["qrJTbIAFMoU", "FIFINE SC8 Unboxing", "2026-02-01", "S", "0:58", 142],
  ["R23MYiGzabk", "Every Voice Changer Mode on the FIFINE SC8", "2026-02-01", "S", "0:29", 878],
  ["SfELykr88ZE", "FIFINE Tank6 Review – Is This USB/XLR Mic Worth It?", "2026-01-29", "L", "8:29", 57],
  ["SHsnn5ht0ko", "FIFINE SC8 Review | Best Audio Interface Under $80?", "2026-01-29", "L", "12:11", 96],
  ["JC63FeHLtt4", "Tech With TJ | What's Coming Next January 2026", "2026-01-27", "L", "4:32", 15],
  ["Do8HJ5_9PEQ", "Unboxing the Crave Phone Case", "2026-01-22", "S", "0:54", 207],
  ["TJul2_EhHg8", "This Case Snaps Together", "2026-01-22", "S", "0:45", 1481],
  ["fhEA35slhM0", "MagSafe Capability in Action - Crave Phone Case", "2026-01-22", "S", "0:33", 143],
  ["sCR8Lu5Upkg", "Crave Phone Cases Review: Clean Look, Real Protection?", "2026-01-22", "L", "9:39", 27],
  ["K_ggjOvpeh8", "How to Install Pi-hole on CasaOS (Network-Wide Ad Blocking)", "2026-01-22", "L", "10:08", 9465],
  ["yFfS5zkqd8w", "Hohem iSteady V3 Ultra Review – AI Tracking, Stabilization & Real-World Testing", "2026-01-15", "L", "12:06", 39],
  ["qfAgz8wFiuk", "CMF Headphone Pro Review The Best Budget ANC Headphones Right Now?", "2026-01-15", "L", "13:11", 239],
  ["HIrAwD04euI", "Vocaster One Studio Bundle Mic Test (DM1)", "2026-01-09", "S", "0:39", 248],
  ["kz0sVFIM3tM", "Best Starter Audio Kit? Vocaster Studio Bundle", "2026-01-09", "S", "0:38", 104],
  ["taWwilBSb2E", "Unboxing the Vocaster One Studio Bundle Is It Worth It?", "2026-01-09", "S", "1:43", 345],
  ["6Axjb26K6pM", "Everything Tech I Got for Christmas 2025", "2026-01-08", "L", "3:50", 20],
  ["Dz0m22EDaoY", "Focusrite Vocaster One Studio Review – Honest Thoughts", "2026-01-08", "L", "12:11", 1879],
  ["-UTwT_IMgvE", "Channel Update for December 2025", "2026-01-01", "L", "2:05", 13],
  ["okpf5ngnQp0", "The M1 MacBook Pro Is 6 Years Old… Should You Still Buy One?", "2026-01-01", "L", "9:31", 2994],
  ["ig5izur621Q", "Is the M1 iPad Pro Still Worth Buying?", "2026-01-01", "L", "5:59", 489],
  ["e9yUzUol2Yc", "Welcome to Tech With TJ", "2025-12-23", "S", "0:32", 2010],
  ["xz0rHph7j7E", "Simple 3D Print Upgrade | Spool Holder w/ Bearings", "2025-12-23", "S", "0:25", 156],
  ["3h4s-n55JJ8", "Screen Accent Mod for Elegoo Centauri Carbon", "2025-12-23", "S", "0:28", 1521],
  ["kb5lTXCquyo", "Useful 3D Print Upgrade | Centauri Carbon", "2025-12-23", "S", "0:30", 164],
  ["lDkTnmsOITw", "3D Printed Door Handle for Elegoo Centauri Carbon", "2025-12-23", "S", "0:45", 800],
  ["erIv9LVIVFE", "RGB Boom Arm?  FIFINE BM38", "2025-12-22", "S", "0:23", 852],
  ["Kgs41b90iQM", "Budget Desk Mic Stand | FIFINE BS1", "2025-12-22", "S", "0:25", 264],
  ["kj76_D9-P_0", "FIFINE BM88 Desk Boom Arm Setup", "2025-12-22", "S", "0:59", 205],
  ["LtN33A5vXBM", "FIFINE BM66 Boom Arm Test", "2025-12-22", "S", "0:57", 394],
  ["-mPgzUuM1VQ", "You Don’t Need an Expensive Camera to Start YouTube", "2025-12-22", "S", "0:57", 386],
  ["27vAM_zxuSk", "Insta360 Link 2 Webcam", "2025-12-22", "S", "0:25", 666],
  ["ckD6labE9kU", "This NEEWER 192 LED Panel Changed My Lighting", "2025-12-22", "S", "0:48", 247],
  ["hDitz-VCgK0", "PHILIPS Fidelio X2HR headphones", "2025-12-22", "S", "1:02", 1663],
  ["4Jy6kJBz4Vk", "Fifine Tank 3 Sound Test", "2025-12-22", "S", "0:24", 249],
  ["0QllQXKHDxQ", "Everything You Need to Start YouTube", "2025-12-22", "L", "10:47", 67],
  ["gJcL-U9l--A", "I Tested 4 FIFINE Mic Stands & Boom Arms — Don’t Buy the Wrong One", "2025-12-22", "L", "9:28", 190],
  ["39KBmmAJ5Pk", "PC Builds, Homelabs & Real-World Tech Reviews", "2025-12-18", "L", "0:36", 345],
  ["FOKAY7SxFrc", "Womier SK75 TMR/HE Review – Budget Hall Effect Keyboard Worth It?", "2025-12-16", "L", "12:50", 1019],
  ["GpHO7DQBURE", "Budget Superlight King? Rapoo VT3PRO MAX Review", "2025-12-16", "L", "9:35", 39],
  ["Yu6ELqH3TeM", "Top Tech Gifts Under $500 for Christmas 2025", "2025-12-04", "L", "10:31", 186],
  ["bVe7I5IINr0", "Ultimate Christmas Tech Gift Guide Under $300", "2025-12-04", "L", "12:42", 130],
  ["22ef8XpfYyw", "Best Tech Gifts Under $150 for Gamers & Creators", "2025-12-04", "L", "14:02", 176],
  ["BmPqmKXVB_A", "Best Tech Gifts Under $50 for Christmas 2025", "2025-12-04", "L", "15:36", 89],
  ["4t5OjcO0CNY", "FIFINE AM8 Review – Best Budget XLR/USB Mic?", "2025-12-02", "L", "7:47", 85],
  ["DXjyhsS9HK8", "Unboxing the FIFINE AM8", "2025-12-02", "S", "0:47", 95],
  ["KxvP8qXTK74", "FIFINE AM8 Mic Features You Should Know", "2025-12-02", "S", "1:33", 2068],
  ["WkKxYnLT6EQ", "FIFINE Low-Profile Boom Arm Unboxing", "2025-12-02", "S", "1:03", 148],
  ["rP8-6mumxzM", "Cyber Monday Tech Deals You Don’t Want to Miss", "2025-12-01", "L", "16:31", 56],
  ["36FNu2x4QpY", "November 2025 Channel Update", "2025-12-01", "L", "3:08", 13],
  ["9zrYtNUwr_c", "Black Friday Tech Deals You NEED To See (Part 2)", "2025-11-25", "L", "19:58", 139],
  ["eta7wiZikL8", "FIFINE D6 Stream Controller – Full Review and Setup Guide", "2025-11-24", "L", "11:41", 600],
  ["Yj0aXUGWX3A", "This Budget Wireless Mic Sounds Too Good", "2025-11-24", "L", "12:20", 23],
  ["CNVjkVo84Zs", "The Best Amazon Tech Deals for Black Friday Week 2025 Part 1", "2025-11-20", "L", "24:48", 27],
  ["eR94D0CaOow", "Turning a Raspberry Pi 5 Into a Home Server with CasaOS", "2025-11-18", "L", "11:05", 1139],
  ["9PSqj8RzwKg", "Productive / Gaming Desk Gear You Need for Black Friday", "2025-11-18", "L", "7:59", 192],
  ["V9ysmvoQDQM", "Stop Overpaying for Capture Cards Here Is a Better Option", "2025-11-11", "L", "5:04", 42],
  ["jHTIBVbUwik", "iPhone 17 Pro Max Camera Zoom", "2025-11-10", "S", "1:00", 137],
  ["BNrmBluCnS4", "FIFINE M9 Wireless Mic Outdoor Sound Test", "2025-11-06", "S", "1:17", 136],
  ["5ABEA_w577E", "FIFINE M9 Wireless Mic Unboxing – Budget Creator Mic First Look", "2025-11-06", "S", "1:34", 215],
  ["CJLe9uVBtys", "FIFINE M9 Wireless Microphone Review – Is It Worth It?", "2025-11-06", "L", "9:32", 57],
  ["r1KR4OrJZTg", "iPhone 17 Pro Max Unboxing – First Look at Apple’s New Flagship", "2025-11-05", "S", "0:55", 202],
  ["FpAhHYIp9BY", "iPhone 17 Pro Max First Impressions – Why I Upgraded", "2025-11-05", "L", "11:39", 62],
  ["A3b3fTl2cNE", "FIFINE V3 Capture Card Unboxing in 60 Seconds", "2025-11-02", "S", "0:51", 124],
  ["scpq999PHSE", "Amazfit Active 2 Is Way Better Than I Expected!", "2025-10-29", "L", "10:23", 4130],
  ["2sM4OBNph68", "Elegoo Centauri Carbon Long-Term Review (200+ Hours of Real Use)", "2025-10-27", "L", "11:10", 5012],
  ["6UaPeArM24w", "Channel Update for October 2025", "2025-10-27", "L", "3:52", 24],
  ["ts3Mr_bfadU", "FIFINE H6 vs H9 vs H13 | Best Budget Gaming Headset Comparison", "2025-10-23", "L", "13:27", 1694],
  ["QweSMhvufFI", "Amazon Prime Day 2025 Tech Haul", "2025-10-16", "L", "5:16", 194],
  ["gBA2VuBnxj4", "My 3D Printing Station Is Finally Complete", "2025-10-09", "L", "7:29", 217],
  ["YslDQIF6500", "Amazon Prime Day 2025 Tech Deals You Don't Want to Miss (Part 2)", "2025-10-08", "L", "22:31", 11],
  ["qPShYXDFRC8", "Amazon Prime Day 2025 Tech Deals You Don’t Want to Miss (Part 1)", "2025-10-07", "L", "23:21", 56],
  ["xl9OFu_jHr0", "Unboxing the FIFINE H6 Gaming Headset", "2025-10-02", "S", "0:55", 159],
  ["LEUacOk3jcw", "Unboxing the FIFINE H9 Gaming Headset", "2025-10-02", "S", "1:01", 198],
  ["n1tKHKWsKxc", "Unboxing the FIFINE H13 RGB Gaming Headset", "2025-10-02", "S", "1:33", 321],
  ["AVUTeMKJ58U", "Channel Update for September 2025", "2025-09-29", "L", "4:04", 7],
  ["iWbyuL5bHn4", "This Router Made My Internet Crazy Fast!", "2025-09-25", "S", "0:42", 277],
  ["TVDyTLWus9M", "Flint 2 Router Review – CRAZY Fast WiFi 6 + Dual 2.5GbE Ports!", "2025-09-25", "L", "11:10", 2958],
  ["4BGvjImOJUs", "Budget Audio Setup Under $120 | FIFINE SC3 + Tank3", "2025-09-18", "S", "0:42", 146],
  ["2527zzUKgGI", "My FIFINE Audio Setup for Streaming & Recording (SC3 + Tank3)", "2025-09-18", "L", "9:32", 205],
  ["FLRtBLW4Dhg", "NICGIGA 6-Port 10GbE Switch Review | Budget 10G Networking", "2025-09-10", "L", "7:31", 3108],
  ["sDoDvSM3Xck", "How I Built My 10 Gig Network for Cheap!", "2025-09-10", "L", "14:40", 1987],
  ["XLCLgMu4wK8", "First look at the new Insta360 Link 2 #webcam #unboxing #tech", "2025-09-04", "S", "1:01", 141],
  ["0JKeVCUdhq8", "Best Webcam of 2025? Insta360 Link 2 Review", "2025-09-04", "L", "13:00", 86],
  ["Nmg3zye6vy4", "This Retro Case Hides a Modern Gaming Beast", "2025-08-28", "S", "0:33", 278],
  ["JX3hK0uiogg", "This PC Looks Retro but It’s a 4K Gaming Monster", "2025-08-28", "L", "8:01", 504],
  ["IP1dLmaD_js", "3D Printed 12U Rack Build", "2025-08-21", "S", "0:21", 988],
  ["VQ_f27Hn7R8", "DIY 3D Printed Server Rack for My Homelab", "2025-08-21", "L", "8:55", 726],
  ["9XH4XGHkHd0", "Top 5 Accessories for the Elegoo Centauri Carbon (+ Bonus!)", "2025-08-19", "S", "1:14", 403],
  ["NajfR4aYAsA", "Elegoo Centauri Carbon Review", "2025-08-18", "S", "1:01", 306],
  ["yVfPHcf9EiU", "Desk Setup Tour 2025", "2025-08-18", "S", "0:56", 64],
  ["HI5CLC6p7Ak", "Top 10 tips for your new gaming pc", "2025-08-18", "S", "0:56", 65],
  ["DazNgsexaC8", "Top 5 Accessories for the Elegoo Centauri Carbon (+ Bonus!)", "2025-08-14", "L", "6:52", 6506],
  ["XJxUJiKzNo0", "Elegoo Centauri Carbon Review – Real-World Experience After Weeks of Use", "2025-08-07", "L", "6:05", 2028],
  ["MAdSgKIOuAI", "My Functional Gaming + Work Desk Setup (2025 Tour)", "2025-07-28", "L", "8:53", 62],
  ["V-OUpNpm0LY", "You Just Bought a Gaming PC: Now Do THIS!", "2025-07-23", "L", "7:05", 42]
];

/* ============ EDIT THIS FILE TO CHANGE SITE TEXT ============
   Your videos live in src/videos.js. Edit the text below, then run:  node build.mjs
   and commit + push (the generated site is in public/).
   Written guides: add a block to POSTS. "video" is the YouTube video ID from
   src/videos.js, and that video's page will link to the guide.
   Guide body supports: ## headings, - bullet lists, ``` code blocks, `inline code`,
   **bold**, and [links](https://example.com). Date format: "December 18, 2026". */
const SITE = {
  name: "Tech With TJ",
  url: "https://tech-with-tj.techwithtj.workers.dev",   // CHANGE to your custom domain (no trailing slash) when you get one; used for sitemap + share links
  tagline: "PC builds, homelab gear, desk setups, and honest reviews of the tools I actually use.",
  channelUrl: "https://www.youtube.com/@tech_with_tj",
  email: "techwithtj1@gmail.com"
};

/* ---- SPONSORSHIP PAGE: everything on the Sponsorship page lives here ---- */
const SPONSOR = {
  pitch: "Reach people who build, secure, and buy the tech. My audience watches to learn, then acts on what they see.",
  responseTime: "Replies within 24h",
  stats: { subscribers: "409", avgViews: "7.9K", engagement: "51%" },   // real: YouTube Studio via vidIQ, 28 days to Dec 19, 2026
  integrations: [],   // add past sponsors here: { brand, title, format, result, label }. Empty = shows a "first sponsor" card.
  audience: {   // real: YouTube Studio via vidIQ, 28 days to Dec 19, 2026 (share of viewers / of country-attributed views)
    "Age":           [ ["25–34",55.6], ["35–44",35.5], ["45–54",8.9] ],
    "Top countries": [ ["United States",86], ["United Kingdom",5], ["Germany",3], ["Canada",2], ["Other",4] ]
  },
  formats: [   // add rate: "From $X" to any format to show a price
    { name: "Dedicated Deep-Dive Video", length: "8–15 min", rate: "",
      points: ["Full video built around your product", "Hands-on walkthrough with honest takeaways", "Pinned link + description CTA"] },
    { name: "60–90s Mid-Roll Integration", length: "60–90 sec", rate: "",
      points: ["Native read inside a relevant video", "Demo footage of your product", "Pinned link + description CTA"] },
    { name: "YouTube Short + Cross-Post", length: "up to 60 sec", rate: "",
      points: ["Vertical Short on the channel", "Cross-posted to other platforms", "Fast turnaround"] }
  ]
};

/* Optional written guides. Your videos come from videos.js; add a post here only when
   you want a written walkthrough. Set "video" to a video ID from videos.js and that
   video's page links to the guide. Example block (copy, uncomment, edit):
  {
    slug: "my-guide", title: "My guide", date: "December 18, 2026", video: "VIDEO_ID",
    tags: ["Homelab"], summary: "One-line summary.",
    body: `## Heading\nText, - bullets, \`code\`, **bold**, [links](https://example.com)`
  },
*/
const POSTS = [];
/* ============ END EDIT SECTION ============ */
/* Tech With TJ: render + router.
   Part 1 is pure (string in, string out) and is also run by build.mjs to pre-render every page.
   Part 2 (bottom) only runs in a browser: History API routing, hydration and events. */

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safeUrl = u => /^https?:\/\//i.test(u) ? u : '#';

function inline(s){
  s = esc(s);
  return s.replace(/`([^`]+)`/g,'<code>$1</code>')
          .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
          .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,(m,t,u)=>`<a href="${safeUrl(u)}" target="_blank" rel="noopener">${t}</a>`);
}
function md(src){
  const lines = src.split('\n'); let out = '', list = null, code = false, buf = [];
  const close = () => { if(list){ out += `</${list}>`; list = null; } };
  for(const l of lines){
    if(l.trim().startsWith('```')){ if(code){ out += `<pre><code>${esc(buf.join('\n'))}</code></pre>`; buf=[]; code=false; } else { close(); code=true; } continue; }
    if(code){ buf.push(l); continue; }
    let m;
    if((m = l.match(/^##\s+(.*)/))){ close(); out += `<h2>${inline(m[1])}</h2>`; }
    else if((m = l.match(/^[-*]\s+(.*)/))){ if(list!=='ul'){ close(); out += '<ul>'; list='ul'; } out += `<li>${inline(m[1])}</li>`; }
    else if((m = l.match(/^\d+\.\s+(.*)/))){ if(list!=='ol'){ close(); out += '<ol>'; list='ol'; } out += `<li>${inline(m[1])}</li>`; }
    else if(l.trim()===''){ close(); }
    else { close(); out += `<p>${inline(l)}</p>`; }
  }
  close(); return out;
}

const ytThumb = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
const ytBig = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/maxresdefault.jpg`;
const playIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const svg = p => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ic = {
  server: svg('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>'),
  pc: svg('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M8 17h8"/>'),
  desk: svg('<rect x="3" y="4" width="18" height="11" rx="2"/><path d="M8 20h8M12 15v5"/>'),
  yt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>'
};

const fmtDate = d => new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
const fmtDateLong = d => new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
const fmtViews = n => n>=10000 ? (n/1000).toFixed(0)+'K' : n>=1000 ? (n/1000).toFixed(1).replace(/\.0$/,'')+'K' : String(n);
const isoDuration = d => { const p = d.split(':').map(Number); const [h,m,s] = p.length===3 ? p : [0,p[0],p[1]]; return 'PT'+(h?h+'H':'')+(m?m+'M':'')+(s?s+'S':''); };

/* ---------- data ---------- */
const slugify = t => { let s = t.toLowerCase().replace(/&/g,' and ').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); if(s.length>64){ s = s.slice(0,64); const i = s.lastIndexOf('-'); if(i>30) s = s.slice(0,i); } return s.replace(/-+$/,''); };
const V = VIDEOS.map(([id,title,date,type,dur,views]) => ({id,title,date,short:type==='S',dur,views}));
(() => { const used = new Set(); V.forEach(v => { let s = slugify(v.title) || 'video'; if(used.has(s)) s += '-' + v.id.replace(/[^a-z0-9]/gi,'').slice(0,5).toLowerCase(); used.add(s); v.slug = s; v.path = `/videos/${s}/`; }); })();
POSTS.forEach(p => { p.path = `/guides/${p.slug}/`; });
const LONG = V.filter(v=>!v.short), SHORTS = V.filter(v=>v.short);
const totalViews = V.reduce((a,v)=>a+v.views,0);
const PAGE_SIZE = 24;

/* ---------- routing ---------- */
const PAGES = {home:'/', videos:'/videos/', about:'/about/', sponsorship:'/sponsorship/', contact:'/contact/'};
function resolve(path){
  const p = (path.replace(/\/+$/,'') || '/');
  if(p==='/') return {name:'home'};
  let m;
  if(p==='/videos') return {name:'videos'};
  if((m = p.match(/^\/videos\/([^/]+)$/))){ const v = V.find(x=>x.slug===m[1]); return v ? {name:'video', v} : {name:'notfound'}; }
  if((m = p.match(/^\/guides\/([^/]+)$/))){ const g = POSTS.find(x=>x.slug===m[1]); return g ? {name:'guide', g} : {name:'notfound'}; }
  for(const k of ['about','sponsorship','contact']) if(p==='/'+k) return {name:k};
  return {name:'notfound'};
}
const routePath = r => r.name==='video' ? r.v.path : r.name==='guide' ? r.g.path : (PAGES[r.name] || '/');
const navActive = r => ({home:'home',videos:'videos',video:'videos',guide:'videos',about:'about',sponsorship:'sponsorship',contact:'contact'}[r.name] || '');
const NAV = [['home','Home'],['videos','Videos'],['about','About'],['sponsorship','Sponsorship'],['contact','Contact']];
const navHTML = active => NAV.map(([k,l])=>`<a href="${PAGES[k]}" data-r="${k}"${k===active?' class="on" aria-current="page"':''}>${l}</a>`).join('');

/* ---------- page metadata (title, description, share image, structured data) ---------- */
function meta(r){
  const base = SITE.url, name = SITE.name;
  const org = {"@type":"Organization","name":name,"url":base+'/',"logo":base+'/assets/logo.webp',"sameAs":[SITE.channelUrl]};
  const crumbs = items => ({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items.map(([n,u],i)=>({"@type":"ListItem","position":i+1,"name":n,"item":base+u}))});
  let m = {title:name, description:SITE.tagline, image:base+'/assets/og.jpg', type:'website', noindex:false, ld:[]};
  switch(r.name){
    case 'home':
      m.title = `${name} | PC builds, homelab gear & honest tech reviews`;
      m.description = `${SITE.tagline} ${V.length} videos on PC builds, networking, 3D printing, keyboards, mics and more.`;
      m.ld = [{"@context":"https://schema.org","@type":"WebSite","name":name,"url":base+'/'}, Object.assign({"@context":"https://schema.org"}, org)];
      break;
    case 'videos':
      m.title = `All videos | ${name}`;
      m.description = `Browse all ${V.length} videos from ${name}: ${LONG.length} long-form reviews, builds and tutorials plus ${SHORTS.length} Shorts. Search by product or topic.`;
      m.ld = [crumbs([['Home','/'],['Videos','/videos/']])];
      break;
    case 'video': {
      const v = r.v, kind = v.short ? 'Short' : 'video';
      m.title = `${v.title} | ${name}`;
      m.description = `${v.title}. A ${v.dur} ${kind} from ${name}, published ${fmtDateLong(v.date)}. Hands-on tech reviews, PC builds and homelab gear.`;
      m.image = ytBig(v.id); m.type = 'video.other';
      m.ld = [{"@context":"https://schema.org","@type":"VideoObject","name":v.title,"description":m.description,"thumbnailUrl":[ytBig(v.id), ytThumb(v.id)],"uploadDate":v.date,"duration":isoDuration(v.dur),"embedUrl":`https://www.youtube.com/embed/${v.id}`,"url":base+v.path,"publisher":org,"interactionStatistic":{"@type":"InteractionCounter","interactionType":{"@type":"WatchAction"},"userInteractionCount":v.views}},
              crumbs([['Home','/'],['Videos','/videos/'],[v.title,v.path]])];
      break; }
    case 'guide':
      m.title = `${r.g.title} | ${name}`; m.description = r.g.summary; m.type = 'article';
      if(r.g.video) m.image = ytBig(r.g.video);
      m.ld = [{"@context":"https://schema.org","@type":"Article","headline":r.g.title,"description":r.g.summary,"url":base+r.g.path,"author":{"@type":"Person","name":"TJ"},"publisher":org}];
      break;
    case 'about':
      m.title = `About | ${name}`;
      m.description = `Welcome to ${name}. Hands-on tech like PC builds, homelab gear, desk setups, and honest reviews of the tools I actually use.`;
      m.ld = [crumbs([['Home','/'],['About','/about/']])]; break;
    case 'sponsorship':
      m.title = `Sponsor ${name} | Media kit & audience`;
      m.description = `Partner with ${name}. Real channel stats, audience breakdown and sponsorship formats for tech brands.`;
      m.ld = [crumbs([['Home','/'],['Sponsorship','/sponsorship/']])]; break;
    case 'contact':
      m.title = `Contact | ${name}`; m.description = `Get in touch with ${name} for questions, video ideas, or sponsorships.`;
      m.ld = [crumbs([['Home','/'],['Contact','/contact/']])]; break;
    default:
      m.title = `Page not found | ${name}`; m.description = 'That page does not exist.'; m.noindex = true;
  }
  m.url = base + routePath(r);
  return m;
}

/* ---------- page bodies ---------- */
function videoCard(v, i=0){
  return `<a class="card rise" style="animation-delay:${Math.min(i,8)*55}ms" href="${v.path}">
    <div class="thumb"><img class="yt" src="${ytThumb(v.id)}" alt="" width="480" height="360" loading="lazy" onerror="this.remove()">
      <span class="play">${playIcon}</span>
      ${v.short?'<span class="badge short">Short</span>':''}<span class="badge dur">${esc(v.dur)}</span></div>
    <div class="body"><h3>${esc(v.title)}</h3><div class="meta">${fmtDate(v.date)} · ${fmtViews(v.views)} views</div></div></a>`;
}
function guideCard(p, i=0){
  return `<a class="card rise" style="animation-delay:${i*70}ms" href="${p.path}">
    <div class="thumb">${p.video?`<img class="yt" src="${ytThumb(p.video)}" alt="" loading="lazy" onerror="this.remove()">`:'<img class="mark" src="/assets/logo.webp" alt="">'}<span class="badge short">Guide</span></div>
    <div class="body"><div class="meta">${esc(p.date)}</div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
    ${(p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></a>`;
}

function bodyHome(){
  const latest = LONG.slice(0,3);
  const popular = [...LONG].sort((a,b)=>b.views-a.views).slice(0,3);
  return `<div class="wrap">
    <section class="hero">
      <div class="rise"><div class="eyebrow"><i></i>New videos every week</div>
        <h1>Hands-on <span>tech</span>, honestly reviewed.</h1>
        <p>${esc(SITE.tagline)}</p>
        <a class="btn" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">${ic.yt} Subscribe on YouTube</a>
        <a class="btn ghost" href="/videos/">Browse all videos</a>
        <div class="heroStats"><span><b>${V.length}</b> videos</span><span><b>${fmtViews(totalViews)}</b> views</span><span><b>${esc(SPONSOR.stats.subscribers)}</b> subscribers</span></div></div>
      <div class="hero-logo rise" style="animation-delay:120ms"><img src="/assets/logo.webp" alt="Tech With TJ logo" width="720" height="720"></div>
    </section>
    <h2 class="sec">What I cover</h2>
    <div class="topics">
      <div class="topic"><div class="ic">${ic.pc}</div><h3>PC builds</h3><p>Cases, parts, and full builds, from picking components to cable management.</p></div>
      <div class="topic"><div class="ic">${ic.server}</div><h3>Homelab gear</h3><p>NAS boxes, networking, and self-hosted setups I actually run.</p></div>
      <div class="topic"><div class="ic">${ic.desk}</div><h3>Desk setups &amp; reviews</h3><p>Keyboards, mics, monitors, and the gear on my desk, reviewed honestly.</p></div>
    </div>
    <h2 class="sec">Latest videos</h2><div class="grid">${latest.map(videoCard).join('')}</div>
    <h2 class="sec">Most watched</h2><div class="grid">${popular.map(videoCard).join('')}</div>
    <div class="band"><h2>Never miss an upload.</h2><p>New videos land on YouTube every week. Subscribe so you don't miss one.</p>
      <a class="btn" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">${ic.yt} Subscribe</a>
      <a class="btn ghost" href="/sponsorship/">Partner with me</a></div>
  </div>`;
}

/* The videos page shows PAGE_SIZE cards. Pre-rendered HTML also carries a plain list of every
   other video as links (hidden) so crawlers find all of them without running JavaScript. */
function bodyVideos(opts={}){
  const seo = opts.prerender ? `<nav class="seo-links" hidden aria-label="All videos">${V.slice(PAGE_SIZE).map(v=>`<a href="${v.path}">${esc(v.title)}</a>`).join(' ')}</nav>` : '';
  return `<div class="wrap"><h1 class="sec h1sec">All videos</h1>
    ${POSTS.length ? `<h2 class="sub">Written guides</h2><div class="grid" style="margin-bottom:34px">${POSTS.map(guideCard).join('')}</div><h2 class="sub">Videos</h2>` : ''}
    <div class="toolbar"><div class="filters" id="f">
      <button class="on" data-k="all" type="button">All <i>${V.length}</i></button><button data-k="long" type="button">Videos <i>${LONG.length}</i></button><button data-k="short" type="button">Shorts <i>${SHORTS.length}</i></button></div>
      <input class="search" id="q" type="search" placeholder="Search videos…" aria-label="Search videos"></div>
    <div class="grid" id="g">${V.slice(0,PAGE_SIZE).map(videoCard).join('')}</div>
    <div class="more"><span id="count" class="meta">Showing ${PAGE_SIZE} of ${V.length}</span><button class="btn ghost" id="more" type="button">Show more</button></div>${seo}</div>`;
}

function bodyVideo(v){
  const yt = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
  const guide = POSTS.find(p=>p.video===v.id);
  const idx = V.findIndex(x=>x.id===v.id);
  const related = V.filter(x=>x.short===v.short && x.id!==v.id).sort((a,b)=>Math.abs(V.indexOf(a)-idx)-Math.abs(V.indexOf(b)-idx)).slice(0,3);
  return `<div class="wrap"><article class="post rise">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/videos/">Videos</a></nav>
    <div class="meta" style="margin-top:20px">${fmtDate(v.date)} · ${esc(v.dur)} · ${fmtViews(v.views)} views${v.short?' · Short':''}</div>
    <h1>${esc(v.title)}</h1>
    <div class="player${v.short?' vertical':''}" id="pl" data-id="${esc(v.id)}" data-title="${esc(v.title)}"><div class="thumb"><img class="yt" src="${ytThumb(v.id)}" alt="Thumbnail for ${esc(v.title)}" onerror="this.remove()"></div>
      <button class="go" type="button" aria-label="Play video"><span class="play">${playIcon}</span></button></div>
    <p><a class="btn" href="${yt}" target="_blank" rel="noopener">${ic.yt} Watch on YouTube</a>
    ${guide?`<a class="btn ghost" href="${guide.path}">Read the written guide</a>`:''}
    <a class="btn ghost" href="${safeUrl(SITE.channelUrl)}?sub_confirmation=1" target="_blank" rel="noopener">Subscribe</a></p></article>
    <h2 class="sec">More like this</h2><div class="grid">${related.map(videoCard).join('')}</div></div>`;
}

function bodyGuide(p){
  const vid = p.video ? `<p><a class="btn" href="${(V.find(x=>x.id===p.video)||{path:'/videos/'}).path}">${ic.yt} Watch the video</a></p>` : '';
  return `<div class="wrap"><article class="post rise">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/videos/">Videos</a></nav>
    <div class="meta" style="margin-top:20px">${esc(p.date)} ${(p.tags||[]).map(t=>`· ${esc(t)}`).join(' ')}</div>
    <h1>${esc(p.title)}</h1>${vid}
    <div class="prose">${md(p.body)}</div></article></div>`;
}

function bodyAbout(){
  return `<div class="wrap rise"><h2 class="sec">About</h2>
    <div class="about-top"><img src="/assets/logo.webp" alt="Tech With TJ logo" width="720" height="720"><div class="about prose">
    <h1 class="about-h">Welcome to TechWithTJ</h1>
    <p>I'm TJ, and this channel focuses on hands-on tech like PC builds, homelab gear, desk setups, and honest reviews of the tools I actually use.</p>
    <p>If you enjoy seeing how tech fits into real setups, you're in the right place.</p></div></div></div>`;
}

function bodySponsorship(){
  const S = SPONSOR;
  const bars = rows => rows.map(([l,v]) => `<div class="bar"><span>${esc(l)}</span><span class="pct">${Number(v)}%</span><span class="track"><span class="fill" style="--v:${Number(v)}"></span></span></div>`).join('');
  return `<div class="wrap rise">
    <section class="hero" style="grid-template-columns:1fr;padding-bottom:0"><div><div class="eyebrow"><i></i>Media kit</div><h1>Partner with <span>Tech With TJ</span></h1><p>${esc(S.pitch)}</p></div></section>
    <div class="stats">
      <div><b>${esc(S.stats.subscribers)}</b><span>Subscribers</span></div>
      <div><b>${esc(S.stats.avgViews)}</b><span>Views, last 28 days</span></div>
      <div><b>${esc(S.stats.engagement)}</b><span>Engaged-view rate</span></div>
    </div>
    <span class="src">Source: YouTube Studio analytics, 28 days to Dec 19, 2026. Subscribers as of today.</span>

    <h2 class="sec">Brand integrations</h2>
    <div class="spon-grid">${S.integrations.length ? S.integrations.map(i=>`<div class="card"><div class="body">
      <span class="brand">${esc(i.brand)}</span><h3>${esc(i.title)}</h3><span class="fmt">${esc(i.format)}</span>
      <div class="result"><span>${esc(i.label)}</span><b>${esc(i.result)}</b></div></div></div>`).join('') : `<div class="card"><div class="body">
      <span class="brand">Open slot</span><h3>Be the first featured brand</h3><span class="fmt">Early partners get the most attention and a custom-built integration.</span>
      <div class="result"><span>Let's talk</span><a href="/contact/" class="fmt">Get in touch →</a></div></div></div>`}</div>

    <h2 class="sec">Audience</h2>
    <div class="spon-grid">${Object.entries(S.audience).map(([k,rows])=>`<div class="panel"><h3>${esc(k)}</h3>${bars(rows)}</div>`).join('')}</div>
    <span class="src">Source: YouTube Studio analytics, same 28 days. Country shares are of views YouTube attributes to a country.</span>

    <h2 class="sec">Sponsorship formats</h2>
    <div class="spon-grid">${S.formats.map(f=>`<div class="card tier"><div class="body">
      <span class="len">${esc(f.length)}${f.rate ? ' · ' + esc(f.rate) : ''}</span><h3>${esc(f.name)}</h3>
      <ul>${f.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div></div>`).join('')}</div>

    <h2 class="sec">Book a sponsorship</h2>
    <div class="contact"><h3>Let's plan your integration.</h3>
      <p>Send a short note with your product, goal, and timeline. ${esc(S.responseTime)}.</p>
      <div class="email-box">${esc(SITE.email)}</div>
      <button class="btn" type="button" id="copy">Copy Booking Email</button>
      <a class="btn ghost" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">YouTube channel ↗</a></div>
  </div>`;
}

function bodyContact(){
  return `<div class="wrap rise"><h2 class="sec">Contact</h2><div class="about prose">
    <h1 class="about-h">Get in touch</h1>
    <p>Questions, video ideas, or just want to say hi? Email me at <strong>${esc(SITE.email)}</strong>.</p>
    <p>Looking to sponsor a video? Check the <a href="/sponsorship/">Sponsorship</a> page.</p>
    <p><a class="btn" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">${ic.yt} YouTube channel</a></p></div></div>`;
}

function bodyNotFound(){
  return `<div class="wrap rise"><div class="about prose" style="margin-top:80px"><h1 class="about-h">Page not found</h1>
    <p>That page doesn't exist, or the video moved.</p>
    <p><a class="btn" href="/">Go home</a><a class="btn ghost" href="/videos/">Browse all videos</a></p></div></div>`;
}

function body(r, opts){
  switch(r.name){
    case 'home': return bodyHome();
    case 'videos': return bodyVideos(opts);
    case 'video': return bodyVideo(r.v);
    case 'guide': return bodyGuide(r.g);
    case 'about': return bodyAbout();
    case 'sponsorship': return bodySponsorship();
    case 'contact': return bodyContact();
    default: return bodyNotFound();
  }
}

/* ============ Part 2: browser only ============ */
if(typeof window !== 'undefined' && typeof document !== 'undefined'){
(() => {
  const $app = document.getElementById('app');
  const root = document.documentElement;
  let toastT;
  const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(()=>t.classList.remove('show'), 2200); };
  const setMeta = (id, attr, val) => { const el = document.getElementById(id); if(el) el.setAttribute(attr, val); };

  function bind(r){
    if(r.name==='sponsorship'){
      document.getElementById('copy').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(SITE.email); toast('Email copied: ' + SITE.email); }
        catch(e){ toast('Select and copy the email shown on the page'); }
      });
    }
    if(r.name==='video'){
      const pl = document.getElementById('pl');
      pl.querySelector('.go').addEventListener('click', () => {
        pl.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(pl.dataset.id)}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(pl.dataset.title)}"></iframe>`;
      });
    }
    if(r.name==='videos'){
      let kind = 'all', q = '', shown = PAGE_SIZE;
      const g = document.getElementById('g'), more = document.getElementById('more'), count = document.getElementById('count');
      const draw = () => {
        const needle = q.trim().toLowerCase();
        const list = V.filter(v => (kind==='all' || (kind==='short')===v.short) && (!needle || v.title.toLowerCase().includes(needle)));
        g.innerHTML = list.length ? list.slice(0,shown).map((v,i)=>videoCard(v,i)).join('') : '<div class="empty">No videos match that search.</div>';
        count.textContent = `Showing ${Math.min(shown,list.length)} of ${list.length}`;
        more.style.display = list.length>shown ? '' : 'none';
      };
      document.getElementById('f').addEventListener('click', e => {
        const b = e.target.closest('button'); if(!b) return; kind = b.dataset.k; shown = PAGE_SIZE;
        document.querySelectorAll('#f button').forEach(x=>x.classList.toggle('on',x===b)); draw();
      });
      document.getElementById('q').addEventListener('input', e => { q = e.target.value; shown = PAGE_SIZE; draw(); });
      more.addEventListener('click', () => { shown += PAGE_SIZE; draw(); });
    }
  }

  function render(path, first){
    const r = resolve(path), m = meta(r);
    document.title = m.title;
    setMeta('m-desc','content',m.description); setMeta('m-canon','href',m.url);
    setMeta('og-title','content',m.title); setMeta('og-desc','content',m.description);
    setMeta('og-url','content',m.url); setMeta('og-image','content',m.image); setMeta('og-type','content',m.type);
    setMeta('tw-image','content',m.image); setMeta('m-robots','content',m.noindex?'noindex':'index,follow');
    const ld = document.getElementById('ld'); if(ld) ld.textContent = JSON.stringify(m.ld);
    // first load: the page is already pre-rendered; skip replaying entrance animations
    if(first) root.classList.add('no-anim');
    $app.innerHTML = body(r);
    bind(r);
    document.getElementById('nav').innerHTML = navHTML(navActive(r));
    if(!first) window.scrollTo(0,0);
    else requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('no-anim')));
  }

  function go(url){
    const u = new URL(url, location.origin);
    history.pushState(null, '', u.pathname + u.search);
    render(u.pathname, false);
  }

  // same-site links navigate without a page reload
  document.addEventListener('click', e => {
    if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if(!a || a.target==='_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if(u.origin!==location.origin || !a.getAttribute('href').startsWith('/')) return;
    e.preventDefault();
    if(u.pathname===location.pathname && !u.search){ window.scrollTo({top:0,behavior:'smooth'}); return; }
    go(a.href);
  });
  addEventListener('popstate', () => render(location.pathname, false));

  // old #hash links (shared before clean URLs existed) -> clean paths
  if(location.hash.length > 1){
    const h = location.hash.slice(1); let to = null, m;
    if(PAGES[h]) to = PAGES[h];
    else if((m = h.match(/^video-(.+)$/))){ const v = V.find(x=>x.id===m[1]); if(v) to = v.path; }
    else if((m = h.match(/^post-(.+)$/))){ const g = POSTS.find(x=>x.slug===m[1]); if(g) to = g.path; }
    if(to) history.replaceState(null,'',to);
  }
  document.getElementById('yr').textContent = new Date().getFullYear();
  render(location.pathname, true);
})();
}
