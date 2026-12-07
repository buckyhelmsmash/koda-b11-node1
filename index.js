import { writeFile } from "node:fs/promises"

const blueOctoberSongs = [
  "Hate Me",
  "Into the Ocean",
  "Calling You",
  "I Hope You're Happy",
  "Home"
];

const writeSong = async (title) => {
  const fileName = `Blue October - ${title}.mp3`
  try {
    await writeFile(fileName, fileName)
  } catch (e) {
    console.log(`Error while writing ${fileName}`, e)
  }
}

blueOctoberSongs.forEach((song) =>  writeSong(song))
