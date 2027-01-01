export const HYDRAULICS_LESSONS = [
  /* ==================== Day 1 ==================== */
  {
    id: "hyd-01",
    day: 1,
    subjectId: "hydraulics",
    subjectName: "소방수리학",
    title: "단위 환산 & 압력·수두",
    summary: "압력(MPa)을 물기둥 높이(m)로 바꾸는 법과 유량 단위 환산",
    examTags: "기계필기 · 관리사 1차 · 기계실기 공통",
    ready: true,
    sections: [
      {
        heading: "압력($P$)과 수두($h$)는 같은 말의 다른 표현",
        paragraphs: [
          "물탱크에 물을 높이 채울수록 바닥을 누르는 힘(압력)이 세집니다. 그래서 소방에서는 **압력이 몇 $\\text{MPa}$다**를 **물기둥 높이(수두) 몇 $\\text{m}$와 같다**로 바꿔 부릅니다.",
        ],
        formula: "$$P = \\rho g h = \\gamma h \\quad \\Longleftrightarrow \\quad h = \\frac{P}{\\gamma}$$",
        bullets: [
          "$\\rho$ (물의 밀도) = **$1000\\text{ kg/m}^3$** (물 $1\\text{ m}^3$ = $1\\text{ 톤}$)",
          "$g$ (중력가속도) = **$9.8\\text{ m/s}^2$**",
          "$\\gamma$ (물의 비중량, $\\rho \\times g$) = **$9800\\text{ N/m}^3 = 9.8\\text{ kN/m}^3$**",
        ],
        analogy: "소방전기의 **전압($V$)** = 수리학의 **압력($P$)/수두($h$)**, **전류($I$)** = **유량($Q$)**, **저항($R$)** = **배관 마찰손실**이라고 생각하면 공식 구조가 바로 보입니다.",
        tip: "물기둥 **$10\\text{ m}$ ≈ $0.1\\text{ MPa}$** (정확히는 $10.2\\text{ m} = 0.1\\text{ MPa}$). 옥내소화전 방수압력 $0.17\\text{ MPa}$는 물기둥으로 약 **$17\\text{ m}$**입니다!",
      },
      {
        heading: "게이지압력 vs 절대압력",
        paragraphs: [
          "펌프 옆 압력계(게이지)는 대기압을 $0$으로 놓고 측정합니다. 반면 진짜 완전 진공($0$)을 기준으로 잰 압력이 **절대압력**입니다.",
        ],
        formula: "$$P_{\\text{절대}} = P_{\\text{게이지}} + P_{\\text{대기}}$$",
        bullets: [
          "표준대기압($1\\text{ atm}$) = **$101.325\\text{ kPa} \\approx 0.1013\\text{ MPa}$**",
          "물기둥 환산: **$10.332\\text{ mAq}$**, 수은기둥 환산: **$760\\text{ mmHg}$**",
        ],
      },
      {
        heading: "유량 단위 환산 ($\\text{L/min} \\leftrightarrow \\text{m}^3/\\text{s}$)",
        paragraphs: [
          "화재안전기준은 분당 리터($\\text{L/min}$)를 쓰지만(예: 옥내소화전 $130\\text{ L/min}$), 수리학 공식은 초당 세제곱미터($\\text{m}^3/\\text{s}$)를 씁니다.",
        ],
        formula: "$$\\text{m}^3/\\text{s} = \\frac{\\text{L/min}}{60,000}$$",
        bullets: [
          "$1\\text{ m}^3 = 1,000\\text{ L}$, $1\\text{ 분} = 60\\text{ 초}$ → 둘을 곱해서 **$60,000$**으로 나눕니다.",
          "예: $600\\text{ L/min} = \\frac{600}{60,000} = 0.01\\text{ m}^3/\\text{s}$",
        ],
      },
    ],
    memoTable: [
      { term: "물의 밀도 ($\\rho$)", value: "$1000\\text{ kg/m}^3$", note: "물 $1\\text{ m}^3 = 1\\text{ 톤}$" },
      { term: "물의 비중량 ($\\gamma$)", value: "$9800\\text{ N/m}^3 = 9.8\\text{ kN/m}^3$", note: "$\\gamma = \\rho g$" },
      { term: "압력–수두 공식", value: "$P = \\gamma h \\iff h = \\frac{P}{\\gamma}$", note: "$P$를 $\\text{kPa}$로 바꾸고 $9.8$로 나누면 수두($\\text{m}$)" },
      { term: "압력 단위 환산", value: "$1\\text{ MPa} = 1000\\text{ kPa} = 10^6\\text{ Pa}$", note: "$0.1\\text{ MPa} \\approx 10.2\\text{ mAq}$" },
      { term: "표준대기압 ($1\\text{ atm}$)", value: "$101.325\\text{ kPa} = 10.332\\text{ mAq} = 760\\text{ mmHg}$", note: "약 $0.1\\text{ MPa}$, 물기둥 약 $10.3\\text{ m}$" },
      { term: "절대압력", value: "$P_{\\text{절대}} = P_{\\text{게이지}} + P_{\\text{대기}}$", note: "압력계 눈금 + 대기압" },
      { term: "유량 환산", value: "$\\text{L/min} \\div 60,000 = \\text{m}^3/\\text{s}$", note: "$1\\text{ m}^3 = 1000\\text{ L}$, $1\\text{ min} = 60\\text{ s}$" },
    ],
    quizzes: [
      {
        title: "물의 비중량 확인",
        prompt: "물의 밀도 $\\rho = 1000\\text{ kg/m}^3$, 중력가속도 $g = 9.8\\text{ m/s}^2$일 때, 물의 비중량 $\\gamma$는 얼마인가요?",
        options: ["$9.8\\text{ N/m}^3$", "$9.8\\text{ kN/m}^3$", "$98\\text{ kN/m}^3$", "$980\\text{ kN/m}^3$"],
        answerIndex: 1,
        explanation: "비중량 $\\gamma = \\rho \\times g = 1000 \\times 9.8 = 9800\\text{ N/m}^3$입니다.\n$1000\\text{ N} = 1\\text{ kN}$이므로 $9.8\\text{ kN/m}^3$가 됩니다.",
      },
      {
        title: "압력을 수두(m)로 환산",
        prompt: "어떤 소방 배관의 압력이 **$0.49\\text{ MPa}$**일 때, 이를 물의 수두($\\text{m}$)로 환산하면 몇 $\\text{m}$인가요?",
        options: ["$5\\text{ m}$", "$49\\text{ m}$", "$50\\text{ m}$", "$500\\text{ m}$"],
        answerIndex: 2,
        explanation: "1) 먼저 $\\text{MPa}$를 $\\text{kPa}$로 바꿉니다: $0.49\\text{ MPa} = 490\\text{ kPa}$\n2) 수두 공식에 대입합니다:\n$$h = \\frac{P}{\\gamma} = \\frac{490\\text{ kPa}}{9.8\\text{ kN/m}^3} = 50\\text{ m}$$",
      },
      {
        title: "게이지압력 → 절대압력",
        prompt: "펌프 토출측 압력계(게이지)에 **$0.2\\text{ MPa}$**가 표시되어 있습니다. 대기압을 약 $0.1\\text{ MPa}$로 볼 때 절대압력은 약 얼마인가요?",
        options: ["$0.1\\text{ MPa}$", "$0.2\\text{ MPa}$", "$0.3\\text{ MPa}$", "$0.4\\text{ MPa}$"],
        answerIndex: 2,
        explanation: "절대압력은 게이지압력에 대기압을 더한 값입니다.\n$$P_{\\text{절대}} = P_{\\text{게이지}} + P_{\\text{대기}} = 0.2 + 0.1 = 0.3\\text{ MPa}$$",
      },
      {
        title: "유량 단위 환산 (직접 계산)",
        prompt: "옥내소화전 펌프 토출량이 **$600\\text{ L/min}$**일 때, 이를 국제단위($\\text{m}^3/\\text{s}$)로 환산하면 얼마인가요?",
        answerText: "$0.01\\text{ m}^3/\\text{s}$",
        explanation: "$\\text{L/min}$을 $\\text{m}^3/\\text{s}$로 바꾸려면 $60,000$으로 나눕니다.\n$$Q = \\frac{600}{60,000} = 0.01\\text{ m}^3/\\text{s}$$",
      },
    ],
  },

  /* ==================== Day 2 ==================== */
  {
    id: "hyd-02",
    day: 2,
    subjectId: "hydraulics",
    subjectName: "소방수리학",
    title: "유량 & 연속방정식 ($Q = Av$)",
    summary: "배관 굵기에 따른 유속 변화와 노즐 방수량 공식",
    examTags: "기계필기 · 관리사 1차 · 기계실기 공통",
    ready: true,
    sections: [
      {
        heading: "유량 공식 ($Q = A v$)",
        paragraphs: [
          "유량($Q$)은 배관의 **단면적($A$)**과 물이 흐르는 **속도($v$)**를 곱한 값입니다. 원형 배관의 단면적은 $A = \\frac{\\pi}{4} d^2$입니다.",
        ],
        formula: "$$Q = A \\cdot v = \\frac{\\pi}{4} d^2 v$$",
        bullets: [
          "$Q$: 유량 ($\\text{m}^3/\\text{s}$), $A$: 단면적 ($\\text{m}^2$), $v$: 평균유속 ($\\text{m/s}$), $d$: 관 내경 ($\\text{m}$)",
        ],
      },
      {
        heading: "연속방정식 (질량보존의 법칙)",
        paragraphs: [
          "물이 새지 않는 배관에서는 입구로 들어간 물의 양($Q_1$)과 출구로 나오는 물의 양($Q_2$)이 무조건 같습니다. 따라서 **배관이 좁아지면 유속이 빨라집니다!**",
        ],
        formula: "$$Q = A_1 v_1 = A_2 v_2 \\quad \\Longrightarrow \\quad d_1^2 v_1 = d_2^2 v_2$$",
        analogy: "정원 호스 끝을 손가락으로 반쯤 막으면(면적 축소) 물줄기가 훨씬 세고 빠르게(유속 증가) 나가는 것과 완전히 같습니다.",
        tip: "시험 단골! **관 직경($d$)이 $1/2$로 줄어들면** 단면적은 $d^2$에 비례해 $1/4$이 되므로, **유속($v$)은 $4$배**가 됩니다!",
      },
      {
        heading: "소방 노즐 방수량 공식 (실기·관리사 초빈출)",
        paragraphs: [
          "옥내소화전이나 방수총 노즐에서 나오는 물의 양($Q$)은 **노즐 구경($d$)**과 **방수압력($P$)**으로 바로 계산합니다.",
        ],
        formula: "$$Q = 0.653 \\, d^2 \\sqrt{10 P} = 2.065 \\, d^2 \\sqrt{P}$$",
        bullets: [
          "주의할 단위: **$Q$는 $\\text{L/min}$**, **$d$는 $\\text{mm}$**, **$P$는 $\\text{MPa}$** 그대로 대입!",
          "유량계수 $K$를 쓰는 스프링클러 헤드 방수량: **$Q = K \\sqrt{10 P}$** (표준형 헤드 $K = 80$, $P = 0.1\\text{ MPa} \\Rightarrow Q = 80\\text{ L/min}$)",
        ],
      },
    ],
    memoTable: [
      { term: "유량 기본 공식", value: "$Q = A v = \\frac{\\pi}{4} d^2 v$", note: "단면적 × 유속" },
      { term: "연속방정식", value: "$A_1 v_1 = A_2 v_2 \\; (d_1^2 v_1 = d_2^2 v_2)$", note: "**질량보존의 법칙**에 근거" },
      { term: "직경과 유속의 관계", value: "$v \\propto \\frac{1}{d^2}$", note: "직경이 $1/2$배 → 유속 **$4$배**" },
      { term: "노즐 방수량", value: "$Q = 0.653 \\, d^2 \\sqrt{10 P}$", note: "$Q(\\text{L/min}),\\; d(\\text{mm}),\\; P(\\text{MPa})$" },
      { term: "스프링클러 방수량", value: "$Q = K \\sqrt{10 P}$", note: "표준형 $K=80$, $P=0.1\\text{ MPa} \\Rightarrow 80\\text{ L/min}$" },
    ],
    quizzes: [
      {
        title: "연속방정식의 기본 원리",
        prompt: "비압축성 유체가 배관을 흐를 때 성립하는 연속방정식($A_1 v_1 = A_2 v_2$)은 어떤 물리 법칙에 근거한 것인가요?",
        options: ["에너지 보존의 법칙", "질량 보존의 법칙", "운동량 보존의 법칙", "파스칼의 원리"],
        answerIndex: 1,
        explanation: "배관 입구로 들어간 유체의 질량과 출구로 나가는 유체의 질량이 같다는 **질량 보존의 법칙**에서 연속방정식이 유도됩니다.",
      },
      {
        title: "관경 축소에 따른 유속 변화",
        prompt: "내경 **$100\\text{ mm}$**인 배관을 유속 **$2\\text{ m/s}$**로 흐르던 물이 내경 **$50\\text{ mm}$**인 배관으로 연결되면, 좁아진 배관에서의 유속은 몇 $\\text{m/s}$인가요?",
        options: ["$4\\text{ m/s}$", "$6\\text{ m/s}$", "$8\\text{ m/s}$", "$16\\text{ m/s}$"],
        answerIndex: 2,
        explanation: "연속방정식 $d_1^2 v_1 = d_2^2 v_2$를 적용합니다.\n직경이 $100 \\to 50\\text{ mm}$로 **$1/2$**이 되었으므로, 유속은 $2^2 = 4$배가 됩니다.\n$$v_2 = 2 \\times 4 = 8\\text{ m/s}$$",
      },
      {
        title: "스프링클러 헤드 방수량",
        prompt: "방수계수 $K = 80$인 표준형 스프링클러 헤드의 방수압력이 **$0.4\\text{ MPa}$**일 때, 방수량은 몇 $\\text{L/min}$인가요?",
        options: ["$80\\text{ L/min}$", "$120\\text{ L/min}$", "$160\\text{ L/min}$", "$320\\text{ L/min}$"],
        answerIndex: 2,
        explanation: "스프링클러 방수량 공식 $Q = K\\sqrt{10P}$에 대입합니다.\n$$Q = 80 \\times \\sqrt{10 \\times 0.4} = 80 \\times \\sqrt{4} = 80 \\times 2 = 160\\text{ L/min}$$",
      },
      {
        title: "유량 계산 (직접 계산)",
        prompt: "단면적이 **$0.01\\text{ m}^2$**인 배관에 물이 **$2\\text{ m/s}$**의 속도로 흐르고 있습니다. 이때 유량($\\text{m}^3/\\text{s}$)과 분당 리터($\\text{L/min}$)는 각각 얼마인가요?",
        answerText: "$0.02\\text{ m}^3/\\text{s}$ ($1,200\\text{ L/min}$)",
        explanation: "1) $Q = A \\cdot v = 0.01 \\times 2 = 0.02\\text{ m}^3/\\text{s}$\n2) $\\text{L/min}$으로 바꾸려면 $60,000$을 곱합니다:\n$$0.02 \\times 60,000 = 1,200\\text{ L/min}$$",
      },
    ],
  },

  /* ==================== Day 3 ==================== */
  {
    id: "hyd-03",
    day: 3,
    subjectId: "hydraulics",
    subjectName: "소방수리학",
    title: "베르누이 방정식 & 토리첼리 정리",
    summary: "유체 에너지 보존(3가지 수두)과 탱크 구멍 분출 속도",
    examTags: "기계필기 · 관리사 1차 공통",
    ready: true,
    sections: [
      {
        heading: "베르누이 방정식 = 유체의 에너지 보존 법칙",
        paragraphs: [
          "마찰이 없는 이상유체가 배관을 흐를 때, 어느 지점에서나 **압력수두 + 속도수두 + 위치수두의 합은 항상 일정**합니다.",
        ],
        formula: "$$\\frac{P_1}{\\gamma} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\gamma} + \\frac{v_2^2}{2g} + z_2 = \\text{일정 (전수두 } H\\text{)}$$",
        bullets: [
          "**압력수두** ($\\frac{P}{\\gamma}$): 압력이 가진 에너지 (단위: $\\text{m}$)",
          "**속도수두** ($\\frac{v^2}{2g}$): 움직이는 속도 에너지 (단위: $\\text{m}$)",
          "**위치수두** ($z$): 높이 에너지 (단위: $\\text{m}$)",
        ],
        analogy: "높이($z$)가 같은 배관에서 관이 좁아져 **속도($v$)가 빨라지면**, 총합이 일정해야 하므로 **압력($P$)은 반드시 낮아집니다!**",
        tip: "시험에 자주 나오는 함정: 베르누이 방정식의 3가지 수두는 모두 **길이($\\text{m}$)** 단위입니다!",
      },
      {
        heading: "토리첼리의 정리 (탱크 구멍 유속)",
        paragraphs: [
          "큰 물탱크의 수면에서 깊이 **$h$**만큼 아래에 작은 구멍을 뚫으면, 물이 뿜어져 나오는 이론 유속은 자유낙하 속도와 같습니다.",
        ],
        formula: "$$v = \\sqrt{2gh}$$",
        bullets: [
          "실제 유속은 구멍 마찰 때문에 유속계수 $C_v$를 곱합니다: $v_{\\text{실제}} = C_v \\sqrt{2gh}$",
          "예: 깊이 $h = 5\\text{ m}$ → $v = \\sqrt{2 \\times 9.8 \\times 5} = \\sqrt{98} \\approx 9.9\\text{ m/s}$",
        ],
      },
      {
        heading: "베르누이 응용 계측기 2가지",
        paragraphs: [
          "시험에서 계측기 이름과 측정 대상을 짝짓는 문제가 매우 자주 나옵니다.",
        ],
        bullets: [
          "**피토관 (Pitot Tube)**: 노즐 앞이나 배관의 **유속(또는 방수압력)** 측정 ($v = \\sqrt{2g\\Delta h}$)",
          "**벤투리미터 (Venturi Meter) / 오리피스미터**: 배관 단면을 좁혀서 압력차로 **유량** 측정",
        ],
      },
    ],
    memoTable: [
      { term: "베르누이 방정식", value: "$\\frac{P}{\\gamma} + \\frac{v^2}{2g} + z = \\text{일정}$", note: "**에너지 보존의 법칙** (단위 모두 $\\text{m}$)" },
      { term: "3가지 수두", value: "압력수두 + 속도수두 + 위치수두", note: "마찰수두($h_f$)는 실제 유체에서 손실로 추가" },
      { term: "속도와 압력 관계", value: "유속($v$) ↑ $\\Rightarrow$ 압력($P$) ↓", note: "수평 배관에서 관이 좁아지면 압력 감소" },
      { term: "토리첼리 정리", value: "$v = \\sqrt{2gh}$", note: "수면 아래 $h$ 깊이 구멍의 이론 분출속도" },
      { term: "피토관 vs 벤투리미터", value: "피토관 = **유속**, 벤투리 = **유량**", note: "소방 실무에서는 피토게이지로 방수압력 측정" },
    ],
    quizzes: [
      {
        title: "베르누이 방정식의 3가지 수두",
        prompt: "이상유체에 대한 베르누이 방정식을 구성하는 3가지 수두에 해당하지 않는 것은?",
        options: ["압력수두", "속도수두", "위치수두", "마찰손실수두"],
        answerIndex: 3,
        explanation: "이상유체(마찰 무시) 베르누이 방정식은 **압력수두($P/\\gamma$) + 속도수두($v^2/2g$) + 위치수두($z$)**로 구성됩니다. 마찰손실수두는 실제 점성유체에서 고려합니다.",
      },
      {
        title: "수평 배관의 압력 변화",
        prompt: "물이 흐르는 수평 배관에서 관경이 갑자기 좁아지는 구간을 지날 때 나타나는 현상으로 옳은 것은?",
        options: ["유속은 빨라지고 압력은 높아진다", "유속은 빨라지고 압력은 낮아진다", "유속은 느려지고 압력은 높아진다", "유속과 압력 모두 일정하다"],
        answerIndex: 1,
        explanation: "연속방정식에 의해 단면적이 좁아지면 **유속($v$)이 빨라지고**, 베르누이 방정식에 의해 속도수두가 커진 만큼 **압력($P$)은 낮아집니다.**",
      },
      {
        title: "토리첼리 정리 계산",
        prompt: "개방된 큰 수조의 수면으로부터 **$5\\text{ m}$** 아래 측면에 뚫린 작은 구멍으로 분출되는 물의 이론 유속은 약 몇 $\\text{m/s}$인가요?",
        options: ["$4.9\\text{ m/s}$", "$7.0\\text{ m/s}$", "$9.9\\text{ m/s}$", "$19.6\\text{ m/s}$"],
        answerIndex: 2,
        explanation: "토리첼리 정리 $v = \\sqrt{2gh}$에 대입합니다.\n$$v = \\sqrt{2 \\times 9.8 \\times 5} = \\sqrt{98} \\approx 9.9\\text{ m/s}$$",
      },
      {
        title: "유량·유속 측정 계측기",
        prompt: "배관의 단면을 축소시켜 발생하는 압력차를 이용해 **유량**을 측정하는 장치는 무엇인가요?",
        options: ["피토관", "벤투리미터", "부르동관 압력계", "액주계(마노미터)"],
        answerIndex: 1,
        explanation: "**벤투리미터**(및 오리피스미터)는 유량 측정 장치이고, **피토관**은 유속 측정 장치입니다.",
      },
    ],
  },

  /* ==================== Day 4 ==================== */
  {
    id: "hyd-04",
    day: 4,
    subjectId: "hydraulics",
    subjectName: "소방수리학",
    title: "레이놀즈 수 & 배관 마찰손실",
    summary: "층류·난류 판별, 달시-바이스바하 공식, 하젠-윌리엄스 공식",
    examTags: "기계필기 · 관리사 1차 · 기계실기 공통",
    ready: true,
    sections: [
      {
        heading: "레이놀즈 수 ($Re$) — 층류 vs 난류 판별",
        paragraphs: [
          "물이 차분하게 줄 맞춰 흐르면 **층류**, 소용돌이치며 섞여 흐르면 **난류**입니다. 이를 숫자 하나로 판별하는 것이 **레이놀즈 수($Re$)**입니다.",
        ],
        formula: "$$Re = \\frac{\\text{관성력}}{\\text{점성력}} = \\frac{\\rho v d}{\\mu} = \\frac{v d}{\\nu}$$",
        bullets: [
          "**층류**: $Re < 2,100$ (느리고 끈적할수록 층류)",
          "**천이영역**: $2,100 \\le Re \\le 4,000$",
          "**난류**: $Re > 4,000$ (대부분의 소방 배관은 빠른 **난류**!)",
        ],
        tip: "레이놀즈 수는 단위가 없는 **무차원 수**입니다. ($\\nu = \\mu / \\rho$: 동점성계수)",
      },
      {
        heading: "달시–바이스바하(Darcy–Weisbach) 마찰손실 공식",
        paragraphs: [
          "물이 배관 벽에 부딪혀 잃어버리는 압력(마찰손실수두 $h_f$)을 구하는 가장 기본 공식입니다.",
        ],
        formula: "$$h_f = f \\cdot \\frac{L}{d} \\cdot \\frac{v^2}{2g}$$",
        bullets: [
          "$f$: 마찰손실계수, $L$: 배관 길이($\\text{m}$), $d$: 관 내경($\\text{m}$), $v$: 유속($\\text{m/s}$)",
          "**관 길이가 길수록($L \\uparrow$), 유속이 빠를수록($v^2 \\uparrow$), 관이 좁을수록($d \\downarrow$)** 손실이 커집니다!",
          "**초빈출 암기!** 원관 **층류**일 때 마찰손실계수: **$f = \\frac{64}{Re}$**",
        ],
      },
      {
        heading: "하젠–윌리엄스(Hazen–Williams) 공식",
        paragraphs: [
          "실제 소방 설계(화재안전기준)에서 마찰손실을 구할 때 가장 많이 쓰는 경험식입니다. 여기서는 **조도계수($C$)**의 의미만 정확히 잡으면 됩니다.",
        ],
        bullets: [
          "**$C$ (유속계수/조도계수)**: 배관 안쪽이 **매끈할수록 $C$ 값이 크고, 마찰손실은 작아집니다!**",
          "대표 $C$ 값: 일반 강관($100\\sim120$), 스테인리스·동관·CPVC($140\\sim150$)",
          "손실은 $Q^{1.85}$에 비례, $C^{1.85}$와 $D^{4.87}$에 반비례 → **관경을 조금만 키워도 마찰손실이 확 줄어듭니다!**",
        ],
      },
    ],
    memoTable: [
      { term: "레이놀즈 수 ($Re$)", value: "$Re = \\frac{\\rho v d}{\\mu} = \\frac{v d}{\\nu}$", note: "관성력 / 점성력 (무차원)" },
      { term: "층류 · 난류 기준", value: "층류 $< 2100$, 난류 $> 4000$", note: "$2100$을 임계 레이놀즈 수라고 함" },
      { term: "달시–바이스바하 공식", value: "$h_f = f \\frac{L}{d} \\frac{v^2}{2g}$", note: "$L$에 비례, $v^2$에 비례, $d$에 반비례" },
      { term: "층류 마찰손실계수", value: "$f = \\frac{64}{Re}$", note: "기계필기·관리사 1차 최다 빈출 공식!" },
      { term: "하젠–윌리엄스 $C$ 값", value: "매끈할수록 $C$ ↑ $\\Rightarrow$ 손실 ↓", note: "강관 $100\\sim120$, 동관·스테인리스 $140\\sim150$" },
    ],
    quizzes: [
      {
        title: "층류 마찰손실계수 계산",
        prompt: "원형 배관 내 유체의 레이놀즈 수 $Re = 1,600$일 때, 흐름의 상태와 관마찰계수 $f$는 얼마인가요?",
        options: ["층류, $0.02$", "층류, $0.04$", "난류, $0.04$", "난류, $0.08$"],
        answerIndex: 1,
        explanation: "1) $Re = 1,600 < 2,100$이므로 **층류**입니다.\n2) 층류 마찰계수 공식 $f = \\frac{64}{Re}$에 대입합니다:\n$$f = \\frac{64}{1600} = 0.04$$",
      },
      {
        title: "달시 공식 비례 관계",
        prompt: "달시–바이스바하 공식($h_f = f \\frac{L}{d} \\frac{v^2}{2g}$)에서 다른 조건은 같고 **배관 길이($L$)가 2배**, **유속($v$)이 2배**가 되면 마찰손실수두($h_f$)는 몇 배가 되나요?",
        options: ["$2$배", "$4$배", "$6$배", "$8$배"],
        answerIndex: 3,
        explanation: "마찰손실수두 $h_f$는 길이 $L$의 $1$제곱, 유속 $v$의 **$2$제곱**에 비례합니다.\n$$2 \\times 2^2 = 2 \\times 4 = 8\\text{배}$$",
      },
      {
        title: "하젠–윌리엄스 조도계수($C$)",
        prompt: "하젠–윌리엄스 공식의 조도계수($C$)에 대한 설명으로 옳은 것은?",
        options: [
          "배관 내면이 거칠수록 $C$ 값이 커진다",
          "배관 내면이 매끈할수록 $C$ 값이 커지고 마찰손실은 작아진다",
          "$C$ 값이 클수록 마찰손실이 커진다",
          "배관 재질과 관계없이 항상 $100$이다",
        ],
        answerIndex: 1,
        explanation: "조도계수 $C$는 배관이 매끈할수록 커지며(예: 동관·스테인리스 $140\\sim150$), 공식에서 분모($C^{1.85}$)에 들어가므로 **$C$가 클수록 마찰손실이 작아집니다.**",
      },
      {
        title: "레이놀즈 수의 물리적 의미",
        prompt: "레이놀즈 수($Re$)는 어떤 두 힘의 비(분자 / 분모)를 나타내나요?",
        answerText: "관성력 / 점성력",
        explanation: "$Re = \\frac{\\text{관성력}}{\\text{점성력}} = \\frac{\\rho v d}{\\mu}$ 입니다. 관성력(속도)이 커지면 난류, 점성력(끈적임)이 커지면 층류가 됩니다.",
      },
    ],
  },

  /* ==================== Day 5 ==================== */
  {
    id: "hyd-05",
    day: 5,
    subjectId: "hydraulics",
    subjectName: "소방수리학",
    title: "펌프 전양정·동력 & 공동현상·수격작용",
    summary: "소방펌프 출력 계산, 상사법칙(1·2·3), 캐비테이션과 워터해머",
    examTags: "기계필기 · 관리사 1차 · 기계실기 핵심",
    ready: true,
    sections: [
      {
        heading: "펌프 전동기 출력(동력) 공식",
        paragraphs: [
          "펌프가 물 $Q$를 높이 $H$만큼 밀어 올리는 데 필요한 전기 모터 용량($\\text{kW}$)입니다. **실기·관리사 최고 빈출 공식**입니다.",
        ],
        formula: "$$P = \\frac{0.163 \\cdot Q \\cdot H \\cdot K}{\\eta} \\; [\\text{kW}]$$",
        bullets: [
          "$Q$: 토출량 (**$\\text{m}^3/\\text{min}$** — $\\text{L/min}$이면 $1000$으로 나누기!)",
          "$H$: 전양정 ($\\text{m}$) = 실양정 + 마찰손실 + 노즐 방수압력 환산수두",
          "$K$: 전달계수 (보통 **$1.1$**), $\\eta$: 펌프 효율 (예: $70\\% \\to 0.7$)",
          "참고: $0.163$은 $\\frac{9.8}{60} = 0.1633\\dots$에서 나온 숫자입니다!",
        ],
      },
      {
        heading: "펌프 상사법칙 (1·2·3 법칙)",
        paragraphs: [
          "같은 펌프에서 **회전수($N$)**만 바꿀 때 유량·양정·동력이 어떻게 변하는지 외우는 초간단 법칙입니다.",
        ],
        formula: "$$Q \\propto N^1, \\qquad H \\propto N^2, \\qquad P \\propto N^3$$",
        tip: "**유·양·동 = 1·2·3 제곱!** 회전수를 $2$배로 올리면 유량은 $2$배, 양정은 $4$배, 동력은 $8$배가 됩니다.",
      },
      {
        heading: "펌프 2대 고장 현상: 공동현상 vs 수격작용",
        paragraphs: [
          "매 시험 단골로 나오는 2가지 이상 현상과 방지 대책입니다.",
        ],
        bullets: [
          "**공동현상 (Cavitation)**: 펌프 **흡입측** 압력이 물의 증기압보다 낮아져 기포가 생겼다 터지면서 소음·진동·날개 파손 발생 → **방지법**: 펌프를 수면보다 **낮게 설치**, 흡입관을 **굵고 짧게**, 회전수 낮춤, 양흡입 펌프 사용 ($NPSH_a > NPSH_r$ 유지).",
          "**수격작용 (Water Hammer)**: 밸브를 **갑자기 닫을 때** 물이 급정거하며 배관 압력이 폭등해 쾅! 터지는 현상 → **방지법**: 밸브 서서히 닫기, **수격방지기·서지탱크·조압수조·플라이휠** 설치, 유속 낮추기.",
        ],
      },
    ],
    memoTable: [
      { term: "펌프 전동기 출력", value: "$P = \\frac{0.163 \\cdot Q \\cdot H \\cdot K}{\\eta}$", note: "$Q(\\text{m}^3/\\text{min}),\\; H(\\text{m}),\\; K=1.1$" },
      { term: "펌프 상사법칙", value: "$Q \\propto N,\\; H \\propto N^2,\\; P \\propto N^3$", note: "유·양·동 = **1·2·3제곱**!" },
      { term: "공동현상 (캐비테이션)", value: "흡입압력 < 증기압 → 기포 발생·파괴", note: "방지: 펌프 **낮게**, 흡입관 **굵고 짧게**, $NPSH_a$ 크게" },
      { term: "수격작용 (워터해머)", value: "밸브 급폐쇄 → 배관 압력 급상승", note: "방지: 밸브 서서히, **서지탱크·수격방지기·플라이휠**" },
      { term: "서징 (Surging)", value: "유량·압력이 주기적으로 진동", note: "산형(우상향) 양정곡선에서 발생 → 바이패스/관경 축소" },
    ],
    quizzes: [
      {
        title: "펌프 상사법칙 (1·2·3 법칙)",
        prompt: "원심펌프의 회전수($N$)를 **$2$배**로 증가시키면 유량($Q$), 양정($H$), 축동력($P$)은 각각 몇 배가 되나요?",
        options: ["2배, 2배, 2배", "2배, 4배, 6배", "2배, 4배, 8배", "4배, 8배, 16배"],
        answerIndex: 2,
        explanation: "상사법칙에 의해 유량은 $N^1$($2$배), 양정은 $N^2$($4$배), 동력은 $N^3$($8$배)에 비례합니다.",
      },
      {
        title: "공동현상(캐비테이션) 방지 대책",
        prompt: "펌프의 공동현상(Cavitation) 방지 대책으로 **옳지 않은 것**은?",
        options: [
          "펌프의 설치 높이를 낮춘다",
          "흡입 배관의 관경을 크게 하고 길이를 짧게 한다",
          "펌프의 회전수를 최대한 높인다",
          "유효흡입수두($NPSH_a$)를 필요흡입수두($NPSH_r$)보다 크게 한다",
        ],
        answerIndex: 2,
        explanation: "회전수를 높이면 흡입측 압력이 더 떨어져 공동현상이 심해집니다. 회전수는 **낮추고**, 펌프 위치도 **낮춰야** 합니다.",
      },
      {
        title: "수격작용(Water Hammer) 방지 장치",
        prompt: "배관의 밸브를 급격히 닫을 때 발생하는 수격작용을 방지하기 위한 대책과 거리가 먼 것은?",
        options: ["서지탱크(조압수조) 설치", "수격방지기 설치", "밸브를 가능한 빨리 닫는다", "관내 유속을 낮게 유지한다"],
        answerIndex: 2,
        explanation: "수격작용의 직접 원인이 **밸브의 급폐쇄**이므로, 밸브는 반드시 **서서히** 닫아야 합니다.",
      },
      {
        title: "펌프 전동기 출력 계산 (직접 계산)",
        prompt: "토출량 $Q = 1\\text{ m}^3/\\text{min}$, 전양정 $H = 50\\text{ m}$, 효율 $\\eta = 0.7$, 전달계수 $K = 1.1$일 때 전동기 출력($\\text{kW}$)은 약 얼마인가요? (소수 첫째 자리까지)",
        answerText: "약 $12.8\\text{ kW}$",
        explanation: "전동기 출력 공식에 대입합니다:\n$$P = \\frac{0.163 \\times 1 \\times 50 \\times 1.1}{0.7} = \\frac{8.965}{0.7} \\approx 12.81\\text{ kW}$$",
      },
    ],
  },

  /* ==================== Day 6 ==================== */
  {
    id: "hyd-06",
    day: 6,
    subjectId: "hydraulics",
    subjectName: "소방수리학",
    title: "열역학 & 열전달 기초 (수리학 마무리)",
    summary: "절대온도, 현열·잠열, 이상기체 상태방정식, 전도·대류·복사",
    examTags: "기계필기 · 관리사 1차(수리학/안전관리론) 공통",
    ready: true,
    sections: [
      {
        heading: "절대온도와 현열·잠열",
        paragraphs: [
          "열역학 공식에 들어가는 온도 $T$는 섭씨($^\\circ\\text{C}$)가 아니라 반드시 **절대온도($\\text{K}$)**를 씁니다.",
        ],
        formula: "$$T(\\text{K}) = t(^\\circ\\text{C}) + 273$$",
        bullets: [
          "**현열** (온도만 변할 때): **$Q = m c \\Delta T$** (물의 비열 $c = 1\\text{ kcal/(kg}\\cdot^\\circ\\text{C)} = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$)",
          "**잠열** (상태가 변할 때 — 얼음↔물↔수증기): **$Q = m L$**",
          "물의 **기화잠열 = $539\\text{ kcal/kg}$ ($2,257\\text{ kJ/kg}$)** → 물이 소화약제로 최고인 이유! (증발하면서 엄청난 열을 뺏어감)",
        ],
      },
      {
        heading: "이상기체 상태방정식 ($PV = nRT$)",
        paragraphs: [
          "가스계 소화약제(이산화탄소, 할론 등)와 폭발·연소 계산의 핵심 공식입니다.",
        ],
        formula: "$$P V = n R T = \\frac{W}{M} R T$$",
        bullets: [
          "**보일의 법칙** (온도 일정): 압력과 부피는 반비례 ($P_1 V_1 = P_2 V_2$)",
          "**샤를의 법칙** (압력 일정): 부피와 **절대온도**는 비례 ($\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$)",
        ],
      },
      {
        heading: "열전달 3가지 방식 (전도 · 대류 · 복사)",
        paragraphs: [
          "화재가 옆 방이나 옆 건물로 번지는 3가지 길입니다. 각각의 **법칙 이름**과 **특징**을 꼭 짝지어 외우세요!",
        ],
        bullets: [
          "**전도 (고체 접촉)**: **푸리에(Fourier) 법칙** — $q = -k A \\frac{dT}{dx}$",
          "**대류 (공기·물 흐름)**: **뉴턴(Newton)의 냉각법칙** — $q = h A \\Delta T$",
          "**복사 (전자기파, 진공 가능)**: **슈테판–볼츠만(Stefan–Boltzmann) 법칙** — **$E = \\varepsilon \\sigma T^4$**",
        ],
        tip: "화재 시 가장 먼 거리까지 열을 전달하는 **복사열**은 절대온도($T$)의 **4제곱($T^4$)**에 비례합니다! (온도가 $2$배면 복사열은 **$16$배**!)",
      },
    ],
    memoTable: [
      { term: "절대온도 변환", value: "$T(\\text{K}) = t(^\\circ\\text{C}) + 273$", note: "$27^\\circ\\text{C} = 300\\text{ K}$" },
      { term: "현열 공식", value: "$Q = m c \\Delta T$", note: "물 비열 $c = 1\\text{ kcal/(kg}\\cdot^\\circ\\text{C)}$" },
      { term: "물의 기화잠열", value: "$539\\text{ kcal/kg} \\; (2,257\\text{ kJ/kg})$", note: "융해잠열은 $80\\text{ kcal/kg}$" },
      { term: "이상기체 상태방정식", value: "$PV = nRT$", note: "보일($PV=\\text{일정}$), 샤를($V/T=\\text{일정}$)" },
      { term: "전도 · 대류 · 복사", value: "전도=푸리에 / 대류=뉴턴 / 복사=슈테판-볼츠만", note: "복사열은 절대온도의 **4제곱($T^4$)** 비례" },
    ],
    quizzes: [
      {
        title: "절대온도 변환",
        prompt: "실내 온도 **$27^\\circ\\text{C}$**를 절대온도($\\text{K}$)로 바르게 환산한 값은?",
        options: ["$246\\text{ K}$", "$273\\text{ K}$", "$300\\text{ K}$", "$327\\text{ K}$"],
        answerIndex: 2,
        explanation: "절대온도는 섭씨온도에 $273$을 더합니다.\n$$T = 27 + 273 = 300\\text{ K}$$",
      },
      {
        title: "복사열과 절대온도의 관계",
        prompt: "슈테판–볼츠만 법칙에 따라 물체의 절대온도가 **$2$배**가 되면 방출되는 복사 에너지는 몇 배가 되나요?",
        options: ["$2$배", "$4$배", "$8$배", "$16$배"],
        answerIndex: 3,
        explanation: "복사 에너지는 절대온도의 **4제곱($T^4$)**에 비례합니다.\n$$2^4 = 16\\text{배}$$",
      },
      {
        title: "열전달 방식과 법칙 짝짓기",
        prompt: "열전달 방식과 관련 법칙의 연결이 **옳지 않은 것**은?",
        options: [
          "전도 — 푸리에(Fourier)의 법칙",
          "대류 — 뉴턴(Newton)의 냉각법칙",
          "복사 — 슈테판–볼츠만(Stefan–Boltzmann) 법칙",
          "복사 — 달시(Darcy)의 법칙",
        ],
        answerIndex: 3,
        explanation: "달시(Darcy) 공식은 배관 마찰손실 공식입니다. 복사는 **슈테판–볼츠만 법칙**입니다.",
      },
      {
        title: "현열량 계산 (직접 계산)",
        prompt: "$20^\\circ\\text{C}$의 물 **$10\\text{ kg}$**을 끓는점($100^\\circ\\text{C}$)까지 올리는 데 필요한 현열량은 몇 $\\text{kcal}$인가요? (물의 비열 $c = 1\\text{ kcal/(kg}\\cdot^\\circ\\text{C)}$)",
        answerText: "$800\\text{ kcal}$",
        explanation: "현열 공식 $Q = m c \\Delta T$에 대입합니다.\n$$Q = 10 \\times 1 \\times (100 - 20) = 800\\text{ kcal}$$",
      },
    ],
  },
];
