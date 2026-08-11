const coreSchools = [
  {
    id: "usc",
    name: "University of Southern California",
    shortName: "USC",
    aliases: ["usc", "서던캘리포니아대학교", "서던 캘리포니아 대학교", "남가주대학교", "남가주 대학교"],
    location: "Los Angeles, California · United States",
    country: "미국",
    monogram: "SC",
    eligibility: "외부 편입 가능 · 30학점 권장",
    eligibilityTone: "open",
    transferNote: "대학 성적 중심 심사를 원한다면 편입 가능한 학점 30학점 이상과 작문·수학 과목 준비가 권장돼요.",
    summary: "글로벌 비즈니스 환경과 가까운 로스앤젤레스에서 이론과 실무를 함께 경험할 수 있는 대학입니다.",
    advantages: [
      { icon: "N", title: "강한 글로벌 네트워크", description: "다양한 산업으로 이어지는 동문 네트워크와 활발한 커뮤니티를 통해 진로 탐색의 폭을 넓힐 수 있어요." },
      { icon: "L", title: "도시 자체가 되는 배움터", description: "미디어, 테크, 금융이 모인 LA의 산업 환경을 바탕으로 교실 밖 프로젝트와 현장 경험을 쌓기 좋아요." }
    ],
    courses: ["대학 작문", "대학 수준 수학", "미시경제학", "거시경제학"],
    story: "지원 직전에 과목을 맞추려 하지 않고, 1년 전부터 선수과목 표를 만들어 학기마다 확인했어요. 에세이에는 왜 LA의 산업 환경이 제 목표와 연결되는지를 구체적으로 담았습니다.",
    storyLabel: "경영학 편입 준비 선배",
    officialUrl: "https://www.marshall.usc.edu/programs/undergraduate-programs/undergraduate-admissions"
  },
  {
    id: "michigan",
    name: "University of Michigan",
    shortName: "Michigan",
    aliases: ["university of michigan ann arbor", "umich", "미시간대학교", "미시간 대학교", "미시간대", "ross"],
    location: "Ann Arbor, Michigan · United States",
    country: "미국",
    monogram: "M",
    eligibility: "미국 대학 재학생만 지원 가능",
    eligibilityTone: "limited",
    transferNote: "Ross 외부 편입은 미국 고등교육기관 재학생 중 학사학위가 없고 2학년을 넘기지 않은 지원자를 대상으로 해요.",
    summary: "탄탄한 학문적 기반과 협업 중심의 캠퍼스 문화로 유명한 미국의 대표적인 공립 연구중심 대학입니다.",
    advantages: [
      { icon: "A", title: "분석과 실행의 균형", description: "경영 문제를 데이터로 분석하고 팀 프로젝트로 해결하는 경험을 통해 단단한 실무 감각을 기를 수 있어요." },
      { icon: "C", title: "협업이 자연스러운 문화", description: "전공과 배경이 다른 학생들이 함께 일하는 환경에서 커뮤니케이션과 리더십 역량을 확장할 수 있어요." }
    ],
    courses: ["미적분", "미시경제학", "1학년 작문"],
    story: "성적만 강조하기보다 팀 안에서 어떤 역할을 맡았고 갈등을 어떻게 해결했는지를 에세이에 담았어요. 지원 자격이 미국 대학 재학생으로 제한되는지도 가장 먼저 확인했습니다.",
    storyLabel: "비즈니스 편입 준비 선배",
    officialUrl: "https://michiganross.umich.edu/undergraduate/bba/admissions/transfer-applicants"
  },
  {
    id: "nyu",
    name: "New York University",
    shortName: "NYU",
    aliases: ["nyu", "뉴욕대학교", "뉴욕 대학교", "뉴욕대", "stern"],
    location: "New York City, New York · United States",
    country: "미국",
    monogram: "NY",
    eligibility: "가을학기만 · 매우 제한적",
    eligibilityTone: "limited",
    transferNote: "Stern은 가을학기에만 편입생을 선발하며, 대학과 고교 성취 기록 모두 매우 경쟁적으로 심사해요.",
    summary: "뉴욕의 금융·테크·문화 산업을 가까이에서 접하며 국제적인 비즈니스 감각을 키울 수 있는 대학입니다.",
    advantages: [
      { icon: "N", title: "글로벌 비즈니스의 중심", description: "세계적인 기업과 기관이 모인 뉴욕에서 다양한 업계의 흐름을 직접 접하고 진로를 탐색할 수 있어요." },
      { icon: "G", title: "국제적인 학습 환경", description: "다양한 국가에서 온 학생들과 협업하며 시장을 여러 관점에서 바라보는 감각을 기를 수 있어요." }
    ],
    courses: ["미적분", "대학 작문", "미시경제학", "통계학"],
    story: "뉴욕이라는 도시를 좋아한다는 말에 그치지 않고, 관심 산업과 참여하고 싶은 활동을 연결했어요. 전공별 추가 과목은 지원 연도 안내에서 다시 확인했습니다.",
    storyLabel: "경영학 편입 준비 선배",
    officialUrl: "https://www.stern.nyu.edu/programs-admissions/undergraduate/why-stern/admissions/transfer-applicants"
  },
  {
    id: "toronto",
    name: "University of Toronto",
    shortName: "Toronto",
    aliases: ["uoft", "u of t", "토론토대학교", "토론토 대학교", "토론토대", "rotman"],
    location: "Toronto, Ontario · Canada",
    country: "캐나다",
    monogram: "T",
    eligibility: "원칙적으로 제한 · 예외 심사",
    eligibilityTone: "limited",
    transferNote: "Rotman Commerce는 이전 대학 경험이 있는 지원자를 일반적으로 받지 않으며, 특별 고려 요청과 매우 제한된 정원이 적용돼요.",
    summary: "다문화 도시 토론토의 풍부한 기회와 폭넓은 학문 분야를 바탕으로 비즈니스 시야를 넓힐 수 있는 대학입니다.",
    advantages: [
      { icon: "D", title: "폭넓은 학문적 선택", description: "경제, 데이터, 사회과학 등 인접 분야를 함께 탐색하며 자신만의 비즈니스 관점을 설계할 수 있어요." },
      { icon: "T", title: "다문화 경제도시의 기회", description: "캐나다 최대 도시의 다양한 기업과 커뮤니티를 통해 국제적인 시장 감각과 경험을 쌓기 좋아요." }
    ],
    courses: ["미적분", "경제학", "통계학", "경영학 기초"],
    story: "학교 이름만 보고 지원하기보다 외부 편입을 실제로 받는 프로그램인지 가장 먼저 확인했어요. Rotman은 예외 심사라는 점을 알고 대안 전공도 함께 준비했습니다.",
    storyLabel: "커머스 편입 준비 선배",
    officialUrl: "https://rotmancommerce.utoronto.ca/future-students/external-transfer-applicants/"
  },
  {
    id: "bu",
    name: "Boston University",
    shortName: "Boston U",
    aliases: ["bu", "boston u", "보스턴대학교", "보스턴 대학교", "보스턴대", "questrom"],
    location: "Boston, Massachusetts · United States",
    country: "미국",
    monogram: "BU",
    eligibility: "가을학기만 · 평균 3.5 기준",
    eligibilityTone: "open",
    transferNote: "Questrom 외부 편입은 가을학기만 가능하며 대학 수준 미적분과 평균 3.5 기준을 안내하고 있어요.",
    summary: "교육·테크·금융이 모인 보스턴에서 체계적인 비즈니스 커리큘럼과 도시의 산업 자원을 함께 활용할 수 있어요.",
    advantages: [
      { icon: "B", title: "보스턴의 산업 생태계", description: "교육, 헬스케어, 금융과 테크 기업이 밀집한 도시에서 다양한 비즈니스 진로를 가까이 탐색할 수 있어요." },
      { icon: "Q", title: "체계적인 통합 커리큘럼", description: "회계부터 전략까지 연결되는 순차적 커리큘럼으로 경영의 기반을 균형 있게 다질 수 있어요." }
    ],
    courses: ["대학 수준 미적분", "미시경제학", "거시경제학", "대학 작문"],
    story: "Questrom은 최소 재학 학기가 길 수 있어 졸업까지 걸리는 시간을 먼저 계산했어요. 미적분 이수 여부와 가을학기 지원만 가능하다는 점도 일정표에 표시했습니다.",
    storyLabel: "Questrom 편입 준비 선배",
    officialUrl: "https://www.bu.edu/questrom/undergraduate-program/bsba/transfer/"
  },
  {
    id: "uiuc",
    name: "University of Illinois Urbana-Champaign",
    shortName: "UIUC",
    aliases: ["university of illinois", "illinois", "uiuc", "일리노이대학교", "일리노이 대학교", "일리노이대", "gies"],
    location: "Champaign, Illinois · United States",
    country: "미국",
    monogram: "I",
    eligibility: "가을학기만 · 전공별 요건",
    eligibilityTone: "open",
    transferNote: "Gies는 외부 대학 편입 경로가 있으며, 지원 전공별 요구 과목과 성적 기준을 편입 핸드북에서 확인해야 해요.",
    summary: "데이터와 기술을 경영에 연결하는 전공 선택지가 풍부하고, 큰 캠퍼스의 폭넓은 자원을 활용할 수 있는 대학입니다.",
    advantages: [
      { icon: "D", title: "비즈니스와 데이터의 연결", description: "회계, 금융, 정보시스템과 데이터 사이언스를 결합한 선택지로 분석 역량을 확장할 수 있어요." },
      { icon: "R", title: "큰 연구대학의 자원", description: "공학과 컴퓨터과학 등 강한 인접 분야와 다양한 학생 조직을 통해 학제 간 경험을 만들기 좋아요." }
    ],
    courses: ["대학 작문", "미시경제학", "거시경제학", "미적분"],
    story: "Gies는 전공마다 요구 과목이 조금씩 달라 목표 전공 페이지를 따로 저장했어요. 각 과목이 정확한 등가 과목으로 인정되는지도 강의계획서로 확인했습니다.",
    storyLabel: "Gies 편입 준비 선배",
    officialUrl: "https://transferhandbook.illinois.edu/bus/information-systems/"
  },
  {
    id: "ubc",
    name: "University of British Columbia",
    shortName: "UBC",
    aliases: ["ubc", "british columbia", "브리티시컬럼비아대학교", "브리티시 컬럼비아 대학교", "브리티시컬럼비아대", "sauder"],
    location: "Vancouver, British Columbia · Canada",
    country: "캐나다",
    monogram: "BC",
    eligibility: "2학년 편입 · 24학점 이상",
    eligibilityTone: "open",
    transferNote: "Sauder 2학년 편입은 최소 24개의 인정 가능 학점과 미시·거시경제학, 미적분 이수를 요구해요.",
    summary: "아시아·북미를 잇는 밴쿠버의 국제적인 환경에서 지속가능성과 글로벌 비즈니스를 함께 탐색할 수 있어요.",
    advantages: [
      { icon: "P", title: "태평양권 글로벌 관점", description: "다문화 도시 밴쿠버에서 북미와 아시아 시장을 함께 바라보는 국제적 감각을 기르기 좋아요." },
      { icon: "S", title: "지속가능한 비즈니스", description: "사회적 가치와 환경을 비즈니스 의사결정에 연결하는 학습과 활동 기회가 풍부해요." }
    ],
    courses: ["미시경제학", "거시경제학", "미적분", "영어 능력 기준"],
    story: "총 학점만 맞추는 것이 아니라 최근 30학점 평균과 핵심 과목 평균이 따로 계산된다는 점을 확인했어요. 경제학 두 과목과 미적분을 4월 전에 마치는 계획을 세웠습니다.",
    storyLabel: "Sauder 편입 준비 선배",
    officialUrl: "https://org-www.sauder.ubc.ca/programs/bachelors-degrees/bachelor-commerce/admissions-finance/transfer-year-2"
  },
  {
    id: "mcgill",
    name: "McGill University",
    shortName: "McGill",
    aliases: ["mcgill", "맥길대학교", "맥길 대학교", "맥길대", "desautels"],
    location: "Montréal, Québec · Canada",
    country: "캐나다",
    monogram: "MC",
    eligibility: "외부 편입 · 개별 학점평가",
    eligibilityTone: "open",
    transferNote: "Desautels 외부 대학 편입생은 이전 과목 강의계획서를 제출해 학점과 수학 과목 면제를 개별 평가받아요.",
    summary: "영어와 프랑스어 문화가 공존하는 몬트리올에서 유연한 BCom 구조와 국제적인 캠퍼스를 경험할 수 있어요.",
    advantages: [
      { icon: "F", title: "유연한 BCom 설계", description: "공통 경영 기반 위에서 전공과 집중 분야를 조합해 관심 진로에 맞는 학업 경로를 만들 수 있어요." },
      { icon: "M", title: "다언어·다문화 도시", description: "몬트리올의 국제적인 환경에서 다양한 문화권의 학생들과 교류하며 시야를 넓힐 수 있어요." }
    ],
    courses: ["미적분", "선형대수", "경제학", "경영 통계"],
    story: "과목명만 비슷하다고 면제되는 것이 아니라 상세 강의계획서가 중요했어요. 입학 후 최소 이수 학점도 확인해 전체 졸업 계획을 다시 계산했습니다.",
    storyLabel: "Desautels 편입 준비 선배",
    officialUrl: "https://www.mcgill.ca/desautels/programs/bcom/prospective-students"
  },
  {
    id: "sydney",
    name: "University of Sydney",
    shortName: "Sydney",
    aliases: ["sydney university", "usyd", "시드니대학교", "시드니 대학교", "시드니대"],
    location: "Sydney, New South Wales · Australia",
    country: "호주",
    monogram: "S",
    eligibility: "이전 학업 학점 인정 심사",
    eligibilityTone: "open",
    transferNote: "이전 대학 성적으로 입학을 신청하고, 합격 후 과목 내용과 학습 성과를 바탕으로 학점 인정을 별도 심사받는 구조예요.",
    summary: "아시아·태평양 비즈니스 허브인 시드니에서 폭넓은 전공 조합과 국제적인 학습 환경을 경험할 수 있어요.",
    advantages: [
      { icon: "A", title: "아시아·태평양 비즈니스", description: "호주 최대 경제도시에서 금융, 컨설팅, 테크 등 다양한 산업을 가까이 접할 수 있어요." },
      { icon: "C", title: "폭넓은 전공 조합", description: "Commerce 안의 여러 전공과 다른 학문 영역을 연결해 관심사에 맞는 학업 경로를 설계하기 좋아요." }
    ],
    courses: ["미시경제학", "거시경제학", "비즈니스 통계", "회계학 기초"],
    story: "입학 가능 여부와 학점 인정은 별개라 두 절차를 나눠 준비했어요. 과목별 주차 계획과 평가 방식을 영문으로 정리해 학점 심사 자료에 함께 제출했습니다.",
    storyLabel: "Commerce 편입 준비 선배",
    officialUrl: "https://www.sydney.edu.au/students/credit-for-previous-study.html"
  },
  {
    id: "melbourne",
    name: "University of Melbourne",
    shortName: "Melbourne",
    aliases: ["unimelb", "melbourne university", "멜버른대학교", "멜버른 대학교", "멜버른대"],
    location: "Melbourne, Victoria · Australia",
    country: "호주",
    monogram: "M",
    eligibility: "선행학습 인정 · 개별 심사",
    eligibilityTone: "open",
    transferNote: "이전 학업은 Advanced Standing으로 개별 심사되며, 인정 학점은 기관·과정·선택 전공에 따라 달라져요.",
    summary: "경제·금융·경영을 탄탄하게 다지면서 선택 전공과 대학원 과정까지 유연하게 연결할 수 있는 대학입니다.",
    advantages: [
      { icon: "F", title: "탄탄한 학문 기반", description: "경제학과 정량 분석을 중심으로 경영 문제를 구조적으로 바라보는 기초를 다질 수 있어요." },
      { icon: "P", title: "유연한 진로 확장", description: "학부 전공과 전문 대학원 과정을 연결하는 멜버른 모델로 장기적인 진로를 설계하기 좋아요." }
    ],
    courses: ["미시경제학", "거시경제학", "정량분석", "회계학 기초"],
    story: "전공에 따라 인정받기 어려운 과목이 있어 먼저 전공 구조를 살펴봤어요. 과목 설명, 학습 성과, 수업 시간까지 모아 선행학습 인정 신청을 준비했습니다.",
    storyLabel: "Commerce 편입 준비 선배",
    officialUrl: "https://study.unimelb.edu.au/how-to-apply/advanced-standing"
  }
];

const schools = [...coreSchools, ...(window.SCHOOL_CATALOG || [])];

const screens = {
  search: document.querySelector("#search-screen"),
  loading: document.querySelector("#loading-screen"),
  result: document.querySelector("#result-screen"),
  compare: document.querySelector("#compare-screen")
};

const form = document.querySelector("#school-form");
const input = document.querySelector("#school-input");
const inputGroup = document.querySelector("#school-input-group");
const inputError = document.querySelector("#input-error");
const searchStatus = document.querySelector("#search-status");
const suggestionList = document.querySelector("#suggestion-list");
const quickButtons = document.querySelector("#quick-buttons");
const loadingSchoolName = document.querySelector("#loading-school-name");
const loadingFullName = document.querySelector("#loading-full-name");
const loadingLocation = document.querySelector("#loading-location");
const loadingMessage = document.querySelector("#loading-message");
const loadingProgress = document.querySelector("#loading-progress");
const loadingSteps = [...document.querySelectorAll("[data-loading-step]")];
const progressBar = document.querySelector("#progress-bar");
const resultCompareButton = document.querySelector("#result-compare-button");
const compareTray = document.querySelector("#compare-tray");
const traySchools = document.querySelector("#tray-schools");
const compareCount = document.querySelector("#compare-count");
const openCompareButton = document.querySelector("#open-compare-button");
const comparisonGrid = document.querySelector("#comparison-grid");
const courseEntryForm = document.querySelector("#course-entry-form");
const courseNameInput = document.querySelector("#course-name");
const courseInstitutionInput = document.querySelector("#course-institution");
const courseCreditsInput = document.querySelector("#course-credits");
const courseGradeInput = document.querySelector("#course-grade");
const courseDetailsInput = document.querySelector("#course-details");
const courseFormError = document.querySelector("#course-form-error");
const enteredCourseCount = document.querySelector("#entered-course-count");
const enteredCourseList = document.querySelector("#entered-course-list");
const clearCoursesButton = document.querySelector("#clear-courses-button");
const courseMatchButton = document.querySelector("#course-match-button");
const courseMatchResults = document.querySelector("#course-match-results");
const syllabusFileInput = document.querySelector("#syllabus-file");
const syllabusDropzone = document.querySelector("#syllabus-dropzone");
const syllabusStatus = document.querySelector("#syllabus-status");
const syllabusReview = document.querySelector("#syllabus-review");
const syllabusFileName = document.querySelector("#syllabus-file-name");
const syllabusPageCount = document.querySelector("#syllabus-page-count");
const syllabusRemoveButton = document.querySelector("#syllabus-remove-button");
const syllabusCourseName = document.querySelector("#syllabus-course-name");
const syllabusCredits = document.querySelector("#syllabus-credits");
const syllabusText = document.querySelector("#syllabus-text");
const syllabusAnalyzeButton = document.querySelector("#syllabus-analyze-button");
const syllabusResults = document.querySelector("#syllabus-results");

let activeLoadingTimers = [];
let selectedSchoolIds = [];
let currentSchool = null;
let previousScreen = "search";
let activeScreen = "search";
let activeSuggestionIndex = -1;
let analysisRunId = 0;
let userCourses = [];
let nextUserCourseId = 1;
let activeSyllabus = null;
let syllabusReadId = 0;
let syllabusWasAnalyzed = false;

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9가-힣]/g, "");
}

const courseSubjectRules = [
  { id: "calculus", specific: true, keywords: ["미적분", "calculus", "미분", "적분"] },
  { id: "linear-algebra", specific: true, keywords: ["선형대수", "linearalgebra"] },
  { id: "statistics", specific: true, keywords: ["통계", "statistics", "회귀", "가설검정", "확률분포"] },
  { id: "microeconomics", specific: true, keywords: ["미시경제", "microeconomics", "수요공급", "소비자이론"] },
  { id: "macroeconomics", specific: true, keywords: ["거시경제", "macroeconomics", "국민소득", "통화정책"] },
  { id: "writing", specific: true, keywords: ["작문", "글쓰기", "writing", "composition"] },
  { id: "accounting", specific: true, keywords: ["회계", "accounting"] },
  { id: "economics", specific: false, keywords: ["경제", "economics"] },
  { id: "math", specific: false, keywords: ["수학", "mathematics", "math"] },
  { id: "english", specific: false, keywords: ["영어", "english"] },
  { id: "business", specific: false, keywords: ["경영", "business", "management"] },
  { id: "quantitative", specific: false, keywords: ["정량", "quantitative", "데이터분석", "dataanalysis"] },
  { id: "finance", specific: true, keywords: ["재무", "금융", "finance"] }
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function detectCourseSubjects(value) {
  const normalizedValue = normalize(value);
  const subjects = new Set(
    courseSubjectRules
      .filter((rule) => rule.keywords.some((keyword) => normalizedValue.includes(normalize(keyword))))
      .map((rule) => rule.id)
  );

  if (["calculus", "linear-algebra", "statistics", "quantitative"].some((id) => subjects.has(id))) {
    subjects.add("math");
  }
  if (["microeconomics", "macroeconomics"].some((id) => subjects.has(id))) {
    subjects.add("economics");
  }
  if (subjects.has("writing")) subjects.add("english");
  return subjects;
}

function findCourseMatch(requirement, course) {
  const requirementSubjects = detectCourseSubjects(requirement);
  const courseSubjects = detectCourseSubjects(`${course.name} ${course.details}`);
  const sharedSubjects = [...requirementSubjects].filter((subject) => courseSubjects.has(subject));
  const hasSpecificMatch = sharedSubjects.some(
    (subject) => courseSubjectRules.find((rule) => rule.id === subject)?.specific
  );

  if (hasSpecificMatch) return "likely";
  if (sharedSubjects.length) return "review";

  const requirementName = normalize(requirement);
  const courseName = normalize(course.name);
  if (requirementName.length >= 3 && courseName.length >= 3 &&
      (requirementName.includes(courseName) || courseName.includes(requirementName))) {
    return "review";
  }
  return null;
}

function compareRequirement(requirement) {
  const candidates = userCourses
    .map((course) => ({ course, status: findCourseMatch(requirement, course) }))
    .filter((candidate) => candidate.status)
    .sort((a, b) => (a.status === "likely" ? -1 : 1) - (b.status === "likely" ? -1 : 1));

  if (candidates.length) return candidates[0];
  return { course: null, status: "gap" };
}

function renderEnteredCourses() {
  enteredCourseCount.textContent = `${userCourses.length}개`;
  clearCoursesButton.hidden = userCourses.length === 0;
  courseMatchButton.disabled = userCourses.length === 0 || !currentSchool;
  courseMatchResults.hidden = true;
  courseMatchResults.innerHTML = "";

  if (!userCourses.length) {
    enteredCourseList.innerHTML = '<p class="course-empty-state">아직 입력한 과목이 없습니다.</p>';
    return;
  }

  enteredCourseList.innerHTML = userCourses
    .map((course) => {
      const metadata = [
        course.institution,
        course.credits ? `${course.credits}학점` : "",
        course.grade ? `성적 ${course.grade}` : ""
      ].filter(Boolean);
      return `
        <article class="entered-course-item">
          <div>
            <strong>${escapeHtml(course.name)}</strong>
            ${metadata.length ? `<small>${metadata.map(escapeHtml).join(" · ")}</small>` : ""}
            ${course.details ? `<p>${escapeHtml(course.details)}</p>` : ""}
          </div>
          <button type="button" data-course-remove="${course.id}" aria-label="${escapeHtml(course.name)} 삭제">삭제</button>
        </article>`;
    })
    .join("");
}

function renderCourseMatchResults() {
  if (!currentSchool || !userCourses.length) return;

  const results = currentSchool.courses.map((requirement) => ({
    requirement,
    ...compareRequirement(requirement)
  }));
  const statusLabels = {
    likely: "인정 가능성 있음",
    review: "추가 확인 필요",
    gap: "보완 필요"
  };
  const counts = results.reduce((summary, result) => {
    summary[result.status] += 1;
    return summary;
  }, { likely: 0, review: 0, gap: 0 });

  courseMatchResults.innerHTML = `
    <div class="match-result-head">
      <div>
        <p>PRELIMINARY MATCH</p>
        <h3>${escapeHtml(currentSchool.shortName)} 선수과목 예상 대조</h3>
      </div>
      <div class="match-summary" aria-label="대조 결과 요약">
        <span class="likely">가능성 ${counts.likely}</span>
        <span class="review">확인 ${counts.review}</span>
        <span class="gap">보완 ${counts.gap}</span>
      </div>
    </div>
    <div class="match-result-list">
      ${results.map((result) => {
        let explanation = "입력한 과목 중 직접 대응되는 과목을 찾지 못했습니다.";
        if (result.status === "likely") {
          explanation = `${result.course.name}의 과목명 또는 학습내용에서 같은 분야가 확인됩니다.`;
        }
        if (result.status === "review") {
          explanation = `${result.course.name}과 관련 분야지만 강의계획서의 범위·수준 대조가 필요합니다.`;
        }
        return `
          <article class="match-result-item is-${result.status}">
            <div>
              <strong>${escapeHtml(result.requirement)}</strong>
              <p>${escapeHtml(explanation)}</p>
            </div>
            <span>${statusLabels[result.status]}</span>
          </article>`;
      }).join("")}
    </div>`;
  courseMatchResults.hidden = false;
  courseMatchResults.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function setSyllabusStatus(message, tone = "") {
  syllabusStatus.textContent = message;
  syllabusStatus.classList.toggle("is-error", tone === "error");
  syllabusStatus.classList.toggle("is-success", tone === "success");
}

function resetSyllabus() {
  syllabusReadId += 1;
  activeSyllabus = null;
  syllabusWasAnalyzed = false;
  syllabusFileInput.value = "";
  syllabusFileInput.disabled = false;
  syllabusFileInput.removeAttribute("aria-invalid");
  syllabusDropzone.hidden = false;
  syllabusDropzone.classList.remove("is-dragging");
  syllabusDropzone.removeAttribute("aria-busy");
  syllabusReview.hidden = true;
  syllabusResults.hidden = true;
  syllabusResults.innerHTML = "";
  syllabusCourseName.value = "";
  syllabusCredits.value = "";
  syllabusText.value = "";
  syllabusCredits.removeAttribute("aria-invalid");
  syllabusText.removeAttribute("aria-invalid");
  syllabusAnalyzeButton.disabled = false;
  setSyllabusStatus("");
}

function showSyllabusReview(data, note) {
  activeSyllabus = data;
  syllabusWasAnalyzed = false;
  syllabusFileName.textContent = data.fileName;
  syllabusPageCount.textContent = note || `${data.pageCount}페이지 · 텍스트 추출 완료`;
  syllabusCourseName.value = data.courseName || "";
  syllabusCredits.value = data.credits || "";
  syllabusText.value = data.text || "";
  syllabusCredits.removeAttribute("aria-invalid");
  syllabusText.removeAttribute("aria-invalid");
  syllabusDropzone.hidden = true;
  syllabusReview.hidden = false;
  syllabusResults.hidden = true;
  syllabusResults.innerHTML = "";
  requestAnimationFrame(() => (data.manualEntry ? syllabusText : syllabusReview).focus());
}

async function handleSyllabusFile(file) {
  const readId = ++syllabusReadId;
  activeSyllabus = null;
  syllabusWasAnalyzed = false;
  syllabusResults.hidden = true;
  syllabusResults.innerHTML = "";
  syllabusReview.hidden = true;
  syllabusFileInput.disabled = true;
  syllabusFileInput.removeAttribute("aria-invalid");
  syllabusDropzone.setAttribute("aria-busy", "true");
  setSyllabusStatus("PDF를 열고 있습니다…");

  try {
    if (!window.SyllabusPdf) throw new Error("PDF 분석 도구를 불러오지 못했습니다. 페이지를 다시 열어 주세요.");
    const data = await window.SyllabusPdf.extractPdf(file, (page, total) => {
      if (readId === syllabusReadId) setSyllabusStatus(`PDF 텍스트를 추출하고 있습니다… ${page}/${total}페이지`);
    });
    if (readId !== syllabusReadId) return;
    showSyllabusReview(data);
    setSyllabusStatus(
      data.wasTruncated
        ? "텍스트 추출을 완료했습니다. 긴 문서는 앞부분 40,000자까지만 분석합니다."
        : "텍스트 추출을 완료했습니다. 과목명과 내용을 확인한 뒤 대조해 주세요.",
      "success"
    );
  } catch (error) {
    if (readId !== syllabusReadId) return;
    const message = error instanceof Error ? error.message : "PDF를 분석하지 못했습니다.";
    setSyllabusStatus(message, "error");
    if (/텍스트를 충분히 추출하지 못했습니다/.test(message) && file) {
      showSyllabusReview({
        fileName: file.name,
        pageCount: 0,
        courseName: file.name.replace(/\.pdf$/i, "").replace(/[_-]+/g, " "),
        credits: "",
        text: "",
        manualEntry: true
      }, "자동 추출 실패 · 아래에 내용을 직접 붙여넣을 수 있어요");
    } else {
      activeSyllabus = null;
      syllabusFileInput.value = "";
      syllabusFileInput.setAttribute("aria-invalid", "true");
      syllabusDropzone.hidden = false;
      requestAnimationFrame(() => syllabusFileInput.focus());
    }
  } finally {
    if (readId === syllabusReadId) {
      syllabusFileInput.disabled = false;
      syllabusDropzone.removeAttribute("aria-busy");
    }
  }
}

function renderSyllabusResults({ scroll = true, focusOnError = true, schoolChanged = false } = {}) {
  if (!currentSchool || !activeSyllabus || !window.SyllabusPdf) return;
  syllabusResults.hidden = true;
  syllabusResults.innerHTML = "";
  const extractedText = syllabusText.value.trim();
  if (extractedText.length < 80) {
    syllabusText.setAttribute("aria-invalid", "true");
    setSyllabusStatus("대조하려면 syllabus의 학습내용을 80자 이상 입력해 주세요.", "error");
    if (focusOnError) syllabusText.focus();
    return;
  }
  syllabusText.removeAttribute("aria-invalid");

  const credits = syllabusCredits.value.trim();
  if (credits && (Number(credits) < 0 || Number(credits) > 30)) {
    syllabusCredits.setAttribute("aria-invalid", "true");
    setSyllabusStatus("학점은 0부터 30 사이로 입력해 주세요.", "error");
    if (focusOnError) syllabusCredits.focus();
    return;
  }
  syllabusCredits.removeAttribute("aria-invalid");

  const results = currentSchool.courses.map((requirement) => ({
    requirement,
    ...window.SyllabusPdf.analyzeRequirement(requirement, extractedText)
  }));
  const statusLabels = {
    likely: "인정 가능성 있음",
    review: "추가 확인 필요",
    gap: "정보 부족"
  };
  const counts = results.reduce((summary, result) => {
    summary[result.status] += 1;
    return summary;
  }, { likely: 0, review: 0, gap: 0 });
  const courseName = syllabusCourseName.value.trim() || activeSyllabus.fileName;

  syllabusResults.innerHTML = `
    <div class="match-result-head">
      <div>
        <p>PDF SYLLABUS MATCH</p>
        <h3>${escapeHtml(currentSchool.shortName)} 선수과목 PDF 대조</h3>
        <div class="syllabus-result-context">${escapeHtml(courseName)}${credits ? ` · ${escapeHtml(credits)}학점` : ""}</div>
      </div>
      <div class="match-summary" aria-label="PDF 대조 결과 요약">
        <span class="likely">가능성 ${counts.likely}</span>
        <span class="review">확인 ${counts.review}</span>
        <span class="gap">정보 부족 ${counts.gap}</span>
      </div>
    </div>
    <div class="match-result-list">
      ${results.map((result) => `
        <article class="match-result-item is-${result.status}">
          <div>
            <strong>${escapeHtml(result.requirement)}</strong>
            <p>${escapeHtml(result.explanation)}</p>
            ${result.matchedTopics.length ? `<p>확인된 분야: ${result.matchedTopics.map(escapeHtml).join(", ")}</p>` : ""}
            ${result.evidence.length ? `
              <div class="syllabus-evidence">
                <strong>PDF에서 찾은 근거</strong>
                <ul>${result.evidence.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
              </div>` : ""}
          </div>
          <span>${statusLabels[result.status]}</span>
        </article>`).join("")}
    </div>`;
  syllabusResults.hidden = false;
  syllabusWasAnalyzed = true;
  setSyllabusStatus(
    schoolChanged
      ? `${currentSchool.shortName} 기준으로 PDF를 다시 대조했습니다. 공식 요강도 함께 확인해 주세요.`
      : "PDF 대조를 완료했습니다. 결과 근거와 학교 공식 요강을 함께 확인해 주세요.",
    "success"
  );
  if (scroll) syllabusResults.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function refreshSyllabusForSchool() {
  if (!activeSyllabus) return;
  if (syllabusWasAnalyzed) {
    renderSyllabusResults({ scroll: false, focusOnError: false, schoolChanged: true });
    return;
  }
  setSyllabusStatus(`${currentSchool.shortName} 기준으로 PDF를 대조할 수 있어요.`, "success");
}

function markSyllabusResultsDirty() {
  if (!activeSyllabus || !syllabusWasAnalyzed) return;
  syllabusResults.hidden = true;
  syllabusResults.innerHTML = "";
  setSyllabusStatus("수정한 내용을 반영하려면 PDF를 다시 대조해 주세요.");
}

function searchableNames(school) {
  return [school.name, school.shortName, ...school.aliases].map(normalize);
}

function findSchool(query) {
  const term = normalize(query);
  if (!term) return null;

  const exactMatch = schools.find((school) => searchableNames(school).includes(term));
  if (exactMatch) return exactMatch;

  const partialMatches = schools.filter((school) =>
    searchableNames(school).some((name) => name.includes(term) || term.includes(name))
  );
  return partialMatches.length === 1 ? partialMatches[0] : null;
}

function matchingSchools(query) {
  const term = normalize(query);
  if (!term) return schools;
  return schools.filter((school) => searchableNames(school).some((name) => name.includes(term)));
}

function switchScreen(next) {
  Object.entries(screens).forEach(([key, screen]) => {
    const shouldShow = key === next;
    screen.hidden = !shouldShow;
    screen.classList.toggle("is-active", shouldShow);
  });
  activeScreen = next;
  document.body.dataset.screen = next;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeSuggestions() {
  suggestionList.hidden = true;
  input.setAttribute("aria-expanded", "false");
  input.removeAttribute("aria-activedescendant");
  activeSuggestionIndex = -1;
}

function setInputError(message) {
  inputError.textContent = message;
  searchStatus.textContent = "";
  input.setAttribute("aria-invalid", "true");
  inputGroup.classList.add("has-error");
  inputGroup.classList.remove("has-selection");
}

function clearInputError() {
  inputError.textContent = "";
  input.setAttribute("aria-invalid", "false");
  inputGroup.classList.remove("has-error");
}

function selectSchool(school) {
  input.value = school.name;
  clearInputError();
  searchStatus.textContent = `${school.shortName} · ${school.country} 학교를 선택했어요.`;
  inputGroup.classList.add("has-selection");
  closeSuggestions();
  input.focus();
}

function renderQuickButtons() {
  const featuredSchools = schools.slice(0, 8);
  quickButtons.innerHTML = featuredSchools
    .map((school) => `<button type="button" data-school-id="${school.id}">${school.shortName}</button>`)
    .join("") + `<button type="button" class="show-all-button" data-show-all-schools>전체 ${schools.length}곳 보기</button>`;
}

function renderSuggestions(query = "") {
  const matches = matchingSchools(query);
  if (!matches.length) {
    suggestionList.innerHTML = '<li class="suggestion-empty">일치하는 지원 학교가 없어요.<br />학교명이나 약칭을 다시 확인해 주세요.</li>';
    suggestionList.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.removeAttribute("aria-activedescendant");
    activeSuggestionIndex = -1;
    return;
  }

  suggestionList.innerHTML = matches
    .map(
      (school, index) => `
        <li role="none">
          <button id="school-option-${school.id}" type="button" role="option" aria-selected="false" data-suggestion-index="${index}" data-school-id="${school.id}">
            <strong>${school.name}</strong>
            <small>${school.country} · ${school.shortName}</small>
          </button>
        </li>`
    )
    .join("");
  suggestionList.hidden = false;
  input.setAttribute("aria-expanded", "true");
  input.removeAttribute("aria-activedescendant");
  activeSuggestionIndex = -1;
}

function setActiveSuggestion(nextIndex) {
  const options = [...suggestionList.querySelectorAll('[role="option"]')];
  if (!options.length) return;

  activeSuggestionIndex = (nextIndex + options.length) % options.length;
  options.forEach((option, index) => {
    const isActive = index === activeSuggestionIndex;
    option.classList.toggle("is-active", isActive);
    option.setAttribute("aria-selected", String(isActive));
  });

  const activeOption = options[activeSuggestionIndex];
  input.setAttribute("aria-activedescendant", activeOption.id);
  activeOption.scrollIntoView({ block: "nearest" });
}

function clearAnalysisTimers() {
  activeLoadingTimers.forEach(clearTimeout);
  activeLoadingTimers = [];
  analysisRunId += 1;
}

function updateLoadingStep(activeIndex) {
  loadingSteps.forEach((step, index) => {
    step.classList.toggle("is-active", index === activeIndex);
    step.classList.toggle("is-complete", index < activeIndex || activeIndex >= loadingSteps.length);
  });
}

function beginAnalysis(school) {
  clearAnalysisTimers();
  const currentRunId = analysisRunId;
  closeSuggestions();
  loadingSchoolName.textContent = school.shortName;
  loadingFullName.textContent = school.name;
  loadingLocation.textContent = school.location;
  loadingMessage.textContent = "저장된 공식 자료를 불러오고 있습니다";
  progressBar.style.width = "12%";
  loadingProgress.setAttribute("aria-valuenow", "12");
  updateLoadingStep(0);
  switchScreen("loading");

  const stages = [
    { delay: 450, text: "편입 가능 범위를 정리하고 있습니다", width: "36%", step: 0 },
    { delay: 1050, text: "우선 확인할 선수과목을 정리하고 있습니다", width: "66%", step: 1 },
    { delay: 1650, text: "학교 장점과 준비 경험을 한 화면에 모으고 있습니다", width: "90%", step: 2 },
    { delay: 2250, text: "결과 준비를 완료했습니다", width: "100%", step: 3, done: true }
  ];

  stages.forEach((stage) => {
    const timer = window.setTimeout(() => {
      if (currentRunId !== analysisRunId) return;
      loadingMessage.textContent = stage.text;
      progressBar.style.width = stage.width;
      loadingProgress.setAttribute("aria-valuenow", stage.width.replace("%", ""));
      updateLoadingStep(stage.step);
      if (stage.done) {
        renderResults(school);
        const resultTimer = window.setTimeout(() => {
          if (currentRunId === analysisRunId) switchScreen("result");
        }, 180);
        activeLoadingTimers.push(resultTimer);
      }
    }, stage.delay);
    activeLoadingTimers.push(timer);
  });
}

function renderResults(school) {
  currentSchool = school;
  document.querySelector("#result-location").textContent = school.location;
  document.querySelector("#result-school-name").textContent = school.name;
  document.querySelector("#result-summary").textContent = school.summary;
  const eligibilityElement = document.querySelector("#result-eligibility");
  eligibilityElement.textContent = school.eligibility;
  eligibilityElement.classList.toggle("limited", school.eligibilityTone === "limited");
  document.querySelector("#result-transfer-note").textContent = school.transferNote;
  document.querySelector("#result-monogram").textContent = school.monogram;
  document.querySelector("#story-text").textContent = school.story;
  document.querySelector("#story-label").textContent = school.storyLabel;
  document.querySelector("#official-source").href = school.officialUrl;

  document.querySelector("#advantage-list").innerHTML = school.advantages
    .map(
      (advantage) => `
        <article class="advantage-item">
          <span class="advantage-icon" aria-hidden="true">${advantage.icon}</span>
          <h3>${advantage.title}</h3>
          <p>${advantage.description}</p>
        </article>`
    )
    .join("");

  document.querySelector("#course-list").innerHTML = school.courses
    .map((course) => `<li>${course}</li>`)
    .join("");

  updateResultCompareButton();
  renderEnteredCourses();
  refreshSyllabusForSchool();
}

function updateResultCompareButton() {
  if (!currentSchool) return;
  const isSelected = selectedSchoolIds.includes(currentSchool.id);
  resultCompareButton.classList.toggle("is-selected", isSelected);
  resultCompareButton.innerHTML = isSelected
    ? "비교함에서 빼기"
    : "비교함에 담기";
}

function toggleComparison(schoolId) {
  const existingIndex = selectedSchoolIds.indexOf(schoolId);
  if (existingIndex >= 0) {
    selectedSchoolIds.splice(existingIndex, 1);
  } else if (selectedSchoolIds.length < 3) {
    selectedSchoolIds.push(schoolId);
  } else {
    resultCompareButton.textContent = "최대 3곳까지 비교할 수 있어요";
    window.setTimeout(updateResultCompareButton, 1300);
    return;
  }

  updateCompareTray();
  updateResultCompareButton();
}

function updateCompareTray() {
  const selectedSchools = selectedSchoolIds
    .map((id) => schools.find((school) => school.id === id))
    .filter(Boolean);

  compareTray.hidden = selectedSchools.length === 0;
  compareCount.textContent = `${selectedSchools.length}/3개 선택`;
  openCompareButton.disabled = selectedSchools.length < 2;
  traySchools.innerHTML = selectedSchools
    .map(
      (school) => `
        <div class="tray-school">
          <span>${school.shortName}</span>
          <button type="button" data-compare-remove="${school.id}" aria-label="${school.name} 비교함에서 빼기"></button>
        </div>`
    )
    .join("");
}

function renderComparison() {
  const selectedSchools = selectedSchoolIds
    .map((id) => schools.find((school) => school.id === id))
    .filter(Boolean);

  comparisonGrid.style.setProperty("--compare-columns", selectedSchools.length);
  comparisonGrid.innerHTML = selectedSchools
    .map(
      (school) => `
        <article class="compare-card">
          <header class="compare-card-head" data-monogram="${school.monogram}">
            <button class="compare-remove" type="button" data-compare-remove="${school.id}" aria-label="${school.name} 비교에서 제외"></button>
            <p class="compare-card-location">${school.country} · ${school.location.split(" · ")[0]}</p>
            <h2>${school.name}</h2>
          </header>
          <div class="compare-row">
            <p class="compare-row-label">TRANSFER ACCESS</p>
            <span class="eligibility-pill ${school.eligibilityTone === "limited" ? "limited" : ""}">${school.eligibility}</span>
            <p class="compare-note">${school.transferNote}</p>
          </div>
          <div class="compare-row">
            <p class="compare-row-label">KEY STRENGTHS</p>
            <ul class="compare-strengths">${school.advantages.map((item) => `<li>${item.title}</li>`).join("")}</ul>
          </div>
          <div class="compare-row">
            <p class="compare-row-label">COURSES TO CHECK</p>
            <ul class="compare-courses">${school.courses.map((course) => `<li>${course}</li>`).join("")}</ul>
          </div>
          <div class="compare-row">
            <a class="compare-official" href="${school.officialUrl}" target="_blank" rel="noopener noreferrer">공식 편입 요강 확인</a>
          </div>
        </article>`
    )
    .join("");
}

function openComparison() {
  if (selectedSchoolIds.length < 2) return;
  previousScreen = activeScreen;
  renderComparison();
  switchScreen("compare");
}

function returnToSearch() {
  clearAnalysisTimers();
  switchScreen("search");
  window.setTimeout(() => input.select(), 250);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const school = findSchool(input.value);

  if (!input.value.trim()) {
    setInputError("확인하려는 학교명을 입력해 주세요.");
    closeSuggestions();
    input.focus();
    return;
  }

  if (!school) {
    setInputError(`학교를 정확히 찾지 못했어요. 지원 학교 ${schools.length}곳 중에서 선택해 주세요.`);
    renderSuggestions("");
    input.focus();
    return;
  }

  clearInputError();
  beginAnalysis(school);
});

input.addEventListener("input", () => {
  clearInputError();
  searchStatus.textContent = "";
  inputGroup.classList.remove("has-selection");
  renderSuggestions(input.value);
});

input.addEventListener("focus", () => renderSuggestions(input.value));
input.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    if (suggestionList.hidden) renderSuggestions(input.value);
    setActiveSuggestion(activeSuggestionIndex + 1);
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (suggestionList.hidden) renderSuggestions(input.value);
    setActiveSuggestion(activeSuggestionIndex - 1);
  }

  if (event.key === "Enter" && !suggestionList.hidden && activeSuggestionIndex >= 0) {
    const activeOption = suggestionList.querySelectorAll('[role="option"]')[activeSuggestionIndex];
    if (activeOption) {
      event.preventDefault();
      const school = schools.find((item) => item.id === activeOption.dataset.schoolId);
      if (school) selectSchool(school);
    }
  }

  if (event.key === "Escape") closeSuggestions();
  if (event.key === "Tab") closeSuggestions();
});

document.addEventListener("click", (event) => {
  const showAllButton = event.target.closest("[data-show-all-schools]");
  if (showAllButton) {
    input.focus();
    renderSuggestions("");
    return;
  }

  const schoolButton = event.target.closest("[data-school-id]");
  if (schoolButton) {
    const school = schools.find((item) => item.id === schoolButton.dataset.schoolId);
    if (school) selectSchool(school);
    return;
  }

  const removeButton = event.target.closest("[data-compare-remove]");
  if (removeButton) {
    toggleComparison(removeButton.dataset.compareRemove);
    if (document.body.dataset.screen === "compare") renderComparison();
    return;
  }

  if (!event.target.closest(".input-group")) closeSuggestions();
});

resultCompareButton.addEventListener("click", () => {
  if (currentSchool) toggleComparison(currentSchool.id);
});
syllabusFileInput.addEventListener("change", () => {
  const [file] = syllabusFileInput.files;
  if (file) handleSyllabusFile(file);
});
["dragenter", "dragover"].forEach((eventName) => {
  syllabusDropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    if (!syllabusFileInput.disabled) syllabusDropzone.classList.add("is-dragging");
  });
});
syllabusDropzone.addEventListener("dragleave", (event) => {
  event.preventDefault();
  if (event.relatedTarget && syllabusDropzone.contains(event.relatedTarget)) return;
  syllabusDropzone.classList.remove("is-dragging");
});
syllabusDropzone.addEventListener("drop", (event) => {
  event.preventDefault();
  syllabusDropzone.classList.remove("is-dragging");
  if (syllabusFileInput.disabled) return;
  const [file] = event.dataTransfer.files;
  if (file) handleSyllabusFile(file);
});
syllabusRemoveButton.addEventListener("click", resetSyllabus);
syllabusAnalyzeButton.addEventListener("click", () => renderSyllabusResults());
[syllabusCourseName, syllabusCredits, syllabusText].forEach((field) => {
  field.addEventListener("input", () => {
    field.removeAttribute("aria-invalid");
    markSyllabusResultsDirty();
  });
});
courseEntryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = courseNameInput.value.trim();
  const credits = courseCreditsInput.value.trim();

  if (!name) {
    courseFormError.textContent = "대조할 수강과목 이름을 입력해 주세요.";
    courseNameInput.focus();
    return;
  }
  if (credits && (Number(credits) < 0 || Number(credits) > 30)) {
    courseFormError.textContent = "학점은 0부터 30 사이로 입력해 주세요.";
    courseCreditsInput.focus();
    return;
  }

  userCourses.push({
    id: nextUserCourseId++,
    name,
    institution: courseInstitutionInput.value.trim(),
    credits,
    grade: courseGradeInput.value.trim(),
    details: courseDetailsInput.value.trim()
  });
  courseEntryForm.reset();
  courseFormError.textContent = "";
  renderEnteredCourses();
  courseNameInput.focus();
});
enteredCourseList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-course-remove]");
  if (!removeButton) return;
  const courseId = Number(removeButton.dataset.courseRemove);
  userCourses = userCourses.filter((course) => course.id !== courseId);
  renderEnteredCourses();
});
clearCoursesButton.addEventListener("click", () => {
  userCourses = [];
  renderEnteredCourses();
  courseNameInput.focus();
});
courseMatchButton.addEventListener("click", renderCourseMatchResults);
openCompareButton.addEventListener("click", openComparison);
document.querySelector("#back-button").addEventListener("click", returnToSearch);
document.querySelector("#search-again-button").addEventListener("click", returnToSearch);
document.querySelector("#compare-search-button").addEventListener("click", returnToSearch);
document.querySelector("#compare-back-button").addEventListener("click", () => switchScreen(previousScreen));
document.querySelector("#cancel-analysis-button").addEventListener("click", returnToSearch);
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  returnToSearch();
});

renderQuickButtons();
renderEnteredCourses();
resetSyllabus();
switchScreen("search");
