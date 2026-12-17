const songs = [
  { name: "Blissful", src: "the-music/Blissful_spotdown.org.mp3" },
  { name: "Euphoria", src: "the-music/Euphoria_spotdown.org.mp3" },
  { name: "Golden Haze", src: "the-music/Golden Haze_spotdown.org.mp3" },
  { name: "Lucent", src: "the-music/Lucent_spotdown.org.mp3" },
  { name: "Loria", src: "the-music/loria.mp3" }
];

let current = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const disk = document.getElementById("disk");
const s =document.getElementById('s');

function loadSong(index) {
  current = index;
  audio.src = songs[index].src;
  title.innerText = songs[index].name;
}

function playSong(index) {
  loadSong(index);
  audio.play();
  disk.classList.add("spin");
  
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
    disk.classList.add("spin");
    s.innerHTML='▶';
  } else {
    audio.pause();
    disk.classList.remove("spin");
    s.innerHTML='⏸';
  }
}

function nextSong() {
  current = (current + 1) % songs.length;
  playSong(current);
}

function prevSong() {
  current = (current - 1 + songs.length) % songs.length;
  playSong(current);
}