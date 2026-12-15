'use strict';
document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('#navlinks');
toggle.hidden=false;
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));}
toggle.addEventListener('click',()=>menu(toggle.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}});
const slider=document.querySelector('#position'), compare=document.querySelector('#compare');
slider.addEventListener('input',()=>compare.style.setProperty('--pos',slider.value+'%'));
const dialog=document.querySelector('#lightbox'), zoomimage=document.querySelector('#zoomimage'), caption=document.querySelector('#imagecaption');let opener;
for(const link of document.querySelectorAll('[data-zoom]'))link.addEventListener('click',e=>{if(!dialog.showModal)return;e.preventDefault();opener=link;zoomimage.src=link.href;zoomimage.alt=link.querySelector('img')?.alt||link.textContent.trim();caption.textContent=zoomimage.alt;dialog.showModal();document.querySelector('#closezoom').focus()});
document.querySelector('#closezoom').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{zoomimage.removeAttribute('src');opener?.focus()});
const form=document.querySelector('#demoform'), status=document.querySelector('#formresult');
function check(){if(!form.reportValidity())return;form.reset();status.textContent='Test erfolgreich: Ihre Eingaben wurden lokal geprüft und verworfen. Es wurde keine Nachricht versendet.';status.focus()}
form.addEventListener('submit',e=>{e.preventDefault();check()});document.querySelector('#testform').addEventListener('click',check);
form.addEventListener('input',()=>status.textContent='');
function openLegal(){const id=location.hash.slice(1);const el=document.getElementById(id);if(el?.tagName==='DETAILS')el.open=true}
window.addEventListener('hashchange',openLegal);openLegal();
for(const a of document.querySelectorAll('a[href="#Impressum"],a[href="#Datenschutz"]'))a.addEventListener('click',()=>{const el=document.querySelector(a.getAttribute('href'));el.open=true});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}},{threshold:.05});for(const el of document.querySelectorAll('.step,.project,.color-grid article')){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-ready');observer.observe(el)}}}
// Direct image slider and native range remain synchronized.
const overlay=document.querySelector('#hero-compare');
function updateCompare(v){slider.value=v;overlay.value=v;compare.style.setProperty('--pos',v+'%');}
overlay.addEventListener('input',()=>updateCompare(overlay.value));slider.addEventListener('input',()=>updateCompare(slider.value));
const colorControls=document.querySelector('.color-controls'), colorGrid=document.querySelector('.color-grid'), colorButtons=[...document.querySelectorAll('.color-choice')], colorCards=[...colorGrid.querySelectorAll('article')];
function chooseColor(i){colorButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));colorCards.forEach((c,j)=>c.hidden=i!==j);}
colorControls.hidden=false;colorGrid.classList.add('single');colorButtons.forEach((b,i)=>b.addEventListener('click',()=>chooseColor(i)));chooseColor(0);
const projectControls=document.querySelector('.project-controls'), projectGrid=document.querySelector('.projects'), projectCards=[...projectGrid.querySelectorAll('.project')];let currentProject=0, showAll=false;
function renderProjects(){projectGrid.classList.toggle('single',!showAll);projectCards.forEach((c,i)=>c.hidden=!showAll&&i!==currentProject);document.querySelector('#project-status').textContent=showAll?'Alle 5 Projekte':`Projekt ${currentProject+1} von ${projectCards.length}`;document.querySelector('#project-all').setAttribute('aria-expanded',String(showAll));document.querySelector('#project-all').textContent=showAll?'Einzelansicht':'Alle Projekte anzeigen';}
projectControls.hidden=false;document.querySelector('#project-prev').addEventListener('click',()=>{showAll=false;currentProject=(currentProject+projectCards.length-1)%projectCards.length;renderProjects()});document.querySelector('#project-next').addEventListener('click',()=>{showAll=false;currentProject=(currentProject+1)%projectCards.length;renderProjects()});document.querySelector('#project-all').addEventListener('click',()=>{showAll=!showAll;renderProjects()});renderProjects();
// Staggered reveal with modest delays and reduced-motion support.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('.steps .step').forEach((e,i)=>e.style.setProperty('--delay',`${i*65}ms`));}
