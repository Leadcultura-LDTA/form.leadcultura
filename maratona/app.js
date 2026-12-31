(()=>{'use strict';
const form=document.getElementById('registration-form');
if(form){
 const fields=[...form.querySelectorAll('input,select')];
 const errorFor=field=>!field.value.trim()?'Preencha este campo.':field.type==='email'&&!field.validity.valid?'Digite um e-mail válido.':field.type==='tel'&&![10,11,12,13].includes(field.value.replace(/\D/g,'').length)?'Confira o DDD e o número do WhatsApp.':'';
 function validate(field){const error=errorFor(field);const target=document.getElementById(field.id+'-error');target.textContent=error;field.setAttribute('aria-invalid',String(!!error));field.setAttribute('aria-describedby',target.id);return !error;}
 fields.forEach(field=>{field.addEventListener('blur',()=>{if(field.value||field.getAttribute('aria-invalid')==='true')validate(field);});field.addEventListener('input',()=>{if(field.getAttribute('aria-invalid')==='true')validate(field);});});
 form.addEventListener('submit',event=>{event.preventDefault();if(!fields.map(validate).every(Boolean)){fields.find(field=>field.getAttribute('aria-invalid')==='true').focus();return;}sendToRD(form);});
}

/* RD Station: mesmo caminho do form.leadcultura (API de conversoes, token publico da conta). */
const RD_TOKEN='dc8f928c47a2649d8eb6a46d7fe919e3',RD_IDENT='maratona-2027-inscricao';
const CARGO_MAP={'Dono ou sócio':'Dono / Sócio / CEO','Presidente ou CEO':'Dono / Sócio / CEO','Diretor comercial':'Diretor(a)','Diretor de marketing':'Diretor(a)','Outro diretor':'Diretor(a)','Gerente':'Gerente / Coordenador(a)'};
const RAMO_MAP={'Indústria':'Agro Indústria','Revenda ou distribuidor':'Loja | Distribuidor | Revenda de Insumos','Cooperativa':'Cooperativa','Prestador de serviço':'Serviços ou Consultorias','Agritech':'AgTech e Tecnologia','Máquinas e equipamentos':'Máquinas ou Equipamentos'};
function buildPayload(f){const v=n=>f.elements[n].value.trim();const d=v('whatsapp').replace(/\D/g,'');const b={token_rdstation:RD_TOKEN,identificador:RD_IDENT,email:v('email'),nome:v('nome'),telefone:'+'+(d.length>11&&d.startsWith('55')?d:'55'+d),empresa:v('empresa'),cargo:v('cargo')};if(CARGO_MAP[b.cargo])b.cf_qual_o_seu_cargo=CARGO_MAP[b.cargo];if(RAMO_MAP[v('segmento')])b.cf_qual_seu_ramo_de_ativiade_agro=RAMO_MAP[v('segmento')];try{new URLSearchParams(location.search).forEach((val,k)=>{if(/^utm_(source|medium|campaign|content|term)$/.test(k))b['cf_'+k]=val;});}catch(e){}return b;}
window.__maratonaPayload=buildPayload;
function sendToRD(f){const status=document.getElementById('form-status');const btn=f.querySelector('button[type=submit]');if(btn)btn.disabled=true;if(status)status.textContent='Enviando sua inscrição...';let done=false;const go=()=>{if(done)return;done=true;window.location.assign('obrigado.html');};setTimeout(go,4000);try{fetch('https://www.rdstation.com.br/api/1.3/conversions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(buildPayload(f)),keepalive:true}).then(go,go);}catch(e){go();}if(window.fbq)try{fbq('track','Lead');}catch(e){}if(window.dataLayer)window.dataLayer.push({event:'maratona_inscricao'});}
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelectorAll('.close-dialog').forEach(button=>button.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});});
const mobileCta=document.querySelector('.mobile-cta');
if(mobileCta){let registrationVisible=false;const registration=document.getElementById('inscricao');const update=()=>mobileCta.classList.toggle('visible',window.scrollY>600&&!registrationVisible);const observer=new IntersectionObserver(entries=>{registrationVisible=entries[0].isIntersecting;update();},{threshold:0});observer.observe(registration);window.addEventListener('scroll',update,{passive:true});update();}
document.querySelectorAll('.faq-list details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==detail)other.open=false;});}));
})();
(()=>{'use strict';
// Tabs support mouse, keyboard and the method's shortcut links.
document.querySelectorAll('[data-tabs]').forEach(group=>{
 const tabs=[...group.querySelectorAll('[role="tab"]')];
 const panels=[...group.querySelectorAll('[role="tabpanel"]')];
 const activate=(tab,focus=false)=>{tabs.forEach(item=>{const on=item===tab;item.setAttribute('aria-selected',String(on));item.tabIndex=on?0:-1;});panels.forEach(panel=>{panel.hidden=panel.id!==tab.getAttribute('aria-controls');});if(focus)tab.focus();};
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',event=>{let next=i;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(i+1)%tabs.length;else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(i+tabs.length-1)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();activate(tabs[next],true);});});
 if(tabs.length)activate(tabs[0]);
 group.activateTab=index=>{if(tabs[index])activate(tabs[index]);};
});
document.querySelectorAll('[data-agenda-target]').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.agenda-interactive')?.activateTab?.(Number(link.dataset.agendaTarget));}));
document.querySelectorAll('.deliverable-details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('.deliverable-details').forEach(other=>{if(other!==detail)other.open=false;});}));
const speakerDialog=document.getElementById('speaker-dialog');
document.querySelectorAll('[data-speaker]').forEach(button=>button.addEventListener('click',()=>{const card=button.closest('.speaker-card');document.getElementById('speaker-dialog-title').textContent=card.querySelector('h3').textContent;document.getElementById('speaker-dialog-specialty').textContent=card.querySelector('.speaker-specialty').textContent;document.getElementById('speaker-dialog-bio').textContent=card.querySelector('.speaker-bio').textContent;speakerDialog.showModal();}));
const form=document.getElementById('registration-form');
if(form){const fields=[...form.querySelectorAll('input,select')];const update=()=>{const count=fields.filter(field=>{if(!field.value.trim())return false;if(field.type==='email')return field.validity.valid;if(field.type==='tel')return [10,11,12,13].includes(field.value.replace(/\D/g,'').length);return true;}).length;const label=document.getElementById('form-progress-label'),bar=document.getElementById('form-progress-bar');if(label)label.textContent=count+' de '+fields.length+' campos';if(bar)bar.style.width=(count/fields.length*100)+'%';};fields.forEach(field=>{field.addEventListener('input',update);field.addEventListener('change',update);});update();}
document.querySelectorAll('[data-stagger]').forEach(group=>{[...group.children].forEach((item,index)=>{item.setAttribute('data-reveal','');item.style.setProperty('--stagger-delay',Math.min(index*85,510)+'ms');});});
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver'in window){document.documentElement.classList.add('enhanced');if(motion.matches)document.documentElement.classList.add('soft-motion');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.08});document.querySelectorAll('[data-reveal]').forEach(element=>observer.observe(element));}
let framePending=false;const updateReading=()=>{framePending=false;const range=document.documentElement.scrollHeight-innerHeight;const percent=range>0?Math.min(100,Math.max(0,scrollY/range*100)):0;document.documentElement.style.setProperty('--reading-progress',percent+'%');};window.addEventListener('scroll',()=>{if(!framePending){framePending=true;requestAnimationFrame(updateReading);}},{passive:true});window.addEventListener('resize',updateReading);updateReading();
if('IntersectionObserver'in window){const nav=[...document.querySelectorAll('.nav nav a')];const activeObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){nav.forEach(link=>{if(link.getAttribute('href')==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -55% 0px',threshold:0});nav.forEach(link=>{const section=document.querySelector(link.getAttribute('href'));if(section)activeObserver.observe(section);});}
const tilt=document.querySelector('[data-tilt]');
if(tilt&&!motion.matches&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){tilt.addEventListener('pointermove',event=>{const r=tilt.getBoundingClientRect();const x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;tilt.style.transform='perspective(1100px) rotateY('+x*3+'deg) rotateX('+(-y*2)+'deg)';});tilt.addEventListener('pointerleave',()=>{tilt.style.transform='';});}
})();

(()=>{'use strict';
const layers=[...document.querySelectorAll('[data-parallax]')];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop=window.matchMedia('(min-width: 901px)');
let sections=new Map(),pending=false;
function measure(){sections=new Map();layers.forEach(layer=>{const section=layer.closest('section');if(section&&!sections.has(section))sections.set(section,section.getBoundingClientRect().top+scrollY);});render();}
function render(){pending=false;const enabled=!reduced.matches&&desktop.matches;layers.forEach(layer=>{if(!enabled){layer.style.removeProperty('--parallax-y');return;}const section=layer.closest('section');const top=sections.get(section)||0;const rect=section.getBoundingClientRect();if(rect.bottom<-150||rect.top>innerHeight+150)return;const offset=Math.max(-150,Math.min(150,(scrollY-top)*Number(layer.dataset.parallax)));layer.style.setProperty('--parallax-y',offset.toFixed(2)+'px');});}
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(render);}},{passive:true});
window.addEventListener('resize',measure);window.addEventListener('load',measure);document.fonts?.ready.then(measure);
reduced.addEventListener('change',()=>{if(reduced.matches){document.querySelectorAll('[data-reveal]').forEach(element=>element.classList.add('is-visible'));}render();});desktop.addEventListener('change',measure);measure();
})();

/* Subtle lighting follows the pointer without moving text or portraits. */
(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');if(reduced.matches||!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.querySelectorAll('[data-card-glow]').forEach(card=>{let frame=0;card.addEventListener('pointermove',event=>{if(frame)return;frame=requestAnimationFrame(()=>{const r=card.getBoundingClientRect();card.style.setProperty('--glow-x',((event.clientX-r.left)/r.width*100).toFixed(1)+'%');card.style.setProperty('--glow-y',((event.clientY-r.top)/r.height*100).toFixed(1)+'%');frame=0;});});card.addEventListener('pointerleave',()=>{if(frame)cancelAnimationFrame(frame);frame=0;card.style.removeProperty('--glow-x');card.style.removeProperty('--glow-y');});});})();
