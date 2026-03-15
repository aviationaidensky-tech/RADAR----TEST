const video = document.getElementById("video");
const canvas = document.getElementById("radar");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let angle = 0;
let handX = null;
let handY = null;

function drawRadar(){

ctx.clearRect(0,0,canvas.width,canvas.height);

let cx = canvas.width/2;
let cy = canvas.height/2;

ctx.strokeStyle = "lime";
ctx.lineWidth = 2;

for(let i=1;i<=3;i++){
ctx.beginPath();
ctx.arc(cx,cy,i*120,0,Math.PI*2);
ctx.stroke();
}

ctx.beginPath();
ctx.moveTo(cx,cy);

let x = cx + Math.cos(angle)*360;
let y = cy + Math.sin(angle)*360;

ctx.lineTo(x,y);
ctx.stroke();

angle += 0.03;

if(handX && handY){

ctx.fillStyle="red";
ctx.beginPath();
ctx.arc(handX*canvas.width, handY*canvas.height, 10,0,Math.PI*2);
ctx.fill();

}

requestAnimationFrame(drawRadar);

}

drawRadar();

const hands = new Hands({
locateFile: (file) => {
return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
}
});

hands.setOptions({
maxNumHands:1,
modelComplexity:1,
minDetectionConfidence:0.7,
minTrackingConfidence:0.7
});

hands.onResults(results => {

if(results.multiHandLandmarks.length>0){

const hand = results.multiHandLandmarks[0][9];

handX = hand.x;
handY = hand.y;

}

});

const camera = new Camera(video, {
onFrame: async () => {
await hands.send({image: video});
},
width:640,
height:480
});

camera.start();