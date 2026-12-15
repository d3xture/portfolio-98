// Everything the site says about Harris lives here, so every window tells the same story.
// Keep it factual: this site is public.

export const LINKS = {
  github: 'https://github.com/sourceHarris',
  linkedin: 'https://linkedin.com/in/sourceharris',
  filmhex: 'https://filmhex.com',
  hidayah: 'https://github.com/sourceHarris/hidayah',
  mlSpec: 'https://github.com/sourceHarris/machine-learning-specialization',
  spacex: 'https://github.com/sourceHarris/spacex-falcon9-capstone',
  ironpulse: 'https://github.com/sourceHarris/IronPulse-Fitness',
};

export const PROFILE = {
  name: 'Harris',
  title: 'Data Scientist & AI/ML Engineer',
  tagline: 'Python, machine learning and data analysis.',
  location: 'Kohat, Pakistan',
  education: 'BSc Software Engineering, KUST',
  about:
    'Data scientist and AI/ML engineer who works in Python. I analyse data, train and evaluate models, ' +
    'and build retrieval-augmented AI that answers from real sources. My final year project, Hidayah, ' +
    'searches 18,265 Quran and Hadith records and answers with citations. Right now I build the AI ' +
    'features for Findustad.',
  certs: [
    'Machine Learning Specialization - DeepLearning.AI',
    'IBM Data Science Professional Certificate',
  ],
  activities: ['Aspire Leaders Program - participant'],
};

// Ordered by depth of experience. Keep the first group short: it shows in MS-DOS sysinfo.
export const SKILLS = [
  { group: 'Core', items: ['Python', 'SQL', 'Jupyter', 'Git'] },
  { group: 'Data Analysis', items: ['pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Plotly & Dash', 'Power BI'] },
  { group: 'Machine Learning', items: ['scikit-learn', 'TensorFlow / Keras', 'Model evaluation', 'Leakage-safe data splits'] },
  { group: 'AI & NLP', items: ['RAG pipelines (LangChain)', 'FAISS vector search', 'Sentence-Transformers', 'Hugging Face Transformers'] },
  { group: 'Supporting', items: ['FastAPI', 'PostgreSQL', 'React Native (Expo) front-ends'] },
];

export const RESUME = `HARRIS
Data Scientist & AI/ML Engineer
Kohat, Pakistan
github.com/sourceHarris | linkedin.com/in/sourceharris

SUMMARY
-------
Data scientist and AI/ML engineer working in
Python. I analyse data, train and evaluate
models, and build retrieval-augmented AI that
answers from real sources, with citations.

EDUCATION
---------
BSc Software Engineering
Kohat University of Science & Technology (KUST)

PROJECTS
--------
Hidayah 2.0 - AI Islamic companion (Final Year Project)
 - Python RAG pipeline: Sentence-Transformers
   embeddings + FAISS search over 18,265 curated
   Quran and Hadith records
 - Emotion model (DistilRoBERTa) and question
   routing before retrieval
 - Grounded answers only from retrieved text,
   every quote cited; guardrails for rulings
 - Served with FastAPI + PostgreSQL; I also built
   the React Native app that uses it

Findustad - AI service-intake assistant
(team project, I build the AI features)
 - Maps requests in English, Urdu or Roman Urdu
   to 6 categories / 33 services, or asks to
   clarify
 - Built an independently labelled 50-message
   Roman Urdu benchmark to evaluate it

SpaceX Falcon 9 landing prediction
(IBM Data Science capstone)
 - Data from the SpaceX API and web scraping
 - EDA with SQL, pandas and Folium maps
 - Interactive Plotly Dash dashboard
 - Compared classification models with grid
   search on a fixed train/test split

Handwritten digit classifier (TensorFlow)
 - Neural network for 0 vs 1: 1,763 of 1,764
   unseen test images correct

IronPulse - gym class recommender data pipeline
 - 5,000 synthetic bookings, cleaning, and a
   member-level 70/15/15 split with leakage checks

Python practice
 - 100 Days of Python and Python Bootcamp
   exercises, on GitHub

SKILLS
------
${SKILLS.map((s) => `${s.group}: ${s.items.join(', ')}`).join('\n')}

CERTIFICATIONS
--------------
${PROFILE.certs.map((c) => `- ${c}`).join('\n')}

ACTIVITIES
----------
${PROFILE.activities.map((a) => `- ${a}`).join('\n')}

ALSO
----
Colorist and founder of FilmHex (filmhex.com)
`;

export const HIDAYAH_README = `HIDAYAH 2.0 - README.TXT
========================
Final Year Project - BSc Software Engineering, KUST

WHAT IT IS
----------
Hidayah is an Islamic companion app for Android, iOS and
the web. It brings the Quran, Hadith, prayer and daily
practice together, with an AI assistant for reflection
that answers from real sources instead of guessing.

FEATURES
--------
- Complete Quran offline: 114 surahs / 6,236 ayahs in
  Uthmani Arabic, Urdu (Jalandhry) and English (Sahih
  International), with search, bookmarks and text sizing
- Streamed recitation (Mishary Alafasy, Abdul Basit)
  with play, pause and ayah-by-ayah continuation
- 10 Hadith collections (36,104 Arabic narrations),
  chapter browsing, number lookup and translations
- Prayer times for your chosen city and method (AlAdhan)
- Qibla direction from your location
- Tasbih counter, personal du'a book, daily checklist
  and a tracker with streaks and 30-day history
- AI companion with saved, shareable replies

HOW THE AI WORKS
----------------
The AI runs on a Python FastAPI server:

1. An emotion model (DistilRoBERTa) reads the tone of
   the question so the reply can open with empathy.
2. The question is classified and routed (greeting,
   knowledge question, etc).
3. Retrieval: the question is embedded with
   all-MiniLM-L6-v2 and searched with FAISS over a
   curated dataset of 18,265 Quran and Hadith records.
4. A hosted language model writes the answer at
   temperature 0, using ONLY the retrieved text, and
   every quote carries its citation.
5. Guardrails: no fatwas or rulings, no role-play, and
   a fixed fallback when the sources don't cover it.

TECH STACK
----------
AI/ML:   Python, LangChain, FAISS,
         Sentence-Transformers, Hugging Face
         Transformers (DistilRoBERTa)
Server:  FastAPI, SQLAlchemy, PostgreSQL
App:     React Native, Expo (the front-end)

ABOUT HIDAYAH.EXE (THIS DEMO)
-----------------------------
Hidayah.exe runs the real app's web build inside a
phone window. It is a guest demo:

- Works here: Quran, recitation, Hadith, prayer times,
  tasbih, du'a, checklist, tracker
- Not running here: the AI companion and accounts.
  They need the Python server, which isn't hosted for
  this portfolio. The chat explains this if you try it.
- Qibla needs a phone compass, so it's limited on a PC.
- Anything you save stays in your own browser.

SOURCE
------
github.com/sourceHarris/hidayah
`;

export const FINDUSTAD_README = `FINDUSTAD - README.TXT
======================
Team project - I build the AI features.

WHAT IT IS
----------
Findustad connects people with skilled local service
providers - the "ustads" - in Pakistan. A customer
describes the job, providers get it as a lead, and
the right ustad takes it on.

THE APP
-------
- Customers post service requests and follow them
- Providers switch to ustad mode, set up a profile
  and receive matching leads
- Wallet for providers, and an admin panel
- English and Urdu interface
- Built with React Native (Expo) and Supabase

MY PART: THE AI SERVICE-INTAKE ASSISTANT
----------------------------------------
People describe jobs in their own words - often in
Roman Urdu ("AC thanda nahi kar raha"). The assistant
turns that into the right service request:

1. Reads a message in English, Urdu or Roman Urdu.
2. Picks the matching service from Findustad's catalog
   (6 categories, 33 services), or asks a clarifying
   question when the message is ambiguous.
3. Sends anything it can't place to the normal
   request form.

Safety rules: it never quotes prices, diagnoses
faults, gives repair instructions or promises that a
provider is available. It only works from the
verified catalog.

Evaluation: an independently labelled benchmark of
50 Roman Urdu messages covering all 33 services,
spelling variations, clarification cases and
unsupported requests. It runs as a Supabase Edge
Function, switched off until it passes review.

STATUS
------
In development. A live demo will appear in this
folder later, like Hidayah.exe.
`;

export const ML_NOTE = `MACHINE LEARNING SPECIALIZATION
===============================
DeepLearning.AI (Coursera) - notes, labs and projects.

Courses
- Supervised ML: regression and classification
- Advanced learning algorithms: neural networks,
  TensorFlow
- Unsupervised learning, recommenders and
  reinforcement learning

Project: handwritten digit classifier (0 vs 1)
- TensorFlow network: 784 -> 25 -> 15 -> 1 (sigmoid)
- Trained on Kaggle's Digit Recognizer data with a
  hand-written 80/20 split
- 1,763 of 1,764 unseen test images correct (99.94%)
- Binary 0-vs-1 only, not full ten-digit recognition

Source: github.com/sourceHarris/machine-learning-specialization
`;

export const SPACEX_NOTE = `SPACEX FALCON 9 - FIRST-STAGE LANDING
=====================================
IBM Applied Data Science capstone.

Question: will the first stage come back?

- Collected launch data from the SpaceX API and
  by scraping Wikipedia
- Explored it with SQL (SQLite) and Python
- Folium map of launch sites with site statistics
- Interactive Dash dashboard: sites, outcomes,
  payload
- Trained and compared classification models with
  a fixed train/test split and grid search

Dataset: the course's historical snapshot, 90
launches (2010-2020).

Source: github.com/sourceHarris/spacex-falcon9-capstone
`;

export const IRONPULSE_NOTE = `IRONPULSE - CLASS RECOMMENDER DATA
==================================
A data pipeline for a gym class recommender.

- Generates 5,000 synthetic bookings with realistic
  patterns (class popularity, time-of-day attendance)
- Cleans missing values
- Splits by MEMBER, not by row (70/15/15), so the
  model never sees the same person in training and
  testing
- Set-intersection checks prove zero leakage

Source: github.com/sourceHarris/IronPulse-Fitness
`;

export const FILMHEX_NOTE = `FILMHEX
=======
Outside of software, I'm a colorist and the founder
of FilmHex, a colour grading brand.

- Manual, node-based grading in DaVinci Resolve
- Teaching colour grading to beginners on YouTube

filmhex.com
`;

export const HELP_TEXT = `WELCOME TO HARRIS 98 - HELP.TXT
===============================
This portfolio is a working Windows 98 desktop.

GETTING AROUND
- Double-click desktop icons (one click works too)
- Drag windows by their title bar, resize from the
  bottom-right corner
- The taskbar shows open windows; click to switch

START HERE
- My Computer ....... who I am
- Resume.txt ........ my resume
- My Projects ....... Hidayah, Findustad, data science
- Internet Explorer . my homepage, the 1998 way

TRY THESE
- My Projects > Hidayah > Hidayah.exe runs my real app
- Start > Run... and type: hidayah, resume, cmd, ie
- MS-DOS Prompt: type "help"
- Winamp plays original chiptunes
- Start > Settings > Display Properties for wallpapers
- Leave it idle for a minute...

Made with React and Vite. github.com/sourceHarris
`;

export const RECYCLE_NOTES = {
  luts: `LUTs.zip
========
Deleted.

Every grade I make is built by hand, node by node.
`,
  bugs: `bugs.txt
========
All fixed.

(Probably.)
`,
  final: `portfolio_FINAL_final_v7.html
=============================
Replaced by the one you're using now.
`,
};
