const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function drawFortuneByProb() {
  const r = Math.random() * 100;
  let cumulative = 0;
  for (const item of FORTUNES) {
    cumulative += item.prob;
    if (r < cumulative) return item;
  }
  return FORTUNES[FORTUNES.length - 1];
}

function createOmikujiResult() {
  const fortune = drawFortuneByProb();
  const member = pick(MEMBERS);
  const song = pick(SONGS);

  const categories = {};
  for (const cat of CATEGORIES) {
    categories[cat.key] = {
      rank: pick(cat.ranks),
      comment: pick(cat.comments)
    };
  }

  return {
    fortuneName: fortune.name,
    fortuneTheme: fortune.theme,
    fortuneMessage: pick(fortune.messages),
    luckyMember: member.name,
    luckyMemberComment: pick(member.comments),
    luckySong: song.title,
    luckySongComment: song.comment,
    categories
  };
}

function normalizeSavedResult(raw) {
  const fallbackSong = SONGS.find((s) => s.title === raw.luckySong);
  return {
    ...raw,
    luckySongComment: raw.luckySongComment || (fallbackSong ? fallbackSong.comment : "")
  };
}

function renderResult(result) {
  const data = normalizeSavedResult(result);

  document.body.className = data.fortuneTheme || "theme-default";
  document.getElementById("fortune-name").textContent = data.fortuneName;
  document.getElementById("fortune-message").textContent = data.fortuneMessage;
  document.getElementById("lucky-member").textContent = data.luckyMember;
  document.getElementById("lucky-member-comment").textContent = data.luckyMemberComment || "";
  document.getElementById("lucky-song").textContent = data.luckySong;
  document.getElementById("lucky-song-comment").textContent = data.luckySongComment || "";

  const grid = document.getElementById("fortunes-grid");
  grid.innerHTML = "";

  for (const cat of CATEGORIES) {
    const info = data.categories?.[cat.key] || { rank: "吉", comment: "" };
    const card = document.createElement("div");
    card.className = "fortune-item";

    const head = document.createElement("div");
    head.className = "fortune-item-head";

    const labelSpan = document.createElement("span");
    labelSpan.textContent = cat.label;

    const rankSpan = document.createElement("span");
    rankSpan.className = "fortune-rank";
    rankSpan.textContent = info.rank;

    const commentP = document.createElement("p");
    commentP.className = "fortune-item-comment";
    commentP.textContent = info.comment;

    head.append(labelSpan, rankSpan);
    card.append(head, commentP);
    grid.appendChild(card);
  }

  document.getElementById("top-screen").classList.add("hidden");
  document.getElementById("anim-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");
}

async function saveResultImage() {
  const statusEl = document.getElementById("status-msg");
  const area = document.getElementById("capture-area");
  if (typeof html2canvas !== "function") {
    statusEl.textContent = "画像保存ライブラリを読み込み中です。少し待ってからお試しください。";
    return;
  }

  statusEl.textContent = "画像を生成しています…";
  const canvas = await html2canvas(area, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff"
  });

  const link = document.createElement("a");
  link.download = "nswer-shrine-2027.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  statusEl.textContent = "画像を保存しました！X投稿時に添付してください。";
}

function buildShareText(fortuneName) {
  return [
    `🎍2027年のおみくじ結果は【${fortuneName}】でした！✨`,
    "",
    "今年もNMIXXと素敵な一年になりますように🕊",
    "",
    "みんなもぜひ占ってみてね！⤵︎",
    SITE_URL,
    "",
    "#NMIXX #NSWER #NSWER新春神社2027"
  ].join("\n");
}

async function shareToX(result) {
  await saveResultImage();
  const text = buildShareText(result.fortuneName);
  const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(intentUrl, "_blank", "noopener,noreferrer");
}

function spawnPetals() {
  const container = document.getElementById("petals");
  const glyphs = ["🌸", "✨", "❄️"];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement("span");
    el.className = "petal";
    el.textContent = glyphs[i % glyphs.length];
    el.style.left = `${(i * 8.5) % 100}%`;
    el.style.animationDuration = `${8 + (i % 5) * 2}s`;
    el.style.animationDelay = `${(i % 6) * -1.5}s`;
    container.appendChild(el);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  spawnPetals();

  let currentResult = null;
  const savedRaw = localStorage.getItem(STORAGE_KEY);
  if (savedRaw) {
    try {
      currentResult = JSON.parse(savedRaw);
      renderResult(currentResult);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  document.getElementById("draw-btn").addEventListener("click", () => {
    if (currentResult) {
      renderResult(currentResult);
      return;
    }

    document.getElementById("top-screen").classList.add("hidden");
    document.getElementById("anim-screen").classList.remove("hidden");

    setTimeout(() => {
      currentResult = createOmikujiResult();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentResult));
      renderResult(currentResult);
    }, 1300);
  });

  document.getElementById("save-img-btn").addEventListener("click", saveResultImage);
  document.getElementById("share-x-btn").addEventListener("click", () => {
    if (currentResult) shareToX(currentResult);
  });
});
