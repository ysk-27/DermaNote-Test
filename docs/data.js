const aad = 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/facial-masks-and-skin-care';
const ingredients = [
 ['glycerin','글리세린','Glycerin','보습','각질층의 수분을 유지하는 데 쓰입니다.','세 개의 하이드록실기가 물과 수소 결합을 형성합니다.',aad],
 ['ha','히알루론산','Hyaluronic Acid','보습','건조하고 당기는 피부에 수분을 공급하는 제형에 쓰입니다.','당이 반복 연결된 고분자로, 친수성 작용기가 물을 끌어당깁니다.',aad],
 ['ceramide','세라마이드','Ceramides','장벽','각질층 장벽과 수분 유지에 도움을 줍니다.','각질세포 사이에서 콜레스테롤 및 지방산과 함께 지질층을 이루어 수분 손실을 줄이는 데 관여합니다.','https://www.aad.org/public/everyday-care/skin-care-basics/dry/pick-moisturizer'],
 ['niacinamide','나이아신아마이드','Niacinamide','피지·모공','번들거림과 고르지 않은 피부 톤이 고민일 때 찾아볼 수 있습니다.','비타민 B3의 한 형태로 세포의 NAD 계열 조효소를 만드는 데 쓰입니다.',aad],
 ['bha','살리실산','Salicylic Acid','피지·모공','막힌 모공과 각질 관리에 쓰입니다.','지용성 각질 관리 성분으로 각질세포 사이 결합을 느슨하게 합니다.','https://www.aad.org/public/diseases/acne/derm-treat/treat/'],
 ['oat','콜로이드 오트밀','Colloidal Oatmeal','진정','건조함으로 불편한 피부를 진정시키는 제형에 쓰입니다.','귀리의 베타글루칸은 물을 머금는 다당류입니다.',aad],
 ['vitc','비타민 C','Ascorbic Acid','피부 톤','칙칙함이 고민일 때 사용하는 항산화 성분입니다.','전자 공여체로 작용해 산화 반응을 완화하는 데 관여합니다.',aad],
 ['retinol','레티놀','Retinol','탄력·결','잔주름이나 거친 피부 결 관리에 쓰입니다.','피부에서 레티노산으로 전환될 수 있고, 레티노산은 핵 수용체를 통해 유전자 발현을 조절합니다.','https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol/'],
 ['aha','글라이콜릭애씨드','Glycolic Acid','탄력·결','거친 피부 표면의 각질 관리에 쓰입니다.','수용성 AHA로 각질층 표면의 세포 간 결합을 느슨하게 합니다.',aad]
];
const products = [
 ['세라비','모이스처라이징 크림',['ceramide','ha'],'https://www.cerave.com/skincare/moisturizers/moisturizing-cream/'],
 ['디 오디너리','나이아신아마이드 10% + 징크 1%',['niacinamide'],'https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html']
];

const research = [
 ['panthenol','판테놀','Panthenol','보습','건조하거나 자극받기 쉬운 피부를 위한 보습 제형에 쓰입니다.','여러 하이드록실기가 물과 수소 결합을 형성합니다.'],
 ['centella','병풀추출물','Centella Asiatica Extract','진정','진정과 보습을 목적으로 쓰이는 식물 추출물입니다.','트리테르펜 배당체 등이 포함될 수 있으며 조성은 추출 방식에 따라 달라집니다.'],
 ['madecassoside','마데카소사이드','Madecassoside','진정','피부 진정을 목적으로 쓰이는 병풀 유래 성분입니다.','트리테르펜 골격에 당이 결합한 배당체입니다.'],
 ['allantoin','알란토인','Allantoin','진정','피부를 부드럽게 하고 컨디션을 관리하는 제형에 쓰입니다.','카보닐기와 아미드기를 가진 요소 유도체입니다.'],
 ['lha','카프릴로일살리실릭애씨드','Capryloyl Salicylic Acid (LHA)','피지·모공','피부 표면의 묵은 각질과 결 관리에 쓰입니다.','살리실산 골격에 카프릴로일기가 붙은 유도체입니다.'],
 ['zinc','징크글루코네이트','Zinc Gluconate','피지·모공','피지와 피부 컨디션 관리를 목적으로 쓰입니다.','글루콘산과 아연으로 이루어진 염입니다.'],
 ['zincpca','징크피씨에이','Zinc PCA','피지·모공','번들거림 관리용 화장품에 쓰입니다.','피롤리돈카복실산의 아연염입니다.'],
 ['adenosine','아데노신','Adenosine','탄력·결','주름과 탄력 관리를 목적으로 쓰입니다.','아데닌에 리보스가 결합한 뉴클레오사이드입니다.'],
 ['pha','글루코노락톤','Gluconolactone (PHA)','탄력·결','표면 각질과 보습을 함께 고려한 제형에 쓰입니다.','물에서 글루콘산과 평형을 이루며, 여러 하이드록실기가 물과 상호작용합니다.'],
 ['betaine','베타인살리실레이트','Betaine Salicylate','피지·모공','각질과 피부 결 관리용 제형에 쓰입니다.','베타인과 살리실산을 바탕으로 한 성분으로 제형에 따라 특성이 달라집니다.'],
 ['peptide','펩타이드','Peptides','탄력·결','탄력 관리 제형 등에 쓰이는 성분군입니다.','아미노산이 펩타이드 결합으로 연결되어 있으며 작용은 서열과 제형에 따라 다릅니다.'],
 ['bg','부틸렌글라이콜','Butylene Glycol','보습','보습제와 용매로 쓰입니다.','두 하이드록실기를 가진 다이올입니다.'],
 ['dpg','다이프로필렌글라이콜','Dipropylene Glycol','보습','보습제와 용매로 쓰입니다.','하이드록실기와 에터 결합을 가진 수용성 성분입니다.']
];
ingredients.push(...research);

ingredients.push(
 ['squalane','스쿠알란','Squalane','장벽','유연제로 쓰이며 피부의 수분 손실을 줄이는 데 도움을 줍니다.','극성이 낮은 포화 탄화수소로 피부 표면에 유분층을 형성합니다.','https://theordinary.com/en-us/squalane-ingredient-glossary.html'],
 ['dimethicone','다이메티콘','Dimethicone','장벽','피부 표면을 보호하고 사용감을 개선하는 데 쓰입니다.','실록산 골격을 가진 소수성 고분자입니다.',aad.replace('routine/facial-masks-and-skin-care','face/prevent-face-mask-skin-problems')]
);
const inci = {ceramide:'Ceramide NP / AP / EOP 등',peptide:'개별 펩타이드에 따라 다름',oat:'Avena Sativa (Oat) Kernel Flour (제품 표기 확인)',vitc:'Ascorbic Acid',lha:'Capryloyl Salicylic Acid',pha:'Gluconolactone'};
const activeExfoliants = ['bha','lha','aha','pha','betaine','retinol'];
const ingredientCaution = id => activeExfoliants.includes(id)
 ? '제형과 사용 빈도에 따라 건조함이나 자극이 생길 수 있습니다.'
 : '제품별 농도와 제형이 다릅니다. 불편함이 생기면 사용을 중단하세요.';
products[0][2].push('dimethicone');
products[0][4]='크림';
products[1][4]='세럼';
products.push(
 ['세라비','하이드레이팅 페이셜 클렌저',['ceramide','ha','glycerin'],'https://www.cerave.com/skincare/cleansers/hydrating-facial-cleanser/','클렌저'],
 ['세라비','포밍 페이셜 클렌저',['ceramide','ha','niacinamide','glycerin'],'https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser/','클렌저']
);
