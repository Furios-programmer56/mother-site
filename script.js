// =========================
// ELEMENTS
// =========================

const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");

const main = document.getElementById("main");
const msgBtn = document.getElementById("msgBtn");

const message = document.getElementById("message");

const finalScreen = document.getElementById("final");

const bgMusic = document.getElementById("bgMusic");

// CANVAS
const bg = document.getElementById("bg");
const heart = document.getElementById("heart");

const btx = bg.getContext("2d");
const ctx = heart.getContext("2d");

// =========================
// START
// =========================

startBtn.onclick = () => {

    intro.style.display = "none";
    main.style.opacity = "1";

    wave();
    drawHeart();

    bgMusic.play();
};

// =========================
// MESSAGES
// =========================

const messages = [
    "Seni çok seviyorum ❤️",
    "İyi ki annemsin 💖",
    "Dünyanın en iyi annesi ✨",
    "Anneler günün kutlu olsun ❤️",
    "Best MotherTeacher ever🌸"
];

let typing = null;

function typeWriter(text){

    clearInterval(typing);
    message.innerHTML = "";

    let i = 0;

    typing = setInterval(() => {

        if(i < text.length){
            message.innerHTML += text[i];
            i++;
        }else{
            clearInterval(typing);
        }

    },50);
}

msgBtn.onclick = () => {

    const m = messages[Math.floor(Math.random()*messages.length)];
    typeWriter(m);

    burst();

    checkFinal();
};

// =========================
// FINAL EVENT
// =========================

let clickCount = 0;

function checkFinal(){

    clickCount++;

    if(clickCount >= 10){

        setTimeout(() => {
            finalScreen.style.display = "flex";
            finalScreen.style.opacity = "1";
            confetti();
        },1000);
    }
}

// =========================
// WAVE
// =========================

let t = 0;

function wave(){

    btx.clearRect(0,0,bg.width,bg.height);

    for(let i=0;i<6;i++){

        btx.beginPath();

        for(let x=0;x<bg.width;x++){

            let y =
                Math.sin(x*0.01 + t + i)
                * 40
                + i*60
                + bg.height/2
                - 150;

            if(x===0) btx.moveTo(x,y);
            else btx.lineTo(x,y);
        }

        btx.strokeStyle = `rgba(255,0,80,0.2)`;
        btx.stroke();
    }

    t += 0.02;

    requestAnimationFrame(wave);
}

// =========================
// HEART
// =========================

let a = 0;

function drawHeart(){

    ctx.clearRect(0,0,heart.width,heart.height);

    ctx.beginPath();

    for(let i=0;i<100;i++){

        let t = i/100 * Math.PI*2;

        let x = 16*Math.pow(Math.sin(t),3);

        let y = -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));

        let s = 8;

        ctx.lineTo(
            heart.width/2 + x*s,
            heart.height/2 - 60 + y*s
        );
    }

    ctx.strokeStyle = "rgba(255,0,80,0.6)";
    ctx.stroke();

    a += 0.02;

    requestAnimationFrame(drawHeart);
}

// =========================
// PARTICLES
// =========================

function burst(){

    for(let i=0;i<20;i++){

        const p = document.createElement("div");

        p.style.position="fixed";
        p.style.width="6px";
        p.style.height="6px";
        p.style.borderRadius="50%";
        p.style.background="red";
        p.style.left="50%";
        p.style.top="50%";

        document.body.appendChild(p);

        let x = innerWidth/2;
        let y = innerHeight/2;

        let vx = (Math.random()-0.5)*8;
        let vy = (Math.random()-0.5)*8;

        function anim(){

            x += vx;
            y += vy;

            vy += 0.1;

            p.style.left = x+"px";
            p.style.top = y+"px";

            if(y>innerHeight){
                p.remove();
                return;
            }

            requestAnimationFrame(anim);
        }

        anim();
    }
}

// =========================
// CONFETTI (FINAL)
// =========================

function confetti(){

    for(let i=0;i<100;i++){

        const c = document.createElement("div");

        c.style.position="fixed";
        c.style.width="6px";
        c.style.height="6px";
        c.style.background="pink";
        c.style.left=Math.random()*innerWidth+"px";
        c.style.top="-10px";

        document.body.appendChild(c);

        let y=0;

        function drop(){

            y += Math.random()*5;

            c.style.top = y+"px";

            if(y>innerHeight){
                c.remove();
                return;
            }

            requestAnimationFrame(drop);
        }

        drop();
    }
}