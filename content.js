/* =====================================================================
   content.js — 사이트에 올라가는 모든 내용은 이 파일 하나에서 고칩니다.
   코드(app.js, style.css)는 건드리지 않아도 됩니다.

   ▸ 글 추가:   POSTS 맨 위에 { ... } 블록 하나를 복사해 붙이고 내용 수정
   ▸ 사진 추가: photos 폴더에 파일을 넣고 PHOTOS에 한 줄 추가
   ▸ 영상 추가: YouTube에 올린 뒤 주소를 VIDEOS에 한 줄 추가
   ▸ 날짜는 "YYYY-MM-DD" 형식. 목록은 날짜순으로 자동 정렬됩니다.
   ▸ 쉼표(,)와 따옴표 짝이 틀리면 화면이 비어 보입니다. 그럴 땐 방금 고친 곳을 확인하세요.
   ===================================================================== */

const SITE = {
  title: "홍무의 기록",
  tagline: "일하고, 걷고, 찍고, 적어 두는 것들",
  eyebrow: "개인 기록장 · 2026년부터",
  author: "홍무",

  // 소개 페이지 본문 (마크다운 사용 가능)
  about: `
제 일상을 기록하는 공간입니다. 행복한 네 가족과 하루를 보여드립니당😉
`,

  // 댓글. 댓글 서버(Cloudflare Worker)를 만든 뒤 받은 주소를 따옴표 안에 붙여 넣으세요.
  // 예: "https://hongmu-comments.내이름.workers.dev"   비워 두면 댓글 칸이 나타나지 않습니다.
  // 댓글 승인·삭제는 사이트 주소 뒤에 #admin 을 붙여 들어가서 합니다.
  comments: { apiUrl: "" },

  // 소개 페이지와 바닥글에 표시할 링크. 필요 없으면 줄을 지우세요.
  links: [
    { label: "YouTube", url: "https://www.youtube.com/@shinpyung8703" },
    { label: "Instagram", url: "https://www.instagram.com/jhg623?obrf=ZWcxcG43MTl6cmts&utm_source=qr" },
  ],
};

/* ---------------------------------------------------------------------
   글 (블로그)
   id     : 주소에 쓰이는 이름. 영어 소문자, 숫자, 하이픈(-)만. 글마다 달라야 함
   category: 분류. 일상 / 취미생활 / 업무관련 중 하나 (아래 CATEGORIES)
   cover  : 대표 사진 (없으면 "" 로 비워 두기)
   body   : 본문. 마크다운으로 씁니다. 백틱(`) 두 개 사이에 쓰면 줄바꿈 그대로 들어갑니다.
   --------------------------------------------------------------------- */
/* 글 분류(섹션). 글마다 category 에 아래 이름 중 하나를 적으면 됩니다.
   분류를 바꾸거나 늘리려면 이 목록을 고치세요. (순서대로 화면에 나타납니다) */
const CATEGORIES = ["일상", "취미생활", "업무관련"];

const POSTS = [
  {
    id: "miyeokguk-2026-12-27",
    title: "12월 27일 미역국",
    date: "2026-12-27",
    category: "일상",
    tags: ["일상", "음식"],
    cover: "photos/2026-12-27-miyeokguk.jpg",
    summary: "오늘 끓인 소고기 미역국 ㅎㅎ",
    body: `
오늘 끓인 소고기 미역국 ㅎㅎ
`,
  },
  {
    id: "huchuman-youtube-2026-12-08",
    title: "후추맨 유튜브 개설~!",
    date: "2026-12-08",
    category: "일상",
    tags: ["일상", "후추", "유튜브"],
    cover: "photos/2026-10-25-huchu.jpg",
    summary: "사랑하는 후추의 하루를 기록하는 공간입니다~",
    body: `
사랑하는 후추의 하루를 기록하는 공간입니다~

찾아오는 주소: [https://www.youtube.com/@shinpyung8703](https://www.youtube.com/@shinpyung8703)
`,
  },
  {
    id: "huchu-flower-2026-11-03",
    title: "꽃을 뜯는 여자 정후추❤️",
    date: "2026-11-03",
    category: "일상",
    tags: ["일상", "후추"],
    cover: "photos/2026-11-03-huchu-flower.jpg",
    summary: "꽃을 뜯는 여자 정후추..❤️",
    body: `
꽃을 뜯는 여자 정후추..❤️
`,
  },
  {
    id: "catia-assembly-2026-10-30",
    title: "10월 30일 Assembly Design!!",
    date: "2026-10-30",
    category: "업무관련",
    tags: ["업무", "CATIA"],
    cover: "photos/2026-10-30-catia-assembly.jpg",
    summary: "파트모델링으로 만든 파트를 구속조건으로 조립하는 방법을 배웠다.",
    body: `
파트모델링으로 생성한 파트를 구속조건으로 조립하는 모델링을 배웠다.

홀과 파트를 조립할 때 동심 조건과 컨택 조건을 주고, 앵글이나 평행 조건을 주면 조립할 수 있었다.

시간이 좀 걸렸지만 완성할 수 있었고, 이후 프로덕트 디자인에 꼭 필요한 과정이다 ㅎㅎ
`,
  },
  {
    id: "catia-part-modeling-2026-10-29",
    title: "10월 29일 CATIA 3D 파트모델링!!",
    date: "2026-10-29",
    category: "업무관련",
    tags: ["업무", "CATIA"],
    cover: "photos/2026-10-29-catia.jpg",
    summary: "2D 도면을 보고 파트모델링으로 만들었다.",
    body: `
파트모델링으로 2D 도면 참고해서 만들었다.

다른 사람들보다 조금 빨랐는데, 뒤의 모델은 도면해석이 좀 늦어 제일 늦게 갔다.

기구 설계와 모델링은 도면해석과, 기능을 어떻게 쓰는지에 대한 이해가 필요한 것 같다.
`,
  },
  {
    id: "big-coffee-2026-10-30",
    title: "10월 30일 커피",
    date: "2026-10-30",
    category: "일상",
    tags: ["일상", "커피"],
    cover: "photos/2026-10-30-coffee.jpg",
    summary: "커피사이즈를 잘못주문했다..넘크다",
    body: `
커피사이즈를 잘못주문했다..넘크다

1L정도 플러스사이즈로 주문햇더닝 배터질것같닼ㅋㅋ
`,
  },
  {
    id: "dinner-2026-10-29",
    title: "2026년 10월 29일 저녁",
    date: "2026-10-29",
    category: "일상",
    tags: ["일상", "음식"],
    cover: "photos/2026-10-29-dinner.jpg",
    summary: "혜진이가 고메스퀘어사줬당..!",
    body: `
혜진이가 고메스퀘어사줬당..!

부페먹고싶다하셨는데 무제한 맥주가 날 사로잡았댱!!
`,
  },
  {
    id: "lunch-2026-10-29",
    title: "10월 29일 점심식사",
    date: "2026-10-29",
    category: "일상",
    tags: ["일상", "음식"],
    cover: "photos/2026-10-29-lunch.jpg",
    summary: "돈까스안심 맛있당.. 가디 맛집파는중 ㅋㅋㅋ",
    body: `
돈까스안심 맛있당.. 가디 맛집파는중 ㅋㅋㅋ
`,
  },
  {
    id: "lunch-coffee-2026-10-28",
    title: "10.28일 점심식사와 커피",
    date: "2026-10-28",
    category: "일상",
    tags: ["일상", "음식"],
    cover: "photos/2026-10-28-lunch.jpg",
    summary: "교육후 점심식사와 커피한잔 ㅎㅎ",
    body: `
교육후 점심식사와 커피한잔 ㅎㅎ

![식후 커피 한 잔](photos/2026-10-28-coffee.jpg)
`,
  },
  {
    id: "morning-commute-2026-10-27",
    title: "2026년 10월 27일 출근길",
    date: "2026-10-27",
    category: "일상",
    tags: ["일상", "출근길"],
    cover: "photos/2026-10-27-commute.jpg",
    summary: "춥댜..가을이왔엉 ㅎㅎ",
    body: `
춥댜..가을이왔엉 ㅎㅎ
`,
  },
  {
    id: "commute-2026-10-26",
    title: "10.26일 퇴근!!",
    date: "2026-10-26",
    category: "일상",
    tags: ["일상", "회사"],
    cover: "photos/2026-10-26-commute.jpg",
    summary: "퇴근중 ㅠㅠ 오늘은 야근을 한시간했당..",
    body: `
퇴근중 ㅠㅠ 오늘은 야근을 한시간했당.. 근디 유연근무제 너무편하다

내일 35살 노인네는 잠이 없으므로 6시 출근해보겠습니다!! ㅎㅎ
`,
  },
  {
    id: "dinner-2026-10-25",
    title: "10.25일 저녁식사😉",
    date: "2026-10-25",
    category: "일상",
    tags: ["일상", "음식"],
    cover: "photos/2026-10-25-dinner.jpg",
    summary: "맛있는 해물탕&참치초밥 저녁~><",
    body: `
맛있는 해물탕&참치초밥 저녁~><

(트레이더스 밀키트 좋댜)
`,
  },
  {
    id: "seokchon-lake-date",
    title: "석촌호수 데이트",
    date: "2026-10-25",
    category: "일상",
    tags: ["일상", "사진"],
    cover: "photos/2026-10-25-seokchon-lake.jpg",
    summary: "오늘 하루 와이프와 함께 석촌호수 데이트 ♥~",
    body: `
오늘 하루 와이프와 함께 석촌호수 데이트 ♥~ 날씨가 너무 좋다
`,
  },
];

/* ---------------------------------------------------------------------
   사진
   src    : photos 폴더 안의 파일 이름 (예: "photos/2026-10-20-sea.jpg")
   사진은 가로 1600px 정도로 줄여서 올리면 사이트가 빨라집니다.
   --------------------------------------------------------------------- */
const PHOTOS = [
  { src: "photos/2026-10-29-night-walk.jpg", caption: "달밤에 산책✨🌝", date: "2026-10-29", place: "" },
  { src: "photos/2026-10-26-cookie.jpg", caption: "우리 쿠키", date: "2026-10-26", place: "" },
  { src: "photos/2026-10-25-seokchon-lake.jpg", caption: "오늘 하루 와이프와 함께 석촌호수 데이트 ♥~ 날씨가 너무 좋다", date: "2026-10-25", place: "석촌호수" },
  { src: "photos/2026-10-25-huchu.jpg", caption: "우리 후추", date: "2026-10-25", place: "집 소파에서" },
];

/* ---------------------------------------------------------------------
   영상
   youtube : YouTube 영상 주소를 그대로 붙여 넣으세요 (예: "https://youtu.be/abc123XYZ00")
             '일부 공개'로 올리면 주소를 아는 사람만 볼 수 있습니다.
   file    : 짧은 영상을 직접 올리려면 videos 폴더에 넣고 "videos/파일이름.mp4" (선택)
   비워 둔 예시는 '영상 자리'로만 표시됩니다.
   --------------------------------------------------------------------- */
const VIDEOS = [
];
