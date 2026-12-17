const audio = document.getElementById("audio");
const title = document.getElementById("title")
const playbtn = document.getElementById("play");
const prevbtn = document.getElementById("prev");
const nextbtn = document.getElementById("next");
const seek = document.getElementById("seek");
const time = document.getElementById("time");
const image = document.getElementById("image");
const playlist = document.querySelector(".playlist");

const songs = [
    {title : "100 Years", src : "../Audios/100 Years.m4a"},
    {title : "Feel It", src : "../Audios/d4vd - Feel It.mp3"},
    {title : "Her", src : "../Audios/her.mp3"},
    {title : "ElBadla W Elfostan", src : "../Audios/herone.oga"},
    {title : "9d Kan Le9a Fa7reya", src : "../Audios/hertwo.oga"},
    {title : "Pretty", src : "../Audios/JVKE -  pretty.mp3"},
    {title : "Mind Over Matter", src : "../Audios/Mind Over Matter - Young The Giant.mp3"},
    {title : "Magnetic", src : "../Audios/The Bausa - Magnetic.m4a"},
    {title : "This Is What Falling In Love Feels Like", src : "../Audios/this is what falling in love feels like.mp3"},

]

let i = 0 ;

function load(index){
    i = (index + songs.length) % songs.length;
    audio.src = songs[i].src;
    title.textContent = songs[i].title;
    audio.pause();
    updateactivesong();
}
load(0);
renderlaylist();

playbtn.onclick = ()=>{
    if(audio.paused){
        audio.play();
        playbtn.textContent = "❚❚"
        image.classList.add("active");
    }else{
        audio.pause();
        playbtn.textContent = "▶︎"
        image.classList.remove("active");
    }
}

audio.onplay = () => {
    playbtn.textContent="❚❚"
}

audio.onpause = () => {
    playbtn.textContent="▶︎"
}

audio.onloadedmetadata = ()=>{
    seek.max = 100;
    seek.value = 0;
    time.textContent = "0:00 /"+fmt(audio.duration);
}

function fmt(s){
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60).toString().padStart(2,"0");
    return m + ":" + sec;
}

seek.oninput = ()=>{
    const percentage = seek.value / 100
    audio.currentTime = percentage * audio.duration;
}

audio.ontimeupdate = ()=>{
    const progress = (audio.currentTime / audio.duration) * 100;
    seek.value = progress;
    seek.style.setProperty("--progress",`${progress}%`);
    time.textContent = fmt(audio.currentTime) + "/" + fmt(audio.duration)
}

prevbtn.onclick = () => {
    load(i - 1)
    audio.play()
}

nextbtn.onclick = () => { 
    load(i + 1)
    audio.play()
}

audio.onended = () => {
    load(i + 1)
    audio.play();
}

// The PlayList //
function renderlaylist(){
playlist.innerHTML="";

songs.forEach((song , index)=>{
const item = document.createElement("div");

item.classList.add("song-item");
item.textContent = song.title;

item.onclick = ()=>{
    load(index);
    updateactivesong();
}
playlist.appendChild(item)
})
}

function updateactivesong(){
    const items = document.querySelectorAll(".song-item")

    items.forEach((item , index)=>{
        item.classList.toggle("active" , index === i );
        image.classList.add("active");
        audio.play();
    })
}
// The PlayList //