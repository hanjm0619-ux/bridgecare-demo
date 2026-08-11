const screens = [...document.querySelectorAll('.demo-screen')];
const steps = [...document.querySelectorAll('.step-item')];
const audioUpload = document.getElementById('audioUpload');
const uploadZone = document.getElementById('uploadZone');
const chooseFileBtn = document.getElementById('chooseFileBtn');
const audioPreview = document.getElementById('audioPreview');
const audioPlayer = document.getElementById('audioPlayer');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const uploadTitle = document.getElementById('uploadTitle');
const uploadSub = document.getElementById('uploadSub');
const analyzeBtn = document.getElementById('analyzeBtn');
const sampleBtn = document.getElementById('sampleBtn');
const transcriptBox = document.getElementById('transcriptBox');
const insightGrid = document.getElementById('insightGrid');
const analysisActions = document.getElementById('analysisActions');
const analysisStatus = document.getElementById('analysisStatus');
const progressBar = document.querySelector('.progress-line i');
const toast = document.getElementById('toast');

let selectedFile = null;
let isDemoSample = false;

function setScreen(step) {
  screens.forEach(screen => screen.classList.toggle('active', screen.dataset.screen === String(step)));
  steps.forEach(item => item.classList.toggle('active', item.dataset.step === String(step)));
}

function formatBytes(bytes) {
  if (!bytes) return '0 MB';
  const mb = bytes / 1024 / 1024;
  return mb < 1 ? `${(bytes / 1024).toFixed(0)} KB` : `${mb.toFixed(1)} MB`;
}

function loadFile(file) {
  if (!file) return;
  selectedFile = file;
  isDemoSample = false;
  fileName.textContent = file.name;
  fileSize.textContent = formatBytes(file.size);
  audioPlayer.src = URL.createObjectURL(file);
  audioPreview.classList.remove('hidden');
  uploadTitle.textContent = '음성 파일이 준비되었습니다';
  uploadSub.textContent = '실제 업로드는 하지 않으며 이 브라우저에서만 미리보기합니다.';
  analyzeBtn.disabled = false;
}

chooseFileBtn.addEventListener('click', (e) => {
  e.preventDefault();
  audioUpload.click();
});
audioUpload.addEventListener('change', (e) => loadFile(e.target.files?.[0]));

['dragenter', 'dragover'].forEach(eventName => {
  uploadZone.addEventListener(eventName, e => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
  });
});
['dragleave', 'drop'].forEach(eventName => {
  uploadZone.addEventListener(eventName, e => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
  });
});
uploadZone.addEventListener('drop', e => loadFile(e.dataTransfer.files?.[0]));

sampleBtn.addEventListener('click', () => {
  selectedFile = null;
  isDemoSample = true;
  audioPreview.classList.add('hidden');
  uploadTitle.textContent = '샘플 통화가 선택되었습니다';
  uploadSub.textContent = '외로움 · 산책 · 가족 연락 맥락이 포함된 발표용 시나리오';
  analyzeBtn.disabled = false;
  showToast('샘플 통화를 불러왔습니다.');
});

function resetAnalysisUI() {
  transcriptBox.classList.add('hidden');
  insightGrid.classList.add('hidden');
  analysisActions.classList.add('hidden');
  analysisStatus.textContent = '분석 중';
  analysisStatus.className = 'status-chip processing';
  progressBar.style.width = '8%';
  ['progressTranscript','progressEmotion','progressTopic','progressGuide'].forEach(id => {
    document.getElementById(id).classList.remove('done');
  });
}

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

async function runDemoAnalysis() {
  resetAnalysisUI();
  setScreen(2);

  const stages = [
    ['progressTranscript', 28, 520],
    ['progressEmotion', 48, 560],
    ['progressTopic', 72, 560],
    ['progressGuide', 100, 600],
  ];

  for (const [id, width, delay] of stages) {
    await wait(delay);
    document.getElementById(id).classList.add('done');
    progressBar.style.width = `${width}%`;
    if (id === 'progressTranscript') transcriptBox.classList.remove('hidden');
  }

  await wait(250);
  insightGrid.classList.remove('hidden');
  analysisActions.classList.remove('hidden');
  analysisStatus.textContent = '분석 완료';
  analysisStatus.className = 'status-chip positive';
}

analyzeBtn.addEventListener('click', runDemoAnalysis);
document.getElementById('showGuideBtn').addEventListener('click', () => setScreen(3));
document.getElementById('backToUpload').addEventListener('click', () => setScreen(1));
document.getElementById('backToAnalysis').addEventListener('click', () => setScreen(2));

steps.forEach(item => item.addEventListener('click', () => {
  const step = Number(item.dataset.step);
  if (step === 1) setScreen(1);
  if (step === 2 && (!analysisActions.classList.contains('hidden'))) setScreen(2);
  if (step === 3 && (!analysisActions.classList.contains('hidden'))) setScreen(3);
}));

document.querySelectorAll('[data-scroll]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector(btn.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1900);
}

document.getElementById('copyGuideBtn').addEventListener('click', async () => {
  const text = `오늘의 부모님 대화 가이드\n\n1. 먼저 꺼낼 주제: 산책로와 가족 사진\n2. 추천 문장: “엄마, 전에 말한 아파트 뒤 산책로 있잖아. 요즘 날씨엔 걷기 괜찮아?”\n3. 추천 행동: 이번 주말 함께 산책하거나 손녀 사진 공유하기\n4. 피할 방식: 상태 점검처럼 연속 질문하기, 먼저 연락하지 않은 것을 탓하기\n5. 목표: 상태 확인이 아니라 다음 대화의 이유 만들기`;
  try {
    await navigator.clipboard.writeText(text);
    showToast('가이드가 복사되었습니다.');
  } catch {
    showToast('브라우저에서 복사를 허용하지 않았습니다.');
  }
});
