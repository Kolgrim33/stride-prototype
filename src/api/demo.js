// Hardcoded sample catalogue from the fabber04 fork: clubs, mentors and lessons. It lives in the app,
// not in Firestore. remote.js merges it into every snapshot; real rows from the server win.
// Bios and counts are sample copy.
export const demoClubs = [
  {
    "id": "football",
    "mentorId": "farai",
    "name": "Football Academy",
    "type": "Sport",
    "day": 6,
    "time": "9:00 am",
    "when": "Saturdays, 9:00 am",
    "short": "Sat, 9:00 am",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Coach · Farai M.",
    "session": "Training session",
    "confirmer": "Coach",
    "note": "Coaches confirm attendance.",
    "about": "Weekly training with a checked coach. Your guardian approves before you join, and sees every session the coach confirms.",
    "cost": {
      "price": "Free to join",
      "note": "Boots and kit covered by the Stride youth fund"
    },
    "spots": null
  },
  {
    "id": "coders",
    "mentorId": "fabulous",
    "name": "Junior Coders",
    "type": "Tech",
    "day": 3,
    "time": "4:30 pm",
    "when": "Wednesdays, 4:30 pm",
    "short": "Wed, 4:30 pm",
    "ages": "Ages 13 to 17",
    "range": "13–17",
    "lead": "Mentor · Fabilous L.",
    "session": "Coding session",
    "confirmer": "Mentor",
    "note": "Led by checked student mentors.",
    "about": "Build small apps and games with student mentors who have passed ID and safeguarding checks.",
    "cost": {
      "price": "Free to join",
      "note": "Laptops provided at every session"
    },
    "spots": 4
  },
  {
    "id": "robotics",
    "mentorId": "ruvimbo",
    "name": "Robotics & AI",
    "type": "STEM",
    "day": 5,
    "time": "4:00 pm",
    "when": "Fridays, 4:00 pm",
    "short": "Fri, 4:00 pm",
    "ages": "Ages 12 to 16",
    "range": "12–16",
    "lead": "Mentor · Ruvimbo K.",
    "session": "Build session",
    "confirmer": "Mentor",
    "note": "Hands-on projects and real AI ideas.",
    "about": "Hands-on robot builds and simple AI projects in small groups, led by checked mentors.",
    "cost": {
      "price": "Free to join",
      "note": "Robot kits covered by a local sponsor"
    },
    "spots": 2
  },
  {
    "id": "vocational",
    "mentorId": "blessing",
    "name": "Vocational Training",
    "type": "Career",
    "day": 6,
    "time": "10:00 am",
    "when": "Saturdays, 10:00 am",
    "short": "Sat, 10:00 am",
    "ages": "Ages 13 to 17",
    "range": "13–17",
    "lead": "Trainer · Blessing T.",
    "session": "Workshop",
    "confirmer": "Trainer",
    "note": "Practical skills for future work readiness.",
    "about": "Practical skills like basic carpentry, tailoring and repairs, taught by checked trainers.",
    "cost": {
      "price": "Free to join",
      "note": "Tools and materials covered by a local sponsor"
    },
    "spots": 1
  },
  {
    "id": "chess",
    "mentorId": "simba",
    "name": "Chess Club",
    "shortName": "Chess",
    "type": "Study",
    "day": 2,
    "time": "4:00 pm",
    "when": "Tuesdays, 4:00 pm",
    "short": "Tue, 4:00 pm",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Coach · Simba D.",
    "session": "Club session",
    "confirmer": "Coach",
    "note": "Coaches confirm attendance.",
    "about": "Boards, clocks and quiet games for beginners and players who already compete.",
    "verified": true,
    "sessionFeeCents": 0,
    "currency": "USD",
    "cost": {
      "price": "Free to join",
      "note": "Boards and clocks provided"
    },
    "spots": null
  },
  {
    "id": "debate",
    "mentorId": "tariro",
    "name": "Debate Club",
    "shortName": "Debate",
    "type": "Study",
    "day": 4,
    "time": "6:00 pm",
    "when": "Thursdays, 6:00 pm",
    "short": "Thu, 6:00 pm",
    "ages": "Ages 13 to 17",
    "range": "13–17",
    "lead": "Coach · Tariro N.",
    "session": "Debate session",
    "confirmer": "Coach",
    "note": "Coaches confirm attendance.",
    "about": "Prepared motions, short speeches and respectful argument.",
    "verified": true,
    "sessionFeeCents": 0,
    "currency": "USD",
    "cost": { "price": "Free", "note": "A guardian approves before a teen joins" },
    "spots": null
  },
  {
    "id": "choir",
    "mentorId": "nyasha",
    "name": "Community Choir",
    "type": "Arts",
    "day": 4,
    "time": "4:30 pm",
    "when": "Thursdays, 4:30 pm",
    "short": "Thu, 4:30 pm",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Leader · Nyasha P.",
    "session": "Rehearsal",
    "confirmer": "Leader",
    "note": "Leaders confirm attendance.",
    "about": "Weekly rehearsals and local performances with a checked choir leader.",
    "cost": {
      "price": "Free to join",
      "note": "Transport to performances covered"
    },
    "spots": null
  },
  {
    "id": "netball",
    "mentorId": "chipo",
    "name": "Netball Club",
    "type": "Sport",
    "day": 1,
    "time": "4:00 pm",
    "when": "Mondays, 4:00 pm",
    "short": "Mon, 4:00 pm",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Coach · Chipo G.",
    "session": "Training session",
    "confirmer": "Coach",
    "note": "Coaches confirm attendance.",
    "about": "Weekly netball training and friendly matches with a checked coach.",
    "cost": {
      "price": "$2 a term",
      "note": "Waived for any family who asks"
    },
    "spots": null
  },
  {
    "id": "arise",
    "mentorId": "nomalanga",
    "name": "Arise and Shine",
    "shortName": "Arise and Shine",
    "type": "Career",
    "day": 1,
    "time": "5:30 pm",
    "when": "Mondays, 5:30 pm",
    "short": "Mon, 5:30 pm",
    "lead": "Director · Nomalanga S.",
    "session": "Mentorship session",
    "confirmer": "Director",
    "note": "The programme director confirms attendance.",
    "about": "After-school mentorship in schoolwork, confidence and life skills, led by programme director Nomalanga Sibanda."
  },
  {
    "id": "wild",
    "mentorId": "rutendo",
    "name": "WILD",
    "shortName": "WILD",
    "type": "Career",
    "day": 6,
    "time": "11:00 am",
    "when": "Saturdays, 11:00 am",
    "short": "Sat, 11:00 am",
    "lead": "Facilitator · Rutendo C.",
    "session": "Activity session",
    "confirmer": "Facilitator",
    "note": "The lead facilitator confirms attendance.",
    "about": "Women’s Institute for Leadership Development, based in Bulawayo."
  },
  {
    "id": "rail",
    "mentorId": "mandla",
    "name": "Rail of Hope",
    "shortName": "Rail of Hope",
    "type": "Career",
    "day": 2,
    "time": "5:30 pm",
    "when": "Tuesdays, 5:30 pm",
    "short": "Tue, 5:30 pm",
    "lead": "Coordinator · Mandla P.",
    "session": "Mentorship session",
    "confirmer": "Coordinator",
    "note": "The community coordinator confirms attendance.",
    "about": "Community mentoring for teens in Bulawayo."
  },
  {
    "id": "emzini",
    "name": "Emzini weCode",
    "shortName": "Emzini weCode",
    "type": "Tech",
    "day": 5,
    "time": "5:30 pm",
    "when": "Fridays, 5:30 pm",
    "short": "Fri, 5:30 pm",
    "ages": "Ages 13 to 17",
    "range": "13–17",
    "mentorId": "eric",
    "lead": "Founder · Eric K.",
    "session": "Coding session",
    "confirmer": "Founder",
    "note": "The founder leads the programme.",
    "about": "Computer science and mentorship from Emzini weCode, started in Bulawayo in 2019 by founder Eric Khumalo."
  },
  {
    "id": "jci",
    "mentorId": "anesu",
    "name": "JCI",
    "shortName": "JCI",
    "type": "Career",
    "day": 6,
    "time": "2:00 pm",
    "when": "Saturdays, 2:00 pm",
    "short": "Sat, 2:00 pm",
    "ages": "Ages 14 to 17",
    "range": "14–17",
    "lead": "Mentor · Anesu C.",
    "session": "Leadership session",
    "confirmer": "Mentor",
    "note": "The mentorship chair confirms attendance.",
    "about": "Leadership, public speaking and community projects with JCI Zimbabwe."
  },
  {
    "id": "nareve",
    "mentorId": "tawanda",
    "name": "Nareve Football Club",
    "shortName": "Nareve FC",
    "type": "Sport",
    "day": 0,
    "time": "9:00 am",
    "when": "Sundays, 9:00 am",
    "short": "Sun, 9:00 am",
    "lead": "Head coach · Tawanda N.",
    "session": "Training session",
    "confirmer": "Head coach",
    "note": "The head coach confirms attendance.",
    "about": "Club training with Nareve Football Club, led by head coach Tawanda Ndlovu."
  },
  {
    "id": "magwegwe",
    "mentorId": "sibusisiwe",
    "name": "Magwegwe Youth Centre",
    "shortName": "Magwegwe",
    "type": "Arts",
    "day": 3,
    "time": "3:30 pm",
    "when": "Wednesdays, 3:30 pm",
    "short": "Wed, 3:30 pm",
    "lead": "Manager · Sibusisiwe D.",
    "session": "Centre session",
    "confirmer": "Manager",
    "note": "The centre manager confirms attendance.",
    "about": "Supervised arts and activity sessions at Magwegwe Youth Centre in Old Magwegwe."
  }
].map((club) => ({
  ages: "Ages 12 to 17",
  range: "12–17",
  verified: true,
  sessionFeeCents: 0,
  currency: "USD",
  cost: { price: "Free", note: "A guardian approves before a teen joins" },
  spots: null,
  ...club
}));

export const demoMentors = [
  {
    "id": "fabulous",
    "name": "Fabilous Lashidi",
    "short": "Fabilous L.",
    "first": "Fabilous",
    "initials": "FL",
    "photo": "mentors/fabulous.jpg",
    "avatar": "mentors/fabulous-face.jpg",
    "role": "Project Director at Enactus NUST",
    "badge": "Stride Verified Mentor",
    "since": "Harare, Zimbabwe",
    "linkedin": "https://www.linkedin.com/in/fabilous-lashidi-571ab0259/",
    "stats": [
      {
        "value": "NUST",
        "label": "studies at"
      },
      {
        "value": "Enactus",
        "label": "directs"
      },
      {
        "value": "Harare",
        "label": "based in"
      }
    ],
    "bio": "Fabilous Lashidi is a computer science student at the National University of Science and Technology and Project Director at Enactus NUST, in Harare. He builds AI products for communities in Zimbabwe, including work with CT Flex, which won at the African Insurance Exchange 2026, and PocketLedger, which won Hack for Humanity Harare 2026. He holds a data science certification from the Matsuo-Iwasawa Laboratory at the University of Tokyo and completed an ethical hacking and cyber defence bootcamp at ThreatVector Security Academy.",
    "parentNote": "Guardians can read every message on Stride.",
    "teaches": [
      "Python",
      "Computer science",
      "Problem solving",
      "Version control"
    ],
    "checks": [
      "ID verified",
      "Safeguarding training complete",
      "Approved by the Junior Coders club",
      "References checked"
    ],
    "listed": true
  },
  {
    "id": "charlene",
    "name": "Charlene Mtetwa",
    "short": "Charlene M.",
    "first": "Charlene",
    "initials": "CM",
    "photo": "mentors/charlene.jpg",
    "avatar": "mentors/charlene-face.jpg",
    "role": "Secretary General at Enactus NUST",
    "badge": "Stride Verified Mentor",
    "since": "Harare, Zimbabwe",
    "stats": [
      {
        "value": "NUST",
        "label": "studies at"
      },
      {
        "value": "Enactus",
        "label": "chapter"
      },
      {
        "value": "Harare",
        "label": "based in"
      }
    ],
    "bio": "Charlene is Secretary General of Enactus NUST, the student entrepreneurship chapter at the National University of Science and Technology in Harare. She works with students on community projects and new ventures, and on Stride she mentors teens who want to try entrepreneurship and technology.",
    "parentNote": "I keep sessions practical and on time, and guardians can see what we worked on.",
    "teaches": [
      "Entrepreneurship",
      "Community projects",
      "Presenting an idea",
      "Teamwork"
    ],
    "checks": [
      "ID verified",
      "Safeguarding training complete",
      "Approved by Enactus NUST",
      "References checked"
    ],
    "listed": true
  },
  {
    "id": "eric",
    "name": "Eric Khumalo",
    "short": "Eric K.",
    "first": "Eric",
    "initials": "EK",
    "photo": "mentors/eric.jpg",
    "avatar": "mentors/eric-face.jpg",
    "role": "Data science, education and software engineering",
    "badge": "Stride Verified Mentor",
    "since": "Berkeley, California",
    "stats": [
      {
        "value": "EIT",
        "label": "works at"
      },
      {
        "value": "Berkeley",
        "label": "based in"
      },
      {
        "value": "Data",
        "label": "science"
      }
    ],
    "bio": "Eric works across data science, education and software engineering. He is with the Ellison Institute of Technology in Oxford, and studied at the University of California, Berkeley. On Stride he mentors teens who want to try data and software, and he keeps sessions practical and easy to follow.",
    "parentNote": "I keep sessions practical and on time, and guardians can see what we worked on.",
    "teaches": [
      "Data science",
      "Software engineering",
      "Learning how to learn",
      "Problem solving"
    ],
    "checks": [
      "ID verified",
      "Safeguarding training complete",
      "References checked",
      "Approved for Stride mentoring"
    ],
    "listed": true
  },
  {
    "id": "farai",
    "name": "Farai Mapfumo",
    "short": "Farai M.",
    "first": "Farai",
    "initials": "FM",
    "photo": null,
    "avatar": null,
    "role": "Coach at Football Academy",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Farai leads Football Academy every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Football Academy"
    ],
    "checks": [
      "Coach ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "ruvimbo",
    "name": "Ruvimbo Kanengoni",
    "short": "Ruvimbo K.",
    "first": "Ruvimbo",
    "initials": "RK",
    "photo": null,
    "avatar": null,
    "role": "Mentor at Robotics & AI",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Ruvimbo leads Robotics & AI every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Robotics & AI"
    ],
    "checks": [
      "Mentor ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "blessing",
    "name": "Blessing Tendai",
    "short": "Blessing T.",
    "first": "Blessing",
    "initials": "BT",
    "photo": null,
    "avatar": null,
    "role": "Trainer at Vocational Training",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Blessing leads Vocational Training every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Vocational Training"
    ],
    "checks": [
      "Trainer ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "simba",
    "name": "Simba Dube",
    "short": "Simba D.",
    "first": "Simba",
    "initials": "SD",
    "photo": null,
    "avatar": null,
    "role": "Coach at Chess Club",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Simba Dube coaches Chess Club. He runs boards for beginners and for players who already compete, and he confirms every session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Chess Club"
    ],
    "checks": [
      "Coach ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "nyasha",
    "name": "Nyasha Phiri",
    "short": "Nyasha P.",
    "first": "Nyasha",
    "initials": "NP",
    "photo": null,
    "avatar": null,
    "role": "Leader at Community Choir",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Nyasha leads Community Choir every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Community Choir"
    ],
    "checks": [
      "Leader ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "chipo",
    "name": "Chipo Gumbo",
    "short": "Chipo G.",
    "first": "Chipo",
    "initials": "CG",
    "photo": null,
    "avatar": null,
    "role": "Coach at Netball Club",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Chipo leads Netball Club every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Netball Club"
    ],
    "checks": [
      "Coach ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  }
];

const lead = (id, name, short, first, initials, role, club) => ({
  id, name, short, first, initials, photo: null, avatar: null, role,
  badge: "Stride Verified Leader",
  since: "Leading a club on Stride",
  stats: [
    { value: "3", label: "checks passed" },
    { value: "1", label: "club led" },
    { value: "Weekly", label: "sessions" }
  ],
  bio: `${name} is ${role}.`,
  parentNote: "I confirm every session on Stride, so you always know your teen was there.",
  teaches: [club],
  checks: ["ID checked", "Safeguarding training complete", "Venue and first aid checked"],
  listed: true
});

demoMentors.push(
  lead("tariro", "Tariro Ncube", "Tariro N.", "Tariro", "TN", "Coach at Debate Club", "Debate Club"),
  lead("nomalanga", "Nomalanga Sibanda", "Nomalanga S.", "Nomalanga", "NS", "Programme director at Arise and Shine", "Arise and Shine"),
  lead("rutendo", "Rutendo Chikore", "Rutendo C.", "Rutendo", "RC", "Lead facilitator at WILD", "WILD"),
  lead("mandla", "Mandla Phiri", "Mandla P.", "Mandla", "MP", "Community coordinator at Rail of Hope", "Rail of Hope"),
  lead("anesu", "Anesu Chiweshe", "Anesu C.", "Anesu", "AC", "Mentorship chair at JCI", "JCI"),
  lead("tawanda", "Tawanda Ndlovu", "Tawanda N.", "Tawanda", "TN", "Head coach at Nareve Football Club", "Nareve Football Club"),
  lead("sibusisiwe", "Sibusisiwe Dube", "Sibusisiwe D.", "Sibusisiwe", "SD", "Centre manager at Magwegwe Youth Centre", "Magwegwe Youth Centre")
);

const fromLinkedIn = (person) => ({
  photo: null,
  avatar: null,
  badge: "Public LinkedIn profile",
  parentNote: "Guardians can read every message on Stride.",
  checks: ["Public LinkedIn profile"],
  listed: true,
  ...person
});

demoMentors.unshift(
  fromLinkedIn({
    id: "wilson",
    name: "Wilson Mtotela",
    photo: "mentors/wilson.jpg",
    avatar: "mentors/wilson-face.jpg",
    short: "Wilson M.",
    first: "Wilson",
    initials: "WM",
    role: "Healthcare quality specialist, CLSI",
    since: "Harare, Zimbabwe",
    linkedin: "https://www.linkedin.com/in/wilson-mtotela-dba-mba-hbmls-9a07a038/",
    stats: [
      { value: "CLSI", label: "works at" },
      { value: "20+", label: "years" },
      { value: "Harare", label: "based in" }
    ],
    bio: "Wilson Mtotela is a healthcare quality specialist. He is Regional Contract Manager at the Clinical and Laboratory Standards Institute and ISO 15189 Team Lead at SADCAS. He holds a Doctor of Business Administration in healthcare management, an MBA and an HBMLS, and has spent more than twenty years helping medical laboratories build quality systems.",
    teaches: ["Laboratory quality", "ISO 15189", "Mentoring professionals", "Training design"]
  }),
  fromLinkedIn({
    id: "dean",
    name: "Dean Gwasira",
    photo: "mentors/dean.jpg",
    avatar: "mentors/dean-face.jpg",
    short: "Dean G.",
    first: "Dean",
    initials: "DG",
    role: "Environmental scientist, CAFCA",
    since: "Harare, Zimbabwe",
    linkedin: "https://www.linkedin.com/in/dean-gwasira/",
    stats: [
      { value: "CAFCA", label: "works at" },
      { value: "EHS", label: "leads" },
      { value: "Harare", label: "based in" }
    ],
    bio: "Dean Gwasira is an environmental scientist and sustainability practitioner. He is Environmental Health and Safety Officer and Sustainability Reporting Lead at CAFCA Ltd in Harare, and holds a BSc in Environmental Science from Chinhoyi University of Technology. His work covers energy, emissions reporting and workplace safety.",
    teaches: ["Sustainability", "Energy management", "Workplace safety", "Environmental reporting"]
  }),
  fromLinkedIn({
    id: "gershom",
    name: "Gershom Mhlanga",
    photo: "mentors/gershom.jpg",
    avatar: "mentors/gershom-face.jpg",
    short: "Gershom M.",
    first: "Gershom",
    initials: "GM",
    role: "Engineering student and Enactus NUST president",
    since: "Bulawayo, Zimbabwe",
    linkedin: "https://www.linkedin.com/in/gershom-mhlanga/",
    stats: [
      { value: "NUST", label: "studies at" },
      { value: "Enactus", label: "president" },
      { value: "Bulawayo", label: "based in" }
    ],
    bio: "Gershom Mhlanga studies industrial and manufacturing engineering at the National University of Science and Technology in Bulawayo. He is president of Enactus NUST, where student teams build community projects, including work on climate action and road safety.",
    teaches: ["Engineering", "Climate action", "Community projects", "Leadership"]
  }),
  fromLinkedIn({
    id: "tinotenda",
    name: "Tinotenda Marcus Mutanga",
    photo: "mentors/tinotenda.jpg",
    avatar: "mentors/tinotenda-face.jpg",
    short: "Tinotenda M.",
    first: "Tinotenda",
    initials: "TM",
    role: "Industrial engineer, designer and visual artist",
    since: "Bulawayo, Zimbabwe",
    linkedin: "https://www.linkedin.com/in/tinotenda-marcus-mutanga/",
    stats: [
      { value: "NUST", label: "studies at" },
      { value: "Enactus", label: "team" },
      { value: "Bulawayo", label: "based in" }
    ],
    bio: "Tinotenda Marcus Mutanga is an industrial engineer, designer and visual artist in Bulawayo. He studies industrial engineering at NUST, interned at Delta Corporation, and has led creative work for Enactus NUST. His solo exhibition, A Mayor’s Memoir, opened at the National Gallery of Zimbabwe in Bulawayo.",
    teaches: ["Design", "Visual art", "Industrial engineering", "Creative projects"]
  })
);

export const demoLessons = [
  {
    "id": "python",
    "mentorId": "fabulous",
    "type": "Tech",
    "club": "coders",
    "title": "Build a quiz in 20 lines of Python",
    "minutes": 9,
    "by": "Fabilous L.",
    "from": "from your mentor Fabilous L.",
    "badge": "Builder",
    "confirmer": "mentor",
    "watched": 0,
    "task": "Write a 5 question quiz and show it at Junior Coders.",
    "steps": [
      "Watch the lesson to the end",
      "Write five questions with answers",
      "Run it for a friend at Junior Coders"
    ],
    "image": "lessons/python.webp",
    "videoUrl": "https://www.youtube.com/watch?v=zehwgTB0vV8",
    "videoFrom": "Bro Code",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "chess",
    "mentorId": "simba",
    "type": "Study",
    "club": "chess",
    "title": "Three opening traps to know",
    "minutes": 8,
    "by": "Simba D.",
    "from": "from your Chess Club coach",
    "badge": "Strategist",
    "confirmer": "coach",
    "watched": 3,
    "task": "Play each trap once against a friend and note what happened.",
    "steps": [
      "Set up each trap on a board",
      "Play each one against a friend",
      "Write one line on what happened"
    ],
    "image": "lessons/chess.webp",
    "videoUrl": "https://www.youtube.com/watch?v=jrUalgPaiPQ",
    "videoFrom": "Smartypants Chess",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "voice",
    "mentorId": "nyasha",
    "type": "Arts",
    "club": "choir",
    "title": "Warm up your voice in 60 seconds",
    "minutes": 1,
    "by": "Nyasha P.",
    "from": "from your choir leader",
    "badge": "Steady Voice",
    "confirmer": "leader",
    "watched": 0,
    "task": "Do the warm up before each rehearsal this week.",
    "steps": [
      "Learn the four warm up sounds",
      "Do it before Thursday rehearsal",
      "Do it before the next one too"
    ],
    "image": "lessons/voice.webp",
    "videoUrl": "https://www.youtube.com/watch?v=gHY4qNSKY1Y",
    "videoFrom": "AmaZane Channel",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "linebot",
    "mentorId": "ruvimbo",
    "type": "STEM",
    "club": "robotics",
    "title": "Make a robot follow a line",
    "minutes": 9,
    "by": "Ruvimbo K.",
    "from": "from your Robotics mentor",
    "badge": "Maker",
    "confirmer": "mentor",
    "watched": 0,
    "task": "Sketch how the two sensors steer the robot and bring it to Robotics & AI.",
    "steps": [
      "Watch how the sensors see the line",
      "Sketch the left and right turns",
      "Explain it to your group on Friday"
    ],
    "image": "lessons/linebot.webp",
    "videoUrl": "https://www.youtube.com/watch?v=bwaEEXmUkrw",
    "videoFrom": "OmArTronics plus",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "stool",
    "mentorId": "blessing",
    "type": "Career",
    "club": "vocational",
    "title": "Measure twice, cut once",
    "minutes": 7,
    "by": "Blessing T.",
    "from": "from your Vocational trainer",
    "badge": "Craftsperson",
    "confirmer": "trainer",
    "watched": 0,
    "task": "Measure and mark the four legs of a stool on scrap wood.",
    "steps": [
      "Watch the marking method",
      "Mark four equal legs on scrap wood",
      "Show your marks to the trainer"
    ],
    "image": "lessons/stool.webp",
    "videoUrl": "https://www.youtube.com/watch?v=F202Whnx27M",
    "videoFrom": "The Home Depot",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "warmup",
    "mentorId": "farai",
    "type": "Sport",
    "club": "football",
    "title": "A five minute warm up that prevents injury",
    "minutes": 5,
    "by": "Farai M.",
    "from": "from your Football coach",
    "badge": "Ready to Play",
    "confirmer": "coach",
    "watched": 0,
    "task": "Lead the warm up for your team before Saturday training.",
    "steps": [
      "Learn the five moves in order",
      "Practise them at home once",
      "Lead your team on Saturday"
    ],
    "image": "lessons/warmup.webp",
    "videoUrl": "https://www.youtube.com/watch?v=ij57OFjvwpk",
    "videoFrom": "Progressive Soccer",
    "createdAt": "2026-10-01T10:00:00.000Z"
  }
];

export function withDemo(db) {
  if (!db) return db;
  const out = { ...db, users: { ...db.users }, mentors: { ...db.mentors }, clubs: { ...db.clubs }, lessons: { ...db.lessons } };
  for (const c of demoClubs) out.clubs[c.id] ||= c;
  for (const m of demoMentors) {
    const existing = out.mentors[m.id];
    if (existing) {
      const patch = {};
      if (!existing.photo && m.photo) patch.photo = m.photo;
      if (!existing.avatar && m.avatar) patch.avatar = m.avatar || m.photo;
      if (!existing.linkedin && m.linkedin) {
        patch.linkedin = m.linkedin;
        patch.name = m.name;
        patch.short = m.short;
        patch.first = m.first;
        patch.role = m.role;
        patch.bio = m.bio;
        patch.since = m.since;
      }
      if (Object.keys(patch).length) out.mentors[m.id] = { ...existing, ...patch };
      continue;
    }
    const userId = `u_demo_${m.id}`;
    out.mentors[m.id] = { ...m, userId };
    out.users[userId] ||= { id: userId, role: 'mentor', name: m.name, mentorId: m.id, approved: true, demo: true };
  }
  for (const l of demoLessons) {
    const existing = out.lessons[l.id];
    if (!existing) {
      out.lessons[l.id] = l;
      continue;
    }
    if (!existing.videoUrl && l.videoUrl) out.lessons[l.id] = { ...existing, videoUrl: l.videoUrl, videoFrom: l.videoFrom };
  }
  return out;
}

// A look-around session that never touches the server: a sample teen with two clubs.
export const DEMO_TEEN_ID = 'u_demo_teen';
export function demoSnapshot() {
  const base = withDemo({ version: 5, users: {}, mentors: {}, clubs: {}, lessons: {}, memberships: {}, requests: {}, attendance: {}, tasks: {}, badges: {}, messages: {}, reports: {}, ledger: {} });
  const created = new Date().toISOString();
  base.users.u_demo_guardian = { id: 'u_demo_guardian', role: 'guardian', name: 'Chiedza Moyo', contact: '', relation: 'Mother', createdAt: created };
  base.users[DEMO_TEEN_ID] = {
    id: DEMO_TEEN_ID, uid: 'look', role: 'teen', name: 'Tino', surname: 'Moyo', nickname: 'Tino', dob: '2012-03-10', guardianId: 'u_demo_guardian',
    mentorId: 'fabulous', color: '#2f6f63', interests: ['Sport', 'Study', 'Tech'], goal: 2, routine: { Sun: { label: 'Family', icon: 'home' } },
    paused: false, quietHours: true, consent: { account: true, clubs: true, mentor: true, messages: true, record: false }, consentLog: [], createdAt: created, demo: true
  };
  for (const clubId of ['football', 'chess']) base.memberships[`m_demo_${clubId}`] = { id: `m_demo_${clubId}`, teenId: DEMO_TEEN_ID, clubId, since: '2026-09-01' };
  base.tasks[`${DEMO_TEEN_ID}_python`] = {
    id: `${DEMO_TEEN_ID}_python`, teenId: DEMO_TEEN_ID, lessonId: 'python', steps: { 0: true },
    status: 'draft', submittedAt: null, reviewedAt: null, reviewedBy: null, note: null
  };
  return { db: base, session: { userId: DEMO_TEEN_ID }, identity: null, ready: true, error: null };
}
