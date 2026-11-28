const concerns = ['건조·당김','피지·모공·트러블','따가움·붉어짐','칙칙한 피부 톤','거친 결·잔주름','특별한 고민 없음'];
// Frequency options are ordered from 0 to 3. Context and priorities are descriptive only.
const questions = [
 ['dry','세안 후 보습제를 바르기 전에 볼이 얼마나 당기나요?',['당기지 않아요','살짝 당기다 금방 풀려요','당김이 한동안 이어져요','당김이 뚜렷하고 불편해요']],
 ['oil','평소 오후에 볼은 얼마나 번들거리나요?',['거의 번들거리지 않아요','가까이 보면 살짝 윤이 나요','볼에 유분이 눈에 띄어요','볼 전체가 뚜렷하게 번들거려요']],
 ['zone','오후에 이마·코와 볼의 번들거림을 비교하면 어떤가요?',['둘이 비슷해요','이마·코가 조금 더 번들거려요','이마·코가 확실히 더 번들거려요','이마·코만 번들거리고 볼은 거의 번들거리지 않아요','볼이 더 번들거려요']],
 ['dry','평소 볼이나 턱에서 건조함을 얼마나 자주 느끼나요?',['거의 느끼지 않아요','건조한 환경에서만 느껴요','평소에도 반복해서 느껴요','대부분의 날에 느껴요']],
 ['context','계절이 바뀔 때 가장 두드러지는 변화는 무엇인가요?',['뚜렷한 변화가 없어요','추운 계절에 더 당겨요','더운 계절에 더 번들거려요','두 변화가 모두 있어요']],
 ['dry','볼이나 턱에 마른 각질이나 거친 부분이 보이나요?',['거의 보이지 않아요','간혹 작은 부분에 보여요','같은 부위에서 반복돼요','여러 부위에 자주 보여요']],
 ['sensitive','새 화장품을 사용한 뒤 따갑거나 붉어진 경험이 있나요?',['기억나는 반응이 없어요','한두 번 있었어요','여러 제품에서 반복됐어요','새 제품을 쓸 때 자주 생겨요','최근 새 제품을 써 본 적 없어요']],
 ['sensitive','같은 제품을 다시 썼을 때 불편함이 반복됐나요?',['반복된 적 없어요','한 번 반복됐어요','같은 제품에서 여러 번 반복됐어요','여러 제품에서 각각 반복됐어요','다시 사용해 본 적이 없어 모르겠어요']],
 ['context','모공이 막히거나 피지가 눈에 띄는 곳은 어디인가요?',['특별히 없어요','주로 코와 이마예요','주로 볼과 턱이에요','여러 부위에 있어요']],
 ['context','최근 4주 동안 뾰루지가 얼마나 자주 생겼나요?',['없었어요','한두 번 생겼어요','여러 차례 반복됐어요','대부분의 주에 생겼어요']],
 ['dry','번들거리는 부위가 동시에 당긴 적이 있나요?',['동시에 느낀 적 없어요','드물게 함께 느껴요','같은 부위에서 종종 함께 느껴요','같은 부위에서 자주 함께 느껴요','평소 번들거림이 거의 없어요']],
 ['sensitive','평소 문제없이 쓰던 제품이 따갑게 느껴진 적이 있나요?',['없었어요','피부가 유난히 건조한 날에만 있었어요','여러 날에 반복됐어요','평소에도 자주 따가워요']],
 ['context','최근 피부 톤에서 무엇이 가장 신경 쓰이나요?',['특별히 없어요','전체적으로 칙칙해 보여요','부분적인 잡티가 보여요','두 가지 모두 신경 쓰여요']],
 ['context','피부 결이나 탄력에서 무엇이 가장 신경 쓰이나요?',['특별히 없어요','만졌을 때 거친 결이 신경 쓰여요','잔주름이나 탄력이 신경 쓰여요','두 가지 모두 신경 쓰여요']],
 ['concern','지금 가장 신경 쓰이는 고민은 무엇인가요?',['건조·당김','피지·모공·트러블','따가움·붉어짐','톤 또는 결·탄력','특별한 고민 없음']],
 ['goal','앞으로 가장 우선하고 싶은 관리는 무엇인가요?',['수분 유지','번들거림과 모공 관리','자극 줄이기','톤 또는 결·탄력 관리','현재 상태 유지']]
];
const concernIds = [['ha','panthenol'],['bha','lha','niacinamide','panthenol'],['panthenol','centella','madecassoside','allantoin'],['niacinamide','vitc'],['adenosine','peptide','panthenol'],[]];
function evaluate(values) {
 if (!Array.isArray(values) || values.length !== questions.length ||
 questions.some(([, ,options],i) => !Number.isInteger(values[i]) || !options[values[i]])) return null;
 const score = key => {
  const scores = questions.flatMap(([axis],i) => axis === key && values[i] < 4 ? [values[i]] : []);
  return scores.reduce((total,value) => total+value,0) / scores.length;
 };
 const oil=score('oil'), zone=score('zone'), dry=score('dry'), sensitive=score('sensitive');
 const reverseZone = values[2] === 4;
 let type = '분류 보류';
 if (!reverseZone) {
  if (oil <= 1 && zone >= 2 && values[3] >= 1) type = '복합성';
  else if (oil >= 2 && zone <= 1) type = '지성';
  else if (oil === 0 && zone <= 1 && dry >= 2) type = '건성';
  else if (oil <= 1 && zone <= 1 && dry <= 1) type = '중성';
 }
 const extra = [dry >= 1.5 && '수분 부족 징후',sensitive >= 1.5 && '민감 반응 경향'].filter(Boolean).join(' · ');
 const caution = sensitive >= 1 || type === '분류 보류';
 const priorities = values.slice(14).flatMap(value => value === 3
  ? [ ...(values[12] || !values[13] ? [3] : []), ...(values[13] ? [4] : []) ]
  : value === 4 ? [] : [value]);
 const ids = [...new Set([
  ...(caution ? ['panthenol','ceramide'] : []),
  ...priorities.flatMap(index=>concernIds[index]),
  ...(type === '지성' || type === '복합성' ? ['niacinamide','ha'] : ['glycerin','ceramide','ha']),
  'panthenol'
 ])].filter(id => !caution || !['bha','lha','aha','pha','retinol','betaine'].includes(id)).slice(0,5);
 return {version:2,type,extra,oil,zone:reverseZone?null:zone,dry,sensitive,concern:questions[14][2][values[14]],goal:questions[15][2][values[15]],ids};
}
