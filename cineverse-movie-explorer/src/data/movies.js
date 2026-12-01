export const GENRES = ["Action", "Comedy", "Romance", "Horror", "Thriller", "Sci-Fi", "Drama", "Animation"];

function escapeXml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Split a title into short lines so it fits on the poster
function wrapTitle(title, max = 13) {
  const lines = [];
  let line = "";
  title.split(" ").forEach((word) => {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  });
  if (line) lines.push(line);
  return lines.slice(0, 4);
}

function toDataUri(svg) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Generates a poster image (no internet needed)
export function makePoster(title, c1 = "#3b1d4a", c2 = "#c8233f") {
  const lines = wrapTitle(title);
  const startY = 225 - (lines.length - 1) * 22;
  const text = lines
    .map((l, i) => `<text x="150" y="${startY + i * 44}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="34" fill="#fff6e6">${escapeXml(l)}</text>`)
    .join("");
  return toDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="300" height="450" fill="url(#g)"/><rect x="14" y="14" width="272" height="422" fill="none" stroke="#f0b44c" stroke-opacity=".55" stroke-width="2"/>${text}<line x1="90" y1="395" x2="210" y2="395" stroke="#f0b44c" stroke-width="2"/></svg>`
  );
}

// Generates a wide backdrop image
export function makeBackdrop(title, c1 = "#3b1d4a", c2 = "#c8233f") {
  return toDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="1000" cy="180" r="320" fill="#fff" fill-opacity=".06"/><circle cx="300" cy="620" r="260" fill="#000" fill-opacity=".18"/></svg>`
  );
}

// id, title, release date, rating, genres, runtime (min), language, overview, cast [name, character], colour 1, colour 2
const raw = [
  [1, "Inception", "2010-07-16", 8.4, ["Sci-Fi", "Action", "Thriller"], 148, "English", "A gifted thief who steals secrets from inside people's dreams is offered one last job: plant an idea in a target's mind instead of taking one.", [["Leonardo DiCaprio", "Cobb"], ["Joseph Gordon-Levitt", "Arthur"], ["Elliot Page", "Ariadne"], ["Tom Hardy", "Eames"]], "#1d3557", "#457b9d"],
  [2, "The Dark Knight", "2008-07-18", 9.0, ["Action", "Thriller", "Drama"], 152, "English", "Batman faces a chaotic criminal mastermind who pushes Gotham City to its breaking point and tests the hero's limits.", [["Christian Bale", "Bruce Wayne"], ["Heath Ledger", "Joker"], ["Aaron Eckhart", "Harvey Dent"], ["Michael Caine", "Alfred"]], "#0b132b", "#3a506b"],
  [3, "Interstellar", "2014-11-07", 8.6, ["Sci-Fi", "Drama"], 169, "English", "With Earth running out of food, a former pilot joins a crew travelling through a wormhole to find humanity a new home.", [["Matthew McConaughey", "Cooper"], ["Anne Hathaway", "Brand"], ["Jessica Chastain", "Murph"], ["Michael Caine", "Prof. Brand"]], "#0f2027", "#2c5364"],
  [4, "Spirited Away", "2001-07-20", 8.5, ["Animation"], 125, "Japanese", "A young girl wanders into a world of spirits and must work in a bathhouse to free her parents and find her way home.", [["Rumi Hiiragi", "Chihiro"], ["Miyu Irino", "Haku"], ["Mari Natsuki", "Yubaba"]], "#134e5e", "#71b280"],
  [5, "The Notebook", "2004-06-25", 7.8, ["Romance", "Drama"], 123, "English", "A summer romance between a poor young man and a wealthy girl is tested by class, distance and the passing of decades.", [["Ryan Gosling", "Noah"], ["Rachel McAdams", "Allie"], ["James Garner", "Duke"]], "#7b2d4e", "#e29578"],
  [6, "The Conjuring", "2013-07-19", 7.5, ["Horror", "Thriller"], 112, "English", "Paranormal investigators help a family terrorized by a dark presence in their remote farmhouse.", [["Vera Farmiga", "Lorraine Warren"], ["Patrick Wilson", "Ed Warren"], ["Lili Taylor", "Carolyn Perron"]], "#1a1a1d", "#6f2232"],
  [7, "Superbad", "2007-08-17", 7.6, ["Comedy"], 113, "English", "Two inseparable high school friends try to make one wild party count before they head to different colleges.", [["Jonah Hill", "Seth"], ["Michael Cera", "Evan"], ["Emma Stone", "Jules"]], "#f77f00", "#d62828"],
  [8, "Parasite", "2019-05-30", 8.5, ["Thriller", "Drama", "Comedy"], 132, "Korean", "A poor family cleverly works its way into the lives of a wealthy household, with consequences nobody expects.", [["Song Kang-ho", "Kim Ki-taek"], ["Choi Woo-shik", "Ki-woo"], ["Park So-dam", "Ki-jung"]], "#2b2d42", "#8d99ae"],
  [9, "Toy Story", "1995-11-22", 8.3, ["Animation", "Comedy"], 81, "English", "A cowboy doll feels threatened when a flashy space ranger toy becomes his owner's new favorite.", [["Tom Hanks", "Woody"], ["Tim Allen", "Buzz Lightyear"], ["Don Rickles", "Mr. Potato Head"]], "#0077b6", "#90e0ef"],
  [10, "Mad Max: Fury Road", "2015-05-15", 8.1, ["Action", "Sci-Fi"], 120, "English", "In a desert wasteland, a drifter and a rebel warrior race across the sands to escape a tyrant's army.", [["Tom Hardy", "Max"], ["Charlize Theron", "Furiosa"], ["Nicholas Hoult", "Nux"]], "#9c2c0b", "#f4a261"],
  [11, "Get Out", "2017-02-24", 7.7, ["Horror", "Thriller"], 104, "English", "A young photographer visits his girlfriend's family estate and slowly uncovers a disturbing secret.", [["Daniel Kaluuya", "Chris"], ["Allison Williams", "Rose"], ["Catherine Keener", "Missy"]], "#222831", "#b5651d"],
  [12, "La La Land", "2016-12-09", 8.0, ["Romance", "Drama", "Comedy"], 128, "English", "A jazz pianist and an aspiring actress fall in love while chasing their dreams in Los Angeles.", [["Ryan Gosling", "Sebastian"], ["Emma Stone", "Mia"], ["John Legend", "Keith"]], "#3a0ca3", "#f72585"],
  [13, "The Shawshank Redemption", "1994-09-23", 9.3, ["Drama"], 142, "English", "A banker sentenced to prison builds an unlikely friendship and holds on to hope across nearly two decades.", [["Tim Robbins", "Andy Dufresne"], ["Morgan Freeman", "Red"], ["Bob Gunton", "Warden Norton"]], "#33415c", "#979dac"],
  [14, "Spider-Man: Into the Spider-Verse", "2018-12-14", 8.4, ["Animation", "Action", "Sci-Fi"], 117, "English", "Teenager Miles Morales becomes Spider-Man and meets other heroes from parallel dimensions.", [["Shameik Moore", "Miles Morales"], ["Hailee Steinfeld", "Gwen Stacy"], ["Mahershala Ali", "Aaron Davis"]], "#7209b7", "#f72585"],
  [15, "The Hangover", "2009-06-05", 7.7, ["Comedy"], 100, "English", "Three friends wake up after a bachelor party in Las Vegas with no memory and no groom.", [["Bradley Cooper", "Phil"], ["Ed Helms", "Stu"], ["Zach Galifianakis", "Alan"]], "#e9c46a", "#bc4749"],
  [16, "Blade Runner 2049", "2017-10-06", 8.0, ["Sci-Fi", "Drama"], 164, "English", "A young blade runner uncovers a long-buried secret that could plunge society into chaos.", [["Ryan Gosling", "K"], ["Harrison Ford", "Rick Deckard"], ["Ana de Armas", "Joi"]], "#ff6d00", "#240046"],
  [17, "A Quiet Place", "2018-04-06", 7.5, ["Horror", "Sci-Fi"], 90, "English", "A family must live in total silence to hide from creatures that hunt by sound.", [["Emily Blunt", "Evelyn"], ["John Krasinski", "Lee"], ["Millicent Simmonds", "Regan"]], "#283618", "#606c38"],
  [18, "Titanic", "1997-12-19", 7.9, ["Romance", "Drama"], 195, "English", "A young artist and a first-class passenger fall in love aboard the ill-fated maiden voyage of the Titanic.", [["Leonardo DiCaprio", "Jack"], ["Kate Winslet", "Rose"], ["Billy Zane", "Cal"]], "#03045e", "#0096c7"],
  [19, "Se7en", "1995-09-22", 8.6, ["Thriller", "Drama"], 127, "English", "Two detectives hunt a serial killer who uses the seven deadly sins as his motive.", [["Brad Pitt", "Mills"], ["Morgan Freeman", "Somerset"], ["Gwyneth Paltrow", "Tracy"]], "#2d2a26", "#7f5539"],
  [20, "Die Hard", "1988-07-22", 8.2, ["Action", "Thriller"], 132, "English", "An off-duty cop fights terrorists who have taken over a Los Angeles skyscraper on Christmas Eve.", [["Bruce Willis", "John McClane"], ["Alan Rickman", "Hans Gruber"], ["Bonnie Bedelia", "Holly"]], "#6a040f", "#e85d04"],
];

export const sampleMovies = raw.map(([id, title, date, rating, genres, runtime, language, overview, cast, c1, c2]) => ({
  id,
  title,
  release_date: date,
  year: date.slice(0, 4),
  rating,
  genres,
  runtime,
  language,
  overview,
  cast: cast.map(([name, character]) => ({ name, character, photo: null })),
  poster: makePoster(title, c1, c2),
  backdrop: makeBackdrop(title, c1, c2),
}));
