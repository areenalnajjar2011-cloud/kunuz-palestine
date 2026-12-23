// =========================================================================
// كنوز فلسطين - المحرك الشامل المستقل (يضمن ظهور المدن الـ 20 + المحطات الثلاث)
// تطوير: المبرمجة أرين النجار
// =========================================================================

// 1. دالة رسم بطاقة فنية مدمجة لكل مدينة (تعمل 100% بدون إنترنت أو ملفات خارجية)
function createCitySvgDataUri(cityName, region, bg1, bg2, iconEmoji) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320" width="600" height="320">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="320" fill="url(#g)"/>
    <circle cx="500" cy="70" r="90" fill="rgba(251,191,36,0.12)"/>
    <circle cx="100" cy="260" r="110" fill="rgba(255,255,255,0.06)"/>
    <rect x="16" y="16" width="568" height="288" rx="18" fill="none" stroke="#fbbf24" stroke-width="3" stroke-dasharray="10 6"/>
    <text x="300" y="130" font-size="72" text-anchor="middle">${iconEmoji}</text>
    <text x="300" y="205" font-family="Segoe UI, Tahoma, sans-serif" font-size="38" font-weight="bold" fill="#fef3c7" text-anchor="middle">${cityName}</text>
    <rect x="220" y="230" width="160" height="34" rx="17" fill="#d97706"/>
    <text x="300" y="253" font-family="Segoe UI, Tahoma, sans-serif" font-size="18" font-weight="bold" fill="#0b281c" text-anchor="middle">${region}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// 2. قائمة المدن الـ 20 مدمجة مباشرة في المحرك لضمان عدم اختفائها أبداً
const BUILTIN_CITIES_LIST = [
  { name: "القدس الشريف", region: "الوسط", icon: "🕌", fact: "عاصمة فلسطين الأبدية، تضم المسجد الأقصى المبارك وقبة الصخرة وكنيسة القيامة.", img: createCitySvgDataUri("القدس الشريف", "الوسط", "#064e3b", "#b45309", "🕌") },
  { name: "حيفا", region: "الساحل الشمالي", icon: "⛰️", fact: "عروس الكرمل، مدينة ساحلية جميلة يلتقي فيها جبل الكرمل بمياه البحر الأبيض المتوسط.", img: createCitySvgDataUri("حيفا", "الساحل الشمالي", "#0f766e", "#1e3a8a", "⛰️") },
  { name: "يافا", region: "الساحل الأوسط", icon: "🍊", fact: "عروس البحر وأقدم موانئ العالم، اشتهرت عالمياً ببرتقالها الفاخر وحي العجمي العريق.", img: createCitySvgDataUri("يافا", "الساحل الأوسط", "#c2410c", "#0369a1", "🍊") },
  { name: "الخليل", region: "الجنوب", icon: "🍇", fact: "مدينة خليل الرحمن، تضم المسجد الإبراهيمي وتشتهر بصناعة الزجاج والخزف والعنب.", img: createCitySvgDataUri("الخليل", "الجنوب", "#581c87", "#9a3412", "🍇") },
  { name: "غزة هاشم", region: "الساحل الجنوبي", icon: "🌊", fact: "بوابة فلسطين الجنوبية، تضم المسجد العمري الكبير وقصر الباشا وتشتهر بصناعة الفخار.", img: createCitySvgDataUri("غزة هاشم", "الساحل الجنوبي", "#0369a1", "#14532d", "🌊") },
  { name: "نابلس", region: "الشمال", icon: "🧼", fact: "جبل النار الواقعة بين جرزيم وعيبال، عريقة بصناعة الصابون النابلسي والكنافة.", img: createCitySvgDataUri("نابلس", "الشمال", "#14532d", "#a16207", "🧼") },
  { name: "عكا", region: "الساحل الشمالي", icon: "🏰", fact: "مدينة الأسوار المنيعة التي صمدت أمام الغزاة، تضم مسجد الجزار وخان العمدان ونفق الفرسان.", img: createCitySvgDataUri("عكا", "الساحل الشمالي", "#1e40af", "#92400e", "🏰") },
  { name: "صفد", region: "الجليل الأعلى", icon: "☁️", fact: "عروس الجليل وأعلى مدن فلسطين ارتفاعاً، تتوسطها قلعة الظاهر بيبرس التاريخية.", img: createCitySvgDataUri("صفد", "الجليل الأعلى", "#1e3a8a", "#065f46", "☁️") },
  { name: "طبريا", region: "الجليل الشرقي", icon: "🚤", fact: "لؤلؤة الجليل على ضفاف بحيرة طبريا (أخفض بحيرة عذبة في العالم) وينابيعها الساخنة.", img: createCitySvgDataUri("طبريا", "الجليل الشرقي", "#0e7490", "#115e59", "🚤") },
  { name: "الناصرة", region: "الجليل الأسفل", icon: "⛪", fact: "عاصمة الجليل، تضم كنيسة البشارة التاريخية وتطل على سهول مرج ابن عامر الخصبة.", img: createCitySvgDataUri("الناصرة", "الجليل الأسفل", "#166534", "#854d0e", "⛪") },
  { name: "بيت لحم", region: "الوسط", icon: "⭐", fact: "مدينة السلام والمهد، تضم كنيسة المهد ومدرجات بتير وتشتهر بالحفر على خشب الزيتون.", img: createCitySvgDataUri("بيت لحم", "الوسط", "#78350f", "#14532d", "⭐") },
  { name: "جنين", region: "الشمال", icon: "🌾", fact: "عروس مرج ابن عامر وأخصب سهول فلسطين الزراعية، تضم كنيسة برقين التاريخية.", img: createCitySvgDataUri("جنين", "الشمال", "#15803d", "#4d7c0f", "🌾") },
  { name: "طولكرم", region: "الشمال الغربي", icon: "🌳", fact: "جبل الكروم والبساتين، تحتضن جامعة فلسطين التقنية خضوري وتشتهر بزراعة الزيتون.", img: createCitySvgDataUri("طولكرم", "الشمال الغربي", "#166534", "#0f766e", "🌳") },
  { name: "قلقيلية", region: "السهل الساحلي", icon: "🍈", fact: "مدينة البيارات والآبار الجوفية، تشتهر بزراعة الجوافة وتضم حديقة الحيوانات الوطنية.", img: createCitySvgDataUri("قلقيلية", "السهل الساحلي", "#047857", "#b45309", "🍈") },
  { name: "أريحا", region: "الأغوار", icon: "🌴", fact: "مدينة القمر وأقدم مدينة مسوّرة في التاريخ البشري، تضم تل السلطان وقصر هشام.", img: createCitySvgDataUri("أريحا", "الأغوار", "#9a3412", "#ca8a04", "🌴") },
  { name: "رام الله والبيرة", region: "الوسط", icon: "📖", fact: "مركز ثقافي وفني نابض، تضم متحف الشاعر محمود درويش وجامعة بيرزيت العريقة.", img: createCitySvgDataUri("رام الله والبيرة", "الوسط", "#1e3a8a", "#047857", "📖") },
  { name: "اللد", region: "السهل الساحلي", icon: "🌉", fact: "مدينة جسر جنداس المملوكي ومفترق سكك الحديد التاريخي في قلب السهل الساحلي.", img: createCitySvgDataUri("اللد", "السهل الساحلي", "#7c2d12", "#1d4ed8", "🌉") },
  { name: "الرملة", region: "السهل الساحلي", icon: "🗼", fact: "المدينة الأموية العريقة التي أسسها سليمان بن عبد الملك، تشتهر بالمسجد الأبيض.", img: createCitySvgDataUri("الرملة", "السهل الساحلي", "#a16207", "#1e3a8a", "🗼") },
  { name: "بئر السبع", region: "النقب", icon: "🐪", fact: "عاصمة النقب وبوابة الصحراء الفلسطينية، عُرفت بآبارها السبع وسوق الخميس الشعبي.", img: createCitySvgDataUri("بئر السبع", "النقب", "#b45309", "#78350f", "🐪") },
  { name: "بيسان الحصينة", region: "الأغوار الشمالية", icon: "🏛️", fact: "سيدة الغور وأرض الينابيع، تضم المدرج الروماني الضخم وشهدت معركة عين جالوت.", img: createCitySvgDataUri("بيسان الحصينة", "الأغوار الشمالية", "#065f46", "#92400e", "🏛️") }
];

if (!window.CITIES_LIST || !window.CITIES_LIST.length) {
  window.CITIES_LIST = BUILTIN_CITIES_LIST;
}

// 3. قاعدة البيانات الاحتياطية المدمجة للمحطة الأولى (تعمل دائماً حتى لو فُرّغ levels_data.js)
const FALLBACK_LEVEL1_DATA = [
  { city: "القدس الشريف", questions: [
    { q: "ما اسم القبة الذهبية الشهيرة داخل المسجد الأقصى المبارك؟", o: ["قبة الصخرة المشرفة", "قبة السلسلة", "القبة النحوية"], c: 0, type: "معالم" },
    { q: "ما اسم الباب الذي دخل منه الخليفة عمر بن الخطاب رضي الله عنه إلى القدس؟", o: ["باب الخليل", "باب العامود", "باب الأسباط"], c: 0, type: "تاريخ" },
    { q: "كم عدد أبواب المسجد الأقصى المفتوحة حالياً؟", o: ["10 أبواب", "7 أبواب", "15 باباً"], c: 0, type: "دين" },
    { q: "ما اسم الجبل الذي يطل على البلدة القديمة في القدس من الجهة الشرقية؟", o: ["جبل الزيتون", "جبل الكرمل", "جبل جرزيم"], c: 0, type: "جغرافيا" },
    { q: "ما اسم الحائط الواقع في الجهة الغربية للمسجد الأقصى؟", o: ["حائط البراق", "سور عكا", "حائط المبكى"], c: 0, type: "دين" }
  ]},
  { city: "حيفا", questions: [
    { q: "ما اسم الجبل الأخضر الشامخ الذي تتربع عليه مدينة حيفا؟", o: ["جبل الكرمل", "جبل الجرمق", "جبل عيبال"], c: 0, type: "جغرافيا" },
    { q: "على أي بحر تطل مدينة حيفا الساحلية؟", o: ["البحر الأبيض المتوسط", "البحر الميت", "البحر الأحمر"], c: 0, type: "جغرافيا" },
    { q: "ما اسم البرج العثماني الأثري في ساحة الجرينة بحيفا؟", o: ["برج الساعة", "برج اللقلق", "برج الظاهر بيبرس"], c: 0, type: "معالم" },
    { q: "بماذا تُلقب مدينة حيفا لجمالها وموقعها بين الجبل والبحر؟", o: ["عروس الكرمل", "عروس البحر", "جبل النار"], c: 0, type: "تراث" },
    { q: "ما اسم المغارة التاريخية الشهيرة في جبل الكرمل بحيفا؟", o: ["مغارة إيليا (الخضر)", "مغارة المكفيلة", "مغارة جعيتا"], c: 0, type: "آثار" }
  ]},
  { city: "يافا", questions: [
    { q: "بماذا تُلقب مدينة يافا التاريخية على ساحل البحر المتوسط؟", o: ["عروس البحر", "عروس الجليل", "مدينة القمر"], c: 0, type: "تاريخ" },
    { q: "ما هي الفاكهة الحمضية التي اشتهرت بها يافا عالمياً؟", o: ["البرتقال اليافاوي", "العنب الخليلي", "التمر الأريحاوي"], c: 0, type: "زراعة" },
    { q: "ما اسم الحي التاريخي العريق المطل على بحر يافا؟", o: ["حي العجمي", "حي الشيخ جراح", "حي الشجاعية"], c: 0, type: "معالم" },
    { q: "ما اسم المعلم العثماني البارز في وسط ساحة يافا؟", o: ["برج ساعة يافا", "خان العمدان", "قصر هشام"], c: 0, type: "آثار" },
    { q: "ما اسم المرفأ القديم في يافا الذي يُعد من أقدم موانئ العالم؟", o: ["ميناء يافا القديم", "ميناء البلاخية", "ميناء أرسوف"], c: 0, type: "تاريخ" }
  ]},
  { city: "الخليل", questions: [
    { q: "ما اسم المسجد التاريخي الكبير في قلب مدينة الخليل؟", o: ["المسجد الإبراهيمي", "المسجد العمري", "مسجد الجزار"], c: 0, type: "دين" },
    { q: "ما هو اللقب التاريخي لمدينة الخليل نسبةً إلى النبي إبراهيم عليه السلام؟", o: ["مدينة خليل الرحمن", "مدينة السلام", "أم الفقير"], c: 0, type: "تاريخ" },
    { q: "ما اسم الشجرة المعمرة التاريخية في مدينة الخليل؟", o: ["بلوطة إبراهيم", "شجرة الحياة", "أرز الرب"], c: 0, type: "معالم" },
    { q: "بأي صناعة يدوية عريقة تشتهر مدينة الخليل منذ قرون؟", o: ["نفخ الزجاج والخزف", "صناعة السفن", "نسج الحرير"], c: 0, type: "حرف" },
    { q: "ما هي الفاكهة الصيفية التي تشتهر بها كروم جبال الخليل؟", o: ["العنب الخليلي", "الموز", "الجوافة"], c: 0, type: "زراعة" }
  ]},
  { city: "غزة هاشم", questions: [
    { q: "لماذا سُميت مدينة غزة بـ (غزة هاشم)؟", o: ["نسبة إلى هاشم بن عبد مناف جد النبي ﷺ", "نسبة إلى القائد هاشم", "نسبة إلى نهر هاشم"], c: 0, type: "تاريخ" },
    { q: "ما اسم المسجد الجامع الكبير الأثري في وسط مدينة غزة؟", o: ["المسجد العمري الكبير", "المسجد الأبيض", "مسجد النصر"], c: 0, type: "معالم" },
    { q: "ما اسم القصر الأثري المملوكي الشهير في البلدة القديمة بغزة؟", o: ["قصر الباشا", "قصر هشام", "قصر الحمراء"], c: 0, type: "آثار" },
    { q: "على أي بحر يمتد شاطئ مدينة غزة؟", o: ["البحر الأبيض المتوسط", "البحر الميت", "بحيرة طبريا"], c: 0, type: "جغرافيا" },
    { q: "ما اسم الوادي الطبيعي في غزة الذي تمر به الطيور المهاجرة؟", o: ["وادي غزة", "وادي القلط", "وادي الباذان"], c: 0, type: "طبيعة" }
  ]},
  { city: "نابلس", questions: [
    { q: "ما هو اللقب الشهير لمدينة نابلس؟", o: ["جبل النار", "عروس الساحل", "مدينة القمر"], c: 0, type: "تاريخ" },
    { q: "بين أي جبلين تقع مدينة نابلس؟", o: ["جرزيم وعيبال", "الكرمل والجرمق", "الزيتون والمكبر"], c: 0, type: "جغرافيا" },
    { q: "ما اسم البلدة الرومانية الأثرية شمال غرب نابلس؟", o: ["سبسطية", "بتير", "برقين"], c: 0, type: "آثار" },
    { q: "ما هي الصناعة التقليدية العريقة التي تشتهر بها مصابن نابلس؟", o: ["الصابون النابلسي بزيت الزيتون", "صناعة الزجاج", "دباغة الجلود"], c: 0, type: "حرف" },
    { q: "ما اسم الحلوى النابلسية الأشهر عالمياً؟", o: ["الكنافة النابلسية", "الملبن", "الحلبة"], c: 0, type: "تراث" }
  ]},
  { city: "عكا", questions: [
    { q: "بماذا اشتهرت مدينة عكا تاريخياً أمام الغزاة وحملة نابليون؟", o: ["أسوارها المنيعة وحصونها", "غاباتها الكثيفة", "جبالها الثلجية"], c: 0, type: "تاريخ" },
    { q: "ما اسم المسجد العثماني الكبير في مدينة عكا؟", o: ["مسجد الجزار", "المسجد الإبراهيمي", "مسجد البشارة"], c: 0, type: "معالم" },
    { q: "ما اسم الخان الأثري الشهير بأعمدته الجرانيتية في عكا؟", o: ["خان العمدان", "خان التجار", "خان الوكالة"], c: 0, type: "آثار" },
    { q: "ما اسم النفق السري الممتد تحت مدينة عكا القديمة؟", o: ["نفق التمبلرز (الفرسان)", "نفق سلوان", "نفق الكرمل"], c: 0, type: "آثار" },
    { q: "من هو القائد الذي حصّن عكا وهزم حصار نابليون عام 1799م؟", o: ["أحمد باشا الجزار", "الظاهر بيبرس", "صلاح الدين الأيوبي"], c: 0, type: "تاريخ" }
  ]},
  { city: "صفد", questions: [
    { q: "بماذا تُلقب مدينة صفد في شمال فلسطين؟", o: ["عروس الجليل", "عروس البحر", "مدينة البرتقال"], c: 0, type: "جغرافيا" },
    { q: "ما هو أعلى جبل في فلسطين ويقع قرب مدينة صفد؟", o: ["جبل الجرمق", "جبل عيبال", "جبل الطور"], c: 0, type: "جغرافيا" },
    { q: "من هو القائد المملوكي الذي حرر صفد وبنى برج قلعتها الدائري؟", o: ["الظاهر بيبرس", "سيف الدين قطز", "عمر بن الخطاب"], c: 0, type: "تاريخ" },
    { q: "بماذا تتميز مدينة صفد من حيث الارتفاع بين مدن فلسطين؟", o: ["أعلى مدينة في فلسطين", "أخفض مدينة في العالم", "مدينة ساحلية"], c: 0, type: "جغرافيا" },
    { q: "ما اسم المعلم الأثري البارز على قمة تل صفد؟", o: ["قلعة صفد", "قصر هشام", "قصر الباشا"], c: 0, type: "معالم" }
  ]},
  { city: "طبريا", questions: [
    { q: "ما هي الميزة الجغرافية الفريدة لبحيرة طبريا؟", o: ["أخفض بحيرة مياه عذبة في العالم", "أكبر بحر مالح", "تقع في صحراء النقب"], c: 0, type: "جغرافيا" },
    { q: "ما اسم النهر الذي يصب في بحيرة طبريا ويخرج منها جنوباً؟", o: ["نهر الأردن", "نهر العوجا", "نهر المقطع"], c: 0, type: "جغرافيا" },
    { q: "بماذا تشتهر ينابيع طبريا الطبيعية منذ القدم؟", o: ["المياه المعدنية الساخنة العلاجية", "المياه المتجمدة", "المياه المالحة"], c: 0, type: "طبيعة" },
    { q: "في أي جزء من فلسطين تقع مدينة طبريا؟", o: ["الشمال الشرقي (الجليل)", "الجنوب الغربي", "السهل الساحلي"], c: 0, type: "جغرافيا" },
    { q: "بماذا يعمل كثير من أهالي طبريا على ضفاف البحيرة؟", o: ["صيد الأسماك", "رعي الإبل", "التعدين"], c: 0, type: "تراث" }
  ]},
  { city: "الناصرة", questions: [
    { q: "في أي منطقة جغرافية تقع مدينة الناصرة؟", o: ["الجليل الأسفل", "صحراء النقب", "غور الأردن"], c: 0, type: "جغرافيا" },
    { q: "ما اسم الكنيسة التاريخية الكبرى في قلب مدينة الناصرة؟", o: ["كنيسة البشارة", "كنيسة المهد", "كنيسة القيامة"], c: 0, type: "معالم" },
    { q: "ما اسم السهل الزراعي الخصب الممتد جنوب مدينة الناصرة؟", o: ["مرج ابن عامر", "سهل الحولة", "وادي عربة"], c: 0, type: "جغرافيا" },
    { q: "ما اسم الجبل الأثري المطل على مرج ابن عامر جنوب الناصرة؟", o: ["جبل القفزة", "جبل الزيتون", "جبل جرزيم"], c: 0, type: "معالم" },
    { q: "بماذا تُلقب مدينة الناصرة؟", o: ["عاصمة الجليل", "مدينة القمر", "جبل النار"], c: 0, type: "تاريخ" }
  ]},
  { city: "بيت لحم", questions: [
    { q: "ما اسم الكنيسة التاريخية الكبرى في ساحة المهد ببيت لحم؟", o: ["كنيسة المهد", "كنيسة البشارة", "كنيسة القديس جورج"], c: 0, type: "معالم" },
    { q: "ما اسم القرية الأثرية قرب بيت لحم المدرجة على قائمة التراث العالمي لمدرجاتها المائية؟", o: ["بتير", "سبسطية", "برقين"], c: 0, type: "آثار" },
    { q: "ما اسم الأحواض المائية التاريخية الثلاثة جنوب بيت لحم؟", o: ["برك سليمان", "عيون العروب", "نبع الفوار"], c: 0, type: "آثار" },
    { q: "بأي حرفة يدوية تشتهر ورش بيت لحم عالمياً؟", o: ["الحفر على خشب الزيتون وعرق اللؤلؤ", "نفخ الزجاج", "صناعة الصابون"], c: 0, type: "حرف" },
    { q: "كم تبعد مدينة بيت لحم تقريباً إلى الجنوب من القدس الشريف؟", o: ["حوالي 10 كيلومترات", "حوالي 100 كيلومتر", "حوالي 200 كيلومتر"], c: 0, type: "جغرافيا" }
  ]},
  { city: "جنين", questions: [
    { q: "ما اسم السهل الزراعي الأخصب في فلسطين الذي تطل عليه جنين؟", o: ["مرج ابن عامر", "سهل البقاع", "وادي النطرون"], c: 0, type: "جغرافيا" },
    { q: "ما هو المعنى الكنعاني القديم لاسم مدينة جنين (عين جانيم)؟", o: ["عين الجنان (الينابيع والحدائق)", "جبل النار", "قلعة البحر"], c: 0, type: "تاريخ" },
    { q: "ما اسم البلدة قرب جنين التي تضم واحدة من أقدم الكنائس في العالم؟", o: ["برقين", "بتير", "حلحول"], c: 0, type: "آثار" },
    { q: "ما اسم الجامعة العربية الخاصة الموجودة في محافظة جنين؟", o: ["الجامعة العربية الأمريكية", "جامعة بيرزيت", "جامعة النجاح"], c: 0, type: "معالم" },
    { q: "بماذا تشتهر سهول جنين الزراعية؟", o: ["الخضروات والحبوب والزيتون", "التمور الصحراوية", "الأسماك البحرية"], c: 0, type: "زراعة" }
  ]},
  { city: "طولكرم", questions: [
    { q: "من أين جاء اسم مدينة (طولكرم)؟", o: ["من طور كرم أي جبل الكروم والبساتين", "من طول الساحل", "من اسم قائد قديم"], c: 0, type: "تاريخ" },
    { q: "ما اسم الجامعة الحكومية العريقة في طولكرم المتخصصة بالزراعة والتكنولوجيا؟", o: ["جامعة فلسطين التقنية - خضوري", "جامعة الخليل", "جامعة القدس"], c: 0, type: "معالم" },
    { q: "في أي جزء من الضفة الغربية تقع مدينة طولكرم؟", o: ["الشمال الغربي", "الجنوب الشرقي", "أقصى الجنوب"], c: 0, type: "جغرافيا" },
    { q: "ما هي المحاصيل التي تشتهر بها أراضي طولكرم؟", o: ["الزيتون والحمضيات واللوزيات", "قصب السكر", "الشاي"], c: 0, type: "زراعة" },
    { q: "ما اسم البلدة الأثرية التاريخية شرق طولكرم التي تضم قصوراً عثمانية؟", o: ["دير الغصون وعتيل", "أريحا", "رفح"], c: 0, type: "تراث" }
  ]},
  { city: "قلقيلية", questions: [
    { q: "ما هو المعلم الترفيهي والبيئي الفريد الذي تشتهر به مدينة قلقيلية؟", o: ["حديقة الحيوانات الوطنية", "قلعة البرق", "متحف الزجاج"], c: 0, type: "معالم" },
    { q: "ما هي الفاكهة الاستوائية اللذيذة التي تشتهر بزراعتها قلقيلية؟", o: ["الجوافة", "التفاح", "الكرز"], c: 0, type: "زراعة" },
    { q: "بماذا تشتهر قلقيلية من حيث الموارد المائية الجوفية؟", o: ["وفرة الآبار الجوفية والبيارات", "الأنهار الجليدية", "البحيرات المالحة"], c: 0, type: "جغرافيا" },
    { q: "في أي منطقة جغرافية تقع مدينة قلقيلية؟", o: ["السهل الساحلي الداخلي غرب نابلس", "أغوار البحر الميت", "جبال الخليل"], c: 0, type: "جغرافيا" },
    { q: "ماذا يُطلق على بستان الحمضيات المروي في قلقيلية؟", o: ["البيارة", "الواحة", "المضرب"], c: 0, type: "تراث" }
  ]},
  { city: "أريحا", questions: [
    { q: "بماذا تُلقب مدينة أريحا؟", o: ["مدينة القمر وأقدم مدينة في التاريخ", "جبل النار", "عروس الكرمل"], c: 0, type: "تاريخ" },
    { q: "ما اسم التل الأثري في أريحا الذي يعود تاريخه لأكثر من 10,000 عام؟", o: ["تل السلطان", "تل الرميدة", "تل المتسلم"], c: 0, type: "آثار" },
    { q: "ما اسم القصر الأموي الأثري شمال أريحا الذي يضم لوحة شجرة الحياة؟", o: ["قصر هشام (خربة المفجر)", "قصر الباشا", "قلعة صفد"], c: 0, type: "آثار" },
    { q: "ما هو البحر المالح القريب من مدينة أريحا ويُعد أخفض نقطة على الأرض؟", o: ["البحر الميت", "البحر المتوسط", "بحيرة طبريا"], c: 0, type: "جغرافيا" },
    { q: "ما اسم الجبل المطل على أريحا من الجهة الغربية ويضم ديراً أثرياً؟", o: ["جبل قرنطل", "جبل الجرمق", "جبل عيبال"], c: 0, type: "معالم" }
  ]},
  { city: "رام الله والبيرة", questions: [
    { q: "ما اسم الشاعر الفلسطيني الكبير الذي يضم ضريحه متحفاً وحديقة في رام الله؟", o: ["محمود درويش", "إبراهيم طوقان", "سميح القاسم"], c: 0, type: "ثقافة" },
    { q: "ما اسم الجامعة الفلسطينية العريقة الواقعة شمال مدينة رام الله؟", o: ["جامعة بيرزيت", "جامعة خضوري", "الجامعة الإسلامية"], c: 0, type: "معالم" },
    { q: "في أي جزء من فلسطين تقع مدينتا رام الله والبيرة؟", o: ["وسط الضفة الغربية", "أقصى الشمال", "ساحل غزة"], c: 0, type: "جغرافيا" },
    { q: "ما اسم النبع التاريخي القديم في مدينة البيرة؟", o: ["عين أم الشرايط وعين البيرة", "نبع بانياس", "عين جالوت"], c: 0, type: "تاريخ" },
    { q: "بماذا تشتهر رام الله والبيرة في العصر الحديث؟", o: ["مركز ثقافي وإداري نشط", "ميناء بحري", "صحراء رملية"], c: 0, type: "معالم" }
  ]},
  { city: "اللد", questions: [
    { q: "ما اسم الجسر المملوكي الأثري الشهير في مدينة اللد؟", o: ["جسر جنداس", "جسر اللنبي", "جسر دامية"], c: 0, type: "آثار" },
    { q: "من هو السلطان المملوكي الذي بنى جسر جنداس والجامع الكبير في اللد؟", o: ["الظاهر بيبرس", "سليمان القانوني", "عبد الملك بن مروان"], c: 0, type: "تاريخ" },
    { q: "بماذا اشتهرت مدينة اللد في مجال النقل والمواصلات قديماً؟", o: ["مفترق سكك الحديد الرئيسي في فلسطين", "أكبر ميناء نهري", "محطة الفضاء"], c: 0, type: "تاريخ" },
    { q: "ما اسم الكنيسة التاريخية الشهيرة في مدينة اللد؟", o: ["كنيسة القديس جاورجيوس (الخضر)", "كنيسة المهد", "كنيسة البشارة"], c: 0, type: "معالم" },
    { q: "في أي منطقة جغرافية تقع مدينة اللد؟", o: ["السهل الساحلي الأوسط", "جبال الجليل", "غور بيسان"], c: 0, type: "جغرافيا" }
  ]},
  { city: "الرملة", questions: [
    { q: "من هو الخليفة الأموي الذي أسس مدينة الرملة؟", o: ["سليمان بن عبد الملك", "عمر بن عبد العزيز", "هارون الرشيد"], c: 0, type: "تاريخ" },
    { q: "ما اسم المسجد الأموي الأثري الشهير بمئذنته المربعة في الرملة؟", o: ["المسجد الأبيض", "المسجد الإبراهيمي", "مسجد الجزار"], c: 0, type: "آثار" },
    { q: "ما اسم الخزان المائي الجوفي الأثري ذو الأقواس في الرملة؟", o: ["بركة العنزية (الأقواس)", "برك سليمان", "سبيل قايتباي"], c: 0, type: "آثار" },
    { q: "من أين استمدت مدينة الرملة اسمها؟", o: ["من الرمال الذهبية المحيطة بها", "من اسم ملك", "من نوع من الأشجار"], c: 0, type: "تاريخ" },
    { q: "ما هي المدينة التوأم القريبة جداً من الرملة في السهل الساحلي؟", o: ["مدينة اللد", "مدينة صفد", "مدينة أريحا"], c: 0, type: "جغرافيا" }
  ]},
  { city: "بئر السبع", questions: [
    { q: "بماذا تُلقب مدينة بئر السبع في جنوب فلسطين؟", o: ["عاصمة النقب", "عروس البحر", "جبل النار"], c: 0, type: "جغرافيا" },
    { q: "لماذا سُميت مدينة بئر السبع بهذا الاسم؟", o: ["نسبةً إلى سبع آبار ماء تاريخية فيها", "نسبة إلى سبعة جبال", "نسبة إلى سبعة أسود"], c: 0, type: "تاريخ" },
    { q: "ما اسم السوق الشعبي التراثي الأسبوعي الشهير في بئر السبع؟", o: ["سوق الخميس", "سوق القطانين", "سوق خان التجار"], c: 0, type: "تراث" },
    { q: "ما اسم المسجد العثماني التاريخي الكبير في وسط بئر السبع؟", o: ["المسجد الكبير في بئر السبع", "المسجد العمري", "مسجد الجزار"], c: 0, type: "معالم" },
    { q: "ما هي البيئة الطبيعية الغالبة على منطقة بئر السبع؟", o: ["البيئة الصحراوية والسهول", "الغابات الثلجية", "الجزر البحرية"], c: 0, type: "طبيعة" }
  ]},
  { city: "بيسان الحصينة", questions: [
    { q: "ما هو اللقب التاريخي القديم لمدينة بيسان؟", o: ["بيسان الحصينة وسيدة الغور", "عروس الكرمل", "مدينة القمر"], c: 0, type: "تاريخ" },
    { q: "ما هو المعلم الروماني الضخم الذي تشتهر به آثار بيسان؟", o: ["المدرج الروماني وشارع الأعمدة", "قصر هشام", "برج الساعة"], c: 0, type: "آثار" },
    { q: "في أي منطقة جغرافية تقع مدينة بيسان؟", o: ["غور الأردن الشمالي", "صحراء النقب", "ساحل غزة"], c: 0, type: "جغرافيا" },
    { q: "ما اسم المعركة التاريخية الفاصلة التي وقعت قرب بيسان وانتصر فيها المسلمون على المغول؟", o: ["معركة عين جالوت", "معركة حطين", "معركة اليرموك"], c: 0, type: "تاريخ" },
    { q: "بماذا تتميز أراضي بيسان بفضل كثرة ينابيعها؟", o: ["الخصوبة الزراعية العالية", "الجفاف التام", "التجمد الدائم"], c: 0, type: "طبيعة" }
  ]}
];

// 4. توحيد أسماء المدن وإزالة التكرار
function normalizeCityName(name) {
  if (!name) return "";
  return name.trim()
    .replace("القدس الشريف", "القدس")
    .replace("غزة هاشم", "غزة")
    .replace("رام الله والبيرة", "رام الله")
    .replace("بيسان الحصينة", "بيسان");
}

function deduplicateQuestions(questionsList) {
  const seen = new Set();
  const unique = [];
  for (const item of questionsList) {
    const key = item.q.trim();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }
  return unique;
}

function getSafeLevel1Data() {
  if (typeof level1Data !== "undefined" && Array.isArray(level1Data) && level1Data.length >= 15) return level1Data;
  if (Array.isArray(window.level1Data) && window.level1Data.length >= 15) return window.level1Data;
  return FALLBACK_LEVEL1_DATA;
}

function getSafeLevel3Data() {
  if (typeof level3Data !== "undefined" && Array.isArray(level3Data) && level3Data.length > 0) return level3Data;
  if (Array.isArray(window.level3Data) && window.level3Data.length > 0) return window.level3Data;
  return [];
}

function getSafeLevel4Data() {
  if (typeof level4Data !== "undefined" && Array.isArray(level4Data) && level4Data.length > 0) return level4Data;
  if (Array.isArray(window.level4Data) && window.level4Data.length > 0) return window.level4Data;
  return [];
}

function getSafeLevel5Data() {
  if (typeof level5Data !== "undefined" && Array.isArray(level5Data) && level5Data.length > 0) return level5Data;
  if (Array.isArray(window.level5Data) && window.level5Data.length > 0) return window.level5Data;
  return [];
}

function getSafeLevel6Data() {
  if (typeof level6Data !== "undefined" && Array.isArray(level6Data) && level6Data.length > 0) return level6Data;
  if (Array.isArray(window.level6Data) && window.level6Data.length > 0) return window.level6Data;
  return [];
}

// 5. حالة اللعبة المحفوظة
let gameState = {
  playerName: localStorage.getItem("kp_playerName") || "رحّالة فلسطين",
  score: parseInt(localStorage.getItem("kp_score") || "0", 10),
  soundOn: localStorage.getItem("kp_sound") !== "false",
  compactMobile: localStorage.getItem("kp_compact") === "true",
  completedStations: JSON.parse(localStorage.getItem("kp_stations") || "{}"),
  story1Unlocked: localStorage.getItem("kp_story1") === "true",
  story2Unlocked: localStorage.getItem("kp_story2") === "true"
};

let currentCityIndex = 0;
let currentStation = 1;
let currentQuestions = [];
let currentQIndex = 0;
let streak = 0;
let isAdvancedMode = false;
let currentScrambleWord = "";
let selectedScrambleChars = [];
let cwCurrentData = null;

function saveGameState() {
  localStorage.setItem("kp_playerName", gameState.playerName);
  localStorage.setItem("kp_score", String(gameState.score));
  localStorage.setItem("kp_sound", String(gameState.soundOn));
  localStorage.setItem("kp_compact", String(gameState.compactMobile));
  localStorage.setItem("kp_stations", JSON.stringify(gameState.completedStations));
  localStorage.setItem("kp_story1", String(gameState.story1Unlocked));
  localStorage.setItem("kp_story2", String(gameState.story2Unlocked));
  updateTopBar();
}

function updateTopBar() {
  const nameEl = document.getElementById("playerNameDisplay");
  const scoreEl = document.getElementById("totalScoreDisplay");
  const soundBtn = document.getElementById("quickSoundBtn");
  const settingsSoundBtn = document.getElementById("soundToggleBtn");
  if (nameEl) nameEl.textContent = gameState.playerName;
  if (scoreEl) scoreEl.textContent = gameState.score;
  if (soundBtn) soundBtn.textContent = gameState.soundOn ? "🔊" : "🔇";
  if (settingsSoundBtn) settingsSoundBtn.textContent = gameState.soundOn ? "🔊 الصوت: مفعّل" : "🔇 الصوت: مكتوم";
}

function playTone(freq, duration = 0.15, type = "sine") {
  if (!gameState.soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

// 6. رسم شبكة المدن الـ 20 في الشاشة الرئيسية مباشرة
window.renderCitiesHub = function() {
  const grid = document.getElementById("citiesGrid");
  if (!grid) return;
  const cities = (window.CITIES_LIST && window.CITIES_LIST.length) ? window.CITIES_LIST : BUILTIN_CITIES_LIST;
  window.CITIES_LIST = cities;

  grid.innerHTML = "";
  let completedCount = 0;

  cities.forEach((city, idx) => {
    const done = gameState.completedStations[city.name] || {};
    const count = (done.s1 ? 1 : 0) + (done.s2 ? 1 : 0) + (done.s3 ? 1 : 0);
    if (count === 3) completedCount++;

    const card = document.createElement("div");
    card.className = "city-card" + (count === 3 ? " completed" : "");
    card.onclick = () => openCityGate(idx);
    card.innerHTML = `
      <div class="city-card-img-wrap">
        <img src="${city.img}" alt="${city.name}" loading="lazy">
        ${count === 3 ? '<span class="city-badge-done">⭐ مكتملة</span>' : `<span class="city-badge-prog">${count}/3</span>`}
      </div>
      <div class="city-card-body">
        <h4>${city.name}</h4>
        <span class="city-region">${city.region}</span>
      </div>
    `;
    grid.appendChild(card);
  });

  const countEl = document.getElementById("completedCitiesCount");
  const barEl = document.getElementById("overallProgressBar");
  if (countEl) countEl.textContent = completedCount;
  if (barEl) barEl.style.width = `${Math.round((completedCount / cities.length) * 100)}%`;
};

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) target.classList.add("active");
  if (screenId === "hubScreen") window.renderCitiesHub();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openCityGate(cityIdx) {
  const cities = window.CITIES_LIST || BUILTIN_CITIES_LIST;
  const cityObj = cities[cityIdx];
  if (!cityObj) return;
  currentCityIndex = cityIdx;

  document.getElementById("gateCityTitle").textContent = cityObj.name;
  document.getElementById("gateCityRegion").textContent = cityObj.region;
  document.getElementById("gateCityImg").src = cityObj.img;
  document.getElementById("gateCityFact").textContent = cityObj.fact;

  const done = gameState.completedStations[cityObj.name] || {};
  document.getElementById("station1Status").textContent = done.s1 ? "✅ مكتملة" : "ابدأ ⬅";
  document.getElementById("station2Status").textContent = done.s2 ? "✅ مكتملة" : "ابدأ ⬅";
  document.getElementById("station3Status").textContent = done.s3 ? "✅ مكتملة" : "ابدأ ⬅";

  showScreen("cityGateScreen");
}

function startCityStation(stationNum) {
  const cities = window.CITIES_LIST || BUILTIN_CITIES_LIST;
  const cityObj = cities[currentCityIndex];
  if (!cityObj) return;

  isAdvancedMode = false;
  currentStation = stationNum;
  const normTarget = normalizeCityName(cityObj.name);

  if (stationNum === 1) {
    const l1 = getSafeLevel1Data();
    const found = l1.find(item => normalizeCityName(item.city) === normTarget) || l1[currentCityIndex % l1.length];
    currentQuestions = deduplicateQuestions(found ? found.questions : []);
    startQuizSession(cityObj.name + " — المحطة 1");
  } else if (stationNum === 2) {
    const l3 = getSafeLevel3Data();
    const found = l3.find(item => normalizeCityName(item.city) === normTarget) || l3[currentCityIndex % Math.max(1, l3.length)];
    currentQuestions = deduplicateQuestions(found ? found.questions : []);
    if (!currentQuestions.length) {
      alert("جاري تحميل أسئلة المحطة الثانية، تأكد من وجود ملف levels34.js.");
      return;
    }
    startQuizSession(cityObj.name + " — المحطة 2 (تراث)");
  } else if (stationNum === 3) {
    const l4 = getSafeLevel4Data();
    const found = l4.find(item => normalizeCityName(item.city) === normTarget) || l4[currentCityIndex % Math.max(1, l4.length)];
    if (!found) {
      alert("جاري تحميل الكلمات المتقاطعة، تأكد من وجود ملف levels34.js.");
      return;
    }
    startCrossword(found);
  }
}

function startAdvancedLevel(lvl) {
  isAdvancedMode = true;
  const source = (lvl === 5) ? getSafeLevel5Data() : getSafeLevel6Data();
  if (!source || !source.length) {
    alert("تأكد من وجود ملف levels34.js في مجلد اللعبة.");
    return;
  }
  let allQ = [];
  source.forEach(entry => {
    entry.questions.forEach(q => {
      allQ.push({ ...q, q: `[${entry.city}] ${q.q}` });
    });
  });
  currentQuestions = deduplicateQuestions(allQ).slice(0, 12);
  startQuizSession(lvl === 5 ? "تحدي النخبة (16-17 سنة)" : "تحدي التوجيهي (18 سنة)");
}

function startQuizSession(title) {
  currentQIndex = 0;
  streak = 0;
  document.getElementById("quizCityName").textContent = title;
  showScreen("quizScreen");
  renderCurrentQuestion();
}

function canUseScramble(answerText) {
  const clean = answerText.replace(/\s+/g, "");
  return clean.length >= 3 && clean.length <= 8 && !answerText.includes("(") && !answerText.includes("،");
}

function renderCurrentQuestion() {
  const qObj = currentQuestions[currentQIndex];
  if (!qObj) return;

  document.getElementById("quizProgressLabel").textContent = `السؤال ${currentQIndex + 1} من ${currentQuestions.length}`;
  document.getElementById("streakDisplay").textContent = streak;
  document.getElementById("questionTypeBadge").textContent = "📜 " + (qObj.type || "ثقافة عامة");
  document.getElementById("questionText").textContent = qObj.q;

  const correctAnswer = qObj.o[qObj.c];
  const mcqDiv = document.getElementById("mcqContainer");
  const scrDiv = document.getElementById("scrambleContainer");

  if (currentQIndex % 3 === 1 && canUseScramble(correctAnswer)) {
    mcqDiv.style.display = "none";
    scrDiv.style.display = "block";
    setupScrambleUI(correctAnswer);
  } else {
    scrDiv.style.display = "none";
    mcqDiv.style.display = "flex";
    mcqDiv.innerHTML = "";
    const shuffled = qObj.o.map((opt, i) => ({ text: opt, isCorrect: i === qObj.c }))
      .sort(() => Math.random() - 0.5);

    shuffled.forEach(optObj => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = optObj.text;
      btn.onclick = () => handleMcqChoice(btn, optObj.isCorrect);
      mcqDiv.appendChild(btn);
    });
  }
}

function handleMcqChoice(btn, isCorrect) {
  document.querySelectorAll(".option-btn").forEach(b => b.disabled = true);
  if (isCorrect) {
    btn.classList.add("correct");
    playTone(660, 0.2);
    streak++;
    gameState.score += 10 + (streak * 2);
    saveGameState();
    setTimeout(nextQuestionOrFinish, 750);
  } else {
    btn.classList.add("wrong");
    playTone(220, 0.3, "sawtooth");
    streak = 0;
    document.getElementById("streakDisplay").textContent = "0";
    setTimeout(() => {
      document.querySelectorAll(".option-btn").forEach(b => {
        b.disabled = false;
        b.classList.remove("wrong");
      });
    }, 800);
  }
}

function setupScrambleUI(word) {
  currentScrambleWord = word.replace(/\s+/g, "");
  selectedScrambleChars = [];
  const slotsDiv = document.getElementById("scrambleSlots");
  const lettersDiv = document.getElementById("scrambleLetters");
  slotsDiv.innerHTML = "";
  lettersDiv.innerHTML = "";

  for (let i = 0; i < currentScrambleWord.length; i++) {
    const slot = document.createElement("div");
    slot.className = "scramble-slot";
    slot.id = "scrSlot_" + i;
    slotsDiv.appendChild(slot);
  }

  const chars = currentScrambleWord.split("").sort(() => Math.random() - 0.5);
  chars.forEach((ch, idx) => {
    const btn = document.createElement("button");
    btn.className = "letter-tile";
    btn.textContent = ch;
    btn.id = "scrTile_" + idx;
    btn.onclick = () => {
      if (selectedScrambleChars.length >= currentScrambleWord.length) return;
      btn.disabled = true;
      selectedScrambleChars.push({ ch, tileId: btn.id });
      updateScrambleSlots();
    };
    lettersDiv.appendChild(btn);
  });
}

function updateScrambleSlots() {
  for (let i = 0; i < currentScrambleWord.length; i++) {
    const slot = document.getElementById("scrSlot_" + i);
    if (slot) slot.textContent = selectedScrambleChars[i] ? selectedScrambleChars[i].ch : "";
  }
}

function clearScramble() {
  selectedScrambleChars.forEach(item => {
    const tile = document.getElementById(item.tileId);
    if (tile) tile.disabled = false;
  });
  selectedScrambleChars = [];
  updateScrambleSlots();
}

function checkScrambleAnswer() {
  const userWord = selectedScrambleChars.map(x => x.ch).join("");
  if (userWord === currentScrambleWord) {
    playTone(780, 0.25);
    streak++;
    gameState.score += 15;
    saveGameState();
    setTimeout(nextQuestionOrFinish, 600);
  } else {
    playTone(200, 0.3, "sawtooth");
    alert("ترتيب الحروف غير صحيح، حاول مرة أخرى!");
    clearScramble();
  }
}

function useHint() {
  if (gameState.score < 5) {
    alert("تحتاج إلى 5 زيتونات على الأقل لاستخدام المساعدة!");
    return;
  }
  gameState.score -= 5;
  saveGameState();
  const qObj = currentQuestions[currentQIndex];
  const correctAnswer = qObj.o[qObj.c];

  if (document.getElementById("scrambleContainer").style.display !== "none") {
    clearScramble();
    const firstChar = currentScrambleWord[0];
    const tiles = Array.from(document.querySelectorAll(".letter-tile"));
    const match = tiles.find(t => t.textContent === firstChar && !t.disabled);
    if (match) match.click();
  } else {
    const btns = Array.from(document.querySelectorAll(".option-btn"));
    const wrongBtn = btns.find(b => b.textContent !== correctAnswer && !b.disabled);
    if (wrongBtn) {
      wrongBtn.disabled = true;
      wrongBtn.style.opacity = "0.35";
    }
  }
}

function nextQuestionOrFinish() {
  currentQIndex++;
  if (currentQIndex < currentQuestions.length) {
    renderCurrentQuestion();
  } else {
    completeCurrentActivity();
  }
}

// =========================================================================
// 7. المحطة الثالثة: الكلمات المتقاطعة
// =========================================================================
function normalizeArabicChar(ch) {
  if (!ch) return "";
  return ch.replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/[ىي]/g, "ي").trim();
}

function startCrossword(cwObj) {
  cwCurrentData = cwObj;
  document.getElementById("cwCityTitle").textContent = `${cwObj.city} — ${cwObj.title}`;
  showScreen("crosswordScreen");

  const gridDiv = document.getElementById("cwGrid");
  const cluesDiv = document.getElementById("cwClues");
  gridDiv.innerHTML = "";
  cluesDiv.innerHTML = "<h4>🔍 تلميحات الكلمات:</h4>";

  const rows = cwObj.rows || 7;
  const cols = cwObj.cols || 7;
  gridDiv.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  const matrix = Array.from({ length: rows }, () => Array(cols).fill(null));
  cwObj.words.forEach((wObj, wIdx) => {
    const chars = wObj.word.replace(/\s+/g, "").split("");
    chars.forEach((ch, cIdx) => {
      const r = wObj.dir === "H" ? wObj.row : wObj.row + cIdx;
      const c = wObj.dir === "H" ? wObj.col + cIdx : wObj.col;
      if (r < rows && c < cols) {
        if (!matrix[r][c]) matrix[r][c] = { char: ch, num: null };
        if (cIdx === 0 && !matrix[r][c].num) matrix[r][c].num = wIdx + 1;
      }
    });

    const p = document.createElement("p");
    p.innerHTML = `<strong>${wIdx + 1} (${wObj.dir === "H" ? "أفقي" : "عمودي"}):</strong> ${wObj.clue}`;
    cluesDiv.appendChild(p);
  });

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement("div");
      cell.className = "cw-cell";
      const data = matrix[r][c];
      if (!data) {
        cell.classList.add("blocked");
      } else {
        if (data.num) {
          const numSpan = document.createElement("span");
          numSpan.className = "cw-num";
          numSpan.textContent = data.num;
          cell.appendChild(numSpan);
        }
        const inp = document.createElement("input");
        inp.maxLength = 2;
        inp.dataset.expected = data.char;
        inp.addEventListener("input", function() {
          if (this.value.length > 1) this.value = this.value.slice(-1);
          checkCrosswordCompletion();
          if (this.value.trim().length === 1) {
            const all = Array.from(document.querySelectorAll("#cwGrid input"));
            const nextEmpty = all.find(el => !el.value.trim());
            if (nextEmpty) nextEmpty.focus();
          }
        });
        cell.appendChild(inp);
      }
      gridDiv.appendChild(cell);
    }
  }
}

function checkCrosswordCompletion() {
  const inputs = Array.from(document.querySelectorAll("#cwGrid input"));
  if (!inputs.length) return;
  let allCorrect = true;
  inputs.forEach(inp => {
    const val = normalizeArabicChar(inp.value);
    const exp = normalizeArabicChar(inp.dataset.expected);
    if (val && val === exp) {
      inp.parentElement.classList.add("solved");
    } else {
      inp.parentElement.classList.remove("solved");
      allCorrect = false;
    }
  });
  if (allCorrect) {
    playTone(880, 0.35);
    gameState.score += 30;
    saveGameState();
    setTimeout(completeCurrentActivity, 500);
  }
}

function revealCwLetter() {
  if (gameState.score < 10) {
    alert("تحتاج إلى 10 زيتونات لكشف حرف!");
    return;
  }
  const inputs = Array.from(document.querySelectorAll("#cwGrid input"));
  const unsolved = inputs.find(inp => normalizeArabicChar(inp.value) !== normalizeArabicChar(inp.dataset.expected));
  if (unsolved) {
    gameState.score -= 10;
    saveGameState();
    unsolved.value = unsolved.dataset.expected;
    checkCrosswordCompletion();
  }
}

// =========================================================================
// 8. إتمام المحطة وعرض بطاقة المدينة وصورتها
// =========================================================================
function completeCurrentActivity() {
  if (isAdvancedMode) {
    alert("🎉 مبارك يا بطل! أتممت تحدي النخبة بنجاح وحصلت على زيتونات إضافية!");
    showScreen("hubScreen");
    return;
  }

  const cities = window.CITIES_LIST || BUILTIN_CITIES_LIST;
  const cityObj = cities[currentCityIndex];
  if (!cityObj) return;

  if (!gameState.completedStations[cityObj.name]) {
    gameState.completedStations[cityObj.name] = {};
  }
  gameState.completedStations[cityObj.name]["s" + currentStation] = true;
  gameState.score += 20;
  saveGameState();

  const done = gameState.completedStations[cityObj.name];
  const allThreeDone = done.s1 && done.s2 && done.s3;

  document.getElementById("rewardTitle").textContent = allThreeDone
    ? `🏆 وسام مدينة ${cityObj.name}!`
    : `🎉 أحسنت يا ${gameState.playerName}!`;
  document.getElementById("rewardSubtitle").textContent = allThreeDone
    ? `لقد أتممت جميع محطات ${cityObj.name} وفتحت ختمها الذهبي!`
    : `أتممت المحطة ${currentStation} في مدينة ${cityObj.name} بنجاح!`;
  document.getElementById("rewardCityImage").src = cityObj.img;
  document.getElementById("rewardCityFact").textContent = cityObj.fact;
  document.getElementById("cityRewardModal").style.display = "flex";
}

function proceedAfterCityWin() {
  document.getElementById("cityRewardModal").style.display = "none";
  window.renderCitiesHub();
  openCityGate(currentCityIndex);
}

function shareCityWin() {
  const cities = window.CITIES_LIST || BUILTIN_CITIES_LIST;
  const cityObj = cities[currentCityIndex];
  const text = `أنا ${gameState.playerName}، استكشفت مدينة ${cityObj ? cityObj.name : "فلسطين"} في لعبة كنوز فلسطين وجمعت ${gameState.score} زيتونة! 🇵🇸🫒`;
  if (navigator.share) {
    navigator.share({ title: "كنوز فلسطين", text }).catch(() => {});
  } else {
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  }
}

function backFromGame() {
  if (isAdvancedMode) {
    showScreen("hubScreen");
  } else {
    openCityGate(currentCityIndex);
  }
}

// =========================================================================
// 9. الإعدادات، الاسم، والرواية السرية
// =========================================================================
function openNameModal() {
  document.getElementById("playerNameInput").value = gameState.playerName;
  document.getElementById("nameModal").style.display = "flex";
}

function savePlayerName() {
  const val = document.getElementById("playerNameInput").value.trim();
  if (val) {
    gameState.playerName = val;
    saveGameState();
  }
  closeModal("nameModal");
}

function openSettingsModal() {
  updateTopBar();
  document.getElementById("settingsModal").style.display = "flex";
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "none";
}

function toggleSound() {
  gameState.soundOn = !gameState.soundOn;
  saveGameState();
  if (gameState.soundOn) playTone(520, 0.15);
}

function toggleScreenFit() {
  gameState.compactMobile = !gameState.compactMobile;
  document.body.classList.toggle("compact-mobile", gameState.compactMobile);
  saveGameState();
  const btn = document.getElementById("screenFitBtn");
  if (btn) {
    btn.textContent = gameState.compactMobile
      ? "📱 مقاس الشاشة: ملاءمة الهاتف (مفعّل)"
      : "📱 مقاس الشاشة: عادي (اضغط لملاءمة الهاتف)";
  }
}

function openStoryModal() {
  const b1 = document.getElementById("storyPart1Btn");
  const b2 = document.getElementById("storyPart2Btn");
  if (b1) b1.textContent = gameState.story1Unlocked ? "📖 قراءة الجزء الأول (مفتوح مدى الحياة ✅)" : "🔒 الجزء الأول (السعر: 1000 🫒)";
  if (b2) b2.textContent = gameState.story2Unlocked ? "📖 قراءة الجزء الثاني (مفتوح مدى الحياة ✅)" : "🔒 الجزء الثاني (السعر: 1500 🫒)";
  document.getElementById("storyStatusMsg").textContent = "";
  document.getElementById("storyModal").style.display = "flex";
}

function unlockOrReadStory(part) {
  const isUnlocked = part === 1 ? gameState.story1Unlocked : gameState.story2Unlocked;
  const cost = part === 1 ? 1000 : 1500;
  const file = part === 1 ? "secret_key_1.pdf" : "secret_key_2.pdf";

  if (isUnlocked) {
    window.open(file, "_blank");
    return;
  }

  if (gameState.score >= cost) {
    gameState.score -= cost;
    if (part === 1) gameState.story1Unlocked = true;
    else gameState.story2Unlocked = true;
    saveGameState();
    openStoryModal();
    document.getElementById("storyStatusMsg").textContent = "🎉 تم الشراء بنجاح! القصة مفتوحة لك مدى الحياة.";
    window.open(file, "_blank");
  } else {
    document.getElementById("storyStatusMsg").textContent = `رصيدك الحالي (${gameState.score} 🫒) لا يكفي، ينقصك ${cost - gameState.score} زيتونة!`;
  }
}

function resetGameProgress() {
  if (confirm("هل أنت متأكد من تصفير التقدم والبدء من جديد؟")) {
    localStorage.clear();
    location.reload();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  if (gameState.compactMobile || window.innerWidth <= 480) {
    document.body.classList.add("compact-mobile");
  }
  updateTopBar();
  window.renderCitiesHub();
});
