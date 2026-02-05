// Typing Effect

const text = "Frontend Developer | Web Designer | Tech Enthusiast";
let index = 0;

function typeEffect(){

  if(index < text.length){

    document.getElementById("typing").innerHTML += text.charAt(index);

    index++;

    setTimeout(typeEffect, 80);
  }
}

typeEffect();


// Scroll Button

const btn = document.getElementById("topBtn");

window.onscroll = function(){

  if(document.documentElement.scrollTop > 300){

    btn.style.display = "block";

  } else {

    btn.style.display = "none";
  }
};


function goTop(){

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
}


// Contact Form

function sendMessage(e){

  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if(name === "" || email === "" || message === ""){
    alert("Please fill all fields!");
    return;
  }

  alert("Thank you " + name + "! Your message was sent successfully.");

  e.target.reset();
}

// Project Details

const projects = {

  1: {
    title: "Portfolio Website",
    desc: "My personal responsive portfolio made using HTML, CSS and JavaScript.",
    link: "https://github.com/yourusername/portfolio"
  },

  2: {
    title: "Mini E-Commerce",
    desc: "Online shopping website frontend project.",
    link: "https://github.com/yourusername/ecommerce"
  },

  3: {
    title: "Attendance System",
    desc: "Smart attendance management system with real-time tracking.",
    link: "https://github.com/yourusername/attendance"
  },

  4: {
    title: "Exam Monitor",
    desc: "Online exam monitoring and integrity system.",
    link: "https://github.com/yourusername/exam-monitor"
  }

};


// Open Project

function openProject(id){

  document.getElementById("modalTitle").innerText =
    projects[id].title;

  document.getElementById("modalDesc").innerText =
    projects[id].desc;

  document.getElementById("modalLink").href =
    projects[id].link;

  document.getElementById("projectModal").style.display =
    "block";
}


// Close Project

function closeProject(){

  document.getElementById("projectModal").style.display =
    "none";
}

