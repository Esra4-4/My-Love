
// type it //
const type = new TypeIt("#the-addres", {
  speed:40,
  startDelay: 1000,
    afterComplete: function (instance) {
    instance.destroy();},
}); type.go();


const typepara = new TypeIt("#the-topic", {
  speed:40,
  startDelay: 3000,
    afterComplete: function (instance) {
    instance.destroy();}
}); typepara.go();

const mote = document.getElementById("mote");
const dot = document.getElementById("dot");
const pause = document.getElementById('c');

let isPlaying = false;

function toggleMusic() {
  if (!isPlaying) {
    mote.play();
    dot.classList.add("playing");
    isPlaying = true;
    pause.innerHTML='⏸';
  } else {
    mote.pause();
    dot.classList.remove("playing");
    isPlaying = false;
    pause.innerHTML="▶";
  }
}
  AOS.init({
    duration: 1000,
  });

  function how(){
   scrollTo({
      top:0,
      behavior:"smooth"
    })
  }