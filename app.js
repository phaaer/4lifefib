/* HEADER DESAPARECE NO MAPA */

window.addEventListener('scroll', () => {

const mapa = document.getElementById('mapa');
const header = document.querySelector('header');

if(!mapa || !header) return;

const mapaTop = mapa.offsetTop;
const scrollAtual = window.scrollY;
const alturaHeader = header.offsetHeight;

if (scrollAtual + alturaHeader >= mapaTop) {

header.style.opacity = "0";
header.style.pointerEvents = "none";
header.style.transition = "opacity 0.4s ease";

} else {

header.style.opacity = "1";
header.style.pointerEvents = "auto";

}

});


/* MENU ATIVO NA SEÇÃO */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 200;

if (pageYOffset >= sectionTop) {
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){
link.classList.add("active");
}

});

});


/* CLIQUE MAPA DESCE ATÉ O FINAL */

const mapaLink = document.querySelector('a[href="#mapa"]');

if(mapaLink){
mapaLink.addEventListener('click', function(e){

e.preventDefault();

window.scrollTo({
top: document.body.scrollHeight,
behavior: 'smooth'
});

});
}


/* ANIMAÇÃO DOS UNIFORMES */

function animarUniformes(){

const containers = document.querySelectorAll('.uniforme-container, .uniforme-container-reverse');

containers.forEach(container => {

const containerTop = container.getBoundingClientRect().top;
const windowHeight = window.innerHeight;

if(containerTop < windowHeight - 150){
container.classList.add("visible");
}

});

}

window.addEventListener("load", animarUniformes);
window.addEventListener("scroll", animarUniformes);


/* INTERSECTION OBSERVER (MELHOR PERFORMANCE) */

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.classList.add("visible");
}

});

},{
threshold:0.3
});

document.querySelectorAll('.uniforme-container, .uniforme-container-reverse, #sobre .sobre-texto').forEach(el=>{
observer.observe(el);
});


/* CARROSSEL INFINITO */

const inner = document.getElementById("carouselInner");

if(inner){

let slides = document.querySelectorAll(".carousel-item");

let slideAtual = 1;
let animando = false;

const primeiroClone = slides[0].cloneNode(true);
const ultimoClone = slides[slides.length - 1].cloneNode(true);

primeiroClone.id = "primeiro-clone";
ultimoClone.id = "ultimo-clone";

inner.appendChild(primeiroClone);
inner.insertBefore(ultimoClone, slides[0]);

slides = document.querySelectorAll(".carousel-item");

inner.style.transform = "translateX(-100%)";

function mudarSlide(direcao){

if(animando) return;

animando = true;

slideAtual += direcao;

inner.style.transition = "transform 0.5s ease";
inner.style.transform = `translateX(-${slideAtual * 100}%)`;

}

window.mudarSlide = mudarSlide;

const prevBtn = document.querySelector('.carousel-control.prev');
const nextBtn = document.querySelector('.carousel-control.next');

if(prevBtn){
  prevBtn.addEventListener('click', () => mudarSlide(-1));
}
if(nextBtn){
  nextBtn.addEventListener('click', () => mudarSlide(1));
}

inner.addEventListener("transitionend", () => {

slides = document.querySelectorAll(".carousel-item");

if(slides[slideAtual].id === "primeiro-clone"){

inner.style.transition = "none";
slideAtual = 1;
inner.style.transform = "translateX(-100%)";

}

if(slides[slideAtual].id === "ultimo-clone"){

inner.style.transition = "none";
slideAtual = slides.length - 2;
inner.style.transform = `translateX(-${slideAtual * 100}%)`;

}

animando = false;

});


/* AUTO SLIDE */

let autoSlide = setInterval(()=>{

mudarSlide(1);

},5000);


/* PAUSAR NO HOVER */

inner.addEventListener("mouseenter", ()=> clearInterval(autoSlide));

inner.addEventListener("mouseleave", ()=>{

autoSlide = setInterval(()=>{

mudarSlide(1);

},5000);

});

}


/* SCROLL ENTRE SEÇÕES */

const todasSecoes = document.querySelectorAll("section");
let isScrolling = false;

window.addEventListener("wheel", (e) => {

if (isScrolling) return;

e.preventDefault();

const delta = e.deltaY;
const scrollTop = window.scrollY;

let secaoAtualIndex = 0;

todasSecoes.forEach((secao, index) => {

if (scrollTop >= secao.offsetTop - window.innerHeight / 3) {
secaoAtualIndex = index;
}

});

let proximaSecaoIndex = secaoAtualIndex;

if (delta > 10 && secaoAtualIndex < todasSecoes.length - 1) {
proximaSecaoIndex = secaoAtualIndex + 1;
}
else if (delta < -10 && secaoAtualIndex > 0) {
proximaSecaoIndex = secaoAtualIndex - 1;
}

if (proximaSecaoIndex !== secaoAtualIndex) {

isScrolling = true;

const proximaSecao = todasSecoes[proximaSecaoIndex];

if (proximaSecao.id === "mapa") {

window.scrollTo({
top: document.documentElement.scrollHeight,
behavior: "smooth"
});

}else{

proximaSecao.scrollIntoView({
behavior: "smooth"
});

}

setTimeout(()=>{

isScrolling = false;

},500);

}

},{ passive:false });


/* MODAL PADRÃO */

function abrirModal(tipo){

const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");

let conteudo = "";

if(tipo === "officer"){
conteudo = `
<h3>POLICE OFFICER</h3>
<p>
Responsável pelo patrulhamento da cidade de Los Santos.
<br><br>
• Atender ocorrências<br>
• Realizar abordagens<br>
• Patrulhamento urbano
</p>`;
}

if(tipo === "cadet"){
conteudo = `
<h3>POLICE CADET</h3>
<p>
Cadetes estão em fase de treinamento.
<br><br>
• Aprender procedimentos<br>
• Acompanhar oficiais<br>
• Participar de treinamentos
</p>`;
}

if(tipo === "mary"){
conteudo = `
<h3>MARY UNIT</h3>
<p>
Unidade de apoio com motocicletas para resposta rápida.
</p>`;
}

if(tipo === "cid"){
conteudo = `
<h3>CRIMINAL INVESTIGATION DIVISION</h3>
<p>
Responsável por investigações criminais.
</p>`;
}

if(tipo === "procedimentos"){
conteudo = `
<h3>PROCEDIMENTOS</h3>
<p>
<a href="https://docs.google.com/document/d/1JxNdtblWTnHiCV8L8wJ4kPew9md1iYGhI3hO9XbFOXk/edit" target="_blank">
Abrir SOP
</a>
</p>`;
}

body.innerHTML = conteudo;
modal.style.display = "flex";

}

function fecharModal(){
document.getElementById("modal").style.display = "none";
}


/* MODAL FTU */

function abrirModalFTU(){
document.getElementById("modalFTU").style.display = "flex";
}

function fecharModalFTU(){
document.getElementById("modalFTU").style.display = "none";
}

function abrirModalFTU(){

const modal = document.getElementById("modalFTU");

modal.classList.add("ativo");

document.body.style.overflow = "hidden";

}

function fecharModalFTU(){

const modal = document.getElementById("modalFTU");

modal.classList.remove("ativo");

document.body.style.overflow = "auto";

}

// FECHAR MODAL CLICANDO FORA

window.onclick = function(event){

const modal = document.getElementById("modalFTU");

if(event.target === modal){

fecharModalFTU();

}

}

