const level3Data = [
  { city: "القدس الشريف", questions: [
    { q: "ما هو الطبق المقدسي الشهير الذي يُحضر من الخبز المرقوق والدجاج واللوز؟", o: ["المسخن", "المفتول", "السماقية"], c: 0, type: "أكلات" },
    { q: "بماذا يشتهر التطريز الفلاحي المقدسي في ألوانه؟", o: ["الأحمر القاني والأخضر على قماش أسود أو أبيض", "الأزرق الفاتح فقط", "الأصفر الذهبي فقط"], c: 0, type: "تطريز" },
    { q: "ما هي الحلوى المقدسية التراثية التي تُقدم في الأعياد مع القهوة السادة؟", o: ["المعمول وكعك العيد", "الكنافة النابلسية", "الحلبة الغزاوية"], c: 0, type: "أكلات" },
    { q: "أين يقع سوق العطارين وسوق القطانين التراثيان؟", o: ["في البلدة القديمة بالقدس", "في وسط حيفا", "في ميناء يافا"], c: 0, type: "حرف" },
    { q: "ما اسم الغطاء الأبيض التقليدي الذي تضعه المرأة المقدسية على رأسها؟", o: ["الشال أو الطرحة المطرزة", "الكوفية الحمراء", "الطاقية"], c: 0, type: "أزياء" }
  ]},
  { city: "حيفا", questions: [
    { q: "بماذا تشتهر المأكولات الشعبية في مدينة حيفا الساحلية؟", o: ["الأسماك الطازجة والصيادية", "المنسف البدوي", "القدرة الخليلية"], c: 0, type: "أكلات" },
    { q: "ما هي الحرفة البحرية التقليدية التي مارسها أهالي حيفا قديماً؟", o: ["صناعة شباك الصيد والقوارب الخشبية", "صناعة الفخار", "دباغة الجلود"], c: 0, type: "حرف" },
    { q: "أي من النباتات العطرية ينمو بكثرة على سفوح جبل الكرمل في حيفا؟", o: ["الزعتر البري والميرمية", "النخيل", "قصب السكر"], c: 0, type: "طبيعة" },
    { q: "ما هو المشروب التراثي الذي يُقدم في مقاهي حيفا القديمة؟", o: ["القهوة العربية والشاي بالنعناع", "عصير التمر الهندي", "السحلب"], c: 0, type: "عادات" },
    { q: "ما هو الطابع المعماري لبيوت حيفا التاريخية في حي وادي النسناس؟", o: ["الحجر الكلسي ذو الأقواس والشرفات", "البيوت الطينية", "الخيام البدوية"], c: 0, type: "تراث" }
  ]},
  { city: "يافا", questions: [
    { q: "ما هو الاسم التجاري العالمي لبرتقال يافا الفاخر؟", o: ["الشموطي", "البلدي", "أبو صرة"], c: 0, type: "زراعة" },
    { q: "ما هي الحرفة المرتبطة بموسم قطاف البرتقال في يافا؟", o: ["صناعة الصناديق الخشبية والتغليف", "نسج الصوف", "صناعة الزجاج"], c: 0, type: "حرف" },
    { q: "ما هو الطبق البحري اليافاوي الشهير بالأرز المتبل والسمك؟", o: ["صيادية السمك اليافاوية", "المقلوبة", "المفتول"], c: 0, type: "أكلات" },
    { q: "بماذا تميز الثوب التقليدي لنساء السهل الساحلي في يافا؟", o: ["التطريز الكثيف بألوان زاهية وغرزة السرو", "اللون الأسود السادة", "الخيوط الفضية فقط"], c: 0, type: "أزياء" },
    { q: "ما هي العادة الصباحية الشهيرة لأهالي يافا قرب الميناء؟", o: ["تناول الحمص والفول الطازج", "شرب حليب الإبل", "أكل التمر"], c: 0, type: "عادات" }
  ]},
  { city: "الخليل", questions: [
    { q: "ما هو الطبق الخليلي العريق الذي يُطهى في أواني الفخار مع اللحم والحمص؟", o: ["القدرة الخليلية", "المسخن", "السماقية"], c: 0, type: "أكلات" },
    { q: "ما هي الحلوى التراثية المصنوعة من عصير العنب والسميد في الخليل؟", o: ["الملبن الخليلي", "الكنافة", "البقلاوة"], c: 0, type: "أكلات" },
    { q: "بماذا تشتهر مصانع الحرف اليدوية في مدينة الخليل؟", o: ["نفخ الزجاج الملون والخزف اليدوي", "صناعة السفن", "نسج الحرير"], c: 0, type: "حرف" },
    { q: "ما اسم الغرزة التراثية الشهيرة في تطريز منطقة الخليل؟", o: ["غرزة الفلاحي وتطريز القبة", "غرزة السلسلة", "غرزة الإبرة"], c: 0, type: "تطريز" },
    { q: "ما هو المنتج الزراعي الذي يُجفف من عنب الخليل لفصل الشتاء؟", o: ["الزبيب والدبس", "القطين", "الجميد"], c: 0, type: "تراث" }
  ]},
  { city: "غزة هاشم", questions: [
    { q: "ما هي الأكلة الغزاوية التراثية الحامضة التي تُحضر بالسماق والطحينة الحمراء؟", o: ["السماقية", "المسخن", "المنسف"], c: 0, type: "أكلات" },
    { q: "بماذا يشتهر حي الدرج والفواخير في غزة منذ مئات السنين؟", o: ["صناعة الفخار والخزف الأحمر", "صناعة الصابون", "حفر الخشب"], c: 0, type: "حرف" },
    { q: "ما هو التابل الأساسي الذي تشتهر به المائدة الغزاوية؟", o: ["الشطة الحمراء والدقة الغزاوية", "الزعفران", "القرفة"], c: 0, type: "أكلات" },
    { q: "ما اسم الحرفة التقليدية لنسج السجاد والبسط الصوفية في غزة؟", o: ["النول اليدوي (السدو)", "التطريز الذهبي", "الخياطة الآلية"], c: 0, type: "حرف" },
    { q: "ما هي الحلوى الغزاوية الشهيرة التي تُقدم في المناسبات والأعراس؟", o: ["الهريسة والحلبة", "المعمول", "القطايف"], c: 0, type: "أكلات" }
  ]},
  { city: "نابلس", questions: [
    { q: "ما هو الجبن الأبيض الشهير الذي يُصنع في نابلس ويُستخدم في الكنافة؟", o: ["الجبنة النابلسية المغلية", "الجبنة الصفراء", "اللبنة"], c: 0, type: "أكلات" },
    { q: "كيف يُصنع الصابون النابلسي التقليدي؟", o: ["من زيت الزيتون الصافي والماء والقلو", "من زيت جوز الهند", "من شمع العسل"], c: 0, type: "حرف" },
    { q: "ما اسم الحلوى النابلسية المقرمشة بالقطر والفستق الحلبي؟", o: ["الكنافة النابلسية", "المشبك", "العوامة"], c: 0, type: "أكلات" },
    { q: "ما هي العادة التراثية لترتيب قوالب الصابون النابلسي لتجف؟", o: ["بناؤها على شكل أبراج هرمية (تنانير)", "وضعها في صناديق حديدية", "تعليقها بالخيوط"], c: 0, type: "حرف" },
    { q: "ما هو الطبق النابلسي الشهير بالباذنجان والأرز واللحم؟", o: ["المقلوبة النابلسية", "المفتول", "السماقية"], c: 0, type: "أكلات" }
  ]},
  { city: "عكا", questions: [
    { q: "ما هي الحرفة البحرية التي تشتهر بها عكا منذ القدم؟", o: ["صيد الأسماك وصناعة القوارب", "صناعة الزجاج", "دباغة الجلود"], c: 0, type: "حرف" },
    { q: "ما هو الطبق العكاوي الشهير الذي يعتمد على الحمص والطحينة والليمون؟", o: ["الحمص العكاوي والمسّبحة", "المسخن", "المنسف"], c: 0, type: "أكلات" },
    { q: "بماذا يتميز السوق الشعبي في البلدة القديمة بعكا؟", o: ["الأسماك الطازجة والبهارات والحلويات", "بيع الخيول", "تجارة القطن"], c: 0, type: "تراث" },
    { q: "ما هو المشروب التراثي البارد الشهير في أسواق عكا صيفاً؟", o: ["عصير التمر الهندي واللوز", "القهوة السادة", "الشاي الأخضر"], c: 0, type: "عادات" },
    { q: "ما هو النمط المعماري للخانات في عكا مثل خان العمدان؟", o: ["طابقان حول ساحة مكشوفة للتجار", "أبراج زجاجية", "بيوت خشبية"], c: 0, type: "تراث" }
  ]},
  { city: "صفد", questions: [
    { q: "ما هو نوع الجبن التقليدي الذي تشتهر بصناعته مدينة صفد؟", o: ["الجبنة الصفدية الطرية", "الجبنة الرومية", "الجميد"], c: 0, type: "أكلات" },
    { q: "بماذا يشتهر التطريز في منطقة صفد والجليل الأعلى؟", o: ["الزخارف الهندسية والزهور الجبلية", "الرسوم البحرية", "الخيوط الذهبية فقط"], c: 0, type: "تطريز" },
    { q: "ما هي الأكلة الشتوية الدافئة التي يشتهر بها أهل صفد الجبلية؟", o: ["المفتول والعدس", "السمك المشوي", "السماقية"], c: 0, type: "أكلات" },
    { q: "ما هي الحرفة اليدوية التي انتشرت في صفد قديماً؟", o: ["نسج الصوف وصناعة العباءات", "صناعة السفن", "صناعة التمور"], c: 0, type: "حرف" },
    { q: "ما هو الزي التراثي للرجال في قرى صفد والجليل؟", o: ["القمباز والكوفية والعقال", "البدلة الرسمية", "القبعة القشية"], c: 0, type: "أزياء" }
  ]},
  { city: "طبريا", questions: [
    { q: "ما هو أشهر نوع سمك يُصطاد ويُطهى في طبريا؟", o: ["سمك المشط الطبراني", "سمك السلمون", "سمك التونة"], c: 0, type: "أكلات" },
    { q: "ما هي الحرفة التقليدية لصيادي بحيرة طبريا؟", o: ["غزل الشباك وصيد الأسماك", "صناعة الفخار", "حفر الخشب"], c: 0, type: "حرف" },
    { q: "بماذا تشتهر مأكولات طبريا التراثية؟", o: ["السمك المشوي والمقلي مع الأرز", "المسخن", "القدرة"], c: 0, type: "أكلات" },
    { q: "ما هي النباتات التي تنمو على ضفاف بحيرة طبريا وتُستخدم في الحرف؟", o: ["القصب والحلفاء لصناعة الحصر", "القطن", "الكتان"], c: 0, type: "حرف" },
    { q: "ما هي العادة الصيفية لأهالي طبريا قرب البحيرة؟", o: ["التنزه المسائي وتناول السمك الطازج", "التزلج على الجليد", "ركوب الجمال"], c: 0, type: "عادات" }
  ]},
  { city: "الناصرة", questions: [
    { q: "ما هي الأكلة التراثية النصراوية التي تُحضر من البرغل واللحم والبهارات؟", o: ["الكبة النصراوية", "المسخن", "السماقية"], c: 0, type: "أكلات" },
    { q: "بماذا يشتهر حرفيو السوق القديم في الناصرة؟", o: ["صناعة النحاسيات والحدادة التقليدية", "صناعة السفن", "تعدين الفضة"], c: 0, type: "حرف" },
    { q: "ما هي الحلوى التراثية الشهيرة في مدينة الناصرة؟", o: ["الكنافة والقطايف والبقلاوة", "الملبن الخليلي", "التمر المحشي"], c: 0, type: "أكلات" },
    { q: "ما اسم الغرزة التراثية في أزياء نساء الجليل والناصرة؟", o: ["التطريز الفلاحي الملون", "التطريز البحري", "الخرز البدوي"], c: 0, type: "أزياء" },
    { q: "ما هو الطبق النباتي التراثي الشهير في ربيع الناصرة؟", o: ["العكوب باللبن والزعتر الأخضر", "الصيادية", "القدرة"], c: 0, type: "أكلات" }
  ]},
  { city: "بيت لحم", questions: [
    { q: "ما هي الحرفة اليدوية الأشهر عالمياً في بيت لحم؟", o: ["الحفر على خشب الزيتون وعرق اللؤلؤ", "صناعة الصابون", "نسج السجاد"], c: 0, type: "حرف" },
    { q: "بماذا يشتهر الثوب التراثي التلحمي (ثوب الملكة)؟", o: ["التطريز الغني بخيوط الحرير والقصب الذهبي", "اللون الأبيض السادة", "الرسوم الهندسية الزرقاء"], c: 0, type: "أزياء" },
    { q: "ما اسم الغطاء الرأسي التراثي للمرأة في بيت لحم؟", o: ["الشطوة التلحمية المزينة بالقطع الفضية", "الكوفية", "المنديل الأسود"], c: 0, type: "أزياء" },
    { q: "ما هي الأكلة الشعبية التي تشتهر بها قرى بيت لحم؟", o: ["المفتول الفلسطيني والمنسف", "الصيادية", "السماقية"], c: 0, type: "أكلات" },
    { q: "من أين يحصل حرفيو بيت لحم على خشب الزيتون دون قطع الأشجار؟", o: ["من تقليم أغصان الزيتون المعمرة", "من استيراده من الخارج", "من أخشاب الصنوبر"], c: 0, type: "تراث" }
  ]},
  { city: "جنين", questions: [
    { q: "ما هو الطبق التراثي الأشهر في جنين وقراها والمكون من الخبز والسماق والبصل؟", o: ["المسخن الجنيني", "السماقية", "الصيادية"], c: 0, type: "أكلات" },
    { q: "بماذا تشتهر الحرف اليدوية النسائية في قرى جنين؟", o: ["صناعة أطباق القش الملونة والتطريز", "صناعة الزجاج", "حفر الصدف"], c: 0, type: "حرف" },
    { q: "ما هو الموسم الزراعي الاحتفالي الكبير في جنين؟", o: ["موسم قطاف الزيتون وعصره", "موسم صيد اللؤلؤ", "موسم حصاد الأرز"], c: 0, type: "عادات" },
    { q: "ما هو الخبز التقليدي الذي يُخبز على الحجارة الساخنة للمسخن؟", o: ["خبز الطابون", "الخبز الفرنسي", "خبز التوست"], c: 0, type: "أكلات" },
    { q: "بماذا يتميز ثوب منطقة جنين ومرج ابن عامر؟", o: ["الألوان الزاهية والخطوط الطولية المطرزة", "اللون الأبيض فقط", "غياب التطريز"], c: 0, type: "أزياء" }
  ]},
  { city: "طولكرم", questions: [
    { q: "ما هي الأكلة التراثية الشتوية الشهيرة في طولكرم بالعدس والعجين؟", o: ["الرشتة (الرقاق بالعدس)", "السماقية", "القدرة"], c: 0, type: "أكلات" },
    { q: "بماذا تشتهر الحرف الزراعية في طولكرم؟", o: ["صناعة السلال من أغصان الأشجار والقش", "صناعة السفن", "نفخ الزجاج"], c: 0, type: "حرف" },
    { q: "ما هو المشروب الشعبي الدافئ الذي يُقدم في دواوين طولكرم؟", o: ["القهوة العربية المرة والشاي بالميرمية", "عصير المانجو", "الكاكاو"], c: 0, type: "عادات" },
    { q: "ما هو الطبق الشعبي الذي يُحضر من أوراق اللوف أو الخبيزة في ربيع طولكرم؟", o: ["الخبيزة بزيت الزيتون والبصل", "الكنافة", "المعمول"], c: 0, type: "أكلات" },
    { q: "ما اسم الرقصة الشعبية التي تُؤدى في أعراس طولكرم؟", o: ["الدبكة الفلسطينية (الشمالية والطيارة)", "رقصة السيف", "العرضة"], c: 0, type: "عادات" }
  ]},
  { city: "قلقيلية", questions: [
    { q: "ما هي الفاكهة التي يُقام لها مهرجانات وتشتهر بها قلقيلية؟", o: ["الجوافة", "التفاح", "الكرز"], c: 0, type: "زراعة" },
    { q: "ما هي الأكلة الشعبية التراثية في قلقيلية وقراها؟", o: ["المفتول الفلسطيني بالدجاج والحمص", "الصيادية", "المسّبحة"], c: 0, type: "أكلات" },
    { q: "ما هي الحرفة اليدوية التقليدية في قرى قلقيلية؟", o: ["التطريز الفلاحي وصناعة المكانس والقش", "صناعة الزجاج", "حفر الخشب"], c: 0, type: "حرف" },
    { q: "ما هو الخبز التقليدي الذي يُعد في البيوت الريفية بقلقيلية؟", o: ["خبز الطابون والصاج", "الخبز الإفرنجي", "البسكويت"], c: 0, type: "أكلات" },
    { q: "بماذا يتميز كرم الضيافة في دواوين قلقيلية؟", o: ["تقديم الفواكه الطازجة والقهوة العربية", "تقديم الأسماك", "تقديم التمور فقط"], c: 0, type: "عادات" }
  ]},
  { city: "أريحا", questions: [
    { q: "ما هي الحرفة اليدوية الشهيرة التي تُصنع من سعف النخيل في أريحا؟", o: ["صناعة السلال والأطباق والحصر", "صناعة الصابون", "نسج الصوف"], c: 0, type: "حرف" },
    { q: "ما هو أشهر نوع تمر يُزرع ويُصدر من أريحا؟", o: ["تمر المجهول الفاخر", "تمر العجوة", "تمر السكري"], c: 0, type: "زراعة" },
    { q: "ما هي الأكلة التراثية المرتبطة بأغوار أريحا؟", o: ["المقلوبة والمنسف", "الصيادية", "الكبة النية"], c: 0, type: "أكلات" },
    { q: "كيف كان سكان أريحا قديماً يبردون الماء في الصيف الحار؟", o: ["باستخدام الأباريق الفخارية (الشربة)", "بالثلج المستورد", "بالأواني النحاسية"], c: 0, type: "تراث" },
    { q: "ما هو الزي المناسب لمناخ أريحا الدافئ في التراث؟", o: ["الأثواب القطنية الخفيفة الفضفاضة", "المعاطف الصوفية الثقيلة", "الفراء"], c: 0, type: "أزياء" }
  ]},
  { city: "رام الله والبيرة", questions: [
    { q: "ما هو اللون المميز للثوب التراثي في رام الله؟", o: ["الأبيض والأسود المطرز بخيوط حمراء كثيفة", "الأخضر السادة", "الأصفر"], c: 0, type: "أزياء" },
    { q: "ما اسم الغرزة التراثية الشهيرة في تطريز رام الله؟", o: ["غرزة عرق السرو والنخلة", "غرزة السلسلة", "غرزة الحشو"], c: 0, type: "تطريز" },
    { q: "ما هو الطبق التراثي الشهير في قرى رام الله مثل بيرزيت؟", o: ["المسخن والمفتول", "السماقية", "الصيادية"], c: 0, type: "أكلات" },
    { q: "ما هي الحرفة التراثية في صناعة الأواني بقرى رام الله (مثل الجيب)؟", o: ["صناعة الفخار اليدوي", "صناعة الزجاج", "حفر الصدف"], c: 0, type: "حرف" },
    { q: "ما هي الآلة الموسيقية الشعبية التي ترافق الدبكة في رام الله؟", o: ["الشبابة واليرغول والمجوز", "البيانو", "الكمان"], c: 0, type: "تراث" }
  ]},
  { city: "اللد", questions: [
    { q: "بماذا اشتهر ثوب مدينة اللد التراثي؟", o: ["التطريز الغني على الصدر والأكمام بألوان زاهية", "اللون الأزرق فقط", "عدم وجود تطريز"], c: 0, type: "أزياء" },
    { q: "ما هي الحرفة التي اشتهرت بها اللد قديماً بفضل بساتين الزيتون؟", o: ["عصر الزيتون وصناعة الصابون", "صناعة السفن", "صيد اللؤلؤ"], c: 0, type: "حرف" },
    { q: "ما هو الطبق الشعبي التراثي لأهالي اللد؟", o: ["المفتول والمقلوبة", "الصيادية", "المنسف"], c: 0, type: "أكلات" },
    { q: "ما هو الحدث التجاري والتراثي الأسبوعي الذي كان يجمع القرى في اللد؟", o: ["سوق الاثنين الشعبي", "سوق الجمعة البحري", "سوق الذهب"], c: 0, type: "عادات" },
    { q: "ما هو المنتج الزراعي الذي تشتهر به سهول اللد؟", o: ["الزيتون والحمضيات والسمسم", "التفاح الجبلي", "الموز"], c: 0, type: "زراعة" }
  ]},
  { city: "الرملة", questions: [
    { q: "بماذا اشتهرت مدينة الرملة في الصناعات الحرفية قديماً؟", o: ["صناعة الفخار والصابون والمنسوجات", "صناعة القوارب", "تعدين النحاس"], c: 0, type: "حرف" },
    { q: "ما هو الطبق التراثي المعروف في الرملة والسهل الساحلي؟", o: ["المقلوبة بالباذنجان والقرنبيط", "السماقية", "الكبة"], c: 0, type: "أكلات" },
    { q: "بماذا يتميز تطريز ثوب الرملة التراثي؟", o: ["نقوش السرو والنجوم باللون الأحمر والبرتقالي", "اللون الأخضر فقط", "الخرز الأبيض"], c: 0, type: "أزياء" },
    { q: "ما هو المشروب التراثي المرتبط بزراعة السمسم في الرملة؟", o: ["طحينة السمسم والحلاوة", "عصير العنب", "القهوة الخضراء"], c: 0, type: "أكلات" },
    { q: "ما هي العادة الرمضانية التراثية في مساجد الرملة القديمة؟", o: ["المسحراتي وتبادل أطباق الطعام بين الجيران", "سباق القوارب", "إشعال النيران على الجبال"], c: 0, type: "عادات" }
  ]},
  { city: "بئر السبع", questions: [
    { q: "ما هي الحرفة اليدوية البدوية الأشهر في بئر السبع والنقب؟", o: ["نسج السدو (بيوت الشعر والبسط الصوفية)", "صناعة الزجاج", "حفر الخشب"], c: 0, type: "حرف" },
    { q: "ما هو الطبق البدوي التراثي الأبرز في بئر السبع؟", o: ["المنسف باللبن الجميد ولحم الضأن", "الصيادية", "المسخن"], c: 0, type: "أكلات" },
    { q: "بماذا يتميز الثوب السبعاوي (ثوب بئر السبع)؟", o: ["التطريز الكثيف بالأحمر والأزرق مع البرقع المزركش", "اللون الأبيض السادة", "الخيوط الذهبية فقط"], c: 0, type: "أزياء" },
    { q: "ما هي الأداة الموسيقية التراثية في مجالس السمر ببئر السبع؟", o: ["الربابة", "العود", "القانون"], c: 0, type: "تراث" },
    { q: "ما هي آداب تقديم القهوة العربية في دواوين بئر السبع؟", o: ["تُصب باليد اليسرى وتُقدم باليمنى وتُهز الفنجان للاكتفاء", "تُشرب دفعة واحدة", "تُقدم باردة"], c: 0, type: "عادات" }
  ]},
  { city: "بيسان الحصينة", questions: [
    { q: "ما هي الحرفة التقليدية التي اعتمدت على نباتات غور بيسان؟", o: ["صناعة الحصر والسلال من القصب والحلفاء", "صناعة الصابون", "نفخ الزجاج"], c: 0, type: "حرف" },
    { q: "ما هو الطبق الشعبي التراثي في غور بيسان؟", o: ["المقلوبة والمجدرة بزيت الزيتون", "الصيادية", "السماقية"], c: 0, type: "أكلات" },
    { q: "بماذا يتميز الثوب التقليدي في منطقة بيسان والأغوار؟", o: ["الأكمام الواسعة والتطريز الملون بالخيط الحريري", "اللون الأسود بدون تطريز", "الصوف الثقيل"], c: 0, type: "أزياء" },
    { q: "ما هي العادة الاجتماعية الشهيرة في قرى بيسان وقت الحصاد؟", o: ["العونة (تعاون الجيران في الحصاد والقطاف)", "العمل الفردي المنعزل", "السفر للبحر"], c: 0, type: "عادات" },
    { q: "ما هو الخبز التراثي الذي يُعد على الصاج المعدني في بيسان؟", o: ["خبز الشراك (المرقوق)", "الخبز الفرنسي", "الكعك بالسمسم"], c: 0, type: "أكلات" }
  ]}
];

const level4Data = [
  { city: "القدس", title: "حارس الأقصى", rows: 7, cols: 7, words: [
    { word: "المعراج", clue: "رحلة النبي ﷺ من المسجد الأقصى إلى السماوات العلا", row: 1, col: 0, dir: "H" },
    { word: "البراق", clue: "حائط مقدس يقع في الجهة الغربية للمسجد الأقصى", row: 1, col: 0, dir: "V" },
    { word: "قبة", clue: "... الصخرة المشرفة، من أجمل معالم القدس المعمارية", row: 6, col: 0, dir: "H" }
  ]},
  { city: "حيفا", title: "حارس الكرمل", rows: 7, cols: 7, words: [
    { word: "الكرمل", clue: "جبل ومحمية طبيعية خضراء تطل على مدينة حيفا", row: 1, col: 1, dir: "H" },
    { word: "الميناء", clue: "مرفأ بحري تاريخي كبير على ساحل مدينة حيفا", row: 1, col: 1, dir: "V" },
    { word: "غار", clue: "كهف في الجبل، ومنه مغارة إيليا في الكرمل", row: 6, col: 0, dir: "H" }
  ]},
  { city: "يافا", title: "حارس الساحل", rows: 7, cols: 7, words: [
    { word: "الساعة", clue: "برج أثري شهير يتوسط ساحة يافا منذ العهد العثماني", row: 1, col: 1, dir: "H" },
    { word: "العجمي", clue: "حي تاريخي عريق يطل على بحر يافا", row: 1, col: 1, dir: "V" },
    { word: "موج", clue: "حركة مياه البحر التي تلامس صخور شاطئ يافا", row: 5, col: 1, dir: "H" }
  ]},
  { city: "الخليل", title: "حارس الحرم", rows: 7, cols: 7, words: [
    { word: "البلوط", clue: "شجرة معمرة ضخمة في الخليل تُعرف ببلوطة إبراهيم", row: 1, col: 1, dir: "H" },
    { word: "المغارة", clue: "كهف المكفيلة الذي يقع تحته المسجد الإبراهيمي", row: 1, col: 1, dir: "V" },
    { word: "كرم", clue: "بستان العنب الذي تشتهر به جبال الخليل", row: 6, col: 0, dir: "H" }
  ]},
  { city: "غزة", title: "حارس التاريخ", rows: 7, cols: 7, words: [
    { word: "الباشا", clue: "قصر أثري مملوكي وعثماني شهير في قلب غزة", row: 1, col: 1, dir: "H" },
    { word: "الوادي", clue: "محمية طبيعية في غزة تمر بها الطيور المهاجرة (وادي غزة)", row: 1, col: 1, dir: "V" },
    { word: "شط", clue: "ساحل البحر الأبيض المتوسط في مدينة غزة", row: 1, col: 5, dir: "V" }
  ]},
  { city: "نابلس", title: "حارس الجبلين", rows: 7, cols: 7, words: [
    { word: "سبسطية", clue: "بلدة أثرية تاريخية شمال نابلس تضم مدرجاً وأعمدة رومانية", row: 1, col: 1, dir: "H" },
    { word: "سامري", clue: "الاسم التاريخي القديم للمنطقة المحيطة بنابلس", row: 1, col: 1, dir: "V" },
    { word: "عين", clue: "نبع ماء طبيعي مثل عين دفنة وعين بيت الماء في نابلس", row: 0, col: 5, dir: "V" }
  ]},
  { city: "عكا", title: "حارس الأسوار", rows: 7, cols: 7, words: [
    { word: "الجزار", clue: "أحمد باشا ... الذي حصّن عكا وبنى مسجدها الكبير", row: 1, col: 1, dir: "H" },
    { word: "القلعة", clue: "حصن عكا التاريخي الضخم المطل على البحر", row: 1, col: 1, dir: "V" },
    { word: "برج", clue: "بناء دفاعي مرتفع على أسوار عكا مثل برج الذبان", row: 0, col: 6, dir: "V" }
  ]},
  { city: "صفد", title: "حارس القمة", rows: 7, cols: 7, words: [
    { word: "الجرمق", clue: "أعلى قمة جبلية في فلسطين وتقع قرب مدينة صفد", row: 4, col: 1, dir: "H" },
    { word: "بيبرس", clue: "الظاهر ... محرر صفد وباني قلعتها الشهيرة", row: 1, col: 4, dir: "V" },
    { word: "غيوم", clue: "سحاب يلامس قمم جبال صفد العالية في الشتاء", row: 1, col: 5, dir: "V" }
  ]},
  { city: "طبريا", title: "حارس الينابيع", rows: 7, cols: 7, words: [
    { word: "المياه", clue: "... المعدنية الساخنة التي تشتهر بها طبريا للعلاج", row: 1, col: 1, dir: "H" },
    { word: "الاردن", clue: "النهر الذي يصب في بحيرة طبريا ويخرج منها جنوباً", row: 1, col: 1, dir: "V" },
    { word: "شمال", clue: "تقع مدينة طبريا في ال...... الشرقي لفلسطين ", row: 0, col: 3, dir: "V" }
  ]},
  { city: "الناصرة", title: "حارس الجليل", rows: 7, cols: 7, words: [
    { word: "البشارة", clue: "كنيسة تاريخية كبرى في قلب مدينة الناصرة", row: 1, col: 0, dir: "H" },
    { word: "القفزة", clue: "جبل أثري يطل على مرج ابن عامر جنوب الناصرة", row: 1, col: 0, dir: "V" },
    { word: "تل", clue: "مرتفع طبيعي تقوم عليه أحياء الناصرة القديمة", row: 0, col: 1, dir: "V" }
  ]},
  { city: "بيت لحم", title: "حارس المهد", rows: 7, cols: 7, words: [
    { word: "سليمان", clue: "برك ... الأثرية الثلاث التي كانت تزود القدس بالماء", row: 3, col: 1, dir: "H" },
    { word: "بتير", clue: "قرية أثرية قرب بيت لحم مدرجة على التراث العالمي بمدرجاتها المائية", row: 1, col: 3, dir: "V" },
    { word: "نجم", clue: "رمز مضيء ارتبط بقصة ميلاد السيد المسيح في بيت لحم", row: 3, col: 6, dir: "V" }
  ]},
  { city: "جنين", title: "حارس المرج", rows: 7, cols: 7, words: [
    { word: "برقين", clue: "بلدة قرب جنين تضم واحدة من أقدم الكنائس في العالم", row: 2, col: 1, dir: "H" },
    { word: "مرج", clue: "... ابن عامر، أخصب سهول فلسطين الزراعية", row: 1, col: 2, dir: "V" },
    { word: "نبع", clue: "عين ماء عذبة أعطت جنين اسمها الكنعاني (عين جانيم)", row: 2, col: 5, dir: "V" }
  ]},
  { city: "طولكرم", title: "حارس الكروم", rows: 7, cols: 7, words: [
    { word: "خضوري", clue: "جامعة ومعهد زراعي عريق في مدينة طولكرم", row: 2, col: 1, dir: "H" },
    { word: "كروم", clue: "بساتين العنب والزيتون التي تغطي تلال طولكرم", row: 0, col: 3, dir: "V" },
    { word: "سهل", clue: "أرض منبسطة خصبة تمتد غرب مدينة طولكرم", row: 1, col: 6, dir: "V" }
  ]},
  { city: "قلقيلية", title: "حارس البساتين", rows: 7, cols: 7, words: [
    { word: "الحديقة", clue: "... الوطنية للحيوانات، معلم فريد في قلقيلية", row: 1, col: 1, dir: "H" },
    { word: "البيارة", clue: "بستان الحمضيات المروي بالآبار في قلقيلية", row: 1, col: 1, dir: "V" },
    { word: "ماء", clue: "سر الحياة وتتوفر بكثرة في آبار قلقيلية الجوفية", row: 5, col: 0, dir: "H" }
  ]},
  { city: "أريحا", title: "حارس القمر", rows: 7, cols: 7, words: [
    { word: "السلطان", clue: "تل ...، أقدم موقع أثري لمدينة مسورة في العالم بأريحا", row: 1, col: 0, dir: "H" },
    { word: "الميت", clue: "البحر ...، أخفض نقطة على سطح الأرض قرب أريحا", row: 1, col: 0, dir: "V" },
    { word: "نخل", clue: "أشجار باسقة تزين واحة أريحا الخضراء", row: 1, col: 6, dir: "V" }
  ]},
  { city: "رام الله", title: "حارس الثقافة", rows: 7, cols: 7, words: [
    { word: "درويش", clue: "محمود ...، شاعر فلسطين الكبير الذي يضم ضريحه متحف في رام الله", row: 1, col: 1, dir: "H" },
    { word: "زيت", clue: "جامعة في رام الله اسمها بير ....", row: 0, col: 4, dir: "V" },
    { word: "شعر", clue: "فن أدبي أبدع فيه أعلام رام الله وفلسطين", row: 1, col: 5, dir: "V" }
  ]},
  { city: "اللد", title: "حارس الجسر", rows: 7, cols: 7, words: [
    { word: "جنداس", clue: "جسر مملوكي أثري شهير بناه الظاهر بيبرس في اللد", row: 1, col: 1, dir: "H" },
    { word: "المحطة", clue: "مفترق سكك الحديد التاريخي الشهير في مدينة اللد", row: 0, col: 0, dir: "V" },
    { word: "سوق", clue: "مكان التبادل التجاري مثل سوق الاثنين في اللد", row: 1, col: 5, dir: "V" }
  ]},
  { city: "الرملة", title: "حارس البرج", rows: 7, cols: 7, words: [
    { word: "الابيض", clue: "المسجد ...، معلم أموي تاريخي شهير ببرجه في الرملة", row: 1, col: 1, dir: "H" },
    { word: "الاقواس", clue: "بركة العنزية الجوفية ذات الأقواس الحجرية في الرملة", row: 1, col: 1, dir: "V" },
    { word: "ضوء", clue: "ينعكس على رمال المدينة الذهبية التي أعطتها اسمها", row: 1, col: 6, dir: "V" }
  ]},
  { city: "بئر السبع", title: "حارس النقب", rows: 7, cols: 7, words: [
    { word: "النقب", clue: "الصحراء الفلسطينية الواسعة التي تُعد بئر السبع عاصمتها", row: 1, col: 1, dir: "H" },
    { word: "سبعة", clue: "عدد الآبار التاريخية التي سُميت المدينة باسمها", row: 1, col: 0, dir: "V" },
    { word: "بدر", clue: "القمر المكتمل الذي ينير سماء صحراء بئر السبع ليلاً", row: 1, col: 5, dir: "V" }
  ]},
  { city: "بيسان", title: "حارس الغور", rows: 7, cols: 7, words: [
    { word: "المدرج", clue: "... الروماني الضخم في مدينة بيسان الأثرية", row: 1, col: 1, dir: "H" },
    { word: "الاعمدة", clue: "شارع أثري مرصوف بالأعمدة الحجرية في بيسان", row: 1, col: 1, dir: "V" },
    { word: "غور", clue: "المنخفض الجغرافي الخصب الذي تقع فيه بيسان", row: 2, col: 5, dir: "V" }
  ]}
];

window.addEventListener("DOMContentLoaded", function() {
  var hub = document.querySelector(".levels-hub");
  if (hub && !document.getElementById("lvl3Card")) {
    hub.insertAdjacentHTML("beforeend",
      '<div class="level-card lvl1 locked" id="lvl3Card">' +
      '<div class="lock-banner" id="lvl3Badge">🔒 مقفل — أتمم المستوى الثاني للفتح</div>' +
      '<h2>🧵 ألوان وتراث (الحرف والأزياء)</h2>' +
      '<p>اكتشف التطريز الفلسطيني والأكلات الشعبية والحرف التقليدية لـ 20 مدينة.</p>' +
      '<div style="font-weight:bold; color:#0284c7; margin-bottom:12px;">التقدم: <span id="lvl3ProgressText">0 / 20 مدينة</span></div>' +
      '<button class="btn btn-blue" id="lvl3StartBtn" style="width:100%;" disabled onclick="startLevel3()">دخول المستوى الثالث 🔒</button>' +
      '</div>' +
      '<div class="level-card lvl2 locked" id="lvl4Card">' +
      '<div class="lock-banner" id="lvl4Badge">🔒 مقفل — أتمم المستوى الثالث للفتح</div>' +
      '<h2>🏛️ حارس الكنوز (الآثار والألغاز)</h2>' +
      '<p>تحدي الكلمات المتقاطعة للمعالم التاريخية والمحميات وأعلام فلسطين.</p>' +
      '<div style="font-weight:bold; color:#15803d; margin-bottom:12px;">التقدم: <span id="lvl4ProgressText">0 / 20 مدينة</span></div>' +
      '<button class="btn btn-green" id="lvl4StartBtn" style="width:100%;" disabled onclick="startLevel4()">دخول المستوى الرابع 🔒</button>' +
      '</div>'
    );
  }
  var styleFix = document.createElement("style");
  styleFix.textContent = "#hubScreen { justify-content: flex-start !important; gap: 8px !important; } .levels-hub { padding-bottom: 45px !important; }";
  document.head.appendChild(styleFix);

  Object.assign(state, {
    activeQuizLevel: 1,
    l1CityBackup: state.l1City || 0,
    l1CompletedBackup: state.l1CompletedCities ? state.l1CompletedCities.slice() : [],
    l1SolvedBackup: state.l1SolvedQ ? state.l1SolvedQ.slice() : [],
    l3Unlocked: state.l3Unlocked || false,
    l3City: state.l3City || 0,
    l3CompletedCities: state.l3CompletedCities || [],
    l3SolvedQ: state.l3SolvedQ || [],
    activeCwLevel: 2,
    l2CityBackup: state.l2City || 0,
    l2CompletedBackup: state.l2CompletedCities ? state.l2CompletedCities.slice() : [],
    l4Unlocked: state.l4Unlocked || false,
    l4City: state.l4City || 0,
    l4CompletedCities: state.l4CompletedCities || [],
    l4FinalRewardClaimed: state.l4FinalRewardClaimed || false
  });
  updateHubUI();
});

var origUpdateHub = updateHubUI;
updateHubUI = function() {
  if (state.activeQuizLevel === 1) {
    state.l1CityBackup = state.l1City;
    state.l1CompletedBackup = state.l1CompletedCities ? state.l1CompletedCities.slice() : [];
    state.l1SolvedBackup = state.l1SolvedQ ? state.l1SolvedQ.slice() : [];
  }
  if (state.activeCwLevel === 2) {
    state.l2CityBackup = state.l2City;
    state.l2CompletedBackup = state.l2CompletedCities ? state.l2CompletedCities.slice() : [];
  }

  state.l1City = state.l1CityBackup;
  state.l1CompletedCities = state.l1CompletedBackup;
  state.l1SolvedQ = state.l1SolvedBackup;
  state.l2City = state.l2CityBackup;
  state.l2CompletedCities = state.l2CompletedBackup;

  origUpdateHub();

  if (document.getElementById("lvl3ProgressText")) {
    document.getElementById("lvl3ProgressText").innerText = (state.l3CompletedCities ? state.l3CompletedCities.length : 0) + " / 20 مدينة";
    document.getElementById("lvl4ProgressText").innerText = (state.l4CompletedCities ? state.l4CompletedCities.length : 0) + " / 20 مدينة";
  }

  if ((state.l3Unlocked || (state.l2CompletedBackup && state.l2CompletedBackup.length >= 20)) && document.getElementById("lvl3Card")) {
    state.l3Unlocked = true;
    document.getElementById("lvl3Card").classList.remove("locked");
    var b3 = document.getElementById("lvl3Badge");
    b3.className = "unlock-banner";
    b3.innerText = "🔓 مفتوح — المستوى الثالث (ألوان وتراث)";
    var btn3 = document.getElementById("lvl3StartBtn");
    btn3.disabled = false;
    btn3.innerText = "ابدأ المستوى الثالث 🚀";
  }

  if ((state.l4Unlocked || (state.l3CompletedCities && state.l3CompletedCities.length >= 20)) && document.getElementById("lvl4Card")) {
    state.l4Unlocked = true;
    document.getElementById("lvl4Card").classList.remove("locked");
    var b4 = document.getElementById("lvl4Badge");
    b4.className = "unlock-banner";
    b4.innerText = "🔓 مفتوح — المستوى الرابع (حارس الكنوز)";
    var btn4 = document.getElementById("lvl4StartBtn");
    btn4.disabled = false;
    btn4.innerText = "ابدأ المستوى الرابع 🚀";
  }
};

var savedL1 = level1Data.slice();
var savedL2 = level2Data.slice();

var origStartL1 = startLevel1;
startLevel1 = function() {
  state.activeQuizLevel = 1;
  level1Data.length = 0;
  savedL1.forEach(function(x) { level1Data.push(x); });
  state.l1City = state.l1CityBackup;
  state.l1CompletedCities = state.l1CompletedBackup;
  state.l1SolvedQ = state.l1SolvedBackup;
  origStartL1();
};

function startLevel3() {
  state.activeQuizLevel = 3;
  level1Data.length = 0;
  level3Data.forEach(function(x) { level1Data.push(x); });
  state.l1City = state.l3City;
  state.l1CompletedCities = state.l3CompletedCities;
  state.l1SolvedQ = state.l3SolvedQ;
  origStartL1();
}

var origStartL2 = startLevel2;
startLevel2 = function() {
  state.activeCwLevel = 2;
  level2Data.length = 0;
  savedL2.forEach(function(x) { level2Data.push(x); });
  state.l2City = state.l2CityBackup;
  state.l2CompletedCities = state.l2CompletedBackup;
  origStartL2();
};

function startLevel4() {
  state.activeCwLevel = 4;
  level2Data.length = 0;
  level4Data.forEach(function(x) { level2Data.push(x); });
  state.l2City = state.l4City;
  state.l2CompletedCities = state.l4CompletedCities;
  origStartL2();
}

var origSaveState = saveState;
saveState = function() {
  if (state.activeQuizLevel === 1) {
    state.l1CityBackup = state.l1City;
    state.l1CompletedBackup = state.l1CompletedCities ? state.l1CompletedCities.slice() : [];
    state.l1SolvedBackup = state.l1SolvedQ ? state.l1SolvedQ.slice() : [];
  } else if (state.activeQuizLevel === 3) {
    state.l3City = state.l1City;
    state.l3CompletedCities = state.l1CompletedCities;
    state.l3SolvedQ = state.l1SolvedQ;
    if (state.l3CompletedCities.length >= level3Data.length) state.l4Unlocked = true;
  }

  if (state.activeCwLevel === 2) {
    state.l2CityBackup = state.l2City;
    state.l2CompletedBackup = state.l2CompletedCities ? state.l2CompletedCities.slice() : [];
    if (state.l2CompletedBackup.length >= savedL2.length) state.l3Unlocked = true;
  } else if (state.activeCwLevel === 4) {
    state.l4City = state.l2City;
    state.l4CompletedCities = state.l2CompletedCities;
  }
  origSaveState();
};

var currentStoryPart = 1;

openVictoryReward = function() {
  currentStoryPart = (state.activeCwLevel === 4) ? 2 : 1;
  if (currentStoryPart === 1) {
    state.l3Unlocked = true;
    saveState();
  }
  playCityWinSound();
  document.getElementById("totalScoreDisplay").innerText = state.score;
  document.getElementById("finalOlivesCount").innerText = state.score;
  document.getElementById("rewardModal").style.display = "flex";
  document.getElementById("congratsStep").style.display = "block";
  document.getElementById("storyStep").style.display = "none";
};

shareGame = function() {
  var shareText = 'أنهيت تحديات لعبة "كنوز فلسطين" من تطوير المبرمجة أرين النجار وجمعت ' + state.score + ' زيتونة! العبها الآن: ' + window.location.href;
  if (navigator.share) {
    navigator.share({ title: "كنوز فلسطين", text: shareText, url: window.location.href }).catch(function() {});
  } else {
    window.open("https://wa.me/?text=" + encodeURIComponent(shareText), "_blank");
  }
};

showSecretStory = function() {
  var cost = currentStoryPart === 1 ? 1000 : 1500;
  var key = currentStoryPart === 1 ? "konoz_story_part1_forever" : "konoz_story_part2_forever";
  var bought = localStorage.getItem(key) === "true";

  document.getElementById("congratsStep").style.display = "none";
  document.getElementById("storyStep").style.display = "block";
  document.getElementById("storyStep").querySelector("h2").innerText = currentStoryPart === 1 ? "🗝️ سر المفتاح الذهبي (الجزء 1) 🗝️" : "🗝️ سر المفتاح الذهبي (الجزء 2) 🗝️";
  document.getElementById("storyStep").querySelector("div > div").innerText = bought ? "✅ تم الشراء — مفتوحة مدى الحياة" : "التكلفة: " + cost + " زيتونة 🫒";
  document.getElementById("storyUserOlives").innerText = state.score;
  document.getElementById("storyMsg").innerText = "";
  document.getElementById("buyStoryBtn").innerText = bought ? "📖 قراءة القصة الآن (مفتوحة مدى الحياة)" : "🔓 شراء الجزء " + currentStoryPart + " مدى الحياة (" + cost + " 🫒)";
};

buyStory = function() {
  var cost = currentStoryPart === 1 ? 1000 : 1500;
  var key = currentStoryPart === 1 ? "konoz_story_part1_forever" : "konoz_story_part2_forever";
  var pdf = currentStoryPart === 1 ? "secret_key_1.pdf" : "secret_key_2.pdf";

  if (localStorage.getItem(key) === "true") {
    window.open(pdf, "_blank");
    closeRewardModal();
    return;
  }

  if (state.score >= cost) {
    state.score -= cost;
    document.getElementById("totalScoreDisplay").innerText = state.score;
    localStorage.setItem(key, "true");
    saveState();
    showToast("🎉 مبارك! فُتح الجزء " + currentStoryPart + " لك مدى الحياة!");
    window.open(pdf, "_blank");
    closeRewardModal();
  } else {
    document.getElementById("storyMsg").innerText = "رصيدك لا يكفي! ينقصك " + (cost - state.score) + " زيتونة.";
  }
};
