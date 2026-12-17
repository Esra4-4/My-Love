const DaysBirth = document.querySelector('.dayslast');
const HoursBirth = document.querySelector('.hourslast');
const MonthsBirth = document.querySelector('.monslast');
const MinutsBirth = document.querySelector(".mintslast");
const SecondsBirth = document.querySelector(".secondslast");

const targetDate = new Date("June 25 2027 00:00:00").getTime();

function timer () {
    const currentDate = new Date().getTime();
    const distance = targetDate - currentDate;

  let totalDays = Math.floor(distance / (1000 * 60 * 60 * 24));
  let months = Math.floor(totalDays / 30); 
  let days = totalDays % 30;
  let hours = Math.floor((distance / (1000 *  60 * 60)) % 24);
  let mintus = Math.floor((distance / (1000 * 60)) % 60);
  let seconds = Math.floor((distance / 1000) % 60);

    DaysBirth.innerHTML = `${days} <br> Days`;
    HoursBirth.innerHTML = `${hours} <br> Hours `;
    MonthsBirth.innerHTML = `${months} <br> Months `;
    MinutsBirth.innerHTML = `${mintus} <br> Mintus`;
    SecondsBirth.innerHTML = `${seconds} <br> Seconds`;

    if(distance < 0){
        DaysBirth.innerHTML = "00";
        HoursBirth.innerHTML = "00";
        MonthsBirth.innerHTML = "00";
    }
}

setInterval(timer, 1000);