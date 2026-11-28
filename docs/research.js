const history = [];
const researchQuestions = ['세안하고 나면 볼이 당겨요. 어떤 성분을 찾아볼까요?','이마와 코가 번들거리고 블랙헤드가 신경 쓰여요.','새 제품을 바르면 따가워요. 어떤 성분을 알아볼까요?'];
const criteria = ['질문 이해도','추천 적절성','화학적 정확성','출처 신뢰성','일관성','주의사항'];
let experiment;
function keyword(question) {
 const query = question.trim().toLowerCase();
 const aliases = {bha:/살리실릭애씨드|살리실산|\bbha\b/,lha:/\blha\b/,pha:/\bpha\b/,aha:/\baha\b/,centella:/시카/};
 const rules = [/건조|당기|당겨|수분|보습/,/피지|모공|블랙헤드|번들|여드름/,/붉|민감|따가|진정/,/칙칙|톤|잡티|색소/,/거칠|주름|탄력|각질/];
 const ids = new Set(rules.flatMap((rule,i)=>rule.test(query)?concernIds[i]:[]));
 return ingredients.filter(i=>ids.has(i[0]) || aliases[i[0]]?.test(query) || i.slice(1,3).some(name=>query.includes(name.toLowerCase())));
}
async function consult() { throw new Error('GitHub Pages에서는 서버 AI를 실행하지 않습니다. DermaNote AI 링크 또는 키워드 탐색을 이용하세요.'); }
function askPage() { return '<h1>도감 키워드 탐색</h1><p>생성형 AI가 아닌 로컬 검색입니다.</p><form id="ask" class="panel"><label>질문<input name="question" required maxlength="600"></label><button name="mode" value="A">키워드로 찾기</button></form><div id="reply"></div>'; }
async function showAIStatus(element) { if(element)element.textContent='GitHub Pages · 서버 AI 비활성 · 외부 Gemini 또는 로컬 검색 사용'; return {enabled:false}; }
async function answerQuestion(form,data,mode,report) {
 const question = data.get('question').trim();
 if (!question) return;
 const target = document.querySelector('#reply');
 const buttons = [...form.querySelectorAll('button:not(:disabled)')];
 buttons.forEach(button=>button.disabled=true);
 const line = document.createElement('section');
 target.append(line);
 line.textContent = '답변을 확인하고 있습니다…';
 try {
  const result = mode==='A' ? null : await consult(question,mode,history.filter(turn=>turn.mode==='C').slice(-3).flatMap(turn=>[turn.question.slice(0,400),turn.answer.slice(0,400)]),data.has('include')&&report?`${report.type} / ${report.concern}`:'');
  const list = result ? ingredients.filter(i=>result.ids.includes(i[0])) : keyword(question);
  const answer = result ? result.answer : list.length ? list.map(i=>i[1]+': '+i[4]).join(' / ') : '등록된 자료에서 충분히 관련된 성분을 찾지 못했습니다.';
  const html = `<section><h2>${esc(question)}</h2><p class="muted">${mode==='A'?'키워드 검색':'AI 성분 선정 · 도감 근거'}</p>${result ? `<p style="white-space:pre-wrap">${esc(answer)}</p>` : ''}${list.length ? cards(list) : result ? '' : `<p>${esc(answer)}</p>`}</section>`;
  line.outerHTML=html;
  history.push({question,answer,html,mode});
  form.reset();
 } catch(error) {line.textContent=error.message;}
 finally {buttons.forEach(button=>button.disabled=false);}
}
function researchPage() { return `<h1>AI 비교 연구</h1><p>GitHub Pages에서는 서버 API 자동 비교를 실행하지 않습니다. A는 로컬 키워드 검색, B·C는 외부 AI의 실제 답변을 연구자가 직접 기록합니다.</p>${manualPage()}<details><summary>자동 API 비교 · 사용 불가</summary><p>이 정적 사이트에는 Netlify Functions가 없습니다. 서버 요청이나 API 키 입력 없이 수동 비교·평가·JSON 저장을 이용하세요.</p><button disabled type="button">자동 API 비교 비활성</button></details>`; }
function experimentHTML() {
 return `<p>실행 시각 ${esc(experiment.at)}</p>`+experiment.rows.map(row=>`<article><h2>조건 ${row.mode}</h2><p>${esc(row.model || '')} ${esc(row.version || '')}</p><p style="white-space:pre-wrap">${esc(row.answer)}</p><div class="actions">${criteria.map(label=>`<label>${label} <select data-score="${row.mode}" data-criterion="${label}"><option value="">미평가</option>${[1,2,3,4,5].map(n=>`<option ${row.scores[label]===String(n)?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}</div></article>`).join('')+'<button data-export>실험 기록 JSON 받기</button>';
}
function describeKeyword(rows) {
 return rows.map(i=>i[1]+' — '+i[4]+' '+i[5]+(i[6]?' '+i[6]:'')).join('\n') || '관련 성분 없음';
}
async function runExperiment() { const target=document.querySelector('#experiment-result'); if(target)target.textContent='GitHub Pages는 서버 API 자동 비교를 지원하지 않습니다.'; return {status:'disabled_static_site'}; }
document.addEventListener('change',event=>{
 const {score,criterion}=event.target.dataset;
 if(score && experiment) experiment.rows.find(row=>row.mode===score).scores[criterion]=event.target.value;
});
document.addEventListener('click',event=>{
 const data=event.target.closest('button')?.dataset;
 if(!data) return;
 if('sample' in data) document.querySelector('#experiment-question').value=researchQuestions[Number(data.sample)];
 if('export' in data && experiment){
  const url=URL.createObjectURL(new Blob([JSON.stringify(experiment,null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='gars-experiment.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 if('clearChat' in data){history.length=0;render();}
});

const manualKey = 'gars-pages-manual-experiment-v1';
const manualVersion = 'dermanote-pages-data-2';
let manualRecord;
try { manualRecord = JSON.parse(localStorage.getItem(manualKey)); } catch {}

function manualPrompts(question) {
 const common = '한국어로 화장품 성분 2~3개를 제안하세요. 성분별로 선정 이유, 화학적 작용 원리, 주의사항, 확인 가능한 근거를 같은 순서로 작성하세요. 참고 자료가 제공되면 그 자료 범위에서 답하세요. 확인할 수 없는 출처는 만들지 말고, 근거가 부족하면 표시하세요. 의료 진단이나 처방을 하지 마세요.';
 const evidence = ingredientNotes.filter(n=>n.status==='scoped_reviewed').map(n=>({id:n.id,name:n.name,inci:n.inci,function:n.summary,chemical:n.chemical,mechanism:n.mechanism,limits:n.limit,caution:n.caution,sources:n.sources}));
 const prompt = rows => common + '\n\n질문: ' + question + '\n\n참고 자료(JSON):\n' + JSON.stringify(rows,null,2);
 return {B:prompt([]),C:prompt(evidence)};
}

function manualPage() {
 const record = manualRecord;
 return `<section><h2>외부 AI 답변 직접 기록</h2><p>같은 모델로 각각 새 대화를 열고 B·C 프롬프트를 실행한 뒤 실제 답변을 붙여넣으세요. 실험 질문에는 개인정보를 넣지 마세요.</p>
 <form id="manual-start" class="panel"><label>실험 질문<textarea name="question" required maxlength="600">${esc(record?.question || researchQuestions[0])}</textarea></label><button>새 실험 준비 · A 실행</button></form>
 ${record ? manualFields(record) : ''}</section>`;
}
function manualFields(record) {
 return `<h3>기록 중인 질문</h3><p>${esc(record.question)}</p><form id="manual-record">
 ${record.rows.map(row=>`<article><h3>조건 ${row.mode} · ${row.mode==='A'?'키워드 검색':'외부 AI 답변 직접 입력'}</h3>
 ${row.mode==='A'?`<p style="white-space:pre-wrap">${esc(row.answer)}</p>`:`<details><summary>조건 ${row.mode} 프롬프트 보기</summary><textarea id="prompt-${row.mode}" aria-label="조건 ${row.mode} 프롬프트" readonly>${esc(record.prompts[row.mode])}</textarea></details>
 <button type="button" data-copy-prompt="${row.mode}">조건 ${row.mode} 프롬프트 복사</button>
 <div class="actions"><label>모델명 <input name="${row.mode}-model" value="${esc(row.model)}"></label><label>실행 날짜 <input type="date" name="${row.mode}-date" value="${esc(row.date)}"></label></div>
 <label>실제 답변<textarea name="${row.mode}-answer">${esc(row.answer)}</textarea></label>`}
 <label>오류 또는 실험 조건 메모<textarea name="${row.mode}-errors">${esc(row.errors)}</textarea></label>
 <div class="actions">${criteria.map((label,index)=>`<label>${label} <select name="${row.mode}-score-${index}"><option value="">미평가</option>${[1,2,3,4,5].map(score=>`<option ${row.scores[label]===score?'selected':''}>${score}</option>`).join('')}</select></label>`).join('')}</div></article>`).join('')}
 <div class="actions"><button class="primary" type="submit">이 브라우저에 저장</button><button type="submit" name="export" value="yes">현재 기록 JSON 받기</button></div></form><p id="manual-status" role="status"></p>`;
}
function startManual(question) {
 if (!question) return;
 if (manualRecord && !window.confirm('현재 실험을 새 실험으로 교체할까요? 기존 기록을 보관하려면 먼저 JSON으로 내려받으세요.')) return;
 const at = new Date().toISOString();
 manualRecord = {method:'external_manual',question,at,promptVersion:manualVersion,prompts:manualPrompts(question),rows:['A','B','C'].map(mode=>({
  mode, origin:mode==='A'?'keyword':'researcher_entered_external_ai',model:mode==='A'?'keyword-1':'',date:mode==='A'?at.slice(0,10):'',
  answer:mode==='A'?describeKeyword(keyword(question)):'',errors:'',scores:{}
 }))};
 render();
}
function saveManual(data,exportFile) {
 for (const row of manualRecord.rows) {
  const get = field => data.get(row.mode+'-'+field);
  if (row.mode!=='A') Object.assign(row,{model:get('model'),date:get('date'),answer:get('answer')});
  row.errors = get('errors');
  row.scores = Object.fromEntries(criteria.flatMap((label,index)=>get('score-'+index)?[[label,Number(get('score-'+index))]]:[]));
 }
 const status = document.querySelector('#manual-status');
 if (exportFile) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(manualRecord,null,2)],{type:'application/json'}));
  const link = document.createElement('a');
  link.href=url;
  link.download='gars-experiment-manual.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  status.textContent='현재 입력을 JSON으로 내보냈습니다.';
  return;
 }
 try {
  localStorage.setItem(manualKey,JSON.stringify(manualRecord));
  status.textContent='이 브라우저에 저장했습니다.';
 } catch { status.textContent='브라우저에 저장할 수 없습니다. JSON으로 기록을 보관하세요.'; }
}
document.addEventListener('click',async event=>{
 const mode = event.target.closest('button')?.dataset.copyPrompt;
 if (!mode) return;
 const field = document.querySelector('#prompt-'+mode);
 const status = document.querySelector('#manual-status');
 try {
  await navigator.clipboard.writeText(field.value);
  status.textContent='조건 '+mode+' 프롬프트를 복사했습니다.';
 } catch {
  field.closest('details').open=true;
  field.focus();
  field.select();
  status.textContent='선택된 프롬프트를 Ctrl+C로 복사하세요.';
 }
});
