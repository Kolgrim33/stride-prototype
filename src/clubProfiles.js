// Society-style profile for a club page.
// A website is included only when it is that organisation's own public site.

const profiles = {
  emzini: {
    summary:
      'Emzini weCode teaches computer science and mentors the people who stay with it. The name is isiNdebele: emzini means “at the home of”, so the organisation reads as “at the home of code”. It began as weekly workshops in a room at the Bulawayo Public Library. Eric Khumalo is the founder and chief executive.',
    established: 'January 2019, Bulawayo',
    venue: 'Bulawayo. The first classes ran at the Bulawayo Public Library.',
    website: 'https://emziniwecode.com',
    websiteLabel: 'emziniwecode.com'
  },
  jci: {
    summary:
      'JCI Zimbabwe is the national organisation of Junior Chamber International. Members learn leadership by running community projects, public speaking and local partnerships. JCI’s own membership is for ages 18 to 40. This Stride session is a Saturday introduction for teens.',
    venue: 'Bulawayo',
    website: 'https://www.jcizimbabwe.co.zw/',
    websiteLabel: 'jcizimbabwe.co.zw'
  },
  wild: {
    summary:
      'WILD is the Women’s Institute for Leadership Development, based in Bulawayo. It builds women’s leadership and works with young people on civic voice, including climate and green skills. The Saturday session on Stride is the supervised activity with the programme facilitator.',
    venue: 'Bradfield, Bulawayo',
    website: 'https://womenforleadership.global/',
    websiteLabel: 'womenforleadership.global'
  },
  arise: {
    summary:
      'Arise and Shine is an after-school mentorship circle in Bulawayo. A session covers schoolwork, confidence and life skills, with the programme director in the room.',
    venue: 'Bulawayo'
  },
  rail: {
    summary:
      'Rail of Hope is a community mentoring circle for teens in Bulawayo. The coordinator keeps a set time, and a guardian can see that the teen attended.',
    venue: 'Bulawayo'
  },
  nareve: {
    summary:
      'Nareve Football Club is a community side in Bulawayo. Sunday morning training is run by head coach Tawanda Ndlovu.',
    venue: 'Bulawayo'
  },
  magwegwe: {
    summary:
      'Magwegwe Youth Centre is a city youth centre in Old Magwegwe. The Wednesday session on Stride is supervised arts and activities.',
    venue: 'Magwegwe Youth Centre, Old Magwegwe, Bulawayo'
  },
  chess: {
    summary:
      'Chess Club is a weekly society for beginners and for players who already compete. Coach Simba Dube sets the boards, the clocks and the pairings.',
    venue: 'Bulawayo'
  },
  debate: {
    summary:
      'Debate Club is a speaking society. Members prepare a motion, give a short speech and take questions. Coach Tariro Ncube chairs the meeting.',
    venue: 'Bulawayo'
  },
  football: {
    summary:
      'Football Academy is a Saturday training club. Coach Farai Mapfumo runs the warm-up, skills work and a short game.',
    venue: 'Bulawayo'
  },
  coders: {
    summary:
      'Junior Coders is a midweek programming club. Members build small apps and games with a mentor in the room.',
    venue: 'Bulawayo'
  },
  robotics: {
    summary:
      'Robotics and AI is a hands-on build club. Small groups assemble simple robots and try a short exercise each Friday.',
    venue: 'Bulawayo'
  },
  vocational: {
    summary:
      'Vocational Training is a practical skills workshop. A session covers basic carpentry, tailoring or repairs, with a trainer supervising the tools.',
    venue: 'Bulawayo'
  },
  choir: {
    summary:
      'Community Choir rehearses once a week and sings at local performances. Nyasha Phiri leads the music.',
    venue: 'Bulawayo'
  },
  netball: {
    summary:
      'Netball Club trains on Mondays and plays friendly matches. Coach Chipo Gumbo runs the session.',
    venue: 'Bulawayo'
  }
};

export function profileOf(club) {
  const extra = profiles[club.id] || {};
  const free = !club.sessionFeeCents;
  return {
    summary: extra.summary || club.about,
    established: extra.established || null,
    meets: club.when,
    venue: extra.venue || 'Bulawayo',
    openTo: extra.openTo || club.ages,
    membership:
      extra.membership ||
      (free
        ? 'No session fee. A guardian approves before a teen joins.'
        : 'A session fee is recorded below. A guardian approves before a teen joins.'),
    website: extra.website || null,
    websiteLabel: extra.websiteLabel || null
  };
}
