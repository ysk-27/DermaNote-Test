// GitHub Pages adaptation: local keyword lookup only. Original server code stays in public/chat.js.
const chatNotes=[];
let chatConnection={enabled:false,checked:true},chatRequest=null,chatEpoch=0;
function previousAITurns(){return [];}
function chatConnectionText(){return 'GitHub Pages · 로컬 키워드 검색 · 생성형 AI 응답 아님';}
function chatIngredientHTML(row){return `<article class="chat-recommendation"><h3><button type="button" data-find-ingredient="${esc(row[0])}">${esc(row[1])}</button></h3><p>${esc(row[4])}</p><details><summary>등록 설명·주의사항</summary><p>${esc(row[5])}</p><p>${esc(ingredientCaution(row[0]))}</p></details>${row[6]?`<p><a href="${esc(row[6])}" target="_blank" rel="noopener noreferrer">기존 참고 출처</a></p>`:''}</article>`;}
function chatNoteHTML(note){return `<section class="chat-user"><small>사용자</small><p>${esc(note.question)}</p></section><section class="chat-answer"><small>도감 키워드 검색 · AI 생성 아님</small>${note.rows.length?note.rows.map(chatIngredientHTML).join(''):'<p>관련 성분을 찾지 못했습니다. 성분명이나 피부 고민을 구체적으로 알려주세요.</p>'}</section>`;}
function renderChat(){
 main.innerHTML=`<section class="chat"><header><h1>도감 키워드 탐색</h1><p id="chat-connection" role="status">${chatConnectionText()}</p><p>성분명·건조함·피지 등 등록된 표현을 연결합니다. 외부 AI나 서버로 질문을 보내지 않습니다.</p><div class="actions"><a data-dermanote-gem="public-v1" href="https://gemini.google.com/gem/1Lxbl8X-zLtoAGXkfvZXZ7ZyQfBv_Kxz_?usp=sharing" target="_blank" rel="noopener noreferrer" aria-describedby="dermanote-external-ai-note">DermaNote AI 상담 시작</a><button type="button" data-reset-notes>검색 대화 초기화</button></div></header><div class="chat-log" role="log" aria-live="polite" aria-label="키워드 검색 기록">${chatNotes.map(chatNoteHTML).join('')}</div><form id="note-message"><input type="hidden" name="mode" value="keyword"><label for="note-input">피부 고민이나 성분 이름</label><div class="composer"><textarea id="note-input" name="message" maxlength="600" required rows="2" placeholder="예: 판테놀, 건조하고 당겨요"></textarea><button class="primary">키워드로 찾기</button></div><small>이 결과는 생성형 AI가 아닙니다. 검색 기록은 현재 페이지 메모리에만 유지됩니다. 이름·연락처 등 개인정보를 입력하지 마세요.</small></form></section>`;
 const log=main.querySelector('.chat-log');log.scrollTop=log.scrollHeight;
}
async function checkChatConnection(){chatConnection={enabled:false,checked:true};return {enabled:false,static:true};}
function validateChatResponse(){throw new Error('GitHub Pages에서는 서버 AI 응답을 사용하지 않습니다.');}
async function submitChat(form){const data=new FormData(form),question=String(data.get('message')||'').trim();if(!question||question.length>600)return;chatNotes.push({question,origin:'keyword',rows:keyword(question).slice(0,3)});renderChat();main.querySelector('#note-input').focus();}
document.addEventListener('submit',event=>{if(event.target.id!=='note-message')return;event.preventDefault();event.stopImmediatePropagation();submitChat(event.target);},true);
document.addEventListener('click',event=>{const data=event.target.closest('button')?.dataset;if(!data)return;if('localKeyword' in data){page='lookup';render();renderChat();}if('resetNotes' in data){chatEpoch++;chatNotes.length=0;renderChat();}if('checkChat' in data)checkChatConnection();});
