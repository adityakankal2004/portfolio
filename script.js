const commands = {
    help:"Available commands: about,skills,projects,contact,resume,clear",
    about:"Hi! I am Aditya Kankal, a full-stack web developer",
    skills:"HTML,CSS,JS,React,Node.js,Express,MySQL,MongoDB",
    projects:"Wanderlust:Travel website",
    contact:"email-adityabuisness12@gmail.com:Number-7021919554",
    resume:"Opening resume...(download here)",
    clear:"clear",
}

const input = document.getElementById("input-line")
const output = document.getElementById("output");

//Enter key press
input.addEventListener("keydown",(e) => {
    if(e.key === "Enter"){
        console.log("Pressed enter");
    }
})