const hrs = document.getElementById('hours');
const mins = document.getElementById('minutes');
const sec = document.getElementById('seconds');
let aniBack = document.querySelector('.clock_ani');

let num = 0;

setInterval(() => {
    const box = document.querySelector('.box');
    box.classList.add('blink');
    aniBack.classList.add('blink2');
    const date = new Date();
    hrs.textContent = (date.getHours() < 10 ? '0' : '') + date.getHours();
    mins.textContent = (date.getMinutes() < 10 ? '0' : '') + date.getMinutes();
    sec.textContent = (date.getSeconds() < 10 ? '0' : '') + date.getSeconds();
    setTimeout(() => {
        box.classList.remove('blink')
        aniBack.classList.remove('blink2')
    }, 990)

    const dateNum = (date.getSeconds() === 0 ? 60 : date.getSeconds());
    num = dateNum * 6.1;
    console.log(num)
    aniBack.style.background = `conic-gradient(transparent 0deg, rgb(0, 168, 76) 0.1deg ${num}deg, transparent ${num+1}deg)`;
    if(num >= 366){
        let ani = setInterval(() => {
          num -= 3.66;
          aniBack.style.background = `conic-gradient(transparent 0deg, rgb(0, 168, 76) 0.1deg ${num}deg, transparent ${num+1}deg)`;
          if(num <= 0){
            clearInterval(ani);
            num = 0;
            aniBack.style.background = `conic-gradient(transparent 0deg, rgb(0, 168, 76) 0.1deg ${num}deg, transparent ${num+1}deg)`;
          }
        }, 10)
      }
    
}, 1000);