// Floating hearts
setInterval(()=>{const h=document.createElement('div'); h.className='heart-bg'; h.textContent='🤍'; h.style.left=Math.random()*100+'vw'; h.style.animationDuration=(6+Math.random()*6)+'s'; document.body.appendChild(h); setTimeout(()=>h.remove(),12000);},800);

const music=document.getElementById('bgMusic'); let started=false; let isPlaying=false;
function startMusicOnce(){if(!started){music.play(); started=true; isPlaying=true;}}
function toggleMusic(e){e.stopPropagation(); if(isPlaying){music.pause();}else{music.play();} isPlaying=!isPlaying;}

// Slider
const slides=document.querySelectorAll('.slider img'); let current=0; setInterval(()=>{slides.forEach(i=>i.style.opacity='0'); slides[current].style.opacity='1'; current=(current+1)%slides.length;},4000);

// Typing effect
const text="نهى… وجودچ بحياتي هدوء ما يشبه شي… أحبچ بهدوء…"; let i=0;
function typing(){if(i<text.length){document.getElementById('typing').innerHTML+=text.charAt(i); i++; setTimeout(typing,100);}}
typing();
