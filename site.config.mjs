// site.config.mjs: Riteline Roofing & Exteriors.
// Every review below is real, copied word for word from their Google Business listing (captured Dec 10, 2026).
// Every photo and video is their own, from instagram.com/riteline_roofing_exteriors.
// Build: node build-riteline.mjs  ->  dist/riteline/

export default {
  slug: 'riteline',
  template: 'riteline',
  wm: 'Riteline Roofing & Exteriors',
  style: 'B', // photo hero (their red-sided Charcoal roof job) + framed scroll-scrub drone orbit in objection 04

  // ---- brand: brushed steel from their logo plate, on prairie-dusk navy, with one warm accent ----
  // Scene: Southern Manitoba at dusk. Blue hour over a fresh Charcoal Timberline roof, the last light
  // catching the canola fields (their own photo, o8-prairie). Canola gold is the one accent.
  font: 'Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800',
  disp: "'Instrument Serif',Georgia,serif",
  sans: "'Manrope',system-ui,sans-serif",
  bg: 'oklch(0.28 0.046 254)',
  bg2: 'oklch(0.32 0.05 254)',
  bg3: 'oklch(0.36 0.05 254)',
  deep: 'oklch(0.235 0.04 256)',
  ink: 'oklch(0.975 0.006 90)',
  muted: 'oklch(0.81 0.024 250)',
  light: 'oklch(0.958 0.008 85)', // limestone: the two light sections (problem, reviews)
  accent: 'oklch(0.83 0.13 80)', // canola gold: the one accent (steel stays as the brand metal)

  contact: {
    phone: '204-312-0855',
    tel: '+12043120855',
    street: 'Main St',
    town: 'Rosenfeld',
    region: 'MB',
    postal: 'R0G 1X0',
    area: 'Southern Manitoba',
    instagram: 'https://www.instagram.com/riteline_roofing_exteriors/',
    igHandle: '@riteline_roofing_exteriors',
    google: 'https://www.google.com/maps?cid=9798783606066629942',
  },
  // Paste a form endpoint (HighLevel webhook, Formspree, etc.) to receive quote requests.
  formEndpoint: '',

  seo: {
    title: 'Riteline Roofing & Exteriors | Roofing in Rosenfeld & Southern Manitoba',
    desc: 'New roofs, reshingles, soffit, fascia and 5" seamless eavestrough across Southern Manitoba. 5.0 stars from 16 Google reviews. Call 204-312-0855 for a free roof quote.',
  },

  hero: {
    eye: 'Rosenfeld, Manitoba',
    lines: [
      { q: 'On time as promised.', by: 'Gilbert L.' },
      { q: 'Invoiced what was quoted.', by: 'Carmen F.' },
      { q: 'Couldn’t tell they had been on the yard.', by: 'Carmen F.', em: true },
    ],
    sub: 'That isn’t our copywriter talking. It’s word for word from our Google reviews. Sixteen Southern Manitoba homeowners. Sixteen five-star ratings. <b>Not one exception.</b>',
    cta: 'Get my free roof quote',
    // hero photo: their own job, Instagram post DAHo66NI9D_ (cropped to lose the dump trailer and ladder)
    photo: {
      src: 'hero-home.jpg',
      alt: 'A finished Riteline roof: charcoal shingles on a red-sided Southern Manitoba home, with a spotless lawn',
      cap: 'A finished Riteline roof',
    },
    services: ['New roofs', 'Reshingles', 'Soffit & fascia', '5″ seamless eavestrough', 'Roof repair', 'Storm & wind damage', 'Barns & Quonsets', 'New construction'],
  },

  problem: {
    k: 'Let’s be honest for a second',
    h: 'Getting a roofing quote is easy. Trusting the person who gave it to you is <em>the hard part.</em>',
    p: 'You’ve heard the stories. Maybe you’ve lived one.',
    fears: [
      'The crew that never showed up.',
      'The “small extra” that doubled the bill.',
      'The nails in the lawn for years.',
      'The bargain roof that leaked by year three.',
    ],
    close: 'You’re not being paranoid. You’re being smart. So we did something most contractors would never dare: we took the eight worries every homeowner has, and let the people who already hired us answer them. <b>Word for word. Straight off Google.</b>',
  },

  objIntro: {
    k: 'The 8 worries',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
  },

  objections: [
    {
      q: 'How do I know you will even show up?',
      short: 'Will you even show up?',
      lead: 'Because showing up is the whole job.',
      body: [
        'Most roofing horror stories don’t start with a bad roof. They start with an empty driveway. One missed day becomes a missed week, and suddenly you’re chasing a contractor who won’t call you back.',
        'We don’t play that game. We’re a local crew working out of Rosenfeld, and when we give you a date, we treat it like a promise. If Manitoba weather moves the schedule (and sometimes it will), <b>you hear it from us first. Not from an empty driveway.</b>',
      ],
      img: { src: 'o1-crew.jpg', cap: 'On site and on schedule. Multi-unit build, Southern Manitoba.' },
      reviews: ['gilbert', 'lwieler'],
    },
    {
      q: 'What happens when you find rot under there?',
      short: 'What if you find rot?',
      lead: 'You see it before you pay for it.',
      body: [
        'Here’s the part most roofers don’t advertise: the scariest number isn’t on the quote. It’s the “surprise” that shows up after the old shingles come off.',
        'Soft or rotted decking is common on older roofs, and it has to be fixed properly. Shingling over it just buries the problem. So if we find it, <b>we stop, show you exactly what we found, explain the fix, and tell you the cost before we touch it.</b> No mystery line items. No “while we were up there.”',
      ],
      img: { src: 'o2-deck.jpg', cap: 'Solid new decking. The way it should be.', inset: 'o2-tearoff.jpg', insetCap: 'What came off.' },
      reviews: ['nicole'],
    },
    {
      q: 'Will my yard be full of nails for the next five years?',
      short: 'Nails in my yard for years?',
      lead: 'Your yard is not our dumpster.',
      body: [
        'A full tear-off sends thousands of old nails, staples and shingle scraps over the edge. Careless crews let them land wherever. Then your lawnmower, your tires and your kids’ bare feet find them for years.',
        'We protect what’s below, haul every scrap away, and <b>sweep the lawn, driveway and flower beds with a magnet before we call it done.</b> Then we walk it again. One customer couldn’t even tell we’d been on the yard. That’s the standard.',
      ],
      img: { src: 'o3-lawn2.jpg', cap: 'Job done. Lawn clean.' },
      reviews: ['carmen', 'cheryl'],
    },
    {
      q: 'I cannot get up there. How do I know the work is any good?',
      short: 'Is the work any good?',
      lead: 'You don’t have to climb. We bring the roof down to you.',
      body: [
        'You’re about to spend serious money on something you’ll probably never see up close. That’s exactly how bad roofs get away with it.',
        'So we document the job: before, during and after. The ridge caps, valleys, flashing and vents, the details that decide whether a roof lasts or leaks. Plenty of our jobs get drone footage too, like the real Riteline roof below. <b>Keep scrolling, and fly around it yourself.</b>',
      ],
      orbit: { cap: 'A real Riteline roof', sub: 'GAF Timberline in Charcoal. Drone footage from our own Instagram.' },
      reviews: ['garett', 'aypreal'],
    },
    {
      q: 'Your warranty is worthless if you go out of business.',
      short: 'What if you go out of business?',
      lead: 'Fair point. So here’s who is actually standing behind your roof.',
      body: [
        'Two things protect you, and only one of them is us.',
        '<b>First, the shingles.</b> We install GAF Timberline. The shingle warranty is backed by GAF, one of North America’s largest roofing manufacturers, not by us. It doesn’t care whether any contractor is still in business.',
        '<b>Second, us.</b> We’re not storm chasers with out-of-province plates. We’re on Main Street in Rosenfeld, our Google reviews go back five years, and the people who wrote them are your neighbours. People planning to disappear don’t build a reputation like that. They don’t buy strangers coffee in the Tim Hortons drive-thru, either.',
      ],
      img: { src: 'o5-gaf.jpg', cap: 'GAF Timberline HD, staged and ready.' },
      reviews: ['christie', 'kat'],
    },
    {
      q: 'How long is my house going to sit open?',
      short: 'How long will it sit open?',
      lead: 'As short as possible. And never open to the rain.',
      body: [
        'Nobody wants to lie awake listening to a tarp flap in the wind.',
        'We plan around the forecast, <b>tear off only what we can close up the same day</b>, and get materials up on the roof before we start, so the crew spends its time roofing instead of waiting on deliveries. Most homes go from old roof to new roof in days, not weeks. And if the sky turns on us mid-job, we’re ready to button it up.',
      ],
      img: { src: 'o6-crane.jpg', cap: 'Shingles craned up before the crew needs them.' },
      reviews: ['amanda', 'trudy'],
    },
    {
      q: 'You are probably not the cheapest.',
      short: 'You’re not the cheapest.',
      lead: 'Probably not. We’re the roof you only pay for once.',
      body: [
        'The cheapest quote is cheap for a reason. Fewer nails per shingle. No starter strip. Old flashing reused. Ventilation ignored. None of it shows on day one. All of it shows up on your ceiling a few winters later, and then you pay for your roof twice.',
        'Our quote is built to be paid once. And here’s the part that surprises people: when you read what our customers say about our price, one word keeps coming up. <b>Affordable.</b>',
      ],
      img: { src: 'o7-detail.jpg', cap: 'Straight lines, tight valleys. Details you pay for once.' },
      reviews: ['percival', 'joshua'],
    },
    {
      q: 'Will it actually hold up to our weather?',
      short: 'Will it hold up out here?',
      lead: 'It’s built for minus forty, July hail and that prairie wind.',
      body: [
        'Southern Manitoba throws everything at a roof. Hail in summer. Wind with nothing to stop it for miles. Heavy snow, and freeze-thaw cycles that pry at every weak seam.',
        'So we build for it: <b>GAF Timberline architectural shingles, ice and water protection along the eaves and valleys, sealed starter courses so the wind has nothing to grab, and balanced ventilation to fight ice dams.</b> We also repair storm and wind damage, so we see firsthand what fails out here. We don’t install it.',
      ],
      img: { src: 'o8-prairie.jpg', cap: 'Open prairie, open sky. Nothing between this ridge and the wind.' },
      reviews: ['arline'],
    },
  ],

  midCta: {
    h: 'Still have a worry we didn’t cover? <em>Ask us straight.</em>',
    p: 'Call and talk to the people who actually do the work. No call centre. No three-hour kitchen-table sales pitch.',
  },

  work: {
    k: 'Proof, from above',
    h: 'Barns. Condos. Family homes. <em>Same standard.</em>',
    p: 'Every photo here is a real Riteline job, straight off our Instagram.',
    items: [
      { src: 'w1-condos.jpg', k: 'Condo development', t: 'Roof installation for Woodco Builders' },
      { src: 'w2-barn.jpg', k: 'Gambrel barn', t: 'Shingled top to bottom' },
      { src: 'w3-duplex.jpg', k: 'New construction', t: 'Side-by-side new builds' },
      { src: 'w5-aerial.jpg', k: 'Multi-unit', t: 'Finished and drone-checked' },
      { src: 'w4-quonset.jpg', k: 'Quonset', t: 'Steel, seam by seam' },
      { src: 'w6-newbuild.jpg', k: 'Custom home', t: 'New construction roof' },
    ],
  },

  reviewsIntro: {
    k: 'Google reviews',
    h: 'Sixteen reviews. Sixteen five-stars. <em>Read every single one.</em>',
  },

  // All 16 Google reviews, word for word. `hl` = the phrase underlined where the review answers a worry.
  reviews: {
    carmen:   { n: 'Carmen F.',   y: '2026', t: 'Absolutely love the work that was done! They worked around my plant growing season by dropping off singles last fall and redid the roof this spring (2026). Invoiced what was quoted. Did a great job with clean up!!! Couldn’t tell they had been on the yard after the roof was done ! Would highly recommend.', hl: 'Couldn’t tell they had been on the yard after the roof was done', ex: 'Did a great job with clean up!!! Couldn’t tell they had been on the yard after the roof was done ! Would highly recommend.' },
    aypreal:  { n: 'Aypreal R.',  y: '2026', t: '“I highly recommend Riteline Roofing & Exteriors to anyone in need of roofing services. Their professionalism, quality of work exceeded my expectations!”', hl: 'quality of work exceeded my expectations' },
    garett:   { n: 'Garett H.',   y: '2026', t: 'Super professional, punctual, and courteous. My roof was in rough shape, they did it right and it looks so good now and clean.They followed up with pictures of before and after. Amazing service!', hl: 'They followed up with pictures of before and after' },
    lwieler:  { n: 'L. W.',       y: '2023', t: 'Riteline did a great job shingling our roof, would definitely use them again! Very punctual, nice guys and did a wonderful job cleaning everything up after. Highly recommend', hl: 'Very punctual' },
    christie: { n: 'Christie D.', y: '2025', t: 'These guys did an amazing job. They were kind, courteous, and extremely professional. Our roof looks great, and they did an exceptional job cleaning up after. I would hire Riteline Roofing 1000 times over.', hl: 'I would hire Riteline Roofing 1000 times over' },
    percival: { n: 'Percival G.', y: '2026', t: 'Did a great job in repairing our roof soffit. Very friendly guy, fast, and affordable price. I will definitely contact them again for roof repair.', hl: 'affordable price' },
    nicole:   { n: 'Nicole M.',   y: '2024', guide: true, t: 'I recently contacted Riteline for a repair job on my roof, and I am thoroughly impressed with their efficency wnd professionalism. They were able to start the repair almost right away, and my roof looks like new. The communication was excellent and they explained the problem and the steps they would take to fix it. Overall I would recommend Riteline Roofing to anyone in need of Roofing services, and I will definitely be calling them again for any future Roofing needs.', hl: 'they explained the problem and the steps they would take to fix it', ex: 'They were able to start the repair almost right away, and my roof looks like new. The communication was excellent and they explained the problem and the steps they would take to fix it.' },
    amanda:   { n: 'Amanda S.',   y: '2021', t: 'Riteline Roofing is a great company to get your roof done! Fast, responsive and very high quality work!! The team is also very friendly!! Need work done? Call Riteline Roofing!!', hl: 'Fast, responsive and very high quality work', tag: 'Roof repair' },
    cheryl:   { n: 'Cheryl C.',   y: '2021', t: 'Would highly recommend this company. Great price on having our roof done. They were very professional. Loved how they made sure everything was completely cleaned up after they were done. Great service!', hl: 'they made sure everything was completely cleaned up', tag: 'Roof installation, roof repair' },
    kat:      { n: 'Kat T.',      y: '2022', guide: true, t: 'I havent used riteline but ive had 2 random encounters with a riteline truck and both times the person was very friendly, once they even paid for my tim hortons order in drive thru. I will need my garage shingled in summer and will be calling them because they seem to be good people.', hl: 'once they even paid for my tim hortons order in drive thru', badge: 'Not even a customer. Yet.' },
    joshua:   { n: 'Joshua S.',   y: '2026', t: 'Very happy with their work, their professionalism, and their price! Thanks guys!', hl: 'and their price!' },
    matthew:  { n: 'Matthew G.',  y: '2024', t: 'Riteline did a very professional job on my house. I am satisfied with the results.' },
    jeffrey:  { n: 'Jeffrey H.',  y: '2024', guide: true, t: 'Great guy to deal with, he did a fantastic job replacing my shingles, highly recommend him' },
    arline:   { n: 'Arline M.',   y: '2023', t: 'They did a great job on Roof Repair and Shingles Installation. We are really satisfied!!!!🥰', hl: 'great job on Roof Repair and Shingles Installation', tag: 'Roof repair for storm & wind damage' },
    trudy:    { n: 'Trudy W.',    y: '2022', t: 'Fast and efficient response. Saved my roof from the next rain. Affordable and friendly. Definitely recommend!', hl: 'Saved my roof from the next rain', tag: 'Roof repair for storm & wind damage' },
    gilbert:  { n: 'Gilbert L.',  y: '2021', t: 'Great workmanship and was on time as promised.Would recommend!', hl: 'on time as promised', tag: 'Roof installation' },
  },
  // carousel order (all 16)
  carousel: ['carmen', 'christie', 'garett', 'nicole', 'percival', 'gilbert', 'kat', 'aypreal', 'cheryl', 'trudy', 'joshua', 'lwieler', 'amanda', 'jeffrey', 'arline', 'matthew'],

  process: {
    k: 'How it works',
    h: 'Three steps. <em>Zero surprises.</em>',
    steps: [
      { t: 'You call, or send the form.', p: 'You talk to the people who will actually do the work. No call centre, no pushy salesman camped at your kitchen table.' },
      { t: 'We inspect, photograph and price it.', p: 'We get up there so you don’t have to. You see photos of what we found and get a clear written quote, before anything starts.' },
      { t: 'We roof it, clean it, and show you.', p: 'Your yard gets swept, the debris leaves with us, and you get the after photos. Then you pay what we quoted.' },
    ],
  },

  cta: {
    k: 'Free roof quote · No pressure',
    h: 'Your roof has one job. <em>Hire the crew that does theirs.</em>',
    p: 'Tell us a little about your roof. We’ll come out, get up there, and give you a clear written quote with photos of what we found. If we’re not the right fit, you’ve lost nothing but a few minutes.',
    gets: ['A real inspection, on your roof', 'Photos of what we find', 'A clear written quote', 'No pushy sales pitch. Ever.'],
    urgency: 'Heads up: Manitoba’s roofing season is short, and the schedule fills from the front. Get your quote in now to lock in a spot for the 2027 season.',
    services: ['New roof', 'Reshingle', 'Roof repair', 'Storm or wind damage', 'Soffit & fascia', '5″ seamless eavestrough', 'Barn, Quonset or shop', 'Not sure yet'],
  },
};
