// Product existence and official INCI table reviewed; no image/price/rating copying.
const productRecords = [
  {
    "id": "p001",
    "brand": "세라비",
    "name": "모이스처라이징 크림",
    "type": "크림",
    "ids": [
      "ceramide",
      "ha",
      "glycerin",
      "petrolatum"
    ],
    "observedInci": [
      "Glycerin",
      "Petrolatum",
      "Ceramide NP",
      "Sodium Hyaluronate"
    ],
    "source": "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
    "checkedAt": "2026-11-27",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": true,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p002",
    "brand": "디 오디너리",
    "name": "Niacinamide 10% + Zinc 1%",
    "type": "세럼",
    "ids": [
      "niacinamide",
      "zincpca"
    ],
    "observedInci": [
      "Niacinamide",
      "Zinc PCA"
    ],
    "source": "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": true,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p003",
    "brand": "세라비",
    "name": "하이드레이팅 페이셜 클렌저",
    "type": "클렌저",
    "ids": [
      "glycerin",
      "ceramide",
      "ha"
    ],
    "observedInci": [
      "Glycerin",
      "Ceramide NP",
      "Sodium Hyaluronate"
    ],
    "source": "https://www.cerave.com/skincare/cleansers/hydrating-facial-cleanser",
    "checkedAt": "2026-11-27",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": true,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p004",
    "brand": "세라비",
    "name": "포밍 페이셜 클렌저",
    "type": "클렌저",
    "ids": [
      "niacinamide",
      "ceramide",
      "ha"
    ],
    "observedInci": [
      "Niacinamide",
      "Ceramide NP",
      "Hydrolyzed Hyaluronic Acid"
    ],
    "source": "https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser",
    "checkedAt": "2026-11-27",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": true,
    "notes": "확인한 히알루론산 표기는 Hydrolyzed Hyaluronic Acid입니다."
  },
  {
    "id": "p005",
    "brand": "세라비",
    "name": "Daily Moisturizing Lotion",
    "type": "로션",
    "ids": [
      "glycerin",
      "ceramide",
      "ha"
    ],
    "observedInci": [
      "Glycerin",
      "Ceramide NP",
      "Sodium Hyaluronate"
    ],
    "source": "https://www.cerave.com/skincare/moisturizers/daily-moisturizing-lotion",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p006",
    "brand": "세라비",
    "name": "PM Facial Moisturizing Lotion",
    "type": "로션",
    "ids": [
      "niacinamide",
      "ceramide",
      "ha"
    ],
    "observedInci": [
      "Niacinamide",
      "Ceramide NP",
      "Sodium Hyaluronate"
    ],
    "source": "https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p007",
    "brand": "세라비",
    "name": "Ultra-Light Moisturizing Gel",
    "type": "젤",
    "ids": [
      "niacinamide",
      "ceramide",
      "ha"
    ],
    "observedInci": [
      "Niacinamide",
      "Ceramide NP",
      "Sodium Hyaluronate"
    ],
    "source": "https://www.cerave.com/skincare/moisturizers/facial-moisturizers/ultra-light-moisturizing-gel",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p008",
    "brand": "세라비",
    "name": "Hydrating Cream-to-Foam Cleanser",
    "type": "클렌저",
    "ids": [
      "glycerin",
      "ceramide",
      "ha"
    ],
    "observedInci": [
      "Glycerin",
      "Ceramide NP",
      "Sodium Hyaluronate"
    ],
    "source": "https://www.cerave.com/skincare/cleansers/hydrating-cream-to-foam-cleanser",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p009",
    "brand": "세라비",
    "name": "Hydrating Foaming Oil Cleanser",
    "type": "클렌저",
    "ids": [
      "squalane",
      "ceramide",
      "ha"
    ],
    "observedInci": [
      "Squalane",
      "Ceramide NP",
      "Sodium Hyaluronate"
    ],
    "source": "https://www.cerave.com/skincare/cleansers/facial-cleansers/hydrating-foaming-oil-cleanser",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p010",
    "brand": "디 오디너리",
    "name": "Natural Moisturizing Factors + HA",
    "type": "크림",
    "ids": [
      "glycerin",
      "ha"
    ],
    "observedInci": [
      "Glycerin",
      "Sodium Hyaluronate",
      "Sodium PCA"
    ],
    "source": "https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-rdn-natural-moisturizing-factors-ha-30ml.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "마케팅 문구를 이유로 Ceramide NP/AP/EOP를 임의 연결하지 않았습니다."
  },
  {
    "id": "p011",
    "brand": "디 오디너리",
    "name": "Natural Moisturizing Factors + Beta Glucan",
    "type": "젤",
    "ids": [
      "betaine_tmg"
    ],
    "observedInci": [
      "Beta-Glucan",
      "Betaine",
      "Sodium PCA"
    ],
    "source": "https://theordinary.com/en-us/natural-moisturizing-factors-beta-glucan-moisturizer-100612.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p012",
    "brand": "디 오디너리",
    "name": "100% Plant-Derived Squalane",
    "type": "세럼",
    "ids": [
      "squalane"
    ],
    "observedInci": [
      "Squalane"
    ],
    "source": "https://theordinary.com/en-us/100-plant-derived-squalane-face-oil-rdn-100pct-plant-derived-squalane-30ml.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p013",
    "brand": "디 오디너리",
    "name": "Glucoside Foaming Cleanser",
    "type": "클렌저",
    "ids": [],
    "observedInci": [
      "Decyl Glucoside",
      "Coco Glucoside",
      "Tocopherol"
    ],
    "source": "https://theordinary.com/en-us/glucoside-foaming-face-cleanser-100616.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p014",
    "brand": "디 오디너리",
    "name": "Glycolipid Cream Cleanser",
    "type": "클렌저",
    "ids": [],
    "observedInci": [
      "Glycolipids",
      "Behenyl Alcohol",
      "Pentylene Glycol"
    ],
    "source": "https://theordinary.com/en-us/glycolipid-cream-face-cleanser-100615.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "공식 전성분표는 변경될 수 있습니다. 실제 포장과 지역별 제형을 확인하세요."
  },
  {
    "id": "p015",
    "brand": "디 오디너리",
    "name": "Hyaluronic Acid 2% + B5 (Original Formulation)",
    "type": "세럼",
    "ids": [
      "ha",
      "panthenol",
      "glycerin"
    ],
    "observedInci": [
      "Sodium Hyaluronate",
      "Panthenol",
      "Glycerin"
    ],
    "source": "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-original-formulation-100425.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "Original Formulation이며 with Ceramides와 별개입니다."
  },
  {
    "id": "p016",
    "brand": "디 오디너리",
    "name": "Mini Squalane Cleanser",
    "type": "클렌저",
    "ids": [
      "squalane",
      "glycerin"
    ],
    "observedInci": [
      "Squalane",
      "Glycerin",
      "Sucrose Stearate"
    ],
    "source": "https://theordinary.com/en-us/squalane-face-cleanser-100722.html",
    "checkedAt": "2026-11-26",
    "sourceRegion": "US",
    "fullIngredientsListed": true,
    "fullIngredientsText": null,
    "sellerStatus": "국내 판매처 별도 미확인",
    "imageStatus": "제품 이미지 사용 권한 미확인",
    "legacy": false,
    "legacyName": null,
    "notes": "미니 공식 페이지 기준입니다. 다른 용량과 자동 병합하지 않습니다."
  }
];
for(const record of productRecords){if(!record.legacy)products.push([record.brand,record.name,record.ids,record.source,record.type]);}
