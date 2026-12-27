// script.js - comportamiento mínimo: menú móvil y scroll suave
document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.getElementById('menuToggle');
  const menuList = document.getElementById('menuList');

  if (menuToggle && menuList) {
    menuToggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      menuList.style.display = expanded ? 'none' : 'flex';
    });
  }

  // smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });
});

//boton ver mas 1
let hidetext_btn1 = document.getElementById ('hidetext_btn1');

let hidetext1 = document.getElementById ('hidetext1');

hidetext_btn1.addEventListener('click', toggletext);

function toggletext (){
    hidetext1.classList.toggle('show1');

if(hidetext1.classList.contains('show1')){
    hidetext_btn1.innerHTML='Ver Menos';
   }
else{
    hidetext_btn1.innerHTML='Ver Mas';
    }
}

//boton ver mas 2
let hidetext_btn2 = document.getElementById ('hidetext_btn2');

let hidetext2 = document.getElementById ('hidetext2');

hidetext_btn2.addEventListener('click', toggletext2);

function toggletext2 (){
    hidetext2.classList.toggle('show2');

if(hidetext2.classList.contains('show2')){
    hidetext_btn2.innerHTML='Ver Menos';
   }
else{
  
    hidetext_btn2.innerHTML='Ver Mas';
    }
}

//boton ver mas 3
let hidetext_btn3 = document.getElementById ('hidetext_btn3');

let hidetext3 = document.getElementById ('hidetext3');

hidetext_btn3.addEventListener('click', toggletext3);

function toggletext3 (){
    hidetext3.classList.toggle('show3');

if(hidetext3.classList.contains('show3')){
    hidetext_btn3.innerHTML='Ver Menos';
   }
else{
    hidetext_btn3.innerHTML='Ver Mas';
    }
}

//boton ver mas 4
let hidetext_btn4 = document.getElementById ('hidetext_btn4');

let hidetext4 = document.getElementById ('hidetext4');

hidetext_btn4.addEventListener('click', toggletext4);

function toggletext4 (){
    hidetext4.classList.toggle('show4');

if(hidetext3.classList.contains('show4')){
    hidetext_btn4.innerHTML='Ver Menos';
   }
else{
    hidetext_btn4.innerHTML='Ver Mas';
    }
}