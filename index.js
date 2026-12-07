import { writeFile } from "node:fs/promises"

const blueOctoberSongs = [
  {
    title: "Hate Me",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 380,
    isSingle: true,
    genres: ["Alternative Rock", "Post-Grunge"]
  },
  {
    title: "Into the Ocean",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 239,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"]
  },
  {
    title: "Calling You",
    album: "History for Sale",
    releaseYear: 2003,
    durationSeconds: 239,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"]
  },
  {
    title: "I Hope You're Happy",
    album: "I Hope You're Happy",
    releaseYear: 2018,
    durationSeconds: 243,
    isSingle: true,
    genres: ["Alternative Rock", "Synth-Pop"]
  },
  {
    title: "Home",
    album: "Home",
    releaseYear: 2016,
    durationSeconds: 247,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"]
  },
  {
    title: "Fear",
    album: "Sway",
    releaseYear: 2013,
    durationSeconds: 327,
    isSingle: true,
    genres: ["Alternative Rock"]
  },
  {
    title: "Say It",
    album: "Approaching Normal",
    releaseYear: 2009,
    durationSeconds: 217,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"]
  },
  {
    title: "Dirt Room",
    album: "Approaching Normal",
    releaseYear: 2009,
    durationSeconds: 204,
    isSingle: true,
    genres: ["Alternative Rock", "Hard Rock"]
  },
  {
    title: "Jump Rope",
    album: "Approaching Normal",
    releaseYear: 2009,
    durationSeconds: 201,
    isSingle: true,
    genres: ["Alternative Rock", "Pop Rock"]
  },
  {
    title: "18th Floor Balcony",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 272,
    isSingle: false,
    genres: ["Alternative Rock", "Acoustic Rock"]
  },
  {
    title: "She's My Ride Home",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 281,
    isSingle: true,
    genres: ["Alternative Rock"]
  },
  {
    title: "X Amount of Words",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 254,
    isSingle: true,
    genres: ["Alternative Rock", "Electronic Rock"]
  },
  {
    title: "Congratulations",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 241,
    isSingle: false,
    genres: ["Alternative Rock"]
  },
  {
    title: "You Make Me Smile",
    album: "Foiled",
    releaseYear: 2006,
    durationSeconds: 261,
    isSingle: false,
    genres: ["Alternative Rock", "Pop Rock"]
  },
  {
    title: "Sway",
    album: "Sway",
    releaseYear: 2013,
    durationSeconds: 270,
    isSingle: true,
    genres: ["Alternative Rock", "Ambient Rock"]
  }
];

const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = String(seconds % 60).padStart(2, "0")
  return `${mins}:${secs}`
}

const fileName = (song) => `(${String(song.releaseYear)}) Blue October - ${String(song.title)} (${formatDuration(song.durationSeconds)}) [${String(song.album)}].mp3`

const buildFileContents = (song) => {
  return [
    `Blue October - ${song.title}`,
    `Album:     ${song.album} (${song.releaseYear})`,
    `Duration:  ${formatDuration(song.durationSeconds)}`,
    `Genres:    ${song.genres.join(", ")}`,
    ``
  ].join("\n")
}

const randomDelay = (min = 200, max = 800) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min
  return new Promise((resolve) => setTimeout(resolve, ms))
}

for (const song of blueOctoberSongs.toSorted((a, b) => a.releaseYear - b.releaseYear)) {
  const name = fileName(song)
  try {
    process.stdout.write(`⏳ Writing Song: ${name}...`)
    await randomDelay(200, 800)
    await writeFile(name, buildFileContents(song))
    process.stdout.write(`\r\x1b[2K✅ Writing Song: ${name} Success\n`)
  } catch (error) {
    process.stdout.write(`\r\x1b[2K❌ Writing Song: ${name} Failed\n`)
    console.error(error)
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
