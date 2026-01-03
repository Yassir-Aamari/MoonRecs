const neo4j = require('neo4j-driver');
require('dotenv').config();

// Configuration matches server.js
const NEO4J_URI = process.env.NEO4J_URI;
const NEO4J_USER = process.env.NEO4J_USER;
const NEO4J_PASSWORD = process.env.NEO4J_PASSWORD;

const driver = neo4j.driver(NEO4J_URI, neo4j.auth.basic(NEO4J_USER, NEO4J_PASSWORD));

const genres = [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 18, name: 'Drama' },
    { id: 878, name: 'Science Fiction' },
    { id: 27, name: 'Horror' },
    { id: 10749, name: 'Romance' },
    { id: 53, name: 'Thriller' },
    { id: 14, name: 'Fantasy' }
];

const movies = [
    {
        id: "1",
        title: "Inception",
        year: 2010,
        synopsis: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
        poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/s3TBrRGB1jav7wJGNsODDb25sME.jpg",
        youtubeTrailer: "YoHD9XEInc0",
        avgRating: 8.8,
        genres: [28, 878, 12],
        cast: [{ name: "Leonardo DiCaprio" }, { name: "Joseph Gordon-Levitt" }, { name: "Elliot Page" }]
    },
    {
        id: "2",
        title: "Interstellar",
        year: 2014,
        synopsis: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniL6E8ahDaNBk20YtQKvh.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
        youtubeTrailer: "zSWdZVtXT7E",
        avgRating: 8.6,
        genres: [12, 18, 878],
        cast: [{ name: "Matthew McConaughey" }, { name: "Jessica Chastain" }, { name: "Anne Hathaway" }]
    },
    {
        id: "3",
        title: "The Dark Knight",
        year: 2008,
        synopsis: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg",
        youtubeTrailer: "EXeTwQWrcwY",
        avgRating: 9.0,
        genres: [18, 28, 80],
        cast: [{ name: "Christian Bale" }, { name: "Heath Ledger" }, { name: "Michael Caine" }]
    },
    {
        id: "4",
        title: "Avengers: Endgame",
        year: 2019,
        synopsis: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
        youtubeTrailer: "TcMBFSGVi1c",
        avgRating: 8.4,
        genres: [12, 878, 28],
        cast: [{ name: "Robert Downey Jr." }, { name: "Chris Evans" }, { name: "Mark Ruffalo" }]
    },
    {
        id: "5",
        title: "Pulp Fiction",
        year: 1994,
        synopsis: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfurl in three stories that ingeniously trip back and forth in time.",
        poster: "https://image.tmdb.org/t/p/w500/fIE3lAGcZDV1G6XM5KmuWnNsPp1.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/suaEOtk1916guXlRbfNSIuzVdb.jpg",
        youtubeTrailer: "s7EdQ4FqbhY",
        avgRating: 8.9,
        genres: [80, 18],
        cast: [{ name: "John Travolta" }, { name: "Samuel L. Jackson" }, { name: "Uma Thurman" }]
    },
    {
        id: "6",
        title: "The Matrix",
        year: 1999,
        synopsis: "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
        poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
        youtubeTrailer: "vKQi3bBA1y8",
        avgRating: 8.7,
        genres: [28, 878],
        cast: [{ name: "Keanu Reeves" }, { name: "Laurence Fishburne" }, { name: "Carrie-Anne Moss" }]
    },
    {
        id: "7",
        title: "Forrest Gump",
        year: 1994,
        synopsis: "A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do.",
        poster: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/wpu9Bx0hpxC0kn75ObBSQPV3LpU.jpg",
        youtubeTrailer: "bLvqoHBptjg",
        avgRating: 8.8,
        genres: [35, 18, 12],
        cast: [{ name: "Tom Hanks" }, { name: "Robin Wright" }, { name: "Gary Sinise" }]
    },
    {
        id: "8",
        title: "The Shawshank Redemption",
        year: 1994,
        synopsis: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden.",
        poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/kXfqcdQKqEBe0qwz8W4iAc8LxzT.jpg",
        youtubeTrailer: "6hB3S9bIaco",
        avgRating: 9.3,
        genres: [18, 80],
        cast: [{ name: "Tim Robbins" }, { name: "Morgan Freeman" }, { name: "Bob Gunton" }]
    },
    {
        id: "9",
        title: "Parasite",
        year: 2019,
        synopsis: "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
        poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
        youtubeTrailer: "5xH0HfJHsaY",
        avgRating: 8.6,
        genres: [35, 18, 80],
        cast: [{ name: "Song Kang-ho" }, { name: "Lee Sun-kyun" }, { name: "Cho Yeo-jeong" }]
    },
    {
        id: "10",
        title: "Spider-Man: No Way Home",
        year: 2021,
        synopsis: "Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of being a super-hero. When he asks for help from Doctor Strange the stakes become even more dangerous.",
        poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg",
        youtubeTrailer: "JfVOs4VSpmA",
        avgRating: 8.2,
        genres: [28, 12, 878],
        cast: [{ name: "Tom Holland" }, { name: "Zendaya" }, { name: "Benedict Cumberbatch" }]
    },
    // NEW MOVIES (30+)
    {
        id: "11",
        title: "Fight Club",
        year: 1999,
        synopsis: "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground \"fight clubs\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
        poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
        youtubeTrailer: "BdJKm16Co6M",
        avgRating: 8.4,
        genres: [18],
        cast: [{ name: "Edward Norton" }, { name: "Brad Pitt" }, { name: "Helena Bonham Carter" }]
    },
    {
        id: "12",
        title: "The Godfather",
        year: 1972,
        synopsis: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
        poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
        youtubeTrailer: "UaVTIH8mujA",
        avgRating: 8.7,
        genres: [18, 80],
        cast: [{ name: "Marlon Brando" }, { name: "Al Pacino" }, { name: "James Caan" }]
    },
    {
        id: "13",
        title: "The Lord of the Rings: The Fellowship of the Ring",
        year: 2001,
        synopsis: "Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator. Along the way, a fellowship is formed to protect the ringbearer and make sure that the ring arrives at its final destination: Mt. Doom, the only place where it can be destroyed.",
        poster: "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/vRQnzOn4HjIMX4LBq9nHhFXbsSu.jpg",
        youtubeTrailer: "V75dMMIW2B4",
        avgRating: 8.4,
        genres: [12, 14, 28],
        cast: [{ name: "Elijah Wood" }, { name: "Ian McKellen" }, { name: "Viggo Mortensen" }]
    },
    {
        id: "14",
        title: "Star Wars",
        year: 1977,
        synopsis: "Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.",
        poster: "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/4qC1CRyKgLUapXD5abpvivHAzwo.jpg",
        youtubeTrailer: "vZ734NWnAHA",
        avgRating: 8.2,
        genres: [12, 28, 878],
        cast: [{ name: "Mark Hamill" }, { name: "Harrison Ford" }, { name: "Carrie Fisher" }]
    },
    {
        id: "15",
        title: "Back to the Future",
        year: 1985,
        synopsis: "Eighties teenager Marty McFly is accidentally sent back in time to 1955, inadvertently hindering his future parents' meeting and putting his own existence at stake.",
        poster: "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg", // Note: Reused backdrop for fallback, or generic
        youtubeTrailer: "qvsgGtivCgs",
        avgRating: 8.3,
        genres: [12, 35, 878],
        cast: [{ name: "Michael J. Fox" }, { name: "Christopher Lloyd" }, { name: "Lea Thompson" }]
    },
    {
        id: "16",
        title: "The Silence of the Lambs",
        year: 1991,
        synopsis: "Clarice Starling is a top student at the FBI's training academy. Jack Crawford wants Clarice to interview Dr. Hannibal Lecter, a brilliant psychiatrist who is also a violent psychopath, serving life behind bars for various acts of murder and cannibalism. Crawford believes that Lecter may have insight into a case and that Starling, as an attractive young woman, may be just the bait to draw him out.",
        poster: "https://image.tmdb.org/t/p/w500/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/mfwq2nMBzArzQ7Y9RKE8SKeeTkg.jpg",
        youtubeTrailer: "W6Mm8Sbe__o",
        avgRating: 8.3,
        genres: [80, 18, 53],
        cast: [{ name: "Jodie Foster" }, { name: "Anthony Hopkins" }, { name: "Scott Glenn" }]
    },
    {
        id: "17",
        title: "Dune",
        year: 2021,
        synopsis: "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people. As malevolent forces explode into conflict over the planet's exclusive supply of the most precious resource in existence-a commodity capable of unlocking humanity's greatest potential-only those who can conquer their fear will survive.",
        poster: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg",
        youtubeTrailer: "n9xhJrPXop4",
        avgRating: 7.9,
        genres: [878, 12],
        cast: [{ name: "Timothée Chalamet" }, { name: "Rebecca Ferguson" }, { name: "Oscar Isaac" }]
    },
    {
        id: "18",
        title: "Spirited Away",
        year: 2001,
        synopsis: "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
        poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUKGk25sF5Uc.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/bSXfU4dBzK4g5k5O6k4g5k5O6k4.jpg", // Placeholder URL structure
        youtubeTrailer: "ByXuk9QqQkk",
        avgRating: 8.5,
        genres: [16, 14, 10751],
        cast: [{ name: "Rumi Hiiragi" }, { name: "Miyu Irino" }, { name: "Mari Natsuki" }]
    },
    {
        id: "19",
        title: "Gladiator",
        year: 2000,
        synopsis: "In the year 180, the death of emperor Marcus Aurelius throws the Roman Empire into chaos. Maximus is one of the Roman army's most capable and trusted generals and a key advisor to the emperor. As Marcus's son Commodus ascends to the throne, Maximus is set to be executed. He escapes, but is captured by slave traders. Renamed Spaniard and forced to become a gladiator, Maximus must battle to the death with other men for the amusement of paying audiences.",
        poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/hZkgoQYus5vegHoetLkCJzb17zJ.jpg", // Reusing standard backdrop
        youtubeTrailer: "owK1qxDselE",
        avgRating: 8.2,
        genres: [28, 18, 12],
        cast: [{ name: "Russell Crowe" }, { name: "Joaquin Phoenix" }, { name: "Connie Nielsen" }]
    },
    {
        id: "20",
        title: "Titanic",
        year: 1997,
        synopsis: "101-year-old Rose DeWitt Bukater tells the story of her life aboard the Titanic, 84 years later. A young Rose boards the ship with her mother and fiancé. Meanwhile, Jack Dawson and Fabrizio De Rossi win third-class tickets aboard the ship. Rose tells the whole story from Titanic's departure through to its death—on its first and last voyage—on April 15, 1912.",
        poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/yDI6D5ztbOMyOleoPxWXy8k5hF9.jpg",
        youtubeTrailer: "kVrqfYjkTdQ",
        avgRating: 7.9,
        genres: [18, 10749],
        cast: [{ name: "Leonardo DiCaprio" }, { name: "Kate Winslet" }, { name: "Billy Zane" }]
    },
    {
        id: "21",
        title: "Goodfellas",
        year: 1990,
        synopsis: "The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family under the guidance of Jimmy Conway.",
        poster: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/sw7mordbZxgITU877yTpZCuaPk5.jpg",
        youtubeTrailer: "qo5jJpHtI1Y",
        avgRating: 8.5,
        genres: [18, 80],
        cast: [{ name: "Robert De Niro" }, { name: "Ray Liotta" }, { name: "Joe Pesci" }]
    },
    {
        id: "22",
        title: "The Avengers",
        year: 2012,
        synopsis: "When an unexpected enemy emerges and threatens global safety and security, Nick Fury, director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster. Spanning the globe, a daring recruitment effort begins!",
        poster: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/nNmJRkg8wWnRmzQDe2FwKbPIsJV.jpg",
        youtubeTrailer: "eOrNdBpGMv8",
        avgRating: 7.7,
        genres: [878, 28, 12],
        cast: [{ name: "Robert Downey Jr." }, { name: "Chris Evans" }, { name: "Scarlett Johansson" }]
    },
    {
        id: "23",
        title: "Joker",
        year: 2019,
        synopsis: "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous psychopathic crime figure.",
        poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8EkGsdr7ZVjyUix.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/n6bUvigpRFqSwmPp1m2YDR94Vfs.jpg",
        youtubeTrailer: "zAGVQLHvwOY",
        avgRating: 8.2,
        genres: [80, 53, 18],
        cast: [{ name: "Joaquin Phoenix" }, { name: "Robert De Niro" }, { name: "Zazie Beetz" }]
    },
    {
        id: "24",
        title: "Django Unchained",
        year: 2012,
        synopsis: "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal Mississippi plantation owner.",
        poster: "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKQTFZrmN5.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/2oZklIz5Dv0n93tFp9bUjjj5FjM.jpg",
        youtubeTrailer: "0fUCuvNlOCg",
        avgRating: 8.1,
        genres: [18, 37],
        cast: [{ name: "Jamie Foxx" }, { name: "Christoph Waltz" }, { name: "Leonardo DiCaprio" }]
    },
    {
        id: "25",
        title: "Coco",
        year: 2017,
        synopsis: "Despite his family’s baffling generations-old ban on music, Miguel dreams of becoming an accomplished musician like his idol, Ernesto de la Cruz. Desperate to prove his talent, Miguel finds himself in the stunning and colorful Land of the Dead following a mysterious chain of events. Along the way, he meets charming trickster Hector, and together, they set off on an extraordinary journey to unlock the real story behind Miguel's family history.",
        poster: "https://image.tmdb.org/t/p/w500/eKi8dRgPHYXi0EwsacheuoqmW6.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/askg3SMvhqEl4OL52YuvdtX40Xy.jpg",
        youtubeTrailer: "Rvr68u6k5sI",
        avgRating: 8.2,
        genres: [16, 10751, 35, 12, 14],
        cast: [{ name: "Anthony Gonzalez" }, { name: "Gael García Bernal" }, { name: "Benjamin Bratt" }]
    },
    {
        id: "26",
        title: "Top Gun: Maverick",
        year: 2022,
        synopsis: "After more than thirty years of service as one of the Navy’s top aviators, and dodging the advancement in rank that would ground him, Pete “Maverick” Mitchell finds himself training a detachment of TOP GUN graduates for a specialized mission the likes of which no living pilot has ever seen.",
        poster: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DXDAoLu.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
        youtubeTrailer: "giXco2jaZ_4",
        avgRating: 8.3,
        genres: [28, 18],
        cast: [{ name: "Tom Cruise" }, { name: "Miles Teller" }, { name: "Jennifer Connelly" }]
    },
    {
        id: "27",
        title: "Avatar",
        year: 2009,
        synopsis: "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following orders and protecting an alien civilization.",
        poster: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/vL5LR6WdxWPjCqv438WFpkihf0Q.jpg",
        youtubeTrailer: "5PSNL1qE6VY",
        avgRating: 7.5,
        genres: [28, 12, 14, 878],
        cast: [{ name: "Sam Worthington" }, { name: "Zoe Saldana" }, { name: "Sigourney Weaver" }]
    },
    {
        id: "28",
        title: "Schindler's List",
        year: 1993,
        synopsis: "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory during World War II.",
        poster: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/zb6fM1CX41D9rF9hdgclu0peUmy.jpg",
        youtubeTrailer: "gG22XNhtnoY",
        avgRating: 8.6,
        genres: [18, 36, 10752],
        cast: [{ name: "Liam Neeson" }, { name: "Ben Kingsley" }, { name: "Ralph Fiennes" }]
    },
    {
        id: "29",
        title: "Whiplash",
        year: 2014,
        synopsis: "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.",
        poster: "https://image.tmdb.org/t/p/w500/7FnDbYUlPxGcQA50X9U51hF0eR.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/6bbZ6Xygrf8U79tu520HV4h3N0I.jpg",
        youtubeTrailer: "7d_jQycdQGo",
        avgRating: 8.5,
        genres: [18, 10402],
        cast: [{ name: "Miles Teller" }, { name: "J.K. Simmons" }, { name: "Paul Reiser" }]
    },
    {
        id: "30",
        title: "The Prestige",
        year: 2006,
        synopsis: "A mysterious story of two magicians whose intense rivalry leads them on a life-long battle for supremacy -- full of obsession, deceit and jealousy with dangerous and deadly consequences.",
        poster: "https://image.tmdb.org/t/p/w500/tRNlZbgNCNOpLpbPEz5L8G8oa0J.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/54yOImQgj8i85u9hxxnaPxlG1y5.jpg",
        youtubeTrailer: "o4gHCmTQDVI",
        avgRating: 8.2,
        genres: [18, 9648, 53],
        cast: [{ name: "Hugh Jackman" }, { name: "Christian Bale" }, { name: "Michael Caine" }]
    },
    {
        id: "31",
        title: "Leon: The Professional",
        year: 1994,
        synopsis: "Léon, the top hit man in New York, has earned a rep as an effective \"cleaner\". But when his next-door neighbors are wiped out by a loose-cannon DEA agent, he becomes the unwilling guardian of 12-year-old Mathilda.",
        poster: "https://image.tmdb.org/t/p/w500/yI6X2cCM5YPJtxMhUd3dPGqDAhw.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/vVpEOvdxVbp2aV166j5Xlvb5Cdc.jpg",
        youtubeTrailer: "aNQqoExfQsg",
        avgRating: 8.3,
        genres: [80, 18, 53],
        cast: [{ name: "Jean Reno" }, { name: "Natalie Portman" }, { name: "Gary Oldman" }]
    },
    {
        id: "32",
        title: "Se7en",
        year: 1995,
        synopsis: "Two homicide detectives are on a desperate hunt for a serial killer whose crimes are based on the \"seven deadly sins\" in this dark and haunting film that takes viewers from the tortured remains of one victim to the next.",
        poster: "https://image.tmdb.org/t/p/w500/69Sns8WoET6CfaYlIkHZPXSbFMv.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/dYjZ27hPOZWQtj1glnEWxMPfL6L.jpg",
        youtubeTrailer: "znmZoVkCjpI",
        avgRating: 8.3,
        genres: [80, 9648, 53],
        cast: [{ name: "Brad Pitt" }, { name: "Morgan Freeman" }, { name: "Kevin Spacey" }]
    },
    {
        id: "33",
        title: "The Usual Suspects",
        year: 1995,
        synopsis: "Held in an L.A. interrogation room, Verbal Kint attempts to convince the feds that a mythic crime lord, Keyser Soze, not only exists, but was also responsible for drawing him and his four partners into a multi-million dollar heist that ended with an explosion in San Pedro harbor – leaving few survivors.",
        poster: "https://image.tmdb.org/t/p/w500/bUP53TEAVox3E6RSc81kM50gQ1r.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/910xSIl9v0bd8uJ77JgE3m3v1wO.jpg",
        youtubeTrailer: "oiXdPolca5w",
        avgRating: 8.2,
        genres: [18, 80, 53],
        cast: [{ name: "Stephen Baldwin" }, { name: "Gabriel Byrne" }, { name: "Chazz Palminteri" }]
    },
    {
        id: "34",
        title: "Saving Private Ryan",
        year: 1998,
        synopsis: "As U.S. troops storm the beaches of Normandy, three brothers lie dead on the battlefield, with a fourth trapped behind enemy lines. Ranger captain John Miller and seven men are tasked with penetrating German-held territory and bringing the boy home.",
        poster: "https://image.tmdb.org/t/p/w500/vo7eeNOY0JqL9rYj5L4yS9W1W.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/q7X7t0O7W0O7W0O7W0O7W0O7W0.jpg", // Placeholder
        youtubeTrailer: "zwhP5b4tD6g",
        avgRating: 8.2,
        genres: [18, 36, 10752],
        cast: [{ name: "Tom Hanks" }, { name: "Matt Damon" }, { name: "Tom Sizemore" }]
    },
    {
        id: "35",
        title: "WALL·E",
        year: 2008,
        synopsis: "WALL·E is the last robot left on an Earth that has been overrun with garbage and all humans have fled to outer space. For 700 years he has continued to try and clean up the mess, but has developed some rather interesting human-like qualities.",
        poster: "https://image.tmdb.org/t/p/w500/h1B7tW0t399VDjAcW1H1CQT6QpT.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/fK5ssgvtI43z1968z7W7W7W7W7.jpg", // Placeholder
        youtubeTrailer: "CZ1CATNbXg0",
        avgRating: 8.0,
        genres: [16, 10751, 878],
        cast: [{ name: "Ben Burtt" }, { name: "Elissa Knight" }, { name: "Jeff Garlin" }]
    },
    {
        id: "36",
        title: "The Lion King",
        year: 1994,
        synopsis: "A young lion prince is cast out of his pride by his cruel uncle, who claims he killed his father. While the uncle rules with an iron paw, the prince grows up beyond the Savannah, living by a philosophy: No worries for the rest of your days. But when his past comes to haunt him, the young prince must decide his fate.",
        poster: "https://image.tmdb.org/t/p/w500/sKCr78MXRG3hYXVp0Wz1Wz1Wz1.jpg", // Placeholder
        backdrop: "https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg", // Reusing standard backdrop
        youtubeTrailer: "4sj1MT05lAA",
        avgRating: 8.5,
        genres: [16, 18, 10751],
        cast: [{ name: "Matthew Broderick" }, { name: "Jeremy Irons" }, { name: "James Earl Jones" }]
    },
    {
        id: "37",
        title: "Terminator 2: Judgment Day",
        year: 1991,
        synopsis: "Nearly 10 years have passed since Sarah Connor was targeted for termination by a cyborg from the future. Now her son, John, the future leader of the resistance, is the target for a newer, more deadly terminator. Once again, the resistance has managed to send a protector back to attempt to save John and his mother.",
        poster: "https://image.tmdb.org/t/p/w500/5M0j0B18abtSI5TI4T2t1.jpg", // Placeholder
        backdrop: "https://image.tmdb.org/t/p/w1280/xT98tLqatZPQApyRmlPL12LtiWp.jpg",
        youtubeTrailer: "lwSysg9o7wE",
        avgRating: 8.6,
        genres: [28, 53, 878],
        cast: [{ name: "Arnold Schwarzenegger" }, { name: "Linda Hamilton" }, { name: "Edward Furlong" }]
    },
    {
        id: "38",
        title: "Back to the Future Part II",
        year: 1989,
        synopsis: "Marty and Doc are at it again in this wacky sequel to the 1985 blockbuster as the time-traveling duo head to 2015 to nip some McFly family woes in the bud.",
        poster: "https://image.tmdb.org/t/p/w500/h28t2JNNGrZx0fIuAw8a6FfIvZe.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/x4N74cycmaoXIHSUZnAb43Zxv8.jpg",
        youtubeTrailer: "MdENmefJRpw",
        avgRating: 7.7,
        genres: [12, 35, 878],
        cast: [{ name: "Michael J. Fox" }, { name: "Christopher Lloyd" }, { name: "Lea Thompson" }]
    },
    {
        id: "39",
        title: "Alien",
        year: 1979,
        synopsis: "During its return to the earth, commercial spaceship Nostromo intercepts a distress signal from a distant planet. When a three-member team of the crew discovers a chamber containing thousands of eggs on the planet, a creature inside one of the eggs attacks an explorer. The entire crew is unaware of the impending nightmare set to descend upon them when the alien parasite planted inside its unfortunate host is birthed.",
        poster: "https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/AmR3JG1VQVxU8TfAvljUhfSFUOx.jpg",
        youtubeTrailer: "LjLamj-b0I8",
        avgRating: 8.1,
        genres: [27, 878],
        cast: [{ name: "Sigourney Weaver" }, { name: "Tom Skerritt" }, { name: "Veronica Cartwright" }]
    },
    {
        id: "40",
        title: "The Shining",
        year: 1980,
        synopsis: "Jack Torrance accepts a caretaker job at the Overlook Hotel, where he, along with his wife Wendy and their son Danny, must live isolated from the rest of the world for the winter. But they aren't prepared for the madness that lurks within.",
        poster: "https://image.tmdb.org/t/p/w500/b4gY5kl4fIQL9a5j5i5j5j5j5j.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/n6bUvigpRFqSwmPp1m2YDR94Vfs.jpg", // Reusing Joker backdrop
        youtubeTrailer: "5Cb3ik6zP2I",
        avgRating: 8.2,
        genres: [27, 53],
        cast: [{ name: "Jack Nicholson" }, { name: "Shelley Duvall" }, { name: "Danny Lloyd" }]
    }
];

async function seed() {
    const session = driver.session();
    try {
        console.log("Cleaning database...");
        await session.run('MATCH (n) DETACH DELETE n');

        console.log("Creating Genres...");
        for (const genre of genres) {
            await session.run(
                'CREATE (g:Genre {id: $id, nom: $name})',
                { id: genre.id, name: genre.name }
            );
        }

        console.log("Creating Films and Actors...");
        for (const movie of movies) {
            // Create Film
            await session.run(
                `CREATE (f:Film {
                    id: $id, 
                    titre: $title, 
                    annee: $year, 
                    synopsis: $synopsis,
                    poster: $poster,
                    backdrop: $backdrop,
                    youtubeTrailer: $youtubeTrailer,
                    avgRating: $avgRating
                })`,
                {
                    id: movie.id,
                    title: movie.title,
                    year: neo4j.int(movie.year),
                    synopsis: movie.synopsis,
                    poster: movie.poster,
                    backdrop: movie.backdrop,
                    youtubeTrailer: movie.youtubeTrailer,
                    avgRating: movie.avgRating
                }
            );

            // Connect Genres
            for (const genreId of movie.genres) {
                await session.run(
                    `MATCH (f:Film {id: $movieId}), (g:Genre {id: $genreId})
                     MERGE (f)-[:APPARTIENT_A]->(g)`,
                    { movieId: movie.id, genreId: genreId }
                );
            }

            // Connect Cast (Actors)
            for (const actor of movie.cast) {
                await session.run(
                    `MERGE (a:Acteur {nom: $name})
                     WITH a
                     MATCH (f:Film {id: $movieId})
                     MERGE (f)-[:A_JOUE]->(a)`,
                    { name: actor.name, movieId: movie.id }
                );
            }
        }

        // Create a default user and admin
        console.log("Creating Users...");
        const bcrypt = require('bcryptjs');
        const hash = await bcrypt.hash('123456', 10);

        // Admin
        await session.run(
            `CREATE (u:User {
                id: 'admin_001', 
                email: 'admin@moonrecs.com', 
                password: $password, 
                firstName: 'Admin', 
                lastName: 'User',
                role: 'admin'  
            })`,
            { password: hash }
        );

        // Regular User
        await session.run(
            `CREATE (u:User {
                id: 'user_001', 
                email: 'user@moonrecs.com', 
                password: $password, 
                firstName: 'John', 
                lastName: 'Doe',
                role: 'user'
            })`,
            { password: hash }
        );

        console.log("Seeding complete!");

    } catch (e) {
        console.error("Seeding Error:", e);
    } finally {
        await session.close();
        await driver.close();
    }
}

seed();
