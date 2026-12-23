

const signIn =document.getElementById("sign-in");
const signUp =document.getElementById("sign-up");

window.addEventListener("load",()=>{
    signIn.classList.add("show");
});

const signINbtn=document.getElementById("signIN-btn");
const signUPbtn=document.getElementById("signUP-btn");

signINbtn.addEventListener("click",()=>{
    signUp.classList.remove("show");
    signIn.classList.add("show");
});
signUPbtn.addEventListener("click",()=>{
    signIn.classList.remove("show");
    signUp.classList.add("show");
});