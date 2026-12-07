import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const blueOctoberSongs = [
  {
    artist: "Blue October",
    title: "Hate Me",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 380,
    isSingle: true,
    genres: ["Alternative Rock", "Post-Grunge"],
  },
  {
    artist: "Blue October",
    title: "Into the Ocean",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 239,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"],
  },
  {
    artist: "Blue October",
    title: "Calling You",
    album: "History for Sale",
    releaseYear: 2003,
    durationSeconds: 239,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"],
  },
  {
    artist: "Blue October",
    title: "I Hope You're Happy",
    album: "I Hope You're Happy",
    releaseYear: 2018,
    durationSeconds: 243,
    isSingle: true,
    genres: ["Alternative Rock", "Synth-Pop"],
  },
  {
    artist: "Blue October",
    title: "Home",
    album: "Home",
    releaseYear: 2016,
    durationSeconds: 247,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"],
  },
];

const imagineDragonsSongs = [
  {
    artist: "Imagine Dragons",
    title: "Radioactive",
    album: "Night Visions",
    releaseYear: 2012,
    durationSeconds: 186,
    isSingle: true,
    genres: ["Alternative Rock", "Electronic Rock"],
  },
  {
    artist: "Imagine Dragons",
    title: "Demons",
    album: "Night Visions",
    releaseYear: 2012,
    durationSeconds: 177,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"],
  },
  {
    artist: "Imagine Dragons",
    title: "Believer",
    album: "Evolve",
    releaseYear: 2017,
    durationSeconds: 204,
    isSingle: true,
    genres: ["Pop Rock", "Arena Rock"],
  },
  {
    artist: "Imagine Dragons",
    title: "Thunder",
    album: "Evolve",
    releaseYear: 2017,
    durationSeconds: 187,
    isSingle: true,
    genres: ["Electropop", "Pop Rock"],
  },
  {
    artist: "Imagine Dragons",
    title: "It's Time",
    album: "Night Visions",
    releaseYear: 2012,
    durationSeconds: 240,
    isSingle: true,
    genres: ["Indie Pop", "Alternative Rock"],
  },
];

const ofMonstersAndMenSongs = [
  {
    artist: "Of Monsters and Men",
    title: "Little Talks",
    album: "My Head Is an Animal",
    releaseYear: 2011,
    durationSeconds: 266,
    isSingle: true,
    genres: ["Indie Folk", "Indie Pop"],
  },
  {
    artist: "Of Monsters and Men",
    title: "Mountain Sound",
    album: "My Head Is an Animal",
    releaseYear: 2012,
    durationSeconds: 211,
    isSingle: true,
    genres: ["Indie Folk", "Folk Rock"],
  },
  {
    artist: "Of Monsters and Men",
    title: "Dirty Paws",
    album: "My Head Is an Animal",
    releaseYear: 2013,
    durationSeconds: 278,
    isSingle: true,
    genres: ["Indie Folk", "Indie Rock"],
  },
  {
    artist: "Of Monsters and Men",
    title: "King and Lionheart",
    album: "My Head Is an Animal",
    releaseYear: 2013,
    durationSeconds: 274,
    isSingle: true,
    genres: ["Indie Folk", "Chamber Pop"],
  },
  {
    artist: "Of Monsters and Men",
    title: "Crystals",
    album: "Beneath the Skin",
    releaseYear: 2015,
    durationSeconds: 242,
    isSingle: true,
    genres: ["Indie Rock", "Indie Folk"],
  },
];

const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
};

const fileName = (song) =>
  `(${String(song.releaseYear)}) ${String(song.artist)} - ${String(song.title)} (${formatDuration(song.durationSeconds)}) [${String(song.album)}].mp3`;

const buildFileContents = (song) => {
  return [
    `${song.artist} - ${song.title}`,
    `Album:     ${song.album} (${song.releaseYear})`,
    `Duration:  ${formatDuration(song.durationSeconds)}`,
    `Genres:    ${song.genres.join(", ")}`,
    ``,
  ].join("\n");
};

const randomDelay = (min = 200, max = 800) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
};

for (const song of [
  ...blueOctoberSongs,
  ...imagineDragonsSongs,
  ...ofMonstersAndMenSongs,
].toSorted((a, b) => a.releaseYear - b.releaseYear)) {
  const dir = song.artist;
  const name = fileName(song);
  const filePath = join(dir, name);

  try {
    process.stdout.write(`⏳ Writing Song: ${filePath}...`);
    await randomDelay(200, 800);
    await mkdir(dir, { recursive: true });
    await writeFile(filePath, buildFileContents(song));
    process.stdout.write(`\r\x1b[2K ✅ Writing Song: ${filePath} Success\n`);
  } catch (error) {
    process.stdout.write(`\r\x1b[2K ❌ Writing Song: ${filePath} Failed\n`);
    console.error(error);
  }
}

// const writeSong = async (song) => {
//   const fileName = `Blue October - ${song.title}.mp3`
//   try {
//     await writeFile(fileName, fileName)
//   } catch (e) {
//     console.log(`Error while writing ${fileName}`, e)
//   }
// }

// blueOctoberSongs.forEach((song) =>  writeSong(song))
