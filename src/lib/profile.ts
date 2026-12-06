export const profile = {
  name: "Zubair Ahmed",
  email: "zasoomro111@gmail.com",
  site: "https://zubair-nine.vercel.app",
  school: "FAST NUCES",
  location: "Pakistan",
  links: [
    { label: "GitHub", handle: "Zubair1s", href: "https://github.com/Zubair1s" },
    {
      label: "LinkedIn",
      handle: "in/zubair-ahmed",
      href: "https://www.linkedin.com/in/zubair-ahmed-a4488b30a/",
    },
    { label: "Codeforces", handle: "Soomro", href: "https://codeforces.com/profile/Soomro" },
    { label: "LeetCode", handle: "soomro1", href: "https://leetcode.com/u/soomro1/" },
  ],
} as const;

export type Experiment = {
  no: string;
  year: string;
  field: string;
  title: string;
  tagline: string;
  question: string;
  method: string;
  result: string;
  stack: string[];
  repo?: string;
  live?: string;
};

export const experiments: Experiment[] = [
  {
    no: "01",
    year: "2026",
    field: "Web app",
    title: "SnowPaws",
    tagline: "Paste a link, the bear fetches it",
    question:
      "Saving a clip from YouTube, TikTok or Instagram usually means ad-stuffed sites and sign-up walls. Can it be one paste and done?",
    method:
      "Paste a link from YouTube, TikTok, Instagram, Snapchat, X and more, pick a quality from 360p to 4K or audio only (MP3, M4A, Opus, WAV), and it streams straight to your device.",
    result: "Free, no sign-up, no ads, and nothing is kept on the server.",
    stack: ["Next.js", "Media streaming", "Web app"],
    live: "https://snowpaws.vercel.app",
  },
  {
    no: "02",
    year: "2026",
    field: "Signal processing",
    title: "Fathom",
    tagline: "WiFi motion sensing with nothing but your PC",
    question:
      "Can an ordinary laptop tell when someone walks through a room, with no camera, microphone or extra hardware?",
    method:
      "Sample the WiFi signal strength between the PC and the router several times a second, learn the room's calm baseline during a 10-second calibration, then flag movement when short-window variation crosses the trigger point.",
    result:
      "Live motion detection in a browser dashboard, shipped as a single Windows .exe with zero dependencies. Nothing leaves the machine.",
    stack: ["Python", "Signal processing", "Live dashboard", "Windows"],
    repo: "https://github.com/Zubair1s/fathom-wifi-motion",
  },
  {
    no: "03",
    year: "2026",
    field: "Computer vision",
    title: "Fake Payment Screenshot Detector",
    tagline: "Catching edited receipts before the goods ship",
    question:
      "Scammers send edited payment screenshots. Can software flag the fakes before a seller hands anything over?",
    method:
      "Extract text with EasyOCR, find the payment amount, check that alignment and layout match a real receipt, and hunt for OpenCV edge anomalies that point to Canva-style edits.",
    result:
      "Each check feeds a fake-probability score, so no single weak signal decides the verdict on its own.",
    stack: ["Python", "OpenCV", "EasyOCR", "NumPy"],
    repo: "https://github.com/Zubair1s/Fake-Screenshot-Detector-Python-Simple",
  },
  {
    no: "04",
    year: "2025",
    field: "Systems",
    title: "Linux Task Manager",
    tagline: "A process monitor with a server and alerts",
    question: "How do you watch running Linux machines and know the moment one overheats?",
    method:
      "Nodes report running processes, total CPU usage and CPU temperature to a server over sockets, and a Raylib GUI draws it all live.",
    result: "Alerts fire as soon as CPU temperature or a process crosses its threshold.",
    stack: ["C", "C++", "Raylib", "Sockets", "Linux"],
    repo: "https://github.com/Zubair1s/Task-Manager-For-Linux-using-C-RAYLIB-and-Server-Model-",
  },
  {
    no: "05",
    year: "2025",
    field: "Open source",
    title: "PyMapsHelper",
    tagline: "OpenStreetMap, without the paperwork",
    question: "OpenStreetMap is free, but its APIs are scattered. Can one small library make them pleasant?",
    method:
      "Wrap geocoding, reverse geocoding, nearby-place search and routing behind one clean Python API, and render results on interactive folium maps.",
    result: "Distance, travel time and a map with markers in a few lines of Python.",
    stack: ["Python", "OpenStreetMap", "requests", "folium"],
    repo: "https://github.com/Zubair1s/pymapshelper",
  },
];

export const sideProjects = [
  { title: "MeetUp Chat", note: "multi-room chat over WebSockets", stack: "Flask · Socket.IO", repo: "https://github.com/Zubair1s/flaskchatapp" },
  { title: "TankGame", note: "2D tank battles, built around OOP", stack: "C++ · Raylib", repo: "https://github.com/Zubair1s/TankGame" },
  { title: "Lexical Analyzer", note: "tokenizer for a compiler front end", stack: "C++", repo: "https://github.com/Zubair1s/Lexical-Analyzer-in-C-" },
  { title: "Wallet Woes", note: "desktop expense tracker", stack: "customtkinter · SQLite", repo: "https://github.com/Zubair1s/Wallet-Woes" },
  { title: "3-Way Disease Classifier", note: "ocular diagnosis with 3-way decision theory", stack: "scikit-learn · Streamlit" },
];

export const toolbox = [
  { label: "Languages", items: ["Python", "C/C++", "JavaScript", "SQL", "Bash"], mark: ["Python", "C/C++"] },
  { label: "ML & data", items: ["TensorFlow", "scikit-learn", "OpenCV", "CNNs", "Pandas", "NumPy"], mark: ["OpenCV"] },
  { label: "Web & APIs", items: ["Flask", "FastAPI", "Socket.IO", "React", "Node.js"], mark: ["Flask"] },
  { label: "Infra", items: ["Linux", "Docker", "AWS", "Git", "MongoDB", "Firebase"], mark: ["Linux"] },
];

export const wins = [
  { place: "1st", title: "FAST Problem Solving Competition", year: "2025", note: "Top of the board at FAST NUCES's flagship contest." },
  { place: "2nd", title: "FAST Problem Solving Competition", year: "2024", note: "Runner-up, and the warm-up for next year." },
  { place: "ICPC", title: "ICPC Asia Regional", year: "Contestant", note: "Represented FAST NUCES at the regional round." },
  { place: "24h", title: "IEEE Xtreme", year: "2024 & 2025", note: "IEEE's global 24-hour programming marathon, twice." },
];

export const certs = [
  { title: "AWS Cloud Clubs Workshop", by: "Amazon Web Services" },
  { title: "Introduction to Git & GitHub", by: "Google" },
  { title: "Google AI Essentials", by: "Google" },
  { title: "Front-End Development", by: "Meta" },
];

export const education = [
  { years: "2023 – 2027", what: "BS Computer Science", where: "FAST NUCES" },
  { years: "2021 – 2023", what: "FSc Pre-Engineering", where: "SONA School, Mirpur Mathelo" },
];
