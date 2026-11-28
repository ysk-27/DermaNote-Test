const main = document.querySelector('main');
const nav = document.querySelector('nav');
const pages = {home:'홈',quiz:'피부 타입 검사',library:'성분 도감',products:'제품 라이브러리',ask:'AI 상담',mine:'나의 도감',account:'내 계정'};
const state = loadState();
function loadState() {
 try {
  const saved = JSON.parse(localStorage.getItem('gars-pages-ingredient-notes-v1'));
  if (Array.isArray(saved?.profiles)) return {...saved,profiles:saved.profiles.map(p=>({...p,ids:Array.isArray(p.ids)?p.ids:[],productIds:Array.isArray(p.productIds)?p.productIds:[]}))};
 } catch {}
 return {profiles:[],active:null};
}
const save = () => { try { localStorage.setItem('gars-pages-ingredient-notes-v1',JSON.stringify(state)); } catch {} };
const current = () => state.profiles.find(p => p.name === state.active);
let answers = [], step = 0, page = 'home', pending = null, retaking = false, activeIngredientId=null, activeProductId=null, pendingProduct=null;
const libraryFilters={q:'',group:'',status:''}, productFilters={q:'',brand:'',type:'',ingredient:'',concern:'',reviewStatus:'',registryKey:''};
const esc = value => String(value).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function cards(list) { return ingredientCards(list); }
function resetSurvey() { answers = []; step = 0; retaking = false; }
function result() { return resultView(evaluate(answers) || (current() || state).report); }
function render() {
 const activeNavPage=['product-detail','compare'].includes(page)?'products':['ingredient','composition-entry'].includes(page)?'library':page;
 nav.innerHTML = Object.entries(pages).map(([id,label]) => `<button data-page="${id}" aria-current="${activeNavPage === id}">${label}</button>`).join('');
 if (page === 'home') homeView();
 if (page === 'quiz') {
  if (step === questions.length || (step === 0 && !retaking && (current() || state).report)) {main.innerHTML = result(); return;}
  const [,question,choices] = questions[step];
  main.innerHTML = `<h1>내 피부 타입 알아보기</h1><p>평소 피부 상태에 가장 가까운 답을 골라 주세요.</p><form class="panel" id="quiz"><small>${step+1} / ${questions.length} 문항</small><progress aria-label="설문 진행률" value="${step+1}" max="${questions.length}"></progress><fieldset><legend>${question}</legend>${choices.map((choice,i) => `<label class="option"><input required type="radio" name="choice" value="${i}" ${answers[step] === i ? 'checked' : ''}> ${choice}</label>`).join('')}</fieldset><div class="actions"><button type="button" data-back ${step ? '' : 'disabled'}>이전</button><button class="primary">${step === questions.length-1 ? '결과 보기' : '다음'}</button></div></form>`;
 }
 if (page === 'library') libraryView();
 if (page === 'ask') {
  renderChat();
 }
 if (page === 'research') main.innerHTML = researchPage();
 if (page === 'products') renderProducts();
 if (page === 'mine') notebookView();
 if (page === 'ingredient') ingredientView(activeIngredientId);
 if (page === 'product-detail') productView(activeProductId);
 if (page === 'about') aboutView();
 if(page==='compare') compareView();
 if(page==='account') accountView();
 if(page==='composition-entry') compositionIngredientView(activeCompositionEntry);
}

document.addEventListener('click', event => {
 const button = event.target.closest('button');
 if (!button) return;
 const d=button.dataset;
 if('openIngredient' in d){activeIngredientId=d.openIngredient;page='ingredient';render();window.scrollTo(0,0);return;}
 if('openProduct' in d){activeProductId=d.openProduct;page='product-detail';render();window.scrollTo(0,0);return;}
 if('topicFilter' in d){libraryFilters.group=d.topicFilter;page='library';render();return;}
 if('resetLibrary' in d){Object.assign(libraryFilters,{q:'',group:'',status:''});page='library';render();return;}
 if('resetProducts' in d){Object.assign(productFilters,{q:'',brand:'',type:'',ingredient:'',concern:''});page='products';render();return;}
 if('saveProduct' in d){const p=current();if(!p){pendingProduct=d.saveProduct;page='mine';render();return;}p.productIds=p.productIds||[];p.productIds=p.productIds.includes(d.saveProduct)?p.productIds.filter(id=>id!==d.saveProduct):[...p.productIds,d.saveProduct];save();render();return;}

 if (button.dataset.findIngredient) {
  const id=button.dataset.findIngredient;
  const row=ingredients.find(item=>item[0]===id);
  if (!row) return;
  activeIngredientId=id;page='ingredient';render();
  window.scrollTo(0,0);return;
 }
 if (button.dataset.productIngredient) {page='products';render(); document.querySelector('#product-ingredient').value=button.dataset.productIngredient; filterProducts();window.scrollTo(0,0);return;}
 if (button.dataset.page) {page = button.dataset.page; render(); document.querySelector('#site-nav').classList.remove('open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false'); window.scrollTo(0,0); return;}
 if (button.dataset.topic) {page = 'ask'; render(); main.querySelector('#note-input').value = button.dataset.topic; main.querySelector('#note-input').focus(); return;}
 if ('report' in button.dataset) {step=0;answers=[];retaking=false;page='quiz';render();}
 if ('back' in button.dataset) {step--; render();}
 if ('reset' in button.dataset) {step = 0; answers = []; retaking = true; render();}
 if ('signout' in button.dataset) {state.active = null; resetSurvey(); save(); render();}
 if (button.dataset.save) {
  const profile = current(), id = button.dataset.save;
  if (!profile) {pending = id; page = 'mine'; render(); return;}
  const saved = !profile.ids.includes(id);
  profile.ids = saved ? [...profile.ids,id] : profile.ids.filter(item => item !== id);
  save();
  if (page === 'mine') render();
  else {button.textContent = saved ? '도감에서 빼기' : '내 도감에 담기'; button.setAttribute('aria-pressed',saved);}
 }
});
function updateCatalogFilter(event){const id=event.target.id;if(['search','group','review-status'].includes(id)){Object.assign(libraryFilters,{q:document.querySelector('#search').value,group:document.querySelector('#group').value,status:document.querySelector('#review-status').value});paintIngredients();}if(id.startsWith('product-')){Object.assign(productFilters,{q:document.querySelector('#product-search').value,brand:document.querySelector('#product-brand').value,type:document.querySelector('#product-type').value,ingredient:document.querySelector('#product-ingredient').value,concern:document.querySelector('#product-concern')?.value||'',reviewStatus:document.querySelector('#product-review')?.value||''});paintProducts();}}
main.addEventListener('input',updateCatalogFilter);main.addEventListener('change',updateCatalogFilter);

main.addEventListener('submit',event => {
 event.preventDefault();
 const data = new FormData(event.target);
 if (event.target.id === 'quiz') {const choice = data.get('choice'); if (choice === null) return; answers[step++] = Number(choice); const report = evaluate(answers); if (report && step === questions.length) { (current() || state).report = report; save(); } render();}
 if (event.target.id === 'profile') {
  const name = data.get('name').trim();
  if (!name) {event.target.elements.name.focus(); return;}
  if (!state.profiles.some(p => p.name === name)) state.profiles.push({name,ids:[],productIds:[]});
  state.active = name;
  resetSurvey();
  if (pending && !current().ids.includes(pending)) current().ids.push(pending);
  pending = null; if(pendingProduct){current().productIds=current().productIds||[];if(!current().productIds.includes(pendingProduct))current().productIds.push(pendingProduct);pendingProduct=null;} save(); render();
 }
 if (event.target.id === 'ask' && (event.submitter?.value === 'A' || !event.target.querySelector('[value=C]').disabled)) answerQuestion(event.target,data,event.submitter?.value || 'A',(current() || state).report);
 if (event.target.id === 'manual-start') startManual(data.get('question').trim());
 if (event.target.id === 'manual-record') saveManual(data,event.submitter?.name === 'export');
 if (event.target.id === 'experiment') runExperiment(event.target,data.get('question').trim());
});
const initialProductId=new URL(location.href).searchParams.get('product');
if(initialProductId&&productRecords.some(p=>p.id===initialProductId)){activeProductId=initialProductId;page='product-detail';}
render();

function renderProducts(){productsView();}
function filterProducts(){paintProducts();}

document.querySelector('#menu-toggle').addEventListener('click',()=>{const nav=document.querySelector('#site-nav'),open=nav.classList.toggle('open');document.querySelector('#menu-toggle').setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){document.querySelector('#site-nav').classList.remove('open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false');}});
