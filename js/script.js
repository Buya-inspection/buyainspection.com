function openMenu(){
document.getElementById("sideMenu").style.right="0";
document.body.style.overflow="hidden";
}

function closeMenu(){
document.getElementById("sideMenu").style.right="-320px";
document.body.style.overflow="auto";
}

/* HEADER SCROLL EFFECT */
window.addEventListener("scroll",function(){

let header=document.querySelector(".header");

if(window.scrollY>40){
header.style.background="rgba(5,20,35,0.95)";
header.style.backdropFilter="blur(8px)";
}else{
header.style.background="transparent";
}

});
