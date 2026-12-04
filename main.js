const canvas = document.createElement('canvas');
canvas.id = 'can';

document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');

let flashAlpha = 0;
let swarm = null;
let lastHour = -1;
let lastTime = '';

function hardClear(){
    ctx.globalAlpha = 1;
    ctx.fillStyle = swarm?swarm.currentBg(): '#050508';
    ctx.fillRect(0,0, canvas.width, canvas.height);
}

function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    if (swarm) {
        swarm.resize(canvas.width, canvas.height);
    }
    hardClear();
}

window.addEventListener('resize',()=>{
    resize();
    if (swarm){
        swarm.setTargets(lastTime || getTime())
    }
});
resize();

function triggerFlash(){
    flashAlpha = 0.07;
}

function getTime(){
    const now = new Date();

    const hrs = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');

    return `${hrs}:${min}`
}



function checkTime(){
    const timeStr = getTime();
    if (timeStr !== swarm.lastTimeStr && !swarm.scattered){
        swarm.setTargets(timeStr);
    }
}

function drawLabels(){
    const color = swarm.currentColor();
    const wid = canvas.width;
    const hei = canvas.height;
    const pad = 20;

    ctx.globalAlpha = 0.5;
    ctx.fillStyle = color;
    ctx.font="15px 'Space Mono', monospace";
    ctx.letterSpacing =  '-1.5px';


    ctx.textAlign ='left';
    ctx.textBaseline='top';
    ctx.fillText('swarm.time', pad, pad);

    ctx.textAlign = 'right';
    ctx.fillText('s:  scatter', wid - pad, pad);

    ctx.textAlign='left';
    ctx.textBaseline='bottom';
    ctx.fillText('f: freeze', pad, hei - pad);

    ctx.textAlign='right';
    ctx.fillText('c: color', wid - pad, hei - pad);

    ctx.globalAlpha = 1;
    ctx.letterSpacing = '0px'
}

function drawFlash(){
    if (flashAlpha <= 0){
        return;
    }
    ctx.globalAlpha = flashAlpha;
    ctx.fillStyle = swarm.currentColor();
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    flashAlpha = Math.max(0, flashAlpha-0.005);

    ctx.globalAlpha = 1;
}

function loop(){
    const bg = swarm.currentBg();

    ctx.fillStyle = bg;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0,0,canvas.width, canvas.height);

    ctx.globalAlpha = 1;

    swarm.update();
    swarm.draw(ctx);
    drawLabels();
    drawFlash();
    checkTime();

    requestAnimationFrame(loop);
}

function applyPalette(p){
    document.body.style.background = p.bg;
    const r = document.documentElement.style;
    r.setProperty('--accent', p.color);
    r.setProperty('--dim', `color-mix(in srgb, ${p.color} 30%, transparent)`);
    hardClear();
}

window.addEventListener('keydown',(e)=>{
    triggerFlash();
    const k = e.key.toLowerCase();
    if (k === 's'){
        swarm.scatter();
    }
    if (k === 'f'){
        swarm.freeze();
    }
    if (k === 'c'){
        applyPalette(swarm.nextPalette());
    } 
});

document.fonts.ready.then(async ()=>{
    await document.fonts.load("700 48px 'Space Mono'")
    swarm = new ParticleSystem(canvas);
    hardClear();
    swarm.setTargets(getTime());
    loop();

    const voice = new VoiceController((cmd) => {
        triggerFlash();
        if(cmd === 'scatter'){
            swarm.scatter();
        }
        if (cmd === 'freeze'){
            swarm.freeze();
        }
        if (cmd === 'color'){
            applyPalette(swarm.nextPalette());
        }
    })

    voice.start();
});
