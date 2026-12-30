// 공개할 링크만 큰따옴표 안에 입력하세요. 빈 항목은 화면에 나타나지 않습니다.
// https:// 주소 또는 assets/로 시작하는 파일 경로를 사용할 수 있습니다.
window.portfolioLinks = {
  profile: {github: "https://github.com/dhkki", linkedin: "", scholar: ""},
  edgesort: {video: "", code: "", slides: ""},
  "table-tennis": {
    code: "https://github.com/dhkki/pingpong",
    fullVideo: "", // 홍보영상 전체 주소를 여기에 입력하세요.
    slides: "", award: ""
  },
  wearable: {report: "", code: ""},
  catapult: {video: "", report: "", award: ""},
  vision: {report: "", code: ""},
  prices: {notebook: "", code: ""},
  lora: {video: "", code: ""},
  app: {store: ""},
  lab: {poster: "", video: ""},
  roborisen: {video: "", report: ""},
  startup: {record: ""},
  outreach: {record: ""}
};

// 탁구로봇의 시연과 전체 영상 링크를 한국어와 영어 페이지에 연결합니다.
document.addEventListener("DOMContentLoaded", () => {
  const ko = document.documentElement.lang === "ko";
  const full = window.portfolioLinks["table-tennis"].fullVideo.trim();
  const list = document.querySelector('[data-links="table-tennis"]');
  if (!list) return;
  if (!document.getElementById("demo")) {
    const demo = document.createElement("a");
    demo.href = (ko ? "table-tennis.html" : "table-tennis-en.html") + "#demo";
    demo.textContent = ko ? "시연 영상" : "Demos";
    list.append(demo);
  }
  if (/^https:\/\/[^\s]+$/i.test(full)) {
    const link = document.createElement("a");
    link.href = full;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = ko ? "홍보영상 전체 보기" : "Watch full video";
    (document.querySelector("#full-video") || list).append(link);
  }
  const clips = document.querySelectorAll("#demo video");
  clips.forEach(v => v.addEventListener("play", () => {
    clips.forEach(other => { if (other !== v) other.pause(); });
  }));
});

// Apple에서 아이콘을 받을 수 있을 때만 표시합니다.
document.addEventListener('DOMContentLoaded', async () => {
  const app = document.querySelector('#app');
  if (!app) return;
  try {
    const response = await fetch('https://itunes.apple.com/lookup?id=6769611893&country=kr', {referrerPolicy:'no-referrer',credentials:'omit'});
    if (!response.ok) return;
    const item = (await response.json()).results.find(r => r.trackId === 6769611893);
    const url = new URL(item.artworkUrl100);
    if (url.protocol !== 'https:' || !url.hostname.endsWith('.mzstatic.com')) return;
    const icon = new Image(72,72);
    icon.alt = '';
    icon.style.cssText = 'float:right;margin:0 0 12px 16px;border-radius:16px';
    icon.onload = () => app.prepend(icon);
    icon.src = url.href;
  } catch { /* App Store 링크는 그대로 유지합니다. */ }
});
