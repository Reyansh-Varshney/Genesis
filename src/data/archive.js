export const CATEGORIES = [
  'ORIGIN',
  'MATTER',
  'LIFE',
  'COSMOS',
  'CIVILIZATION',
  'TECHNOLOGY',
  'FUTURE',
];

export const ENTRIES = [
  {
    slug: 'big-bang',
    title: 'Big Bang',
    category: 'ORIGIN',
    era: '≈13.8 billion years ago',
    scale: 'UNIVERSE',
    tagline: 'The moment space itself began to expand.',
    what: [
      'About 13.8 billion years ago, everything we can observe was concentrated into an extremely hot, dense state. It began expanding — space itself stretched, cooled, and thinned. We call that expansion the Big Bang.',
      'The name is misleading: it was not an explosion inside space. It was the beginning of space, time, matter and energy as we experience them.',
    ],
    why: [
      'Every structure that followed — atoms, stars, galaxies, planets, life — depends on the conditions set in the first seconds. The relative amounts of hydrogen, helium and light forged then still shape the universe today.',
      'Studying this moment is how we ask the oldest question: where did everything come from?',
    ],
    before: [
      'There is no "before" in the ordinary sense. Time itself appears to begin at the earliest measurable instant, so the question of what preceded it may have no physical answer.',
    ],
    after: [
      'The universe cooled, particles formed, and within a few hundred million years the first stars ignited.',
    ],
    chain: ['ENERGY', 'EXPANSION', 'MATTER', 'STARS', 'GALAXIES'],
    keywords: ['universe', 'cosmology', 'expansion', 'origin', 'space', 'time'],
  },
  {
    slug: 'first-stars',
    title: 'First Stars',
    category: 'MATTER',
    era: '≈13.6 billion years ago',
    scale: 'STELLAR',
    tagline: 'The universe lit up for the first time.',
    what: [
      'A few hundred million years after the Big Bang, clouds of hydrogen and helium collapsed under their own gravity until their cores grew hot enough to fuse atoms. The first stars ignited.',
      'They were enormous and short-lived compared with today\'s stars — and they forged the first heavy elements in their interiors.',
    ],
    why: [
      'Without the first stars, there would be no carbon, oxygen, iron or gold. Almost every element heavier than helium was created inside stars and released when they died.',
      'We are made of their ash.',
    ],
    before: [
      'The universe was dark and filled only with the simplest gases, drifting in the growing dark.',
    ],
    after: [
      'The first generations of stars exploded, seeding space with heavy elements from which later stars — and planets — could form.',
    ],
    chain: ['GAS CLOUDS', 'GRAVITY', 'FUSION', 'SUPERNOVAE', 'ELEMENTS'],
    keywords: ['stars', 'fusion', 'elements', 'nucleosynthesis', 'dark ages', 'light'],
  },
  {
    slug: 'earth',
    title: 'Earth',
    category: 'COSMOS',
    era: '≈4.54 billion years ago',
    scale: 'PLANETARY',
    tagline: 'One rocky world among countless candidates.',
    what: [
      'Earth formed from the disk of dust and gas left over after the Sun ignited. Repeated collisions built the planet up over tens of millions of years.',
      'Its position — not too close to the Sun, not too far — allowed liquid water to persist on its surface.',
    ],
    why: [
      'Earth is the only place we know where chemistry became biology. It is the setting of the entire story this site follows.',
      'Understanding how it formed helps us judge how common — or how rare — such worlds might be.',
    ],
    before: [
      'A disk of dust and rocky debris orbiting a newborn star.',
    ],
    after: [
      'Oceans condensed, and in them the first chemistry of life began.',
    ],
    chain: ['STELLAR DUST', 'COLLISION', 'PLANET', 'OCEANS', 'LIFE'],
    keywords: ['planet', 'formation', 'water', 'habitable', 'solar system', 'geology'],
  },
  {
    slug: 'sun',
    title: 'Sun',
    category: 'COSMOS',
    era: '≈4.6 billion years ago',
    scale: 'STELLAR',
    tagline: 'The engine that made Earth habitable.',
    what: [
      'The Sun is a middle-aged star, a sphere of plasma held together by its own gravity. In its core, hydrogen fuses into helium, releasing the light and heat that sustain life on Earth.',
      'It formed from the same collapsing cloud of gas as the planets around it.',
    ],
    why: [
      'Nearly all energy on Earth — fossil fuels, wind, the food we eat — traces back to sunlight. The Sun is the original power source of civilisation.',
      'Its stability over billions of years gave life a steady stage on which to evolve.',
    ],
    before: [
      'A cold, slow-collapsing cloud of gas and dust in a spiral arm of the Milky Way.',
    ],
    after: [
      'In about five billion years the Sun will exhaust its hydrogen and swell into a red giant. Long before then, Earth will become uninhabitable — a distant horizon, not a near one.',
    ],
    chain: ['MOLECULAR CLOUD', 'GRAVITY', 'FUSION', 'LIGHT', 'LIFE'],
    keywords: ['star', 'fusion', 'light', 'energy', 'solar system', 'sun'],
  },
  {
    slug: 'moon',
    title: 'Moon',
    category: 'COSMOS',
    era: '≈4.5 billion years ago',
    scale: 'SATELLITE',
    tagline: 'A scar of creation orbiting our world.',
    what: [
      'The leading theory holds that a Mars-sized body struck the young Earth, and the debris from that collision gathered into the Moon.',
      'It is the largest moon relative to its planet in the solar system.',
    ],
    why: [
      'The Moon stabilises Earth\'s axis, keeping the climate steady enough for complex life. Its gravity drives the tides, which rhythmically shape coastlines and ecosystems.',
      'It was also the first place beyond Earth that humans reached — the first step of an outward journey.',
    ],
    before: [
      'A violent collision between two early worlds, melting and reshaping both.',
    ],
    after: [
      'Tides, calendars, eclipses — and, eventually, the first footprints on another world.',
    ],
    chain: ['COLLISION', 'DEBRIS', 'MOON', 'TIDES', 'FIRST STEP'],
    keywords: ['moon', 'tides', 'collision', 'apollo', 'orbit', 'stability'],
  },
  {
    slug: 'black-holes',
    title: 'Black Holes',
    category: 'COSMOS',
    era: 'Predicted 1915 · Imaged 2019',
    scale: 'GRAVITATIONAL',
    tagline: 'Regions where gravity has completely won.',
    what: [
      'A black hole is a region of space where matter is so dense that nothing — not even light — can escape. They form when very massive stars collapse at the end of their lives.',
      'Their existence was predicted by Einstein\'s general relativity in 1915 and confirmed observationally over the following decades, culminating in the first direct image in 2019.',
    ],
    why: [
      'Black holes mark the boundary of our current understanding. Inside the event horizon, the laws of physics as we know them break down.',
      'They are nature\'s most extreme laboratories — and the closest thing the universe has to a mystery with no peeking allowed.',
    ],
    before: [
      'A massive star runs out of fuel, explodes, and its core collapses into itself.',
    ],
    after: [
      'Gravitational waves ripple outward, and astronomers watch the hole bend light and time around it.',
    ],
    chain: ['STELLAR DEATH', 'COLLAPSE', 'EVENT HORIZON', 'GRAVITATIONAL WAVES', 'MYSTERY'],
    keywords: ['gravity', 'relativity', 'singularity', 'event horizon', 'waves', 'extreme'],
  },
  {
    slug: 'mars',
    title: 'Mars',
    category: 'COSMOS',
    era: '≈4.6 billion years old',
    scale: 'PLANETARY',
    tagline: 'A cold, dry world with a long memory of water.',
    what: [
      'Mars is the fourth planet from the Sun, roughly half Earth\'s size. Its surface preserves river valleys, lake beds and polar ice — evidence that it was once warmer and wetter than it is today.',
      'Its atmosphere is now thin and cold, but its geology has not fully gone quiet.',
    ],
    why: [
      'Mars is the most reachable world beyond the Moon, and the most studied. It is also the leading candidate for the first human settlement on another planet — and the best archive of what a planet looks like when life does not appear.',
      'It is a mirror held up to Earth: what a world becomes without biology.',
    ],
    before: [
      'A young planet with flowing water, perhaps an ocean, and a thicker atmosphere.',
    ],
    after: [
      'Robotic explorers today; planned human missions tomorrow; a question mark beyond that.',
    ],
    chain: ['ROCKY WORLD', 'WATER', 'DRYING', 'ROBOTS', 'HUMAN STEP'],
    keywords: ['planet', 'exploration', 'water', 'settlement', 'rovers', 'red planet'],
  },
  {
    slug: 'jupiter',
    title: 'Jupiter',
    category: 'COSMOS',
    era: '≈4.6 billion years old',
    scale: 'GIANT PLANET',
    tagline: 'A gas giant so large it bends the solar system around itself.',
    what: [
      'Jupiter is the largest planet in the solar system — more massive than all the others combined. It is a ball of gas and liquid hydrogen with no solid surface, ringed by more than ninety known moons.',
      'Its great red spot is a storm larger than Earth that has raged for centuries.',
    ],
    why: [
      'Jupiter\'s gravity shapes the orbits of everything around it. It has likely shielded the inner planets from many impacts — and redirected others toward them.',
      'It is a small star that never ignited — a boundary case between planet and sun.',
    ],
    before: [
      'The same solar nebula that made the Sun; it simply gathered more of it than any sibling world.',
    ],
    after: [
      'Its moon Europa may hide an ocean beneath its ice — one of the most promising places to search for life beyond Earth.',
    ],
    chain: ['NEBULA', 'GRAVITY', 'GIANT', 'SHIELD', 'HIDDEN OCEAN'],
    keywords: ['gas giant', 'moons', 'europa', 'gravity', 'storms', 'solar system'],
  },
  {
    slug: 'saturn',
    title: 'Saturn',
    category: 'COSMOS',
    era: '≈4.6 billion years old',
    scale: 'GIANT PLANET',
    tagline: 'A gas giant crowned by a ring of ice and dust.',
    what: [
      'Saturn is the second-largest planet in the solar system, famous for its spectacular ring system — billions of fragments of ice and rock orbiting in a thin, broad plane.',
      'Like Jupiter, it has no solid surface and hosts a large family of moons.',
    ],
    why: [
      'Saturn\'s rings are the most visible reminder that planetary systems are not static — they contain debris being shepherded, eroded and slowly lost.',
      'Its moon Titan has a dense atmosphere and liquid methane lakes, making it one of the most Earth-like — and alien — places we have visited.',
    ],
    before: [
      'A young world with the same building material as Jupiter, accreting a ring of debris from moons and ice.',
    ],
    after: [
      'The Cassini mission spent thirteen years orbiting Saturn before diving into its atmosphere in 2017 — a controlled end to a long visit.',
    ],
    chain: ['GAS AND ICE', 'RINGS', 'MOONS', 'TITAN', 'CASSINI'],
    keywords: ['rings', 'titan', 'gas giant', 'cassini', 'moons', 'ices'],
  },
  {
    slug: 'milky-way',
    title: 'Milky Way',
    category: 'COSMOS',
    era: '≈13.6 billion years old',
    scale: 'GALACTIC',
    tagline: 'The galaxy that contains us — and everything we have ever known.',
    what: [
      'The Milky Way is a barred spiral galaxy, roughly 100,000 light-years across, containing several hundred billion stars. Our Sun is one of them, orbiting about 26,000 light-years from the centre.',
      'Its name comes from the pale band of starlight visible across the night sky — the galaxy seen from inside.',
    ],
    why: [
      'Every star, planet and organism we will ever study is inside this one galaxy. Understanding it is the first step to understanding our place in the universe.',
      'At its centre lies a supermassive black hole, its gravity binding the whole structure together.',
    ],
    before: [
      'The galaxy assembled over billions of years from smaller galaxies and gas clouds merging and settling.',
    ],
    after: [
      'In about four billion years it will merge with Andromeda, becoming a single new galaxy — long after the Sun has ended its life.',
    ],
    chain: ['GAS CLOUDS', 'MERGERS', 'SPIRAL', 'HUNDREDS OF BILLIONS OF STARS', 'ONE OF MANY'],
    keywords: ['galaxy', 'spiral', 'sagittarius a', 'stars', 'merger', 'milky way'],
  },
  {
    slug: 'andromeda',
    title: 'Andromeda',
    category: 'COSMOS',
    era: '≈10 billion years old',
    scale: 'GALACTIC',
    tagline: 'The nearest large galaxy — and our future partner.',
    what: [
      'Andromeda is a spiral galaxy about 2.5 million light-years away, the nearest large galaxy to the Milky Way. It is slightly larger than ours and contains about a trillion stars.',
      'It is the most distant object easily visible to the naked eye.',
    ],
    why: [
      'Andromeda is on a collision course with the Milky Way. In roughly four billion years the two will merge into one galaxy.',
      'It is a preview of our own fate — and a reminder that galaxies, like everything else, are not permanent.',
    ],
    before: [
      'A galaxy assembling its structure over ten billion years of star formation and collisions.',
    ],
    after: [
      'A slow, spectacular merger with the Milky Way — reshaping both, though individual stars will almost never collide.',
    ],
    chain: ['EARLY UNIVERSE', 'STAR FORMATION', 'SPIRAL', 'APPROACH', 'MERGER'],
    keywords: ['galaxy', 'merger', 'local group', 'collision', 'spiral', 'night sky'],
  },
  {
    slug: 'nebulae',
    title: 'Nebulae',
    category: 'COSMOS',
    era: 'Continuous',
    scale: 'INTERSTELLAR',
    tagline: 'Clouds of gas and dust — the raw material of stars.',
    what: [
      'Nebulae are vast clouds of gas and dust between the stars. Some glow because newborn stars excite their gas; others are dark, hiding star formation within; still others are the expanding remains of exploded stars.',
      'They are the most visually spectacular structures in the sky — and the most ordinary: the space between stars is not empty.',
    ],
    why: [
      'Stars form from nebulae, and return material to them when they die. They are the recycling system of the galaxy.',
      'Our solar system itself formed from a nebula — which means every atom in us once drifted in one of these clouds.',
    ],
    before: [
      'The debris of earlier stars, spread thin across the dark.',
    ],
    after: [
      'New stars, new planets — and, eventually, new observers to look back.',
    ],
    chain: ['STELLAR ASH', 'CLOUD', 'COLLAPSE', 'NEW STARS', 'RECYCLING'],
    keywords: ['clouds', 'star formation', 'dust', 'emission', 'pillars', 'interstellar'],
  },
  {
    slug: 'dna',
    title: 'DNA',
    category: 'LIFE',
    era: '≈4 billion years ago',
    scale: 'MOLECULAR',
    tagline: 'The molecule that remembers.',
    what: [
      'DNA is a long molecule that stores instructions for building and running living things. Its double-helix structure — two strands of genetic code — allows it to copy itself with astonishing accuracy.',
      'All known life on Earth uses the same genetic language, written in just four letters.',
    ],
    why: [
      'DNA is the bridge between chemistry and heredity. It turned molecules that could copy themselves into lineages that could evolve.',
      'Every living thing alive today is part of an unbroken chain of copying that stretches back nearly four billion years.',
    ],
    before: [
      'Simple molecules that could self-copy, long before anything we would call life existed.',
    ],
    after: [
      'Heredity, evolution, and eventually the ability to read and write the code of life itself.',
    ],
    chain: ['MOLECULES', 'SELF-COPYING', 'HEREDITY', 'EVOLUTION', 'INFORMATION'],
    keywords: ['genetics', 'heredity', 'molecule', 'life', 'code', 'biology'],
  },
  {
    slug: 'photosynthesis',
    title: 'Photosynthesis',
    category: 'LIFE',
    era: '≈3 billion years ago',
    scale: 'BIOCHEMICAL',
    tagline: 'Life learned to eat sunlight.',
    what: [
      'Photosynthesis is the process by which organisms capture sunlight and use its energy to turn water and carbon dioxide into sugars — with oxygen released as a by-product.',
      'It emerged early in the history of life and transformed the planet.',
    ],
    why: [
      'Photosynthesis created Earth\'s oxygen-rich atmosphere, without which complex animal life could not exist. It also powers almost every food chain on the planet.',
      'It is the quiet machinery at the bottom of the biosphere.',
    ],
    before: [
      'An atmosphere almost without oxygen; life metabolised chemicals from the young planet itself.',
    ],
    after: [
      'Oxygen filled the air and the oceans, and the stage was set for much larger, faster, more energetic forms of life.',
    ],
    chain: ['SUNLIGHT', 'CAPTURE', 'SUGAR', 'OXYGEN', 'COMPLEX LIFE'],
    keywords: ['energy', 'oxygen', 'plants', 'chlorophyll', 'biosphere', 'sunlight'],
  },
  {
    slug: 'human-brain',
    title: 'Human Brain',
    category: 'LIFE',
    era: 'Hundreds of millions of years in the making',
    scale: 'ORGANIC',
    tagline: 'A network of ~86 billion neurons.',
    what: [
      'The human brain is the most complex structure we know of in the universe. Its roughly 86 billion neurons and trillions of connections generate perception, memory, language, reasoning and self-awareness.',
      'It runs on about 20 watts — less power than a lightbulb.',
    ],
    why: [
      'The brain is where the universe became aware of itself. Every insight, every tool, every civilisation in this story is a product of this organ.',
      'It is also the template — and the challenge — for the artificial intelligences now being built in its image.',
    ],
    before: [
      'Nervous systems that grew from simple nerve nets into centralised brains over hundreds of millions of years.',
    ],
    after: [
      'Language, tools, science, art — and the first minds of non-biological origin.',
    ],
    chain: ['NERVES', 'NETWORKS', 'THOUGHT', 'LANGUAGE', 'CIVILISATION'],
    keywords: ['neurons', 'cognition', 'mind', 'intelligence', 'consciousness', 'neuroscience'],
  },
  {
    slug: 'fire',
    title: 'Fire',
    category: 'CIVILIZATION',
    era: 'Prehistory · ≥1 million years ago',
    scale: 'HUMAN',
    tagline: 'The first energy technology.',
    what: [
      'Fire is the controlled release of chemical energy stored in organic matter. Hominins mastered it long before Homo sapiens existed, using it for warmth, light, defence and cooking.',
      'It is arguably the oldest technology in the human story.',
    ],
    why: [
      'Cooking made food dramatically easier to digest, freeing energy that could grow a larger brain. Fire extended the day, expanded the range of habitable climates, and made shared gathering places.',
      'Every later energy technology — from candles to nuclear reactors — is a descendant of this first mastery.',
    ],
    before: [
      'Raw nature: cold nights, uncooked food, an environment that could not be modified.',
    ],
    after: [
      'Cooking, metallurgy, pottery, industry — a line of technologies that reshapes the world.',
    ],
    chain: ['RAW NATURE', 'FIRE', 'COOKING', 'METALLURGY', 'INDUSTRY'],
    keywords: ['energy', 'cooking', 'technology', 'control', 'heat', 'prehistory'],
  },
  {
    slug: 'writing',
    title: 'Writing',
    category: 'CIVILIZATION',
    era: '≈5,000–5,300 years ago',
    scale: 'HUMAN',
    tagline: 'Memory made external.',
    what: [
      'Writing is the encoding of language into durable marks. The earliest known systems — cuneiform in Mesopotamia and hieroglyphs in Egypt — emerged about 5,000 years ago, growing out of accounting and administration.',
      'It turned spoken thought into something that could outlive its speaker.',
    ],
    why: [
      'Before writing, knowledge lived only in memory and could be lost in a generation. Writing allowed laws, histories, science and stories to accumulate across centuries.',
      'Written records are why we can narrate this story at all.',
    ],
    before: [
      'Oral tradition: powerful, but bounded by human memory.',
    ],
    after: [
      'History, law, science, literature — and eventually the printing press and the internet.',
    ],
    chain: ['SPEECH', 'SYMBOLS', 'RECORD', 'HISTORY', 'ACCUMULATION'],
    keywords: ['language', 'cuneiform', 'record', 'history', 'literacy', 'communication'],
  },
  {
    slug: 'wheel',
    title: 'Wheel',
    category: 'CIVILIZATION',
    era: '≈5,500 years ago',
    scale: 'HUMAN',
    tagline: 'Circular motion, put to work.',
    what: [
      'The wheel — a disc rotating around an axle — converts rolling into transport and transmits force in machines. The earliest known wheels appeared in Mesopotamia around 3,500 BCE, likely preceded by the potter\'s wheel.',
      'Simple in principle, transformative in consequence.',
    ],
    why: [
      'With the wheel and axle, humans could move heavy loads with far less effort, enabling trade, roads and larger settlements.',
      'From gears to engines to turbines, most of the machinery that built modern civilisation rotates around this idea.',
    ],
    before: [
      'Dragging and sledding — movement limited by muscle and friction.',
    ],
    after: [
      'Carts, gears, machinery, engines — and a world that moves.',
    ],
    chain: ['ROLLING LOGS', 'AXLE', 'TRANSPORT', 'MACHINES', 'MOTION'],
    keywords: ['transport', 'axle', 'machines', 'mechanics', 'invention', 'trade'],
  },
  {
    slug: 'electricity',
    title: 'Electricity',
    category: 'TECHNOLOGY',
    era: '18th–19th century',
    scale: 'GLOBAL',
    tagline: 'Energy that moves at the speed of light.',
    what: [
      'Electricity is the flow of electric charge. Though observed for millennia as static effects, it became a usable technology in the 18th and 19th centuries through the work of many experimenters — from the first batteries to generators, motors and light.',
      'Its mastery turned energy into a form that could be transmitted instantly over distance.',
    ],
    why: [
      'Electricity is the bloodstream of the modern world. It powers our cities, carries our information, and runs every device in this story\'s later chapters.',
      'It is the invisible infrastructure underneath almost everything we do.',
    ],
    before: [
      'Light from flame, power from muscle, wind and water; information travelled at the speed of a horse.',
    ],
    after: [
      'Lighting, motors, telegraphs, computers, the internet — a fully electrified civilisation.',
    ],
    chain: ['AMBER', 'STATIC', 'CIRCUIT', 'POWER', 'CONNECTION'],
    keywords: ['energy', 'power', 'electrons', 'infrastructure', 'light', 'grid'],
  },
  {
    slug: 'computer',
    title: 'Computer',
    category: 'TECHNOLOGY',
    era: '20th century',
    scale: 'ELECTRONIC',
    tagline: 'A machine that can be reprogrammed to think in symbols.',
    what: [
      'A computer is a machine that processes information according to stored instructions. The electronic computers of the 20th century grew out of centuries of mechanical calculation aids, from the abacus to tabulating machines.',
      'What made them different: they could be told what to do — and changed — purely in software.',
    ],
    why: [
      'Computers multiplied human mental labour the way engines multiplied muscle. They made possible calculations, simulations and communications on a scale no unaided mind could manage.',
      'They are the substrate on which the digital age — and artificial intelligence — is built.',
    ],
    before: [
      'Human calculation, mechanical desk machines, and information stored in paper files.',
    ],
    after: [
      'Software, networks, simulation, and machines that can learn — a digital layer on top of the physical world.',
    ],
    chain: ['COUNTING', 'MECHANICS', 'ELECTRONICS', 'PROGRAMMING', 'DIGITAL WORLD'],
    keywords: ['computation', 'software', 'hardware', 'digital', 'logic', 'automation'],
  },
  {
    slug: 'internet',
    title: 'Internet',
    category: 'TECHNOLOGY',
    era: 'Late 20th century',
    scale: 'GLOBAL',
    tagline: 'A network connecting nearly all of humanity.',
    what: [
      'The internet is a global network of networks that lets computers exchange information using shared protocols. Its earliest ancestor, ARPANET, sent its first message in 1969; the World Wide Web opened it to general use in the early 1990s.',
      'Today it connects billions of people and machines.',
    ],
    why: [
      'The internet collapsed the cost of moving information to near zero. Knowledge, commerce, culture and conversation now flow across the planet in milliseconds.',
      'It is the shared nervous system of the modern world — for better and for worse.',
    ],
    before: [
      'Letters, cables, radio and newspapers — information moved at the speed of physical transport.',
    ],
    after: [
      'Global knowledge, online society, and the training data for artificial intelligence.',
    ],
    chain: ['COMPUTERS', 'NETWORKS', 'PROTOCOLS', 'CONNECTION', 'GLOBAL MIND'],
    keywords: ['network', 'web', 'communication', 'connectivity', 'information', 'digital'],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'FUTURE',
    era: '21st century',
    scale: 'DIGITAL',
    tagline: 'Machines that learn from data instead of following fixed rules.',
    what: [
      'Artificial intelligence refers to systems that perform tasks normally requiring human intelligence — recognising patterns, understanding language, making decisions. Modern systems learn from large amounts of data rather than being programmed step by step.',
      'The field is young, its trajectory contested, and its consequences are still being written.',
    ],
    why: [
      'AI may be the first technology that augments intelligence itself — the bottleneck of every previous tool. It is accelerating science, industry and culture in ways that are only beginning.',
      'It also raises the hardest questions in this archive: what is intelligence, what is it for, and who decides?',
    ],
    before: [
      'Software that could only do exactly what it was told.',
    ],
    after: [
      'Unknown — by definition. That is where this story currently stands.',
    ],
    chain: ['LOGIC', 'LEARNING', 'INTELLIGENCE', 'AUTONOMY', 'UNKNOWN'],
    keywords: ['machine learning', 'neural networks', 'automation', 'intelligence', 'future', 'risk'],
  },
  {
    slug: 'spaceflight',
    title: 'Spaceflight',
    category: 'FUTURE',
    era: '20th–21st century',
    scale: 'INTERPLANETARY',
    tagline: 'The first steps off the surface of a world.',
    what: [
      'Spaceflight is the movement of objects beyond Earth\'s atmosphere. Rockets — first developed as weapons in the mid-20th century — carried satellites into orbit from 1957, humans from 1961, and humans to the Moon in 1969.',
      'Since then, robotic probes have visited every planet in the solar system.',
    ],
    why: [
      'Spaceflight turned Earth into a viewable whole — the pale blue dot — and opened a future in which humanity is not confined to one world.',
      'It is the technological beginning of the story\'s last chapter: whatever comes after Earth.',
    ],
    before: [
      'A species bound to its planet, able only to look up.',
    ],
    after: [
      'Orbital industry, lunar and Martian plans, interstellar probes — and the question of whether a civilisation can outlive its cradle.',
    ],
    chain: ['ROCKETS', 'ORBIT', 'MOON', 'PLANETS', 'BEYOND'],
    keywords: ['rockets', 'orbit', 'moon', 'mars', 'exploration', 'interstellar'],
  },
];

export function getEntry(slug) {
  return ENTRIES.find((e) => e.slug === slug) || null;
}

export function nextEntry(slug) {
  const i = ENTRIES.findIndex((e) => e.slug === slug);
  if (i === -1) return ENTRIES[0];
  return ENTRIES[(i + 1) % ENTRIES.length];
}

export function relatedEntries(category, excludeSlug, limit = 3) {
  const matches = ENTRIES.filter((e) => e.category === category && e.slug !== excludeSlug);
  const rest = ENTRIES.filter((e) => e.category !== category && e.slug !== excludeSlug);
  return [...matches, ...rest].slice(0, limit);
}