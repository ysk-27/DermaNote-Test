// Extend this structured array after claim-level source review. Existing24 IDs are preserved.
const ingredientNotes = [
  {
    "id": "glycerin",
    "name": "글리세린",
    "en": "Glycerol",
    "inci": "Glycerin",
    "group": "보습",
    "summary": "보습제로 쓰이며 각질층 수분 유지에 관련됩니다.",
    "chemical": "프로판 골격의 1·2·3번 탄소에 수산기(-OH)가 있는 트라이올입니다.",
    "mechanism": "세 수산기는 물과 수소 결합할 수 있는 구조입니다. 수분을 유지하는 역할과 관련되며, 인체 연구에서는 제형의 물 활성·폐쇄 도포 조건에 따라 수분과 투과성이 달라졌습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "수소 결합은 구조에 근거한 화학 설명입니다. 모든 제형이 피부 장벽을 강화하거나 TEWL을 낮춘다고 단정할 수 없습니다.",
    "identity": "표준 성분명/화학물질 동의어 대조. 이번 작업에서 CosIng 전체 규격 심사하지 않음",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "PubChem CID753 · Glycerol",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/Glycerol",
        "scope": "세 수산기를 갖는 트라이올의 구조. 임상 효능 증거 아님"
      },
      {
        "title": "Effects of water activity and low molecular weight humectants, 2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24786192/",
        "scope": "폐쇄 도포 조건에서 물의 활성·글리세롤과 각질층 수분/투과성 관찰. 모든 제형으로 일반화 불가"
      }
    ]
  },
  {
    "id": "ha",
    "name": "히알루론산",
    "en": "Hyaluronic Acid",
    "inci": "Hyaluronic Acid",
    "group": "보습",
    "summary": "물을 결합하는 성질을 활용한 보습 제형에 쓰입니다.",
    "chemical": "글루쿠론산과 N-아세틸글루코사민 단위가 반복된 고분자입니다. 수산기·카복실기 등 친수성 부분이 있습니다.",
    "mechanism": "친수성 고분자의 물 결합 성질을 보습에 활용합니다. 일부 0.1% 외용 제형 시험에서 수분 지표가 개선됐지만 분자량·제형에 따라 달라집니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "단일 분자량이나 일정 배수의 수분 결합량을 부여하지 않습니다. 모든 분자량의 피부 깊은 침투를 보장하지 않습니다.",
    "identity": "Sodium Hyaluronate 등 염과 INCI를 혼동하지 않음. 고분자 분포에 따라 특성이 다름",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "PubChem · Hyaluronic Acid",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/Hyaluronic-Acid",
        "scope": "글루쿠론산·N-아세틸글루코사민 반복 단위. 단일 분자량/화장품 침투 증거 아님"
      },
      {
        "title": "Pavicic et al. 2011 · Topical hyaluronan formulations",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22052267/",
        "scope": "여성76명, 0.1% 제형·분자량별 눈가60일 시험의 수분 지표. 모든 원료/제품의 효과 보장 아님"
      }
    ]
  },
  {
    "id": "ceramide",
    "name": "세라마이드",
    "en": "Ceramides",
    "inci": "Ceramide NP / AP / EOP 등 · 원료군",
    "group": "장벽",
    "summary": "각질층 지질 장벽과 수분 유지에 관여합니다.",
    "chemical": "스핑고이드 염기와 지방산이 아미드 결합으로 연결된 지질군입니다. 긴 소수성 사슬과 작은 극성 부분을 가집니다.",
    "mechanism": "콜레스테롤·유리지방산과 층상 지질 배열을 이룹니다. 정돈된 소수성 사슬 영역은 물의 확산에 대한 저항을 높여 수분 손실을 제한하는 장벽에 기여합니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "지질 모델·문헌의 설명이며 모든 세라마이드 제품이 같은 장벽 효과를 내는 것은 아닙니다.",
    "identity": "단일 성분/단일 INCI가 아닌 성분군. 제품의 세부 INCI 확인 필요",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "Bouwstra et al. 1999 · Ceramide composition and skin barrier lipid organisation",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10407065/",
        "scope": "돼지 각질층 유래 지질 혼합물의 층상 배열. 개별 화장품의 효과 검증이 아님"
      },
      {
        "title": "Coderch et al. 2003 · Ceramides and skin function",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12553851/",
        "scope": "세라마이드 구조·각질층 지질 배열과 투과 장벽 설명"
      }
    ]
  },
  {
    "id": "niacinamide",
    "name": "나이아신아마이드",
    "en": "Niacinamide",
    "inci": "Niacinamide",
    "group": "피지·모공",
    "summary": "피지·번들거림 관리의 후보 성분입니다. 일부 2% 외용 제형 연구에서 피지 지표 변화가 관찰됐습니다.",
    "chemical": "피리딘 고리의 3번 위치에 카복스아미드기가 있는 비타민 B3 계열 물질입니다.",
    "mechanism": "2% 제형 시험에서 일본 집단의 피지 배출률과 미국 집단의 피부 표면 피지량 결과가 달랐습니다. 이 초록만으로 피지 감소의 상세 분자 경로는 확인할 수 없습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "화학 구조나 NAD 관련 생화학만으로 피지 억제 기전을 확정하지 않습니다. 여드름 치료나 모든 농도/사람의 효과를 보장하지 않습니다.",
    "identity": "Nicotinamide와 동의어. Nicotinic Acid와 구분",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "PubChem CID936 · Nicotinamide",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/Niacinamide",
        "scope": "피리딘-3-카복스아미드 구조. 피지 감소의 분자기전 증거 아님"
      },
      {
        "title": "Draelos et al. 2006 · 2% niacinamide and facial sebum",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16766489/",
        "scope": "일본100명/미국30명 시험. 집단별 SER/CSL 결과가 다름. 보편적 억제/치료로 해석하지 않음"
      }
    ]
  },
  {
    "id": "bha",
    "name": "살리실산",
    "en": "Salicylic Acid",
    "inci": "Salicylic Acid",
    "group": "피지·모공",
    "summary": "막힌 모공과 각질 관리에 쓰입니다.",
    "chemical": "지용성 각질 관리 성분으로 각질세포 사이 결합을 느슨하게 합니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "모공/각질 임상 근거와 분자 설명의 대응 재검토",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "기존 조사 링크 · 직접 근거 대조 전",
        "url": "https://www.aad.org/public/diseases/acne/derm-treat/treat/",
        "scope": "기존 자료 보존용; 해당 설명 전체의 검증 근거로 보지 않음"
      }
    ]
  },
  {
    "id": "oat",
    "name": "콜로이드 오트밀",
    "en": "Colloidal Oatmeal",
    "inci": "Avena Sativa (Oat) Kernel Flour",
    "group": "진정",
    "summary": "건조함으로 불편한 피부를 진정시키는 제형에 쓰입니다.",
    "chemical": "귀리의 베타글루칸은 물을 머금는 다당류입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "혼합 원료 조성과 보습·진정 효과 범위 확인",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "기존 조사 링크 · 직접 근거 대조 전",
        "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/facial-masks-and-skin-care",
        "scope": "기존 자료 보존용; 해당 설명 전체의 검증 근거로 보지 않음"
      }
    ]
  },
  {
    "id": "vitc",
    "name": "비타민 C",
    "en": "Ascorbic Acid",
    "inci": "Ascorbic Acid",
    "group": "피부 톤",
    "summary": "칙칙함이 고민일 때 사용하는 항산화 성분입니다.",
    "chemical": "전자 공여체로 작용해 산화 반응을 완화하는 데 관여합니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "유도체와 순수 Ascorbic Acid, 안정성/효과 분리",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "기존 조사 링크 · 직접 근거 대조 전",
        "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/facial-masks-and-skin-care",
        "scope": "기존 자료 보존용; 해당 설명 전체의 검증 근거로 보지 않음"
      }
    ]
  },
  {
    "id": "retinol",
    "name": "레티놀",
    "en": "Retinol",
    "inci": "Retinol",
    "group": "탄력·결",
    "summary": "잔주름이나 거친 피부 결 관리에 쓰입니다.",
    "chemical": "피부에서 레티노산으로 전환될 수 있고, 레티노산은 핵 수용체를 통해 유전자 발현을 조절합니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "전환 경로·제형·자극 관련 근거 추가 대조",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "기존 조사 링크 · 직접 근거 대조 전",
        "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol/",
        "scope": "기존 자료 보존용; 해당 설명 전체의 검증 근거로 보지 않음"
      }
    ]
  },
  {
    "id": "aha",
    "name": "글라이콜릭애씨드",
    "en": "Glycolic Acid",
    "inci": "Glycolic Acid",
    "group": "탄력·결",
    "summary": "거친 피부 표면의 각질 관리에 쓰입니다.",
    "chemical": "수용성 AHA로 각질층 표면의 세포 간 결합을 느슨하게 합니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "농도/pH 의존성과 안전 사용 설명 확인",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "기존 조사 링크 · 직접 근거 대조 전",
        "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/facial-masks-and-skin-care",
        "scope": "기존 자료 보존용; 해당 설명 전체의 검증 근거로 보지 않음"
      }
    ]
  },
  {
    "id": "panthenol",
    "name": "판테놀",
    "en": "Panthenol",
    "inci": "Panthenol",
    "group": "보습",
    "summary": "보습 제형에 쓰입니다. D-판테놀의 일부 외용 제형 시험에서 수분 증가와 TEWL 감소가 관찰됐습니다.",
    "chemical": "수산기(-OH)3개와 아미드기를 가진 판토텐산의 알코올 유도체입니다. D형과 L형을 구분합니다.",
    "mechanism": "D-판테놀 제형의 7일 인체시험에서 수분·TEWL 변화가 관찰됐습니다. 수산기는 물과 상호작용 가능한 구조이지만 해당 시험만으로 상세한 생체 분자기전을 확정할 수 없습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "구조에서 가능한 물 상호작용과 인체 기전 입증은 다릅니다. DL 원료·모든 제형·치료 효과로 일반화하지 않습니다.",
    "identity": "일반/DL 원료와 D-panthenol(dexpanthenol) 시험을 구분",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "PubChem CID4678 · DL-Panthenol",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/panthenol",
        "scope": "수산기3개와 아미드기의 구조·라세미체 구분. D형 인체시험과 별개"
      },
      {
        "title": "Gehring & Gloor 2000 · Topical dexpanthenol barrier study",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10965426/",
        "scope": "두 지용성 기제의 D-판테놀, 7일 수분·TEWL 관찰. DL원료/모든 제형/상세 분자기전으로 확대 불가"
      }
    ]
  },
  {
    "id": "centella",
    "name": "병풀추출물",
    "en": "Centella Asiatica Extract",
    "inci": "Centella Asiatica Extract",
    "group": "진정",
    "summary": "진정과 보습을 목적으로 쓰이는 식물 추출물입니다.",
    "chemical": "트리테르펜 배당체 등이 포함될 수 있으며 조성은 추출 방식에 따라 달라집니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "추출 방식별 조성·인체 근거 분리",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "madecassoside",
    "name": "마데카소사이드",
    "en": "Madecassoside",
    "inci": "Madecassoside",
    "group": "진정",
    "summary": "피부 진정을 목적으로 쓰이는 병풀 유래 성분입니다.",
    "chemical": "트리테르펜 골격에 당이 결합한 배당체입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "단일 물질과 병풀 혼합 추출물 근거 구분",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "allantoin",
    "name": "알란토인",
    "en": "Allantoin",
    "inci": "Allantoin",
    "group": "진정",
    "summary": "피부를 부드럽게 하고 컨디션을 관리하는 제형에 쓰입니다.",
    "chemical": "카보닐기와 아미드기를 가진 요소 유도체입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "기능·구조·효능의 직접 근거 추가 대조",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "lha",
    "name": "카프릴로일살리실릭애씨드",
    "en": "Capryloyl Salicylic Acid (LHA)",
    "inci": "Capryloyl Salicylic Acid",
    "group": "피지·모공",
    "summary": "피부 표면의 묵은 각질과 결 관리에 쓰입니다.",
    "chemical": "살리실산 골격에 카프릴로일기가 붙은 유도체입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "각질 기능·농도별 인체 근거 추가 검토",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "zinc",
    "name": "징크글루코네이트",
    "en": "Zinc Gluconate",
    "inci": "Zinc Gluconate",
    "group": "피지·모공",
    "summary": "피지와 피부 컨디션 관리를 목적으로 쓰입니다.",
    "chemical": "글루콘산과 아연으로 이루어진 염입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "글루코네이트와 다른 아연염의 근거 구분",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "zincpca",
    "name": "징크피씨에이",
    "en": "Zinc PCA",
    "inci": "Zinc PCA",
    "group": "피지·모공",
    "summary": "번들거림 관리용 화장품에 쓰입니다.",
    "chemical": "피롤리돈카복실산의 아연염입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "PCA 염의 피지 주장과 직접 근거 확인",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "adenosine",
    "name": "아데노신",
    "en": "Adenosine",
    "inci": "Adenosine",
    "group": "탄력·결",
    "summary": "주름과 탄력 관리를 목적으로 쓰입니다.",
    "chemical": "아데닌에 리보스가 결합한 뉴클레오사이드입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "화장품 주름 지표와 생체 신호 경로 구분",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "pha",
    "name": "글루코노락톤",
    "en": "Gluconolactone (PHA)",
    "inci": "Gluconolactone",
    "group": "탄력·결",
    "summary": "표면 각질과 보습을 함께 고려한 제형에 쓰입니다.",
    "chemical": "물에서 글루콘산과 평형을 이루며, 여러 하이드록실기가 물과 상호작용합니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "가수분해·pH·제형에 따른 기능 근거 검토",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "betaine",
    "name": "베타인살리실레이트",
    "en": "Betaine Salicylate",
    "inci": "Betaine Salicylate",
    "group": "피지·모공",
    "summary": "각질과 피부 결 관리용 제형에 쓰입니다.",
    "chemical": "베타인과 살리실산을 바탕으로 한 성분으로 제형에 따라 특성이 달라집니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "살리실산과 동일 농도/효과로 환산하지 않도록 검토",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "peptide",
    "name": "펩타이드",
    "en": "Peptides",
    "inci": "개별 펩타이드별 INCI 확인 필요",
    "group": "탄력·결",
    "summary": "탄력 관리 제형 등에 쓰이는 성분군입니다.",
    "chemical": "아미노산이 펩타이드 결합으로 연결되어 있으며 작용은 서열과 제형에 따라 다릅니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "서열·원료·임상 결과 특정 필요",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "bg",
    "name": "부틸렌글라이콜",
    "en": "Butylene Glycol",
    "inci": "Butylene Glycol",
    "group": "보습",
    "summary": "보습제와 용매로 쓰입니다.",
    "chemical": "두 하이드록실기를 가진 다이올입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "이성질체·용매 기능과 피부 효능 분리",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "dpg",
    "name": "다이프로필렌글라이콜",
    "en": "Dipropylene Glycol",
    "inci": "Dipropylene Glycol",
    "group": "보습",
    "summary": "보습제와 용매로 쓰입니다.",
    "chemical": "하이드록실기와 에터 결합을 가진 수용성 성분입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "이성질체 혼합물·용매 기능과 효능 분리",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": []
  },
  {
    "id": "squalane",
    "name": "스쿠알란",
    "en": "Squalane",
    "inci": "Squalane",
    "group": "장벽",
    "summary": "유연제로 쓰이며 피부의 수분 손실을 줄이는 데 도움을 줍니다.",
    "chemical": "극성이 낮은 포화 탄화수소로 피부 표면에 유분층을 형성합니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "스쿠알렌과 구분, 유연·피막 주장 근거 확인",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "기존 조사 링크 · 직접 근거 대조 전",
        "url": "https://theordinary.com/en-us/squalane-ingredient-glossary.html",
        "scope": "기존 자료 보존용; 해당 설명 전체의 검증 근거로 보지 않음"
      }
    ]
  },
  {
    "id": "dimethicone",
    "name": "다이메티콘",
    "en": "Dimethicone",
    "inci": "Dimethicone",
    "group": "장벽",
    "summary": "피부 표면을 보호하고 사용감을 개선하는 데 쓰입니다.",
    "chemical": "실록산 골격을 가진 소수성 고분자입니다.",
    "mechanism": "기존 설명과 문헌의 직접 대응을 아직 확인하지 못했습니다.",
    "caution": "제품 농도·제형·사용 빈도에 따라 차이가 있습니다. 제품 표시를 따르고 불편함이 생기면 사용을 중단하세요. 일반 사용 안내이며 개별 진료 지침이 아닙니다.",
    "limit": "중합도·점도·피막과 TEWL 근거 대조",
    "identity": "기존 INCI 후보 표기 · 공식 원료 규격의 최종 대조 미완료",
    "status": "pending_review",
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "기존 조사 링크 · 직접 근거 대조 전",
        "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/face/prevent-face-mask-skin-problems",
        "scope": "기존 자료 보존용; 해당 설명 전체의 검증 근거로 보지 않음"
      }
    ]
  },
  {
    "id": "urea",
    "name": "요소",
    "en": "Urea",
    "inci": "Urea",
    "group": "보습",
    "summary": "각질층 수분 유지와 관련된 성분입니다. 특정 제형의 인체·세포 연구를 구분해 읽어야 합니다.",
    "chemical": "연구에서는 천연보습인자와 관련된 작은 유기 성분으로 다룹니다. 이번 검토에서는 분자량·정량 용해도를 추가하지 않았습니다.",
    "mechanism": "각질형성세포의 운반과 분화 관련 유전자 변화, 성인 대상 수분·장벽 측정 변화가 연구됐습니다. 구조 해석과 완제품 효과의 증명은 구분합니다.",
    "limit": "성인21명·4주 연구와 세포/동물 실험입니다. 농도별 결과가 달라 모든 제품·청소년 피부·치료 효과로 일반화하지 않습니다.",
    "identity": "Urea. 단일 화합물이나 분자 수치는 이번 대조에 포함하지 않음.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3352965/",
    "sourceTitle": "Urea uptake enhances barrier function and antimicrobial defense in humans",
    "scope": "인체21명과 세포/동물 연구의 특정 조건. 전체 제품 효능 보장 아님.",
    "reviewDepth": "원논문 전문 결과 대조",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-26",
    "caution": "제품 표시와 개인차를 확인하세요. 불편 반응이 있으면 사용을 중단하세요. 이 안내는 개인별 알레르기·안전성 판정이 아닙니다.",
    "sources": [
      {
        "title": "Urea uptake enhances barrier function and antimicrobial defense in humans",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3352965/",
        "scope": "인체21명과 세포/동물 연구의 특정 조건. 전체 제품 효능 보장 아님."
      }
    ]
  },
  {
    "id": "betaine_tmg",
    "name": "베타인 (트라이메틸글라이신)",
    "en": "Betaine / Trimethylglycine",
    "inci": "Betaine",
    "group": "보습",
    "summary": "세포의 삼투 환경 적응에 관여하는 유기 삼투조절물질로 연구됐습니다.",
    "chemical": "Trimethylglycine을 뜻하는 베타인입니다. 기존 베타인살리실레이트와 다른 물질이며 각질 관리 성분으로 분류하지 않습니다.",
    "mechanism": "사람 유래 각질형성세포에서 베타인 운반체와 삼투 조건에 따른 흡수 변화가 확인됐습니다. 세포 결과를 제품의 임상 보습 효과로 바꾸어 해석하지 않습니다.",
    "limit": "세포 연구 범위입니다. 자외선 차단·치료 효과를 주장하거나 베타인살리실레이트와 동일시하지 않습니다.",
    "identity": "Betaine / Trimethylglycine ≠ Betaine Salicylate",
    "source": "https://pubmed.ncbi.nlm.nih.gov/15304091/",
    "sourceTitle": "Osmolyte transport in human keratinocytes",
    "scope": "사람 유래 각질형성세포의 삼투 조건·흡수 변화. 완제품 임상시험 아님.",
    "reviewDepth": "원논문 초록 대조",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-26",
    "caution": "제품 표시와 개인차를 확인하세요. 불편 반응이 있으면 사용을 중단하세요. 이 안내는 개인별 알레르기·안전성 판정이 아닙니다.",
    "sources": [
      {
        "title": "Osmolyte transport in human keratinocytes",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15304091/",
        "scope": "사람 유래 각질형성세포의 삼투 조건·흡수 변화. 완제품 임상시험 아님."
      }
    ]
  },
  {
    "id": "cholesterol",
    "name": "콜레스테롤",
    "en": "Cholesterol",
    "inci": "Cholesterol",
    "group": "장벽",
    "summary": "세라마이드·유리지방산과 함께 피부 장벽의 지질 구조에 관여합니다.",
    "chemical": "이 자료에서는 여러 장벽 지질 중 한 구성원으로 다룹니다. 배합 구조와 단일 성분의 효능은 구분합니다.",
    "mechanism": "지질 혼합물을 함께 적용한 특정 장벽 교란 연구에서 회복 양상이 조사됐습니다. 단독 성분의 기전이나 모든 피부의 최적 배합비를 확정하지 않습니다.",
    "limit": "노화 마우스·고령자6명 등의 제한된 조건입니다. 청소년 피부의 효과나 콜레스테롤 단독 효과를 보장하는 자료가 아닙니다.",
    "identity": "Cholesterol. 분자식·분자량은 이번 대조 범위 밖.",
    "source": "https://pubmed.ncbi.nlm.nih.gov/9308554/",
    "sourceTitle": "Optimization of physiological lipid mixtures for barrier repair",
    "scope": "지질 혼합물·장벽 교란 후 회복. 고령자 소표본이며 단독 효과 아님.",
    "reviewDepth": "원논문 초록 대조",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-26",
    "caution": "제품 표시와 개인차를 확인하세요. 불편 반응이 있으면 사용을 중단하세요. 이 안내는 개인별 알레르기·안전성 판정이 아닙니다.",
    "sources": [
      {
        "title": "Optimization of physiological lipid mixtures for barrier repair",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9308554/",
        "scope": "지질 혼합물·장벽 교란 후 회복. 고령자 소표본이며 단독 효과 아님."
      }
    ]
  },
  {
    "id": "petrolatum",
    "name": "페트롤라툼",
    "en": "Petrolatum",
    "inci": "Petrolatum",
    "group": "장벽",
    "summary": "수분 손실 억제와 관련된 밀폐성 보습 성분으로 연구됐습니다.",
    "chemical": "혼합 원료를 단일 분자식·분자량으로 표현하지 않습니다. 상세 조성은 이번 문헌 대조 범위 밖입니다.",
    "mechanism": "장벽을 교란한 사람 피부 연구에서 각질층 세포 사이 분포와 회복이 관찰됐습니다. 완전 불투과성 표면막이라는 단순한 설명과는 다릅니다.",
    "limit": "특정 장벽 교란 조건의 연구입니다. 여드름·모공·상처 치료 효능이나 모든 제품 효과로 확대하지 않습니다.",
    "identity": "Petrolatum: 상세 혼합 조성에 따라 달라지는 원료 범위.",
    "source": "https://pubmed.ncbi.nlm.nih.gov/1564142/",
    "sourceTitle": "Effects of petrolatum on stratum corneum structure and function",
    "scope": "아세톤으로 장벽을 교란한 사람 피부의 분포·회복 관찰.",
    "reviewDepth": "원논문 초록 대조",
    "status": "scoped_reviewed",
    "reviewedAt": "2026-11-26",
    "caution": "제품 표시와 개인차를 확인하세요. 불편 반응이 있으면 사용을 중단하세요. 이 안내는 개인별 알레르기·안전성 판정이 아닙니다.",
    "sources": [
      {
        "title": "Effects of petrolatum on stratum corneum structure and function",
        "url": "https://pubmed.ncbi.nlm.nih.gov/1564142/",
        "scope": "아세톤으로 장벽을 교란한 사람 피부의 분포·회복 관찰."
      }
    ]
  }
];
const ingredientNoteById = Object.fromEntries(ingredientNotes.map(row=>[row.id,row]));
for(const row of ingredientNotes){if(!ingredients.some(old=>old[0]===row.id))ingredients.push([row.id,row.name,row.en,row.group,row.summary,row.chemical,row.sources[0]?.url]);}
const catalogPlan = {ingredientTarget:40,registered:ingredientNotes.length,reviewed:ingredientNotes.filter(row=>row.status==="scoped_reviewed").length};
