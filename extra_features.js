/ =========================================================================
// كنوز فلسطين - الميزات الإضافية الموحدة (النسخة الملكية الفاخرة)
// تطوير: المبرمجة أرين النجار
// =========================================================================

function initCleanExtraFeatures() {
  // 1. تنظيف أي أزرار أو نوافذ مكررة
  const existingRows = document.querySelectorAll("#extraActionRow");
  for (let i = 1; i < existingRows.length; i++) existingRows[i].remove();

  ["certificateModal", "detectiveModal"].forEach(id => {
    const els = document.querySelectorAll("#" + id);
    for (let i = 1; i < els.length; i++) els[i].remove();
  });

  // 2. نافذة الشهادة الملكية
  if (!document.getElementById("certificateModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div id="certificateModal" class="modal-overlay" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.9); z-index:9999; align-items:center; justify-content:center; padding:12px; backdrop-filter:blur(5px);">
        <div class="modal-card" style="background:linear-gradient(145deg, #071e12, #0d3320); border:3px solid #fbbf24; border-radius:20px; padding:18px; max-width:600px; width:100%; text-align:center; color:#fff; box-shadow:0 0 35px rgba(251,191,36,0.35);">
          <h2 style="color:#fbbf24; margin-bottom:4px; font-size:1.4rem;">👑 شهادة حارس التراث الملكية</h2>
          <p style="font-size:0.9rem; margin-bottom:12px; color:#fef3c7;">شهادة تقدير رسمية فاخرة باسمك مع ختم وأيقونة اللعبة</p>
          <div style="width:100%; background:#04140c; border-radius:14px; border:2px solid #d97706; overflow:hidden; margin-bottom:14px; box-shadow:0 10px 25px rgba(0,0,0,0.6);">
            <img id="certPreviewImg" src="" alt="معاينة الشهادة" style="width:100%; height:auto; display:block;">
          </div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button class="btn btn-gold" onclick="downloadCertificate()" style="font-weight:bold; padding:10px 20px;">📥 تحميل الشهادة عالية الجودة (HD)</button>
            <button class="btn btn-outline" onclick="closeExtraModal('certificateModal')">إغلاق</button>
          </div>
        </div>
      </div>
    `);
  }

  // 3. نافذة تحدي عدسة المحقق يوسف
  if (!document.getElementById("detectiveModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div id="detectiveModal" class="modal-overlay" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.88); z-index:9999; align-items:center; justify-content:center; padding:12px;">
        <div class="modal-card" style="background:#0b281c; border:3px solid #fbbf24; border-radius:18px; padding:16px; max-width:480px; width:100%; text-align:center; color:#fff;">
          <h2 style="color:#fbbf24; margin-bottom:6px; font-size:1.3rem;">🔍 تحدي عدسة المحقق يوسف</h2>
          <p id="detectiveClue" style="color:#fef3c7; font-size:0.95rem; margin-bottom:10px;">استخدم العدسة المكبرة لكشف المعلم الأثري!</p>
          <div style="position:relative; width:100%; height:200px; border-radius:14px; overflow:hidden; border:2px solid #d97706; margin-bottom:12px; background:#061f12;">
            <img id="detectiveImg" src="" alt="معلم غامض" style="width:100%; height:100%; object-fit:cover; filter:blur(12px) brightness(0.75); transition:filter 0.4s;">
            <div id="detectiveZoomBadge" style="position:absolute; bottom:8px; right:8px; background:rgba(11,40,28,0.92); color:#fbbf24; padding:4px 10px; border-radius:20px; font-size:0.82rem; border:1px solid #fbbf24;">ضبابية: 100%</div>
          </div>
          <button class="btn btn-outline" id="useLensBtn" onclick="useDetectiveLens()" style="margin-bottom:12px; width:100%;">🔎 تقريب العدسة المكبرة (-5 🫒)</button>
          <div id="detectiveOptions" style="display:flex; flex-direction:column; gap:8px;"></div>
          <button class="btn btn-outline" onclick="closeExtraModal('detectiveModal')" style="margin-top:12px; width:100%;">إغلاق التحدي</button>
        </div>
      </div>
    `);
  }

  // 4. إضافة صف الأزرار مرة واحدة فقط
  const hasCertBtn = document.querySelector("[onclick*='openCertificateModal']");
  const hasDetBtn = document.querySelector("[onclick*='openDetectiveModal']");
  const hubHero = document.querySelector(".hub-hero");
  if (hubHero && !hasCertBtn && !hasDetBtn && !document.getElementById("extraActionRow")) {
    hubHero.insertAdjacentHTML("beforeend", `
      <div id="extraActionRow" style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
        <button class="btn btn-gold" onclick="openCertificateModal()" style="flex:1; min-width:150px;">👑 شهادة حارس التراث</button>
        <button class="btn btn-green" onclick="openDetectiveModal()" style="flex:1; min-width:150px;">🔍 عدسة المحقق يوسف</button>
      </div>
    `);
  }

  const st4 = document.getElementById("station4Card");
  if (st4) st4.remove();
}

window.closeExtraModal = function(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "none";
};

// =========================================================================
// 2. رسم الشهادة الملكية الفاخرة مع أيقونة اللعبة والتطريز الفلسطيني
// =========================================================================
let generatedCertDataUrl = "";

// دالة مساعدة لرسم أيقونة اللعبة الرسمية (درع ذهبي + قبة الصخرة + غصن زيتون)
function drawGameEmblem(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // هالة ضوئية خلف الأيقونة
  const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 75);
  glow.addColorStop(0, "rgba(251, 191, 36, 0.55)");
  glow.addColorStop(1, "rgba(251, 191, 36, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 75, 0, Math.PI * 2);
  ctx.fill();

  // شكل الدرع الملكي
  ctx.beginPath();
  ctx.moveTo(0, -58);
  ctx.lineTo(48, -42);
  ctx.lineTo(44, 15);
  ctx.quadraticCurveTo(36, 48, 0, 64);
  ctx.quadraticCurveTo(-36, 48, -44, 15);
  ctx.lineTo(-48, -42);
  ctx.closePath();

  const shieldGrad = ctx.createLinearGradient(0, -58, 0, 64);
  shieldGrad.addColorStop(0, "#14532d");
  shieldGrad.addColorStop(1, "#052e16");
  ctx.fillStyle = shieldGrad;
  ctx.fill();

  ctx.lineWidth = 4;
  ctx.strokeStyle = "#fbbf24";
  ctx.stroke();

  // قبة الصخرة الذهبية داخل الدرع
  ctx.fillStyle = "#fbbf24";
  ctx.beginPath();
  ctx.arc(0, -6, 22, Math.PI, 0);
  ctx.fill();

  // الهلال أعلى القبة
  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(0, -38);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2, -39, 4, 0.3 * Math.PI, 1.7 * Math.PI);
  ctx.stroke();

  // جسم المسجد الثماني
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(-26, -6, 52, 22);
  ctx.fillStyle = "#0284c7"; // لمسة القيشاني الأزرق
  ctx.fillRect(-26, -6, 52, 6);

  // أغصان زيتون ذهبية على الجانبين
  ctx.strokeStyle = "#4ade80";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 8, 34, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

// دالة مساعدة لرسم زخرفة التطريز الفلسطيني على الجانبين
function drawTatreezBorder(ctx, x, yStart, yEnd) {
  const step = 28;
  for (let y = yStart; y < yEnd; y += step) {
    // معين أحمر مطرز
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.moveTo(x, y - 9);
    ctx.lineTo(x + 9, y);
    ctx.lineTo(x, y + 9);
    ctx.lineTo(x - 9, y);
    ctx.closePath();
    ctx.fill();

    // قلب ذهبي صغير
    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(x - 2.5, y - 2.5, 5, 5);

    // نقاط خضراء وبيضاء
    ctx.fillStyle = "#22c55e";
    ctx.fillRect(x - 12, y - 2, 3, 4);
    ctx.fillRect(x + 9, y - 2, 3, 4);
  }
}

window.openCertificateModal = function() {
  initCleanExtraFeatures();
  const modal = document.getElementById("certificateModal");
  if (!modal) return;
  modal.style.display = "flex";

  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 850;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  // 1. خلفية زمردية ملكية متدرجة
  const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, 750);
  bgGrad.addColorStop(0, "#114228");
  bgGrad.addColorStop(0.6, "#082616");
  bgGrad.addColorStop(1, "#03120a");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. علامة مائية خفيفة في الخلفية (نجوم هندسية إسلامية)
  ctx.save();
  ctx.strokeStyle = "rgba(251, 191, 36, 0.05)";
  ctx.lineWidth = 2;
  for (let i = 1; i <= 5; i++) {
    ctx.beginPath();
    ctx.arc(w / 2, h / 2 + 30, i * 85, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 3. الإطار الذهبي المزدوج الفاخر
  const goldGrad = ctx.createLinearGradient(0, 0, w, h);
  goldGrad.addColorStop(0, "#fef08a");
  goldGrad.addColorStop(0.5, "#d97706");
  goldGrad.addColorStop(1, "#fbbf24");

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 12;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(44, 44, w - 88, h - 88);

  // 4. شريط التطريز الفلسطيني على اليمين واليسار
  drawTatreezBorder(ctx, 72, 90, h - 90);
  drawTatreezBorder(ctx, w - 72, 90, h - 90);

  // 5. أيقونة اللعبة الرسمية في الأعلى
  drawGameEmblem(ctx, w / 2, 118, 1.15);

  // اسم اللعبة تحت الأيقونة
  ctx.textAlign = "center";
  ctx.fillStyle = "#fde68a";
  ctx.font = "bold 20px Tahoma, Arial, sans-serif";
  ctx.fillText("★ لعبة كنوز فلسطين — رحلة وتحدي ★", w / 2, 208);

  // 6. عنوان الشهادة الرئيسي
  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 48px Tahoma, Arial, sans-serif";
  ctx.shadowColor = "rgba(0, 0, 0, 0.7)";
  ctx.shadowBlur = 8;
  ctx.fillText("شهادة حارس التراث الفلسطيني", w / 2, 272);
  ctx.shadowBlur = 0;

  // خط فاصل مزخرف
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 260, 292);
  ctx.lineTo(w / 2 + 260, 292);
  ctx.stroke();

  // نص التقديم
  ctx.fillStyle = "#f3f4f6";
يُرجى استخدام الرمز البرمجي بحذر.
ctx.font = "25px Tahoma, Arial, sans-serif";
ctx.fillText("تتشرف إدارة اللعبة بمنح هذه الوثيقة التقديرية الرفيعة إلى الرحّالة:", w / 2, 345);
// 7. اسم اللاعب بخط ذهبي بارز داخل شريط أنيق
const playerName = (typeof gameState !== "undefined" && gameState.playerName)
? gameState.playerName
: (localStorage.getItem("kp_playerName") || "رحّالة فلسطين البطل");
ctx.fillStyle = "rgba(251, 191, 36, 0.12)";
ctx.fillRect(w / 2 - 320, 368, 640, 76);
ctx.strokeStyle = "rgba(251, 191, 36, 0.5)";
ctx.lineWidth = 1.5;
ctx.strokeRect(w / 2 - 320, 368, 640, 76);
ctx.fillStyle = "#ffffff";
ctx.font = "bold 48px Tahoma, Arial, sans-serif";
ctx.fillText(playerName, w / 2, 422);
// 8. حساب الإنجازات وتحديد الرتبة
const score = (typeof gameState !== "undefined") ? gameState.score : (localStorage.getItem("kp_score") || 0);
const stations = (typeof gameState !== "undefined" && gameState.completedStations) ? gameState.completedStations : {};
let doneCities = 0;
Object.values(stations).forEach(st => {
if (st.s1 && st.s2 && st.s3) doneCities++;
});
let rankTitle = "حارس التراث الواعد 🌿";
if (doneCities >= 15) rankTitle = "سفير التراث الفلسطيني الأعلى 👑";
else if (doneCities >= 8) rankTitle = "فارس المدن والآثار الذهبي ⚔️";
else if (doneCities >= 3) rankTitle = "مستكشف الكنوز المعتمد 🧭";
ctx.fillStyle = "#fef3c7";
ctx.font = "23px Tahoma, Arial, sans-serif";
ctx.fillText("تقديراً لتميزه في استكشاف المدن الفلسطينية وصون تاريخها ومعالمها العريقة", w / 2, 495);
// 9. بطاقة الإحصائيات والرتبة
ctx.fillStyle = "#fbbf24";
ctx.font = "bold 26px Tahoma, Arial, sans-serif";
ctx.fillText(الرتبة المكتسبة: ${rankTitle}, w / 2, 548);
ctx.fillStyle = "#86efac";
ctx.font = "bold 24px Tahoma, Arial, sans-serif";
ctx.fillText(الرصيد: ${score} زيتونة 🫒 | المدن المكتملة: ${doneCities} / 20 مدينة 🏛️, w / 2, 594);
// 10. التذييل والختم الملكي
const today = new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
// جهة اليمين: التوقيع
ctx.textAlign = "right";
ctx.fillStyle = "#fde68a";
ctx.font = "bold 20px Tahoma, Arial, sans-serif";
ctx.fillText("تطوير وإشراف:", w - 130, 710);
ctx.fillStyle = "#ffffff";
ctx.font = "bold 22px Tahoma, Arial, sans-serif";
ctx.fillText("المبرمجة أرين النجار", w - 130, 742);
// جهة اليسار: التاريخ
ctx.textAlign = "left";
ctx.fillStyle = "#fde68a";
ctx.font = "bold 20px Tahoma, Arial, sans-serif";
ctx.fillText("تاريخ الإصدار:", 130, 710);
ctx.fillStyle = "#ffffff";
ctx.font = "21px Tahoma, Arial, sans-serif";
ctx.fillText(today, 130, 742);
// المنتصف: ختم الشمع الأحمر والذهب
ctx.save();
ctx.translate(w / 2, 722);
ctx.beginPath();
ctx.arc(0, 0, 52, 0, Math.PI * 2);
ctx.fillStyle = "#991b1b";
ctx.fill();
ctx.lineWidth = 4;
ctx.strokeStyle = "#fbbf24";
ctx.stroke();
ctx.beginPath();
ctx.arc(0, 0, 42, 0, Math.PI * 2);
ctx.lineWidth = 1.5;
ctx.setLineDash([4, 4]);
ctx.stroke();
ctx.setLineDash([]);
ctx.textAlign = "center";
ctx.fillStyle = "#fef08a";
ctx.font = "bold 17px Tahoma, Arial, sans-serif";
ctx.fillText("ختم معتمد", 0, -5);
ctx.fillStyle = "#ffffff";
ctx.font = "bold 15px Tahoma, Arial, sans-serif";
ctx.fillText("كنوز فلسطين", 0, 18);
ctx.restore();
generatedCertDataUrl = canvas.toDataURL("image/png");
const imgPreview = document.getElementById("certPreviewImg");
if (imgPreview) imgPreview.src = generatedCertDataUrl;
};
window.downloadCertificate = function() {
if (!generatedCertDataUrl) window.openCertificateModal();
const link = document.createElement("a");
link.download = "شهادة_حارس_التراث_الملكية_كنوز_فلسطين.png";
link.href = generatedCertDataUrl;
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
};
// =========================================================================
// 3. تحدي عدسة المحقق يوسف
// =========================================================================
const DETECTIVE_CASES = [
{ clue: "الفصل الأول (القدس): قبة ذهبية شامخة تتوسط ساحات المسجد الأقصى المبارك.", answer: "قبة الصخرة المشرفة", options: ["قبة الصخرة المشرفة", "قلعة صفد", "قصر هشام"], image: "images/dome_of_rock" },
{ clue: "الفصل الثاني (الخليل): مدينة عريقة اشتهرت بصناعة الزجاج الأزرق اليدوي والحرم الإبراهيمي.", answer: "مدينة الخليل", options: ["مدينة الخليل", "مدينة حيفا", "مدينة طبريا"], image: "images/hebron" },
{ clue: "الفصل الثالث (أريحا): قصر أموي أثري يضم لوحة فسيفساء شجرة الحياة في أقدم مدينة بالتاريخ.", answer: "قصر هشام في أريحا", options: ["قصر هشام في أريحا", "برج ساعة يافا", "خان العمدان"], image: "images/hisham_palace" },
{ clue: "الفصل الرابع (عكا): مدينة الأسوار المنيعة التي تضم نفق الفرسان السري ومسجد الجزار.", answer: "مدينة عكا", options: ["مدينة عكا", "مدينة بئر السبع", "مدينة جنين"], image: "images/acre" },
{ clue: "الفصل الخامس (حيفا): برج الساعة العثماني في ساحة الجرينة عند سفح جبل الكرمل.", answer: "برج الساعة في حيفا", options: ["برج الساعة في حيفا", "المسجد الأبيض بالرملة", "جسر جنداس"], image: "images/haifa_clock" },
{ clue: "الفصل السادس (صفد): قلعة تاريخية بناها الظاهر بيبرس فوق أعلى مدن فلسطين ارتفاعاً.", answer: "قلعة صفد", options: ["قلعة صفد", "قصر الباشا بغزة", "كنيسة المهد"], image: "images/safed_citadel" }
];
let currentBlur = 12;
let currentCase = null;
function loadSmartImage(imgElement, basePath) {
const exts = [".jpg", ".png", ".jpeg", ".webp"];
let idx = 0;
imgElement.onerror = function() {
idx++;
if (idx < exts.length) imgElement.src = basePath + exts.at(idx);
};
imgElement.src = basePath + exts.at(0);
}
window.openDetectiveModal = function() {
initCleanExtraFeatures();
currentBlur = 12;
currentCase = DETECTIVE_CASES.at(Math.floor(Math.random() * DETECTIVE_CASES.length));
const clueEl = document.getElementById("detectiveClue");
const imgEl = document.getElementById("detectiveImg");
const badgeEl = document.getElementById("detectiveZoomBadge");
const optsDiv = document.getElementById("detectiveOptions");
const modal = document.getElementById("detectiveModal");
const lensBtn = document.getElementById("useLensBtn");
if (!modal || !imgEl || !optsDiv) return;
clueEl.textContent = currentCase.clue;
imgEl.style.objectFit = "cover";
imgEl.style.setProperty("filter", "blur(" + currentBlur + "px) brightness(0.75)", "important");
loadSmartImage(imgEl, currentCase.image);
if (badgeEl) badgeEl.textContent = "ضبابية: 100%";
if (lensBtn) {
lensBtn.disabled = false;
lensBtn.textContent = "🔎 تقريب العدسة المكبرة (-5 🫒)";
}
optsDiv.innerHTML = "";
const shuffled = [...currentCase.options].sort(() => Math.random() - 0.5);
shuffled.forEach(opt => {
const btn = document.createElement("button");
btn.className = "option-btn";
btn.textContent = opt;
btn.onclick = () => {
if (opt === currentCase.answer) {
currentBlur = 0;
imgEl.style.setProperty("filter", "blur(0px) brightness(1)", "important");
if (badgeEl) badgeEl.textContent = "تم الكشف! ✅";
if (typeof gameState !== "undefined") {
gameState.score += 25;
if (typeof saveGameState === "function") saveGameState();
if (typeof updateHUD === "function") updateHUD();
}
if (typeof playTone === "function") playTone(780, 0.25);
setTimeout(() => {
alert("🔍 أحسنت أيها المحقق! كشفت اللغز وحصلت على 25 زيتونة 🫒");
closeExtraModal("detectiveModal");
}, 400);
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
const imgEl = document.getElementById("detectiveImg");
const badgeEl = document.getElementById("detectiveZoomBadge");
const lensBtn = document.getElementById("useLensBtn");
if (!imgEl || currentBlur <= 0) return;
if (typeof gameState !== "undefined" && typeof gameState.score === "number") {
if (gameState.score < 5) {
alert("تحتاج إلى 5 زيتونات لاستخدام العدسة المكبرة!");
return;
}
gameState.score -= 5;
if (typeof saveGameState === "function") saveGameState();
if (typeof updateHUD === "function") updateHUD();
}
currentBlur = Math.max(0, currentBlur - 4);
const brightness = currentBlur === 0 ? 1 : 0.88;
imgEl.style.setProperty("filter", "blur(" + currentBlur + "px) brightness(" + brightness + ")", "important");
const pct = Math.round((currentBlur / 12) * 100);
if (badgeEl) badgeEl.textContent = pct === 0 ? "الرؤية واضحة 100% 👁️" : "ضبابية: " + pct + "%";
if (currentBlur === 0 && lensBtn) {
lensBtn.disabled = true;
lensBtn.textContent = "✅ تم توضيح الصورة بالكامل";
}
};
window.addEventListener("DOMContentLoaded", initCleanExtraFeatures);
