import { useState } from "react";

const topics = [
  {
    week: "1주차",
    title: "에너지원이란 무엇인가?",
    professor: "강동우 교수",
    color: "#FF6B35",
    accent: "#FF9A6C",
    icon: "🔥",
    chapters: [
      {
        name: "에너지 사용의 역사",
        summary: "선사시대부터 현대까지 인류가 사용한 에너지원의 변천",
        items: ["목재 에너지", "산업혁명", "외연기관 및 내연기관", "액체 탄화수소(석유) 활용"],
        detail: {
          sections: [
            {
              title: "🪵 목재 에너지",
              content: "선사시대~중세 주요 에너지원. 나무·장작·볏짚을 활용한 '불' 사용으로 음식조리, 체온유지, 빛 확보. 젖은 목재는 연료 불가(aging 필요), 빠른 연소속도, 불완전연소로 오염물질 과다배출이 단점. 운송 어려움(파이프라인 불가). 그러나 임야에서 손쉽게 확보 가능하고 비상시에도 최적의 에너지원.",
            },
            {
              title: "⚙️ 산업혁명 (18세기 영국)",
              content: "새로운 농업기술 도입 → 자본주의 발달, 식민지 개척(동인도회사) → 면직물 대량생산. 목재자원 고갈 → 석탄 사용 시작. 방직산업 기계화 → 증기기관 등장(James Watt). 연료 연소 목적이 열·빛에서 운동에너지로 전환. 외연기관(철도, 증기기관 자동차) 발달.",
            },
            {
              title: "🚂 외연기관 vs 내연기관",
              content: "외연기관(External Combustion Engine): 석탄 연소 → 물 가열 → 고온고압 수증기 → 피스톤 운동 → 바퀴 회전. 내연기관(Internal Combustion Engine): 실린더 內에서 연료연소와 운동에너지 전환이 동시 발생. 외연기관 대비 높은 열효율. 고체연료 내연기관 사례: 목탄자동차(현재 북한 활용).",
            },
            {
              title: "🛢️ 액체 탄화수소(석유) 활용",
              content: "내연기관 활용 증가로 고효율 위해 액체연료 등장. 석탄(C + 미량 S,N,O) → 석유(CnH2n+2)로 이행. 원유는 혼합물이므로 분리기술(분별증류) 개발. 끓는점 차이를 이용해 LPG(30℃), 가솔린(30~200℃), 등유(175~275℃), 경유(250~400℃), 중유(300℃↑), 아스팔트로 분리.",
            },
          ],
        },
      },
      {
        name: "미래의 에너지원",
        summary: "고갈되는 화석연료를 대체할 차세대 에너지원 전망",
        items: ["신재생에너지 전망", "에너지 전환의 방향성"],
        detail: {
          sections: [
            {
              title: "🌱 미래 에너지원의 방향",
              content: "화석연료의 고갈과 기후변화 위기로 인해 재생가능에너지로의 전환이 불가피. 태양광·풍력·수력·지열 등 신재생에너지와 함께 수소에너지, 핵융합 등이 차세대 에너지원으로 주목받고 있음. 에너지 저장기술(이차전지, ESS)의 발전이 핵심 과제.",
            },
          ],
        },
      },
      {
        name: "에너지 사용과 엔트로피",
        summary: "에너지 사용의 물리적 본질과 우주적 의미",
        items: ["엔트로피 개념", "외계생명체 탐사와 카르다세프 척도"],
        detail: {
          sections: [
            {
              title: "🌡️ 엔트로피(Entropy)란?",
              content: "무질서도와 연관된 개념. 특정 공간에 집중된 에너지가 열 등으로 전환되며 흩어지는 과정. 연료사용 → 운동에너지 및 열 생산 → 모두 열로 전환 & 기체상 연소생성물 생성. 기체는 빠른 속도로 운동하는 입자로 운동에너지와 열이 상호작용.",
            },
            {
              title: "🔭 카르다세프 척도와 외계생명체 탐사",
              content: "외계생명체 탐사 조건: 지구와 유사한 환경(항성계, 온도, 압력) + 물 + 유기물 존재. 우주 박테리아는 다수 발견되었으나 고등 지적외계생명체 탐사는 어려움. 산업혁명 이후에 준하는 에너지 사용 → 엔트로피 증가 관측 → 문명수준 예측 가능. 단점: 에너지 효율 향상 고려 불가 (시동꺼진 전차 vs. 횃불 100개).",
            },
          ],
        },
      },
      {
        name: "에너지 문제: 기후변화 서론",
        summary: "온실가스와 지구온난화, 저감을 위한 정책적 노력",
        items: ["6대 온실가스와 지구온난화", "온실가스 주요배출원 및 배출특성", "온실가스 저감 정책"],
        detail: {
          sections: [
            {
              title: "🌍 6대 온실가스",
              content: "이산화탄소(CO₂), 메탄(CH₄), 아산화질소(N₂O), 수소불화탄소(HFCs), 과불화탄소(PFCs), 육불화황(SF₆). 이 중 CO₂가 가장 많은 비중을 차지하며 화석연료 연소가 주요 배출원.",
            },
            {
              title: "📋 온실가스 저감 정책",
              content: "탄소세, 배출권거래제(ETS), 재생에너지 의무할당제(RPS) 등 다양한 정책 수단 활용. 파리협약을 통한 국가별 감축목표(NDC) 설정. 탄소중립(Net Zero) 목표 달성을 위한 국제적 협력 강화.",
            },
          ],
        },
      },
    ],
  },
  {
    week: "2주차",
    title: "이차전지의 역사, 발전과 시대변화",
    professor: "이동윤 교수",
    color: "#3B82F6",
    accent: "#60A5FA",
    icon: "🔋",
    chapters: [
      {
        name: "이차전지의 역사",
        summary: "볼타전지부터 리튬이온전지까지의 발전 연대기",
        items: ["전지의 어원/개념", "전지의 발달 과정"],
        detail: {
          sections: [
            {
              title: "⚡ 전지의 개념",
              content: "전지(電池)는 화학 에너지를 전기 에너지로 변환하는 장치. 1차전지(일회용)와 2차전지(충전식)로 구분. 화학전지(화학반응), 물리전지(태양전지·원자력전지), 생물전지로 분류.",
            },
            {
              title: "🏛️ 납축전지 (1859년)",
              content: "최초의 이차전지. 프랑스 물리학자 가스통 플랑테 발명. 과산화납(PbO₂)을 양극, 납(Pb)을 음극, 묽은 황산(H₂SO₄)을 전해액으로 사용. 화학반응이 가역적이어서 방전과 충전의 반복 사용 가능.",
            },
            {
              title: "🔬 니켈계 전지 발전",
              content: "니켈-카드뮴(Ni-Cd) 전지: 1899년 발명, 두 번째 이차전지. 수산화니켈(양극), 카드뮴(음극), KOH(전해질) 사용. 니켈-수소(Ni-MH) 전지: Ni-Cd 개선형. 에너지밀도 Ni-Cd의 약 2배, 메모리 효과 적음.",
            },
            {
              title: "💡 리튬이온전지 (1991년 상용화)",
              content: "1978년 리튬 배터리 최초 제안 → 1985년 요시노 아키라 프로토타입 → 1991년 소니 상용화. 특징: 높은 작동전압(평균 3.7V), 높은 에너지밀도, 메모리 효과 없음, 낮은 자체방전율(연 20% 미만), 넓은 온도범위 작동. 2019년 노벨화학상 수상.",
            },
          ],
        },
      },
      {
        name: "이차전지의 발전과 시대변화",
        summary: "시대별 이차전지 기술 혁신과 핵심 소재 발전",
        items: ["납축전지→니켈계열→리튬이온전지 진화", "양극재·음극재 기술 발전"],
        detail: {
          sections: [
            {
              title: "📅 리튬이온전지 개발 연표",
              content: "1978 리튬 배터리 최초 제안 → 1980 LCO(Lithium Cobalt Oxide) 양극물질 제안 → 1981 흑연 음극 개발 → 1985 리튬이온 배터리 프로토타입 → 1991 리튬이온전지 대량생산 상용화 → 1996 인산금속계 리튬 양극재 발견 → 2004 인산철 도핑으로 용량 획기적 증가 → 2011 NCM 양극 개발.",
            },
            {
              title: "📱 1980~90년대 휴대기기 혁명",
              content: "1980년대 오디오/영상 매체 휴대화 → 휴대폰·노트북·디지털 카메라 등 IT기기 인기 폭발. Ni-Cd 전지의 낮은 에너지밀도와 환경오염 문제 한계 봉착. 소니 1985년 리튬이온 이차전지 개발 착수 → 1991년 상용화 성공.",
            },
          ],
        },
      },
      {
        name: "시대변화에 따른 수요와 미래",
        summary: "이차전지 수요 폭발과 미래 시장 전망",
        items: ["모바일 기기 혁명", "전기차 시대 도래", "미래 시장 전망"],
        detail: {
          sections: [
            {
              title: "🚗 전기차 시대와 이차전지 수요",
              content: "전기차 보급 확산으로 중·대형 이차전지 수요 폭발. 한국('00년대 중반 소형전지 세계 주도) → 중국·한국·일본 중·대형 전지 경쟁 시대. 소형 배터리 시장: 2019년 93.9GWh → 2030년 163.5GWh 전망(연평균 5.2% 성장).",
            },
            {
              title: "📈 미래 배터리 기술 전망",
              content: "차세대 배터리: 전고체전지(에너지밀도↑, 안전성↑), 리튬-황 전지, 리튬-공기 전지 개발 중. E-모빌리티 배터리: 2019년 11.3GWh → 2030년 56.4GWh(연평균 15.7% 성장). 웨어러블 기기용: 연평균 28.7% 성장 전망.",
            },
          ],
        },
      },
    ],
  },
  {
    week: "3주차",
    title: "이차전지와 ESG 경영",
    professor: "이철용 교수",
    color: "#10B981",
    accent: "#34D399",
    icon: "🌱",
    chapters: [
      {
        name: "ESG 정의 및 개념",
        summary: "기업 비재무적 평가의 3대 요소: 환경·사회·지배구조",
        items: ["환경(Environment)", "사회(Social)", "지배구조(Governance)"],
        detail: {
          sections: [
            {
              title: "🌍 환경 (Environment)",
              content: "기후변화 대응, 자원 절약, 순환/재활용 촉진, 청정기술. 탄소배출량 감소, 에너지 효율화, 환경오염 방지, 생태계 보전이 핵심.",
            },
            {
              title: "🤝 사회 (Social)",
              content: "사회적 약자 보호, 노동환경 개선, 사회 안전 배려, 고용 평등 및 다양성. 공급망 내 인권, 지역사회 기여, 제품 안전성도 포함.",
            },
            {
              title: "🏛️ 지배구조 (Governance)",
              content: "법과 윤리 준수, 투명한 기업 운영. 이사회 독립성, 주주권리 보호, 반부패·반뇌물 정책, 정보공시의 투명성이 핵심 평가 요소.",
            },
          ],
        },
      },
      {
        name: "ESG 성장배경",
        summary: "2006년 UN PRI부터 글로벌 ESG 투자 확산까지",
        items: ["UN PRI 6원칙 (2006)", "글로벌 자산운용사 ESG 확대", "신용평가기관 ESG 반영"],
        detail: {
          sections: [
            {
              title: "🇺🇳 UN PRI (2006년)",
              content: "책임투자원칙(Principles for Responsible Investment). 6원칙: ①ESG 이슈를 투자의사 결정 시 적극 반영 ②ESG 이슈를 투자철학에 통합 ③투자대상에게 ESG 정보공개 요구 ④금융산업의 PRI 준수 노력 ⑤효과 증진을 위한 상호협력 ⑥진행상황 외부 보고.",
            },
            {
              title: "💰 글로벌 ESG 투자 확산",
              content: "BlackRock·Vanguard·SSGA 등 주요 자산운용사 ESG 투자 확대. S&P·Moody's 등 신용평가기관 ESG 평가 수준에 따른 신용등급 조정. 기후변화 정책 가속화로 ESG 기반 기업경영 환경으로의 변화가 불가피한 미래.",
            },
          ],
        },
      },
      {
        name: "국내 ESG 채권 인증 현황",
        summary: "한국 ESG 공시 의무화 로드맵과 채권 발행 동향",
        items: ["녹색채권 발행 현황", "ESG 공시 의무화 단계", "KCGS 평가 체계"],
        detail: {
          sections: [
            {
              title: "📊 국내 ESG 공시 의무화 로드맵",
              content: "2019년 기업지배구조 보고서 의무공시 시작. 1단계(~2025): ESG 가이던스 제시 및 자율공시 활성화. 2단계(~2030): 의무공시 적용(코스피 대형사). 3단계: 전 코스피 상장사 의무 공시 확대.",
            },
            {
              title: "🔍 KCGS 평가 체계",
              content: "한국기업지배연구원: 2003년 지배구조 평가 시작, 2011년 환경·사회 추가. 총 18개 대분류, 281개 핵심평가항목. 7개 등급(S, A+, A, B+, B, C, D). 상당수 기업 79%가 보통 이하(B 이하) → 지속적 ESG 개선 노력 요구.",
            },
          ],
        },
      },
    ],
  },
  {
    week: "4주차",
    title: "동아시아 고전과 인성 전략",
    professor: "김승룡 교수",
    color: "#8B5CF6",
    accent: "#A78BFA",
    icon: "📜",
    chapters: [
      {
        name: "공자 — 不慍 (불온)",
        summary: "나를 알아주지 않는 세상을 견디는 방법",
        items: ["學을 통한 인간 성장", "인(仁)의 실천", "군자의 길"],
        detail: {
          sections: [
            {
              title: "🧑‍🏫 공자는 누구인가",
              content: "너무도 익히 알려진, 그러나 누구도 잘 모르는 사람. 삶의 2/3는 알려지지 않은 인물. 삶의 1/3은 세상에 자신을 알리고픈 사람. 70여명의 이름이 전해지는 제자. 시(詩)·서(書)·역(易)·춘추(春秋) 등 고전의 집필·정리자. 그의 공적: 學을 통해 인간이 성장할 수 있음을 밝힌 데 있음.",
            },
            {
              title: "💡 不慍의 의미",
              content: "不慍: '남이 나를 알아주지 않아도 노여워하지 않는다'. 목표가 무엇인가, 어디에 집중할 것인가, 어떻게 할 것인가, 결국 그 목표는 어디서 완성될 수 있을까. 타인의 인정에 의존하지 않고 내면의 성장에 집중하는 인성 전략.",
            },
          ],
        },
      },
      {
        name: "노자 — 貴身 (귀신)",
        summary: "세속적 문명 속에서 자연을 지키는 길",
        items: ["무위자연(無爲自然)", "자기 몸을 귀하게 여기는 지혜"],
        detail: {
          sections: [
            {
              title: "🌿 貴身의 의미",
              content: "貴身: 자신의 몸(자아)을 귀하게 여김. 세속적 욕망과 문명의 소음 속에서 본연의 자연성을 지키는 것. 무위자연(無爲自然): 억지로 행하지 않고 자연의 이치에 따르는 삶의 태도. 기술 문명이 고도화될수록 더욱 중요해지는 철학.",
            },
          ],
        },
      },
      {
        name: "순자 — 能參 (능참)",
        summary: "인간의 노력과 능력을 사랑하는 용기",
        items: ["예(禮)를 통한 인간 완성", "인간 노력의 가치"],
        detail: {
          sections: [
            {
              title: "💪 能參의 의미",
              content: "能參: 능동적으로 참여하고 노력하는 능력. 순자는 성악설을 주장하면서도 인간이 예(禮)와 학습을 통해 완성될 수 있다고 믿음. 인간의 노력과 능력 자체를 사랑하는 태도. 현대 기술 문명 시대에 인간 역할의 능동적 재정의.",
            },
          ],
        },
      },
      {
        name: "묵자 — 兼愛 (겸애)",
        summary: "부귀의 시대를 뛰어넘는 또 하나의 전략",
        items: ["보편적 사랑의 실천", "이익과 사랑의 통합"],
        detail: {
          sections: [
            {
              title: "❤️ 兼愛의 의미",
              content: "兼愛: 모든 사람을 차별 없이 사랑함. 부귀와 계급을 초월한 보편적 사랑의 실천. 상호 이익(互利)과 겸애는 대립하지 않음. 현대의 ESG·공유가치창출(CSV)과도 연결되는 개념.",
            },
            {
              title: "🎯 4대 인성전략의 통합",
              content: "공자의 不慍(내면 집중) + 노자의 貴身(자연성 수호) + 순자의 能參(능동적 참여) + 묵자의 兼愛(보편적 사랑). 이 어려운 시대에 무슨 마음으로 어떻게 살 것인가에 대한 고전의 답. '모든 학문은 우리의 인간적 성숙을 위해 존재한다.'",
            },
          ],
        },
      },
    ],
  },
  {
    week: "5주차",
    title: "에너지원과 인간의 책임",
    professor: "조창오 교수",
    color: "#F59E0B",
    accent: "#FCD34D",
    icon: "⚙️",
    chapters: [
      {
        name: "인간과 기술의 공진화",
        summary: "도구 사용이 인간을 변화시키는 방식",
        items: ["거대기계(루이스 멈퍼드)", "도구와 인간의 상호변화"],
        detail: {
          sections: [
            {
              title: "🏛️ 거대기계 (루이스 멈퍼드)",
              content: "기계는 여러 부품들의 상호 협력 체계다. 기술은 단순히 인간에게 봉사하는 도구인가? 인간을 변화시키는 도구는 단순한 도구가 아니다. 도구 사용을 통해 인간은 육체적 힘 대신 머리를 더 사용하게 됨. 주요 에너지원은 음식(인간의 신체 에너지).",
            },
            {
              title: "🔋 이차전지와 에너지원의 분리",
              content: "이차전지: 전기 생산 이후 동시적 소비 → 전기 에너지의 저장 가능. 에너지원과 에너지의 분리. 저장의 의미: ①에너지의 효과적 사용 ②자연의 효과적 통제 ③에너지를 더 필요로 하는 안정적 사회 시스템 구축. 산업의 분업화: 발전 산업과 저장 산업의 분리.",
            },
          ],
        },
      },
      {
        name: "도구의 이중성과 노동의 소외",
        summary: "기술 발전의 명암과 인간 소외",
        items: ["기술 발전의 명과 암", "노동 소외론"],
        detail: {
          sections: [
            {
              title: "⚖️ 도구의 이중성",
              content: "기술은 인간의 삶을 편리하게 하지만 동시에 새로운 종속과 소외를 만들어냄. 도구가 인간을 위한 것인지, 인간이 도구를 위한 것인지의 역전 현상. 이차전지 혁신도 편리함과 함께 자원 채굴·환경파괴·노동착취 등의 그림자를 동반.",
            },
          ],
        },
      },
      {
        name: "기술의 표류와 민주화",
        summary: "기술이 의도치 않게 변화하는 현상과 시민의 역할",
        items: ["기술의 표류(Drift)", "기술의 역적응", "기술 민주화"],
        detail: {
          sections: [
            {
              title: "🌊 기술의 표류 (Technological Drift)",
              content: "기술이 설계자의 의도와 다르게 사용·변화되는 현상. 이차전지도 처음엔 군사용·산업용으로 개발됐으나 스마트폰·전기차로 표류. 기술의 역적응: 기술이 원래 해결하려는 문제를 오히려 악화시키는 경우.",
            },
            {
              title: "🗳️ 기술결정론 vs 기술의 사회구성론",
              content: "기술결정론: 기술 설계와 제작이 전문가에 의해 이루어지며, 기술은 시민에게 일방적으로 영향을 미침. 기술의 사회구성론: 기술 설계와 제작이 전문가가 아니라 시민에 의해 이루어진다고 주장. 시민의 관심과 참여가 기술을 구성.",
            },
          ],
        },
      },
    ],
  },
  {
    week: "6주차",
    title: "국내외 이차전지 산업정책 및 국가전략",
    professor: "외부 강사",
    color: "#EF4444",
    accent: "#F87171",
    icon: "🏭",
    chapters: [
      {
        name: "이차전지 해외 정책",
        summary: "미국 IRA·유럽·중국 등 주요국의 배터리 전략",
        items: ["미국 IRA(인플레이션 감축법)", "EU 배터리 규제", "중국 배터리 산업 전략"],
        detail: {
          sections: [
            {
              title: "🇺🇸 미국 IRA (인플레이션 감축법)",
              content: "2022년 8월 발효. 정책 목적: '미국 국민의 생활 안정화'. 3대 핵심분야: 보건·청정에너지·조세. 전기차 신차 1대당 최대 $7,500 세액공제(핵심광물 조건 $3,750 + 주요부품 조건 $3,750). 배터리 셀 $35/kWh 세액공제. 2025년 트럼프 정부: 전면폐지보다 부분축소·구조개편 가능성 높음.",
            },
            {
              title: "🇨🇳 중국 배터리 전략",
              content: "'중국 제조 2025'의 핵심 분야로 배터리 선정. 제13차 5개년 계획으로 전기차·신재생에너지 분야에 공격적 투자. 배터리 원가를 Wh당 0.8위안으로 낮추고 부품 중국화 전략. 차별적 보조금 지급으로 글로벌 시장 저가공세.",
            },
            {
              title: "🇪🇺 유럽 배터리 정책",
              content: "탈탄소화 경제를 위한 청정에너지 전환 보조금 및 대출 지원. 배터리 규정(EU Battery Regulation): 탄소발자국 신고, 재활용 콘텐츠 요건, 배터리 여권 도입 예정. 유럽 배터리기업의 상대적 약한 경쟁력으로 한국기업에게 기회.",
            },
          ],
        },
      },
      {
        name: "국내 산업육성정책 및 발전전략",
        summary: "K-배터리 전략: 3대 목표와 핵심 추진 방향",
        items: ["기술 혁신 (1조원 R&D)", "건실한 생태계 조성 (50조원 투자)", "배터리 아카데미 설립"],
        detail: {
          sections: [
            {
              title: "🏆 K-배터리 3대 목표",
              content: "① 세계 최고 전지기술 확보: 전고체전지 조기 상용화, LIB 글로벌 초격차 확보, post 차세대 배터리 선제투자. ② 전지산업 가치사슬 강건화: 공급망 다변화, 폐전지 활용체계 구축. ③ 전지 수요시장 확대 및 기반 강화.",
            },
            {
              title: "💰 첨단기술 혁신 허브 구축",
              content: "30년까지 1조원 정부 R&D 투자로 초격차 기술 확보. LG – 업계 최초 4680 원통형 배터리 양산. SK – 세계 최초 니켈 94% 함유 배터리 개발. SAMSUNG – 세계 최초 전고체 pilot 라인 구축. 1회 충전 주행거리 현재 500km → 2030년 800km 목표.",
            },
            {
              title: "🎓 건실한 생태계 및 인력 양성",
              content: "30년까지 50조원 이상 국내 투자. 세제/금융(5년간 5조원), 특화단지 신규 지정 등 민간 투자 촉진. 배터리 아카데미 신설 등으로 2030년까지 1.6만명 이상 인력 양성. 국내 SWOT: 강점(배터리 3사 글로벌 경쟁력), 약점(원료의 중국 의존도).",
            },
          ],
        },
      },
    ],
  },
];

export default function App() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);

  const active = topics[activeWeek];
  const chapter = selectedChapter !== null ? active.chapters[selectedChapter] : null;

  const openChapter = (idx) => {
    setSelectedChapter(idx);
    setSelectedSection(null);
  };

  const closeModal = () => {
    setSelectedChapter(null);
    setSelectedSection(null);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#07070F",
      fontFamily: "'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif",
      color: "#E8E8F0",
    }}>
      {/* ── MODAL ── */}
      {chapter && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed", inset: 0, zIndex: 50,
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(6px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "linear-gradient(160deg, #111128, #0c0c1e)",
              border: `1.5px solid ${active.color}50`,
              borderRadius: "24px",
              width: "100%",
              maxWidth: "680px",
              maxHeight: "85vh",
              overflowY: "auto",
              boxShadow: `0 0 60px ${active.color}25, 0 24px 80px rgba(0,0,0,0.6)`,
            }}
          >
            {/* Modal Header */}
            <div style={{
              background: `linear-gradient(135deg, ${active.color}22, ${active.color}08)`,
              borderBottom: `1px solid ${active.color}30`,
              padding: "28px 32px 24px",
              position: "sticky", top: 0,
              backdropFilter: "blur(12px)",
              borderRadius: "24px 24px 0 0",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <span style={{
                      background: `${active.color}25`, color: active.color,
                      border: `1px solid ${active.color}50`,
                      borderRadius: "6px", padding: "2px 10px",
                      fontSize: "11px", fontWeight: "700", letterSpacing: "1px",
                    }}>{active.week}</span>
                    <span style={{ color: "#55557A", fontSize: "12px" }}>{active.professor}</span>
                  </div>
                  <h2 style={{ margin: "0 0 6px", fontSize: "20px", fontWeight: "800", color: "#F0F0FF", lineHeight: 1.3 }}>
                    {chapter.name}
                  </h2>
                  <p style={{ margin: 0, fontSize: "13px", color: "#7777AA" }}>{chapter.summary}</p>
                </div>
                <button onClick={closeModal} style={{
                  background: "#1e1e35", border: "1px solid #2a2a4a",
                  borderRadius: "10px", width: "36px", height: "36px",
                  color: "#8888AA", fontSize: "20px", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>×</button>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "24px 32px 32px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
                {chapter.items.map((item, i) => (
                  <span key={i} style={{
                    background: `${active.color}15`, border: `1px solid ${active.color}35`,
                    borderRadius: "100px", padding: "4px 12px",
                    fontSize: "12px", color: active.accent,
                  }}>{item}</span>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {chapter.detail.sections.map((sec, si) => (
                  <div key={si}
                    onClick={() => setSelectedSection(selectedSection === si ? null : si)}
                    style={{
                      background: selectedSection === si ? `linear-gradient(135deg, ${active.color}18, ${active.color}08)` : "#13132a",
                      border: `1px solid ${selectedSection === si ? active.color + "50" : "#1e1e38"}`,
                      borderRadius: "14px", overflow: "hidden", cursor: "pointer",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", gap: "12px" }}>
                      <h3 style={{
                        margin: 0, fontSize: "15px", fontWeight: "700",
                        color: selectedSection === si ? active.accent : "#CCCCEE",
                        lineHeight: 1.4, transition: "color 0.25s",
                      }}>{sec.title}</h3>
                      <span style={{
                        color: active.color, fontSize: "18px", flexShrink: 0, lineHeight: 1,
                        display: "inline-block",
                        transform: selectedSection === si ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s ease",
                      }}>⌄</span>
                    </div>
                    {selectedSection === si && (
                      <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${active.color}25`, paddingTop: "16px" }}>
                        <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.8", color: "#9999BB" }}>
                          {sec.content}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {selectedSection === null && (
                <p style={{ textAlign: "center", color: "#44445A", fontSize: "12px", marginTop: "20px" }}>
                  ↑ 항목을 클릭하면 상세 내용을 확인할 수 있습니다
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── MAIN ── */}
      <div style={{ padding: "40px 20px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            border: "1px solid #2a2a4a", borderRadius: "12px",
            padding: "8px 20px", fontSize: "11px", letterSpacing: "3px",
            color: "#6666AA", textTransform: "uppercase", marginBottom: "20px",
          }}>이차전지혁신융합대학사업단</div>
          <h1 style={{
            fontSize: "clamp(22px, 4vw, 40px)", fontWeight: "800",
            background: `linear-gradient(135deg, ${active.color}, ${active.accent}, #E0E0FF)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text", margin: "0 0 8px", lineHeight: 1.2, transition: "all 0.5s",
          }}>인류문명과 에너지원의 변천사</h1>
          <p style={{ color: "#6666AA", fontSize: "13px", margin: 0 }}>
            Trend Change of Energy Sources with Human Civilization
          </p>
        </div>

        {/* Week Tabs */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginBottom: "44px" }}>
          {topics.map((t, i) => (
            <button key={i} onClick={() => { setActiveWeek(i); setSelectedChapter(null); }} style={{
              background: activeWeek === i ? `linear-gradient(135deg, ${t.color}33, ${t.color}18)` : "transparent",
              border: `1.5px solid ${activeWeek === i ? t.color : "#2a2a4a"}`,
              borderRadius: "100px", padding: "8px 18px",
              color: activeWeek === i ? t.color : "#5a5a7a",
              fontSize: "13px", fontWeight: activeWeek === i ? "700" : "400",
              cursor: "pointer", transition: "all 0.25s",
              display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap",
            }}>
              <span>{t.icon}</span><span>{t.week}</span>
            </button>
          ))}
        </div>

        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          {/* Week Header */}
          <div style={{
            background: `linear-gradient(135deg, ${active.color}18, ${active.color}06)`,
            border: `1px solid ${active.color}40`,
            borderRadius: "20px", padding: "28px 32px", marginBottom: "24px",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", right: "-20px", top: "-20px", width: "160px", height: "160px",
              borderRadius: "50%", background: `radial-gradient(circle, ${active.color}20, transparent 70%)`,
              pointerEvents: "none",
            }} />
            <div style={{ display: "flex", alignItems: "flex-start", gap: "18px" }}>
              <div style={{ fontSize: "46px", lineHeight: 1, filter: `drop-shadow(0 0 16px ${active.color}80)` }}>
                {active.icon}
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                  <span style={{
                    background: `${active.color}25`, color: active.color,
                    border: `1px solid ${active.color}50`, borderRadius: "6px",
                    padding: "2px 10px", fontSize: "12px", fontWeight: "700", letterSpacing: "1px",
                  }}>{active.week}</span>
                  <span style={{ color: "#55557A", fontSize: "13px" }}>{active.professor}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: "clamp(17px, 3vw, 26px)", fontWeight: "800", color: "#F0F0FF", lineHeight: 1.3 }}>
                  {active.title}
                </h2>
              </div>
            </div>
          </div>

          {/* Chapter Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "16px" }}>
            {active.chapters.map((ch, ci) => (
              <div key={ci} onClick={() => openChapter(ci)}
                style={{
                  background: "linear-gradient(145deg, #111120, #0d0d1a)",
                  border: "1px solid #1e1e35",
                  borderRadius: "16px", padding: "22px", cursor: "pointer",
                  transition: "all 0.25s ease", position: "relative", overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = `${active.color}60`;
                  e.currentTarget.style.background = `linear-gradient(145deg, #16162a, ${active.color}10)`;
                  e.currentTarget.style.boxShadow = `0 16px 40px ${active.color}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "#1e1e35";
                  e.currentTarget.style.background = "linear-gradient(145deg, #111120, #0d0d1a)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{
                  position: "absolute", top: "-30px", right: "-30px", width: "80px", height: "80px",
                  borderRadius: "50%", background: `radial-gradient(circle, ${active.color}18, transparent 70%)`,
                  pointerEvents: "none",
                }} />
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "12px" }}>
                  <div style={{
                    width: "28px", height: "28px", borderRadius: "8px",
                    background: `${active.color}20`, border: `1px solid ${active.color}45`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: "800", color: active.color, flexShrink: 0, marginTop: "2px",
                  }}>{ci + 1}</div>
                  <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "700", color: "#CCCCEE", lineHeight: 1.4 }}>
                    {ch.name}
                  </h3>
                </div>
                <p style={{ margin: "0 0 12px", fontSize: "12px", color: "#666688", lineHeight: 1.5 }}>
                  {ch.summary}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {ch.items.slice(0, 3).map((item, ii) => (
                    <div key={ii} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                      <div style={{
                        width: "4px", height: "4px", borderRadius: "50%",
                        background: active.color, opacity: 0.6, marginTop: "7px", flexShrink: 0,
                      }} />
                      <span style={{ fontSize: "12px", color: "#777799", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                  {ch.items.length > 3 && (
                    <span style={{ fontSize: "11px", color: "#44445A", marginLeft: "12px" }}>
                      +{ch.items.length - 3}개 더...
                    </span>
                  )}
                </div>
                <div style={{
                  marginTop: "16px", paddingTop: "12px",
                  borderTop: `1px solid ${active.color}20`,
                  display: "flex", alignItems: "center", gap: "6px",
                }}>
                  <span style={{ fontSize: "11px", color: active.color, opacity: 0.7 }}>클릭하여 자세히 보기</span>
                  <span style={{ color: active.color, opacity: 0.7, fontSize: "12px" }}>→</span>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "32px" }}>
            <button
              onClick={() => { setActiveWeek(Math.max(0, activeWeek - 1)); setSelectedChapter(null); }}
              disabled={activeWeek === 0}
              style={{
                background: activeWeek === 0 ? "transparent" : `${active.color}18`,
                border: `1px solid ${activeWeek === 0 ? "#2a2a4a" : active.color + "50"}`,
                borderRadius: "10px", padding: "10px 20px",
                color: activeWeek === 0 ? "#2a2a4a" : active.color,
                fontSize: "13px", fontWeight: "600", cursor: activeWeek === 0 ? "default" : "pointer",
              }}
            >← 이전 주차</button>

            <div style={{ display: "flex", gap: "8px" }}>
              {topics.map((t, i) => (
                <div key={i} onClick={() => { setActiveWeek(i); setSelectedChapter(null); }} style={{
                  width: i === activeWeek ? "24px" : "8px", height: "8px", borderRadius: "4px",
                  background: i === activeWeek ? t.color : "#2a2a4a",
                  cursor: "pointer", transition: "all 0.3s",
                }} />
              ))}
            </div>

            <button
              onClick={() => { setActiveWeek(Math.min(topics.length - 1, activeWeek + 1)); setSelectedChapter(null); }}
              disabled={activeWeek === topics.length - 1}
              style={{
                background: activeWeek === topics.length - 1 ? "transparent" : `${active.color}18`,
                border: `1px solid ${activeWeek === topics.length - 1 ? "#2a2a4a" : active.color + "50"}`,
                borderRadius: "10px", padding: "10px 20px",
                color: activeWeek === topics.length - 1 ? "#2a2a4a" : active.color,
                fontSize: "13px", fontWeight: "600",
                cursor: activeWeek === topics.length - 1 ? "default" : "pointer",
              }}
            >다음 주차 →</button>
          </div>

          <div style={{
            textAlign: "center", marginTop: "36px", padding: "16px",
            borderTop: "1px solid #181828", color: "#33334A", fontSize: "12px",
          }}>
            📚 총 6주차 강의 | 중간시험: 8주차 | 이차전지혁신융합대학사업단
          </div>
        </div>
      </div>
    </div>
  );
}
