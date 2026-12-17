
const october = new Date("2026-10-18T00:00:00");
const day = document.querySelector(".days");
const hour = document.querySelector(".hours");
const min = document.querySelector(".mins");

function update(){
    const start = new Date();

    october.setHours(0,0,0,0);

    const days = Math.round(( start - october )/ 86400000);
    const hours = Math.floor(start / 3600000) % 24;
    const mins = Math.floor(start / 60000) % 60;
    // const seconds = Math.floor(start / 1000) % 60;
    
     day.innerHTML = `${days} <br> Days`;
     hour.innerHTML = `${hours} <br> Hours`;
     min.innerHTML = `${mins} <br> Minutes`;
}

update();
setInterval(update,1000);

// the date man //

    AOS.init({
    duration: 1000,
  })