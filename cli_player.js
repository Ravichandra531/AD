#!/Users/ravichandrashinde/.nvm/versions/node/v20.20.2/bin/node

// Input - folder path , output - content of folder
const { spawn } = require('child_process');
const {join} = require('path');
const {readdirSync} = require('fs');

const SongsDir = join(__dirname, 'songs');
const songs = readdirSync(SongsDir);

function list_songs(songs) {
    songs.forEach((song, ind) => {
        console.log(`${ind + 1} : ${song}`);
    })
}

function play_song(song_path) {
    const song = join(__dirname, SongsDir, song_path);
    console.log(`Playing: ${song}`);
    spawn('afplay', [song]);
}   
list_songs(songs);
process.stdin.on('data', (data) => {
    const userChoice = Number(data.toString().trim());
    const song = songs[userChoice - 1];
    if (song) {
        play_song(join(SongsDir, song));
    }
});