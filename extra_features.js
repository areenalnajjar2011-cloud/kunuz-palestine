// =========================================================================
// كنوز فلسطين - الميزات الإضافية الموحدة والمُصلحة بالكامل
// تطوير: المبرمجة أرين النجار
// =========================================================================

// 1. تنظيف أي أزرار أو نوافذ مكررة وإصلاح واجهة الميزات الإضافية
function initCleanExtraFeatures() {
  // إزالة الأزرار المكررة إن وُجدت في الواجهة الرئيسية
  const existingRows = document.querySelectorAll("#extraActionRow");
  if (existingRows.length > 1) {
    for (let i = 1; i < existingRows.length; i++) existingRows[i].remove();
  }

  // إزالة نوافذ مكررة إن وُجدت
  ["certificateModal", "detectiveModal"].forEach(id => {
    const els = document.querySelectorAll("#" + id);
    if (els.length > 1) {
      for (let i = 1; i < els.length; i++) els[i].remove();
    }
  });

  // التأكد من وجود نافذة الشهادة مع زر تحميل فعلي
  if (!document.getElementById("certificateModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div id="certificateModal" class="modal-overlay" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.88); z-index:9999; align-items:center; justify-content:center; padding:12px;">
        <div class="modal-card" style="background:#0b281c; border:3px solid #fbbf24; border-radius:18px; padding:16px; max-width:540px; width:100%; text-align:center; color:#fff;">
          <h2 style="color:#fbbf24; margin-bottom:6px; font-size:1.3rem;">🎓 شهادة حارس التراث</h2>
          <p style="font-size:0.9rem; margin-bottom:10px; color:#fef3c7;">شهادة تقدير رسمية باسمك قابلة للتحميل والمشاركة</p>
          <div style="width:100%; background:#061f12; border-radius:12px; border:2px solid #d97706; overflow:hidden; margin-bottom:12px;">
            <img id="certPreviewImg" src="" alt="معاينة الشهادة" style="width:100%; height:auto; display:block;">
          </div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button class="btn btn-gold" onclick="downloadCertificate()">📥 تحميل الشهادة كصورة</button>
            <button class="btn btn-outline" onclick="closeExtraModal('certificateModal')">إغلاق</button>
          </div>
        </div>
      </div>
    `);
  }

  // التأكد من وجود نافذة تحدي عدسة المحقق يوسف
  if (!document.getElementById("detectiveModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div id="detectiveModal" class="modal-overlay" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.88); z-index:9999; align-items:center; justify-content:center; padding:12px;">
        <div class="modal-card" style="background:#0b281c; border:3px solid #fbbf24; border-radius:18px; padding:16px; max-width:480px; width:100%; text-align:center; color:#fff;">
          <h2 style="color:#fbbf24; margin-bottom:6px; font-size:1.3rem;">🔍 تحدي عدسة المحقق يوسف</h2>
          <p id="detectiveClue" style="color:#fef3c7; font-size:0.95rem; margin-bottom:10px;">استخدم العدسة المكبرة لكشف المعلم الأثري!</p>
          <div style="position:relative; width:100%; height:190px; border-radius:14px; overflow:hidden; border:2px solid #d97706; margin-bottom:12px; background:#061f12;">
            <img id="detectiveImg" src="" alt="معلم غامض" style="width:100%; height:100%; object-fit:contain; filter:blur(10px) brightness(0.75); transition:filter 0.4s;">
            <div id="detectiveZoomBadge" style="position:absolute; bottom:8px; right:8px; background:rgba(11,40,28,0.92); color:#fbbf24; padding:4px 10px; border-radius:20px; font-size:0.82rem; border:1px solid #fbbf24;">ضبابية: 100%</div>
          </div>
          <button class="btn btn-outline" id="useLensBtn" onclick="useDetectiveLens()" style="margin-bottom:12px; width:100%;">🔎 تقريب العدسة المكبرة (-5 🫒)</button>
          <div id="detectiveOptions" style="display:flex; flex-direction:column; gap:8px;"></div>
          <button class="btn btn-outline" onclick="closeExtraModal('detectiveModal')" style="margin-top:12px; width:100%;">إغلاق التحدي</button>
        </div>
      </div>
    `);
  }

  // إضافة صف الأزرار مرة واحدة فقط إذا لم يكن موجوداً في game.html
  const hasCertBtn = document.querySelector("[onclick*='openCertificateModal']");
  const hasDetBtn = document.querySelector("[onclick*='openDetectiveModal']");
  const hubHero = document.querySelector(".hub-hero");
  if (hubHero && !hasCertBtn && !hasDetBtn && !document.getElementById("extraActionRow")) {
    hubHero.insertAdjacentHTML("beforeend", `
      <div id="extraActionRow" style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
        <button class="btn btn-gold" onclick="openCertificateModal()" style="flex:1; min-width:150px;">🎓 شهادة حارس التراث</button>
        <button class="btn btn-green" onclick="openDetectiveModal()" style="flex:1; min-width:150px;">🔍 عدسة المحقق يوسف</button>
      </div>
    `);
  }

  // حذف المحطة الرابعة المكررة من بوابة المدينة والاكتفاء بالمحطات الثلاث الأساسية
  const st4 = document.getElementById("station4Card");
  if (st4) st4.remove();
}

window.closeExtraModal = function(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "none";
};

// =========================================================================
// 2. رسم الشهادة وتحويلها لصورة واضحة فوراً (بدون مربع رمادي أبداً)
// =========================================================================
let generatedCertDataUrl = "";

window.openCertificateModal = function() {
  initCleanExtraFeatures();
  const modal = document.getElementById("certificateModal");
  if (!modal) return;
  modal.style.display = "flex";

  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 560;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  // خلفية خضراء ملكية
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#061f12");
  grad.addColorStop(0.5, "#14532d");
  grad.addColorStop(1, "#0b281c");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // إطارات ذهبية
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 6]);
  ctx.strokeRect(34, 34, w - 68, h - 68);
  ctx.setLineDash([]);

  // زخارف زوايا
  ctx.fillStyle = "#dc2626";
  [[50, 50], [w - 50, 50], [50, h - 50], [w - 50, h - 50]].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 14);
    ctx.lineTo(cx + 14, cy);
    ctx.lineTo(cx, cy + 14);
    ctx.lineTo(cx - 14, cy);
    ctx.closePath();
    ctx.fill();
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 34px Tahoma, Arial, sans-serif";
  ctx.fillText("شهادة حارس التراث الفلسطيني", w / 2, 105);

  ctx.fillStyle = "#fef3c7";
  ctx.font = "21px Tahoma, Arial, sans-serif";
  ctx.fillText("تمنح إدارة لعبة (كنوز فلسطين - رحلة وتحدي) هذه الشهادة إلى:", w / 2, 165);

  const playerName = (typeof gameState !== "undefined" && gameState.playerName)
    ? gameState.playerName
    : (localStorage.getItem("kp_playerName") || "رحّالة فلسطين");

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px Tahoma, Arial, sans-serif";
  ctx.fillText(playerName, w / 2, 230);

  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 180, 248);
  ctx.lineTo(w / 2 + 180, 248);
  ctx.stroke();

  const score = (typeof gameState !== "undefined") ? gameState.score : (localStorage.getItem("kp_score") || 0);
  const stations = (typeof gameState !== "undefined" && gameState.completedStations) ? gameState.completedStations : {};
  let doneCities = 0;
  Object.values(stations).forEach(st => {
    if (st.s1 && st.s2 && st.s3) doneCities++;
  });

  ctx.fillStyle = "#fef3c7";
  ctx.font = "20px Tahoma, Arial, sans-serif";
  ctx.fillText("تقديراً لجهوده في استكشاف المدن الفلسطينية وصون تاريخها وتراثها", w / 2, 305);

  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 23px Tahoma, Arial, sans-serif";
  ctx.fillText(`الرصيد: ${score} زيتونة  |  المدن المكتملة: ${doneCities} / 20 مدينة`, w / 2, 355);

  // ختم ذهبي
  ctx.beginPath();
  ctx.arc(w / 2, 430, 38, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(217, 119, 6, 0.3)";
  ctx.fill();
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 18px Tahoma, Arial, sans-serif";
  ctx.fillText("كنوز فلسطين", w / 2, 436);

  ctx.fillStyle = "#fef3c7";
  ctx.font = "bold 18px Tahoma, Arial, sans-serif";
  ctx.fillText("إنتاج وتطوير المبرمجة: أرين النجار — 2026", w / 2, 505);

  generatedCertDataUrl = canvas.toDataURL("image/png");
  const imgPreview = document.getElementById("certPreviewImg");
  if (imgPreview) imgPreview.src = generatedCertDataUrl;
};

window.downloadCertificate = function() {
  if (!generatedCertDataUrl) window.openCertificateModal();
  const link = document.createElement("a");
  link.download = "شهادة_حارس_التراث_كنوز_فلسطين.png";
  link.href = generatedCertDataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// =========================================================================
// 3. تحدي عدسة المحقق يوسف (يعمل دائماً بصورة مدمجة ذاتية)
// =========================================================================
const DETECTIVE_CASES = [
  {
    clue: "الفصل الأول (القدس): قبة ذهبية شامخة تتوسط ساحات المسجد الأقصى المبارك.",
    answer: "قبة الصخرة المشرفة",
    options: ["قبة الصخرة المشرفة", "قلعة صفد", "قصر هشام"],
    cityName: "القدس الشريف",
    emoji: "🕌"
  },
  {
    clue: "الفصل الثاني (الخليل): مدينة عريقة اشتهرت بصناعة الزجاج الأزرق اليدوي والحرم الإبراهيمي.",
    answer: "مدينة الخليل",
    options: ["مدينة الخليل", "مدينة حيفا", "مدينة طبريا"],
    cityName: "الخليل",
    emoji: "🍇"
  },
  {
    clue: "الفصل الثالث (أريحا): قصر أموي أثري يضم لوحة فسيفساء شجرة الحياة في أقدم مدينة بالتاريخ.",
    answer: "قصر هشام في أريحا",
    options: ["قصر هشام في أريحا", "برج ساعة يافا", "خان العمدان"],
    cityName: "أريحا",
    emoji: "🌴"
  },
  {
    clue: "الفصل الرابع (عكا): مدينة الأسوار المنيعة التي تضم نفق الفرسان السري ومسجد الجزار.",
    answer: "مدينة عكا",
    options: ["مدينة عكا", "مدينة بئر السبع", "مدينة جنين"],
    cityName: "عكا",
    emoji: "🏰"
  },
  {
    clue: "الفصل الخامس (حيفا): برج الساعة العثماني في ساحة الجرينة عند سفح جبل الكرمل.",
    answer: "برج الساعة في حيفا",
    options: ["برج الساعة في حيفا", "المسجد الأبيض بالرملة", "جسر جنداس"],
    cityName: "حيفا",
    emoji: "⛰️"
  },
  {
    clue: "الفصل السادس (صفد): قلعة تاريخية بناها الظاهر بيبرس فوق أعلى مدن فلسطين ارتفاعاً.",
    answer: "قلعة صفد",
    options: ["قلعة صفد", "قصر الباشا بغزة", "كنيسة المهد"],
    cityName: "صفد",
    emoji: "☁️"
  }
];

function makeDetectiveSvg(title, emoji) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 260" width="500" height="260">
    <rect width="500" height="260" fill="#14532d"/>
    <circle cx="250" cy="110" r="75" fill="rgba(251,191,36,0.2)"/>
    <text x="250" y="130" font-size="80" text-anchor="middle">${emoji}</text>
    <text x="250" y="215" font-family="Tahoma, Arial" font-size="28" font-weight="bold" fill="#fbbf24" text-anchor="middle">${title}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

let currentBlur = 10;
let currentCase = null;

window.openDetectiveModal = function() {
  initCleanExtraFeatures();
  currentBlur = 10;
  currentCase = DETECTIVE_CASES[Math.floor(Math.random() * DETECTIVE_CASES.length)];

  const clueEl = document.getElementById("detectiveClue");
  const imgEl = document.getElementById("detectiveImg");
  const badgeEl = document.getElementById("detectiveZoomBadge");
  const optsDiv = document.getElementById("detectiveOptions");
  const modal = document.getElementById("detectiveModal");

  if (!modal || !imgEl || !optsDiv) return;

  clueEl.textContent = currentCase.clue;
  imgEl.src = makeDetectiveSvg(currentCase.cityName, currentCase.emoji);
  imgEl.style.filter = `blur(${currentBlur}px) brightness(0.75)`;
  badgeEl.textContent = "ضبابية: 100%";

  optsDiv.innerHTML = "";
  const shuffled = [...currentCase.options].sort(() => Math.random() - 0.5);

  shuffled.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => {
      if (opt === currentCase.answer) {
        imgEl.style.filter = "blur(0px) brightness(1)";
        badgeEl.textContent = "تم الكشف! ✅";
        if (typeof gameState !== "undefined") {
          gameState.score += 25;
          if (typeof saveGameState === "function") saveGameState();
        }
        if (typeof playTone === "function") playTone(780, 0.25);
        setTimeout(() => {
          alert("🔍 أحسنت أيها المحقق! كشفت اللغز وحصلت على 25 زيتونة 🫒");
          closeExtraModal("detectiveModal");
        }, 350);
      } else {
        if (typeof playTone === "function") playTone(200, 0.3, "sawtooth");
        btn.style.background = "#991b1b";
        btn.disabled = true;
      }
    };
    optsDiv.appendChild(btn);
  });

  modal.style.display = "flex";
};

window.useDetectiveLens = function() {
  if (typeof gameState !== "undefined" && gameState.score < 5) {
    alert("تحتاج إلى 5 زيتونات لاستخدام العدسة المكبرة!");
    return;
  }
  if (typeof gameState !== "undefined") {
    gameState.score -= 5;
    if (typeof saveGameState === "function") saveGameState();
  }
  currentBlur = Math.max(0, currentBlur - 4);
  const imgEl = document.getElementById("detectiveImg");
  if (imgEl) imgEl.style.filter = `blur(${currentBlur}px) brightness(0.95)`;
  const pct = Math.round((currentBlur / 10) * 100);
  const badgeEl = document.getElementById("detectiveZoomBadge");
  if (badgeEl) badgeEl.textContent = `ضبابية: ${pct}%`;
};

window.addEventListener("DOMContentLoaded", initCleanExtraFeatures);
