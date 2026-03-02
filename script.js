
const s1=document.getElementById("s1")
const s2=document.getElementById("s2")
const s3=document.getElementById("s3")

document.getElementById("startBtn").onclick=()=>{
s1.classList.remove("active")
s2.classList.add("active")
}

document.getElementById("backBtn").onclick=()=>{
s2.classList.remove("active")
s1.classList.add("active")
}

let timer
const hold=document.getElementById("holdCircle")

hold.addEventListener("mousedown",start)
hold.addEventListener("touchstart",start)

hold.addEventListener("mouseup",cancel)
hold.addEventListener("mouseleave",cancel)
hold.addEventListener("touchend",cancel)

function start(){
timer=setTimeout(reveal,1200)
}

function cancel(){
clearTimeout(timer)
}

function reveal(){
s2.classList.remove("active")
s3.classList.add("active")

const pct=Math.floor(Math.random()*40)+60
document.getElementById("percent").innerText=pct+"%"
}

document.getElementById("againBtn").onclick=()=>{
s3.classList.remove("active")
s1.classList.add("active")
}

document.getElementById("shareBtn").onclick=()=>{
const text="👀 someone picked my vibe"
const url=location.href

if(navigator.share){
navigator.share({text,url})
}else{
alert("share not supported")
}
}

document.getElementById("iceBtn").onclick=()=>{
const msg="👀 we might have a vibe match"
window.open("https://wa.me/?text="+encodeURIComponent(msg))
}

document.getElementById("duoBtn").onclick=()=>{
alert("duo selfie feature placeholder")
}
