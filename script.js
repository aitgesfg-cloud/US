/* ==========================================================================
   State & Initial Data
   ========================================================================== */
let state = {
    coins: parseInt(localStorage.getItem('ss_coins')) || 7800,
    profile: JSON.parse(localStorage.getItem('ss_profile')) || { name: 'طالب متميز', title: 'طالب التقنية', bio: '' },
    achievements: JSON.parse(localStorage.getItem('ss_achievements')) || [],
    comments: JSON.parse(localStorage.getItem('ss_comments')) || [
        { id: 'c1', author: 'م. يوسف', text: 'المنصة رائعة جداً وتسهل علينا فهم مواد الـ BTEC بشكل عملي. شكراً لكم!', date: '١٠ مايو ٢٠٢٦', likes: 24 },
        { id: 'c2', author: 'سارة خالد', text: 'تحدي المعلومات (Quiz) ممتع جداً وصعب في نفس الوقت، أحببت فكرة المؤقت!', date: '٩ مايو ٢٠٢٦', likes: 15 },
        { id: 'c3', author: 'عبدالله', text: 'هل سيتم إضافة دروس جديدة لبرمجة الألعاب باستخدام Unity قريباً؟', date: '٨ مايو ٢٠٢٦', likes: 7 }
    ],
    a11y: JSON.parse(localStorage.getItem('ss_accessibility')) || {
        fontScale: 1, highContrast: false, reduceMotion: false, letterSpacing: 0, wordSpacing: 0, focusIndicator: false
    },
    quizScores: JSON.parse(localStorage.getItem('ss_quizHighScores')) || {},
    privateChats: JSON.parse(localStorage.getItem('ss_privateChats')) || {}, // { studentName: [messages] }
    enrolledCourses: JSON.parse(localStorage.getItem('ss_enrolledCourses')) || [],
    calc: JSON.parse(localStorage.getItem('ss_calc')) || null,
    history: ['home']
};

/* ==========================================================================
   Data Structures for New Features
   ========================================================================== */
const btecVideos = [
    // Level 1 - 10 videos
    { level: 1, title: 'مقدمة في تكنولوجيا المعلومات IT', desc: 'تعريف شامل بمجال تقنية المعلومات وأهميته.', videoId: '0lZ5VPsVg3M' },
    { level: 1, title: 'مكونات الحاسوب الأساسية', desc: 'شرح مفصل لمكونات الكمبيوتر الداخلية.', videoId: 'ExxFxD4OSZ0' },
    { level: 1, title: 'أساسيات أنظمة التشغيل', desc: 'مقدمة في Windows و Linux وإدارة الملفات.', videoId: 'vB4T8PZIYm0' },
    { level: 1, title: 'مقدمة في الإنترنت والشبكات', desc: 'كيف يعمل الإنترنت وما هي الشبكات.', videoId: 'Dxcc6ycZ73M' },
    { level: 1, title: 'أساسيات الأمن الرقمي', desc: 'كيف تحمي نفسك وأجهزتك على الإنترنت.', videoId: 'Z0qE3nUJNwc' },
    { level: 1, title: 'مقدمة في البرمجة بلغة بايثون', desc: 'أساسيات البرمجة للمبتدئين خطوة بخطوة.', videoId: 'WGK7IoAnSaI' },
    { level: 1, title: 'إدارة الملفات والمجلدات', desc: 'تنظيم البيانات وإدارة التخزين في Windows.', videoId: 'Ht87FThvKuc' },
    { level: 1, title: 'أساسيات HTML وبناء صفحات الويب', desc: 'تعلم لغة HTML لبناء هيكل المواقع.', videoId: 'qz0aGYrrlhU' },
    { level: 1, title: 'مقدمة في قواعد البيانات', desc: 'أساسيات تخزين البيانات واسترجاعها.', videoId: 'HXV3zeQKqGY' },
    { level: 1, title: 'أخلاقيات المهنة في تقنية المعلومات', desc: 'السلوك المهني والقوانين في عالم IT.', videoId: 'Gwab4Pt-cN8' },
    // Level 2 - 10 videos
    { level: 2, title: 'بروتوكولات الشبكات TCP/IP', desc: 'شرح متعمق لبروتوكولات الاتصال الأساسية.', videoId: 'b27QzqB9vLA' },
    { level: 2, title: 'أساسيات توجيه الشبكات Routing', desc: 'تعلم كيفية توجيه البيانات في الشبكات.', videoId: '_ZxbvwNN_8o' },
    { level: 2, title: 'برمجة CSS المتقدمة', desc: 'تصميم واجهات احترافية باستخدام CSS3.', videoId: '1Rs2ND1ryYc' },
    { level: 2, title: 'إدارة قواعد البيانات SQL', desc: 'استعلامات SQL المتقدمة وإدارة البيانات.', videoId: '7S_tz1z_5bA' },
    { level: 2, title: 'مقدمة في أمن الشبكات', desc: 'حماية الشبكات من الاختراقات والهجمات.', videoId: 'z5_D_XFovW0' },
    { level: 2, title: 'تطوير الويب باستخدام JavaScript', desc: 'إضافة التفاعل الديناميكي لصفحات الويب.', videoId: 'W6NZfCO5SIk' },
    { level: 2, title: 'صيانة الحاسوب المتقدمة', desc: 'تشخيص وإصلاح أعطال الحاسوب.', videoId: 'Pwatx1n1Ws0' },
    { level: 2, title: 'مبادئ إدارة المشاريع التقنية', desc: 'كيف تدير مشروعاً برمجياً بنجاح.', videoId: 'YzewsL1kN30' },
    { level: 2, title: 'أساسيات الحوسبة السحابية Cloud', desc: 'مقدمة في AWS و Azure والخدمات السحابية.', videoId: 'N6gnMxrQ8ZY' },
    { level: 2, title: 'تصميم تجربة المستخدم UI/UX', desc: 'مبادئ تصميم واجهات سهلة الاستخدام.', videoId: 'c9Wg6ndoxag' },
    // Level 3 - 10 videos
    { level: 3, title: 'أمن المعلومات المتقدم', desc: 'تحليل الثغرات واختبار الاختراق.', videoId: 'CFs1u_9SHLE' },
    { level: 3, title: 'برمجة تطبيقات الموبايل Flutter', desc: 'بناء تطبيقات iOS و Android بكود واحد.', videoId: 'VPvVD8t02U8' },
    { level: 3, title: 'إدارة الخوادم والسيرفرات', desc: 'إدارة Windows Server و Linux Server.', videoId: 'TlB_eWDSMt4' },
    { level: 3, title: 'الشبكات اللاسلكية والأمن', desc: 'تأمين شبكات Wi-Fi والاتصالات اللاسلكية.', videoId: 'qONbM1xRFRo' },
    { level: 3, title: 'الذكاء الاصطناعي وتعلم الآلة', desc: 'بناء نماذج ذكاء اصطناعي باستخدام Python.', videoId: '7eh4d6sabA0' },
    { level: 3, title: 'تطوير الـ Backend بـ Node.js', desc: 'بناء خوادم API قابلة للتوسع.', videoId: 'TlB_eWDSMt4' },
    { level: 3, title: 'أمن قواعد البيانات والحماية', desc: 'تأمين البيانات ومنع حقن SQL.', videoId: 'HXV3zeQKqGY' },
    { level: 3, title: 'مشروع التخرج - الدليل الكامل', desc: 'كيف تخطط وتنفذ وتوثق مشروع تخرجك.', videoId: 'YzewsL1kN30' },
    { level: 3, title: 'إعداد السيرة الذاتية لمجال IT', desc: 'كيف تكتب سيرة ذاتية قوية لمقابلات التقنية.', videoId: '8TFge6bfbzQ' },
    { level: 3, title: 'التحضير لشهادات CompTIA و Cisco', desc: 'دليلك لاجتياز الشهادات الاحترافية بنجاح.', videoId: 'dcrrBBnzH2Q' }
];

const galleryItems = [
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 8.09.34 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 11' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 8.06.30 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 10' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 8.06.26 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 9' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 8.06.15 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 8' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 7.39.14 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 1' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 7.39.14 PM (1).jpeg', caption: 'تطبيق عملي - جلسة رقم 2' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 7.39.14 PM (2).jpeg', caption: 'تطبيق عملي - جلسة رقم 3' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 7.41.49 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 4' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 7.41.49 PM (1).jpeg', caption: 'تطبيق عملي - جلسة رقم 5' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 7.41.51 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 6' },
    { type: 'image', url: 'WhatsApp Image 2026-05-11 at 7.41.52 PM.jpeg', caption: 'تطبيق عملي - جلسة رقم 7' },
    { type: 'video', url: 'WhatsApp Video 2026-05-11 at 7.41.51 PM.mp4', caption: 'فيديو توثيقي للمهام العملية' }
];

const blogArticles = [
    { id: 1, title: 'من الصفر إلى 1.2 مليون دولار في سنة واحدة!', excerpt: 'قصة نجاح ملهمة لطالب عربي حول شغفه بالبرمجة إلى شركة تقنية عالمية...', content: '<h3>البداية من الصفر</h3><p>بدأ أحمد رحلته في عالم البرمجة بموارد بسيطة جداً، معتمداً على التعلم الذاتي ومنصات مثل BTEC GO. واجه في البداية صعوبات في فهم الخوارزميات وهيكلة البيانات.</p><h3>الفكرة المبتكرة</h3><p>أثناء دراسته، لاحظ أحمد فجوة في سوق التطبيقات المتعلقة بالخدمات اللوجستية المحلية، فقرر بناء تطبيق باستخدام <strong>Flutter</strong> كواجهة أمامية و <strong>Node.js</strong> كخلفية برمجية.</p><h3>التحديات والنجاح</h3><p>بعد مئات الساعات من البرمجة والتجربة، أطلق مشروعه الذي سرعان ما جذب انتباه المستثمرين. النصيحة الذهبية من أحمد: "لا تبحث عن النجاح السريع، بل ابحث عن مشكلة حقيقية وحاول حلها بالكود."</p>', author: 'إدارة المحتوى', date: 'أمس', views: '125K', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80' },
    { id: 2, title: 'مستقبل الذكاء الاصطناعي في 2026', excerpt: 'هل سيحل الذكاء الاصطناعي محل المبرمجين حقاً؟ نظرة واقعية للمستقبل القريب...', content: '<p>التطور المتسارع في نماذج اللغة الكبيرة (LLMs) جعل الكثيرين يتساءلون عن مصير مهنة البرمجة. في عام 2026، لم يعد السؤال هو "هل سيحل محلنا؟" بل "كيف سنعمل معه؟".</p><h3>تطور دور المبرمج</h3><p>المبرمج الناجح في 2026 هو الذي يتقن توجيه الذكاء الاصطناعي (Prompt Engineering) وفهم المعماريات المعقدة، بينما يتولى الذكاء الاصطناعي كتابة الكود الروتيني (Boilerplate code).</p><h3>المهارات المطلوبة</h3><ul><li>التفكير المنطقي وحل المشكلات المعقدة.</li><li>القدرة على مراجعة وتصحيح الكود المولد آلياً.</li><li>فهم عميق للأمان والخصوصية في الأنظمة الذكية.</li></ul>', author: 'د. سارة (خبيرة AI)', date: 'قبل يومين', views: '89K', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80' },
    { id: 3, title: 'أسرار اجتياز مقابلات العمل في الشركات الكبرى', excerpt: 'ما الذي يبحث عنه مديرو التوظيف في Google و Microsoft حقاً؟', content: '<p>المقابلة التقنية ليست مجرد اختبار للكود، بل هي اختبار لطريقة تفكيرك وقدرتك على التواصل تحت الضغط.</p><h3>أهم النصائح:</h3><ol><li><strong>اشرح تفكيرك بصوت عالٍ:</strong> يحب المحاورون سماع كيف تصل للحل، حتى لو لم تصل إليه كاملاً.</li><li><strong>اهتم بالخوارزميات:</strong> لا تزال الـ Data Structures & Algorithms هي الأساس في الشركات الكبرى.</li><li><strong>كن صادقاً:</strong> إذا لم تعرف الإجابة، اشرح كيف ستبحث عنها.</li></ol>', author: 'م. خالد (مدير توظيف)', date: 'قبل 4 أيام', views: '210K', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80' },
    { id: 4, title: 'لماذا الشبكات هي العمود الفقري للأمن السيبراني؟', excerpt: 'لا يمكنك حماية ما لا تفهم كيف يتصل. رحلة في أعماق البروتوكولات...', content: '<p>يعتقد الكثيرون أن الأمن السيبراني هو مجرد اختراق وبرمجيات خبيثة، لكن الحقيقة تبدأ من الطبقات الدنيا لنموذج OSI.</p><h3>الفهم العميق للبروتوكولات</h3><p>بدون فهم عميق لبروتوكولات مثل TCP/IP و DNS و BGP، سيبقى المحلل الأمني في حالة تخبط. معظم الهجمات المتقدمة تستغل نقاط الضعف في كيفية تواصل الأجهزة ببعضها البعض.</p><h3>نصائح للمبتدئين:</h3><ul><li>ابدأ بشهادة CCNA لفهم الأساسيات.</li><li>تعلم كيفية تحليل حركة المرور باستخدام Wireshark.</li><li>افهم جيداً كيف تعمل الجدران النارية (Firewalls) وأنظمة كشف التسلل (IDS).</li></ul>', author: 'م. عمر (خبير أمني)', date: 'قبل أسبوع', views: '45K', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?w=800&q=80' },
    { id: 5, title: 'دليل بناء معرض أعمال (Portfolio) احترافي', excerpt: 'كيف تجعل سيرتك الذاتية لا تُقاوم من خلال مشاريع GitHub الحقيقية...', content: '<p>في عالم الـ IT، أفعالك تتحدث بصوت أعلى من كلماتك. معرض أعمالك هو دليلك القاطع على مهارتك.</p><h3>ماذا تضع في الـ Portfolio؟</h3><ul><li><strong>مشاريع حقيقية:</strong> ابتعد عن المشاريع المقلدة (مثل Todo list) وابنِ شيئاً يحل مشكلة حقيقية.</li><li><strong>كود نظيف:</strong> اهتم بجمالية الكود وتنظيمه كما تهتم بجمالية الواجهات.</li><li><strong>التوثيق (Documentation):</strong> ملف README احترافي يشرح المشروع، التقنيات المستخدمة، وكيفية التشغيل.</li></ul>', author: 'أروى (مطور ويب)', date: 'قبل 10 أيام', views: '67K', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80' }
];

const resourcesBooks = [
    { 
        title: 'العاشر - الفصل الأول - استخدام تكنولوجيا المعلومات لدعم الاتصالات في المؤسسات', 
        author: 'وزارة التربية والتعليم', 
        category: 'العاشر - فصل أول', 
        grade: '10', semester: '1',
        image: 'icon-book', 
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">استخدام تكنولوجيا المعلومات لدعم الاتصالات في المؤسسات</h2>
                <p>تكنولوجيا المعلومات تلعب دوراً حيوياً في تحسين الاتصالات داخل المؤسسات.</p>
                
                <h3 class="text-cyan mt-4">أولاً: مفهوم الاتصالات المؤسسية</h3>
                <p>الاتصالات المؤسسية هي تبادل المعلومات بين الأفراد والإدارات داخل المؤسسة ومع الجهات الخارجية. تكنولوجيا المعلومات تسهل هذا التبادل وتجعله أسرع وأكثر فعالية.</p>

                <h3 class="text-cyan mt-4">ثانياً: أدوات الاتصال الرقمية</h3>
                <p><strong>البريد الإلكتروني:</strong> وسيلة اتصال رسمية تستخدم للمراسلات الداخلية والخارجية.<br>
                <strong>منصات التعاون:</strong> مثل Teams و Slack و Zoom للاجتماعات الافتراضية والعمل الجماعي.<br>
                <strong>أنظمة إدارة المؤسسات (ERP):</strong> ت integrate جميع أقسام المؤسسة في نظام واحد.<br>
                <strong>شبكات التواصل الداخلي:</strong> مثل Intranet لنشر المعلومات بين الموظفين.</p>

                <h3 class="text-cyan mt-4">ثالثاً: قواعد البيانات في المؤسسات</h3>
                <p>تستخدم المؤسسات قواعد البيانات لتخزين معلومات: الموظفين، العملاء، المبيعات، المخزون. أنظمة إدارة قواعد البيانات (DBMS) مثل Oracle و MySQL تساعد في تنظيم هذه البيانات.</p>

                <h3 class="text-cyan mt-4">رابعاً: أمن المعلومات المؤسسي</h3>
                <p>حماية بيانات المؤسسة أمر بالغ الأهمية. تشمل الإجراءات: التشفير، صلاحيات الوصول، النسخ الاحتياطي، وجدران الحماية.</p>

                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاث أدوات اتصال رقمية تستخدمها المؤسسات وشرح فائدة كل منها.</p>
                </div>
            </div>
        `,
        pdf: 'استخدام  تكنولوجيا المعلومات لدعم الاتصالات في الموسسات.pdf',
        desc: 'استخدام تكنولوجيا المعلومات في تحسين ودعم الاتصالات داخل المؤسسات.' 
    },
    { 
        title: 'العاشر - الفصل الأول - نمذجة البيانات', 
        author: 'وزارة التربية والتعليم', 
        category: 'العاشر - فصل أول', 
        grade: '10', semester: '1',
        image: 'icon-book', 
        pdf: 'نمذجة البيانات.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">نمذجة البيانات</h2>
                <p>نمذجة البيانات هي عملية تصميم هيكل البيانات وتنظيمها لتمثيل العالم الحقيقي.</p>
                
                <h3 class="text-cyan mt-4">أولاً: مفهوم نمذجة البيانات</h3>
                <p>نمذجة البيانات (Data Modeling) هي عملية إنشاء نموذج يصف كيفية تخزين البيانات وتنظيمها وربطها ببعضها. يساعد النموذج في فهم العلاقات بين البيانات المختلفة.</p>

                <h3 class="text-cyan mt-4">ثانياً: أنواع نماذج البيانات</h3>
                <p><strong>النموذج المفاهيمي (Conceptual):</strong> يصف البيانات من وجهة نظر المستخدم دون تفاصيل تقنية.<br>
                <strong>النموذج المنطقي (Logical):</strong> يحدد الجداول والحقول والعلاقات.<br>
                <strong>النموذج المادي (Physical):</strong> يصف كيفية تخزين البيانات فعلياً في قاعدة البيانات.</p>

                <h3 class="text-cyan mt-4">ثالثاً: مخطط العلاقات بين الكيانات (ERD)</h3>
                <p>مخطط ERD (Entity-Relationship Diagram) هو أداة بصرية تمثل الكيانات (Entities) والعلاقات (Relationships) بينها.<br>
                <strong>الكيان (Entity):</strong> شيء نريد تخزين معلومات عنه (مثل: طالب، مدرس، مادة).<br>
                <strong>السمة (Attribute):</strong> معلومة تصف الكيان (مثل: اسم الطالب، رقمه).<br>
                <strong>العلاقة (Relationship):</strong> كيف يرتبط كيان بآخر.</p>

                <h3 class="text-cyan mt-4">رابعاً: قواعد تسوية البيانات (Normalization)</h3>
                <p>التسوية هي عملية تنظيم البيانات لتقليل التكرار وتحسين السلامة. تشمل:<br>
                - تقسيم الجداول الكبيرة إلى جداول أصغر.<br>
                - تحديد العلاقات بين الجداول.<br>
                - ضمان عدم تكرار البيانات.</p>

                <div class="glass-card mt-4" style="background: rgba(240, 185, 11, 0.05);">
                    <p><strong>نشاط:</strong> ارسم مخطط ERD لمدرسة تحتوي على طلاب ومعلمين ومواد دراسية.</p>
                </div>
            </div>
        `,
        desc: 'مفهوم نمذجة البيانات، أنواع النماذج، مخطط ERD، وقواعد تسوية البيانات.' 
    },
    {
        title: 'العاشر - الفصل الثاني - مقدمة الى شبكات الحاسوب',
        author: 'وزارة التربية والتعليم',
        category: 'العاشر - فصل ثاني',
        grade: '10', semester: '2',
        image: 'icon-book',
        pdf: 'مقدمة الى شبكات الحاسوب.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">مقدمة الى شبكات الحاسوب</h2>
                <p>يتناول هذا الكتاب أساسيات الشبكات، كيفية توصيل الأجهزة، وأنواع الشبكات المحلية والعالمية.</p>
                <h3 class="text-cyan mt-4">أهم المفاهيم</h3>
                <p>يتعرف الطالب على بروتوكولات الاتصال، نماذج OSI وTCP/IP، وأدوات فحص الشبكات الأساسية.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> حدد الفرق بين الشبكة المحلية LAN والشبكة الواسعة WAN.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات شبكات الحاسوب، النماذج، البروتوكولات، وأنواع الشبكات.'
    },
    {
        title: 'العاشر - الفصل الثاني - مقدمة في البرمجة',
        author: 'وزارة التربية والتعليم',
        category: 'العاشر - فصل ثاني',
        grade: '10', semester: '2',
        image: 'icon-book',
        pdf: 'مقدمة في البرمجة.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">مقدمة في البرمجة</h2>
                <p>يغطي الكتاب مفاهيم البرمجة الأساسية مثل المتغيرات، الشروط، التكرار، وأنواع البيانات.</p>
                <h3 class="text-cyan mt-4">المدخل الأول</h3>
                <p>يبدأ الطالب بكتابة أول برنامج بسيط، ثم يفهم كيفية التفكير المنطقي لحل المشاكل البرمجية.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اكتب مثالاً صغيراً يطبع عبارة ترحيب للمستخدم.</p>
                </div>
            </div>
        `,
        desc: 'مفاهيم البرمجة الأساسية والبدء في كتابة أولى البرامج.'
    },
    {
        title: 'العاشر - الفصل الثاني - مقدمة لي الرسومات الرقمية والرسومات المتحركة',
        author: 'وزارة التربية والتعليم',
        category: 'العاشر - فصل ثاني',
        grade: '10', semester: '2',
        image: 'icon-book',
        pdf: 'مقدمة لي الرسومات الرقمية والرسومات المتحركة.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">مقدمة لي الرسومات الرقمية والرسومات المتحركة</h2>
                <p>يتعلم الطالب أساسيات الرسومات الرقمية، مبادئ التصميم، وكيفية إنتاج رسومات متحركة بسيطة.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يشمل الكتاب أدوات الرسم الرقمي، خصائص الحركة، وتقنيات إنشاء مشاهد رسوم متحركة.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> صمم فقرة قصيرة توضح الفرق بين الرسومات الثابتة والمتحركة.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات الرسومات الرقمية والرسومات المتحركة وتقنيات التصميم البسيطة.'
    },
    {
        title: 'العاشر - الفصل الثالث - مقدمة في تطوير مواقع الويب',
        author: 'وزارة التربية والتعليم',
        category: 'العاشر - فصل ثالث',
        grade: '10', semester: '3',
        image: 'icon-book',
        pdf: 'مقدمة في تطوير مواقع الويب.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">مقدمة في تطوير مواقع الويب</h2>
                <p>يشرح الكتاب أساسيات بناء صفحات الويب باستخدام HTML وCSS والمفاهيم الأولية في JavaScript.</p>
                <h3 class="text-cyan mt-4">البدء في الويب</h3>
                <p>يتعرف الطالب على هيكل الصفحة، تنسيق المحتوى، وكيفية إضافة تفاعلية بسيطة.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاثة عناصر HTML مهمة في صفحة ويب بسيطة.</p>
                </div>
            </div>
        `,
        desc: 'مقدمة على تطوير الويب، HTML، CSS، والمفاهيم التفاعلية الأساسية.'
    },
    {
        title: 'العاشر - الفصل الثالث - مقدمة في تطوير التطبيقات',
        author: 'وزارة التربية والتعليم',
        category: 'العاشر - فصل ثالث',
        grade: '10', semester: '3',
        image: 'icon-book',
        pdf: 'مقدمة في التطبيقات.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">مقدمة في تطوير التطبيقات</h2>
                <p>يتناول هذا الكتاب أساسيات تطوير التطبيقات وأنواعها المختلفة.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على مراحل تطوير التطبيقات، بيئات التطوير، وأسس تصميم واجهات المستخدم.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاث خطوات أساسية في تطوير أي تطبيق.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات تطوير التطبيقات وأنواعها.'
    },
    {
        title: 'العاشر - الفصل الثالث - مقدمة في تطوير الألعاب',
        author: 'وزارة التربية والتعليم',
        category: 'العاشر - فصل ثالث',
        grade: '10', semester: '3',
        image: 'icon-book',
        pdf: 'مقدمة في تصميم الالعاب.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">مقدمة في تطوير الألعاب</h2>
                <p>أساسيات تطوير الألعاب الإلكترونية ومراحل صنعها.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على محركات الألعاب، تصميم المراحل، البرمجة الأساسية، ورسوميات الألعاب.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اشرح المراحل الأساسية لتطوير لعبة إلكترونية.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات تطوير الألعاب الإلكترونية.'
    },
    {
        title: 'أنظمة تكنولوجيا المعلومات',
        author: 'AFBTEC',
        category: 'الأول ثانوي - فصل أول',
        grade: '11', semester: '1',
        image: 'icon-book',
        pdf: 'أنظمة تكنولوجيا المعلومات.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">أنظمة تكنولوجيا المعلومات</h2>
                <p>كتاب أنظمة تكنولوجيا المعلومات من موارد AFBTEC التعليمية.</p>
                <p>يمكنك تحميل الكتاب بصيغة PDF من زر التحميل أدناه.</p>
            </div>
        `,
        desc: 'كتاب أنظمة تكنولوجيا المعلومات من AFBTEC.'
    },
    {
        title: 'الأول ثانوي - الفصل الثاني - تطوير المواقع الالكترونية',
        author: 'وزارة التربية والتعليم',
        category: 'الأول ثانوي - فصل ثاني',
        grade: '11', semester: '2',
        image: 'icon-book',
        pdf: 'تطوير المواقع الالكترونية.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">تطوير المواقع الالكترونية</h2>
                <p>يتناول هذا الكتاب أساسيات تطوير المواقع الإلكترونية وتقنياتها.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على لغات تطوير الويب، أدوات التصميم، وطرق إنشاء مواقع إلكترونية متكاملة.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاث تقنيات أساسية في تطوير المواقع الإلكترونية.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات تطوير المواقع الإلكترونية وتقنياتها.'
    },
    {
        title: 'الأول ثانوي - الفصل الثاني - تطوير تطبيقات الأجهزة المحمولة',
        author: 'وزارة التربية والتعليم',
        category: 'الأول ثانوي - فصل ثاني',
        grade: '11', semester: '2',
        image: 'icon-book',
        pdf: 'تطوير تطبيقات الاجهزة المحمولة.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">تطوير تطبيقات الأجهزة المحمولة</h2>
                <p>يشرح الكتاب كيفية بناء تطبيقات للأجهزة المحمولة وأنظمة التشغيل المختلفة.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على بيئات التطوير، لغات البرمجة المستخدمة، وأسس تصميم واجهات المستخدم للتطبيقات المحمولة.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> قارن بين تطوير تطبيقات Android و iOS.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات تطوير تطبيقات الأجهزة المحمولة.'
    },
    {
        title: 'الأول ثانوي - الفصل الثالث - تطوير العاب الحاسوب',
        author: 'وزارة التربية والتعليم',
        category: 'الأول ثانوي - فصل ثالث',
        grade: '11', semester: '3',
        image: 'icon-book',
        pdf: 'تطوير العاي الحاسوب.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">تطوير العاب الحاسوب</h2>
                <p>يتناول هذا الكتاب أساسيات تطوير ألعاب الحاسوب ومراحل صنعها.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على محركات الألعاب، تصميم المراحل، البرمجة الأساسية، ورسوميات الألعاب.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اشرح المراحل الأساسية لتطوير لعبة حاسوب.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات تطوير ألعاب الحاسوب.'
    },
    {
        title: 'الأول ثانوي - الفصل الثالث - الدعم الفني لتكنولوجيا المعلومات والإدارة',
        author: 'وزارة التربية والتعليم',
        category: 'الأول ثانوي - فصل ثالث',
        grade: '11', semester: '3',
        image: 'icon-book',
        pdf: 'الدعم الفني لتكنولوجيا المعلومات و الادارة.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">الدعم الفني لتكنولوجيا المعلومات والإدارة</h2>
                <p>يتناول هذا الكتاب مفهوم الدعم الفني في تكنولوجيا المعلومات وإدارته.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على أساسيات الدعم الفني، إدارة الأنظمة، وخدمة العملاء في مجال IT.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاث مهارات أساسية للدعم الفني الناجح.</p>
                </div>
            </div>
        `,
        desc: 'مفهوم الدعم الفني لتكنولوجيا المعلومات والإدارة.'
    },
    {
        title: 'التوجيهي - الفصل الأول - الأمن السيبراني وإدارة الحوادث',
        author: 'وزارة التربية والتعليم',
        category: 'التوجيهي - فصل أول',
        grade: '12', semester: '1',
        image: 'icon-book',
        pdf: 'الامن السيبراني وادارة الحوادث.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">الأمن السيبراني وإدارة الحوادث</h2>
                <p>يتناول هذا الكتاب مفاهيم الأمن السيبراني وإدارة الحوادث الأمنية.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على أساسيات الأمن السيبراني، أنواع الهجمات، كيفية اكتشاف الحوادث الأمنية والاستجابة لها.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاث خطوات أساسية لإدارة الحوادث الأمنية.</p>
                </div>
            </div>
        `,
        desc: 'الأمن السيبراني وإدارة الحوادث الأمنية.'
    },
    {
        title: 'التوجيهي - الفصل الثاني - إدارة المشاريع',
        author: 'وزارة التربية والتعليم',
        category: 'التوجيهي - فصل ثاني',
        grade: '12', semester: '2',
        image: 'icon-book',
        pdf: 'ادارة المشاريع.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">إدارة المشاريع</h2>
                <p>يتناول هذا الكتاب أساسيات إدارة المشاريع ومنهجياتها.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على مراحل إدارة المشاريع، أدوات التخطيط، وإدارة الموارد والمخاطر.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر المراحل الأساسية لإدارة أي مشروع.</p>
                </div>
            </div>
        `,
        desc: 'أساسيات إدارة المشاريع ومنهجياتها.'
    },
    {
        title: 'التوجيهي - الفصل الثاني - البرمجة',
        author: 'وزارة التربية والتعليم',
        category: 'التوجيهي - فصل ثاني',
        grade: '12', semester: '2',
        image: 'icon-book',
        pdf: 'البرمجة.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">البرمجة</h2>
                <p>يتناول هذا الكتاب مفاهيم البرمجة المتقدمة وتطبيقاتها.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على لغات البرمجة المختلفة، هياكل البيانات، الخوارزميات، وتقنيات البرمجة المتقدمة.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> قارن بين لغة برمجة كائنية التوجه ولغة إجرائية.</p>
                </div>
            </div>
        `,
        desc: 'مفاهيم البرمجة المتقدمة وتطبيقاتها.'
    },
    {
        title: 'التوجيهي - الفصل الثالث - مقدمة إلى الذكاء الاصطناعي',
        author: 'وزارة التربية والتعليم',
        category: 'التوجيهي - فصل ثالث',
        grade: '12', semester: '3',
        image: 'icon-book',
        pdf: 'مقدمة الى الذكاء الاصطناعي.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">مقدمة إلى الذكاء الاصطناعي</h2>
                <p>يتناول هذا الكتاب مفاهيم الذكاء الاصطناعي وتطبيقاته.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على أساسيات الذكاء الاصطناعي، التعلم الآلي، الشبكات العصبية، وتطبيقات الذكاء الاصطناعي في الحياة العملية.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاثة تطبيقات للذكاء الاصطناعي في حياتنا اليومية.</p>
                </div>
            </div>
        `,
        desc: 'مقدمة إلى الذكاء الاصطناعي وتطبيقاته.'
    },
    {
        title: 'التوجيهي - الفصل الثالث - إدارة المشاريع في تكنولوجيا المعلومات',
        author: 'وزارة التربية والتعليم',
        category: 'التوجيهي - فصل ثالث',
        grade: '12', semester: '3',
        image: 'icon-book',
        pdf: 'ادارة المشاريع في  تكنولوجيا المعلومات.pdf',
        content: `
            <div style="direction: rtl; text-align: right; line-height: 1.8; padding: 1rem;">
                <h2 class="text-gold mb-4" style="border-bottom: 2px solid var(--gold); padding-bottom: 0.5rem;">إدارة المشاريع في تكنولوجيا المعلومات</h2>
                <p>يتناول هذا الكتاب إدارة المشاريع في مجال تكنولوجيا المعلومات.</p>
                <h3 class="text-cyan mt-4">المحتوى الرئيسي</h3>
                <p>يتعرف الطالب على منهجيات إدارة مشاريع IT، أدوات التخطيط، إدارة الفرق التقنية، والمخاطر في المشاريع التقنية.</p>
                <div class="glass-card mt-4" style="background: rgba(0, 212, 212, 0.05);">
                    <p><strong>نشاط:</strong> اذكر ثلاث منهجيات شائعة في إدارة مشاريع تكنولوجيا المعلومات.</p>
                </div>
            </div>
        `,
        desc: 'إدارة المشاريع في تكنولوجيا المعلومات.'
    }
];

/* Quiz Generator: 40+ Deep IT Questions */
const quizQuestions = [
    // Networking
    { id:1, cat: 'networking', q:'في نموذج OSI، أي طبقة مسؤولة عن التوجيه (Routing) باستخدام بروتوكول IP؟', opt:['طبقة النقل (Transport)','طبقة الشبكة (Network)','طبقة ربط البيانات (Data Link)','طبقة التطبيقات (Application)'], ans:1 },
    { id:2, cat: 'networking', q:'ما هو بروتوكول توجيه الإنترنت الأساسي الذي يربط بين مزودي الخدمة (ISPs)؟', opt:['OSPF','EIGRP','BGP','RIP'], ans:2 },
    { id:3, cat: 'networking', q:'أي من بروتوكولات النقل التالية لا يضمن وصول البيانات (Connectionless)؟', opt:['TCP','UDP','HTTP','FTP'], ans:1 },
    { id:4, cat: 'networking', q:'ما هو رقم المنفذ الافتراضي لبروتوكول HTTPS؟', opt:['80','21','443','22'], ans:2 },
    { id:5, cat: 'networking', q:'أي جهاز شبكي يعتمد على عناوين MAC لتوجيه البيانات داخل نفس الشبكة؟', opt:['الموجه (Router)','المبدل (Switch)','الموزع (Hub)','الجدار الناري (Firewall)'], ans:1 },
    { id:6, cat: 'networking', q:'ما وظيفة خادم DHCP في الشبكة؟', opt:['ترجمة الأسماء إلى عناوين IP','توزيع عناوين IP ديناميكياً','تشفير البيانات','حجب المواقع غير المرغوبة'], ans:1 },
    { id:7, cat: 'networking', q:'كم يبلغ طول عنوان IPv6 بالبت (Bits)؟', opt:['32','64','128','256'], ans:2 },
    { id:8, cat: 'networking', q:'ما هو البروتوكول المعياري لإنشاء شبكات VLAN (VLAN Tagging)؟', opt:['802.11','802.1Q','802.3','802.1X'], ans:1 },
    { id:9, cat: 'networking', q:'في سجلات DNS، أي نوع سجل يشير إلى عنوان IPv4؟', opt:['AAAA Record','CNAME Record','MX Record','A Record'], ans:3 },
    { id:10, cat: 'networking', q:'ماذا يعني قناع الشبكة (Subnet Mask) 255.255.255.0 بتنسيق CIDR؟', opt:['/16','/24','/32','/8'], ans:1 },
    // AI
    { id:11, cat: 'ai', q:'ما هو الغرض الأساسي من خوارزمية الانتشار العكسي (Backpropagation) في الشبكات العصبية؟', opt:['توليد بيانات جديدة','تحديث الأوزان لتقليل نسبة الخطأ','زيادة سرعة المعالج','إيقاف التدريب مبكراً'], ans:1 },
    { id:12, cat: 'ai', q:'أي دالة تنشيط (Activation Function) تُستخدم غالباً في المخرجات للتصنيف الثنائي؟', opt:['ReLU','Softmax','Sigmoid','Tanh'], ans:2 },
    { id:13, cat: 'ai', q:'الشبكات العصبية التلافيفية (CNN) تتفوق بشكل خاص في أي مجال؟', opt:['تحليل النصوص','تحليل الصور ومعالجتها','البيانات الجدولية','التسجيلات الصوتية فقط'], ans:1 },
    { id:14, cat: 'ai', q:'ما هي المشكلة الشهيرة التي تعاني منها الشبكات العصبية المتكررة (RNN) التقليدية؟', opt:['Overfitting السريع','Vanishing Gradient (تلاشي التدرج)','عدم القدرة على حفظ الأوزان','استهلاك الرامات فقط'], ans:1 },
    { id:15, cat: 'ai', q:'أي خوارزمية تعتبر مثالاً على التعلم غير الخاضع للإشراف (Unsupervised Learning)؟', opt:['Linear Regression','K-Means Clustering','Decision Trees','Random Forest'], ans:1 },
    { id:16, cat: 'ai', q:'متى يحدث الـ Overfitting (الفرط في التخصيص) في نماذج الذكاء الاصطناعي؟', opt:['عندما يحفظ النموذج بيانات التدريب ويفشل في البيانات الجديدة','عندما يفشل النموذج في فهم بيانات التدريب','عندما يكون حجم البيانات صغيراً جداً فقط','عندما لا يتم استخدام GPU'], ans:0 },
    { id:17, cat: 'ai', q:'في خوارزمية SVM، ما وظيفة الـ Hyperplane؟', opt:['تكبير حجم الصور','فصل البيانات إلى فئات مختلفة بأكبر هامش ممكن','حساب متوسط القيم','تحويل النص إلى أرقام'], ans:1 },
    { id:18, cat: 'ai', q:'ما هي التقنية المستخدمة في NLP لتحويل الكلمات إلى متجهات رقمية (Vectors) تعكس معانيها؟', opt:['Stemming','Word Embedding (مثل Word2Vec)','Tokenization','Stop words removal'], ans:1 },
    { id:19, cat: 'ai', q:'ما الفرق بين Epoch و Batch في تدريب النماذج؟', opt:['الـ Epoch هو تمرير كل البيانات، والـ Batch هو جزء منها','لا يوجد فرق، كلاهما نفس المعنى','الـ Batch أطول من הـ Epoch','الـ Epoch يستخدم فقط في الـ CNN'], ans:0 },
    { id:20, cat: 'ai', q:'ما فائدة طبقة الـ Dropout في الشبكات العصبية العميقة؟', opt:['تسريع الاتصال بالإنترنت','منع ظاهرة الـ Overfitting بإيقاف عصبونات عشوائياً','زيادة دقة بيانات التدريب 100%','تغيير دالة التنشيط تلقائياً'], ans:1 },
    // OOP
    { id:21, cat: 'oop', q:'ما هو مفهوم التغليف (Encapsulation) في البرمجة الكائنية؟', opt:['جعل جميع الدوال عامة (Public)','إخفاء تفاصيل التنفيذ الداخلي وحماية حالة الكائن','وراثة كلاس من أكثر من كلاس آخر','إنشاء كائنات بدون استخدام Constructor'], ans:1 },
    { id:22, cat: 'oop', q:'ما هو تعدد الأشكال (Polymorphism)؟', opt:['قدرة الكائن على اتخاذ أشكال أو سلوكيات متعددة بناءً على سياقه','حذف الكائنات من الذاكرة تلقائياً','كتابة كود بدون دوال','منع الوراثة من الكلاس'], ans:0 },
    { id:23, cat: 'oop', q:'ما الفرق الرئيسي بين الكلاس المجرد (Abstract Class) والواجهة (Interface) في لغات مثل Java و C#؟', opt:['لا يوجد فرق','الكلاس المجرد يمكن أن يحتوي على تفاصيل بعض الدوال، والواجهة لا (تقليدياً)','الواجهة يمكن وراثتها مرة واحدة فقط','الكلاس المجرد لا يمكن أن يحتوي على متغيرات'], ans:1 },
    { id:24, cat: 'oop', q:'ما الكلمة المفتاحية المستخدمة في Java لوراثة كلاس من آخر؟', opt:['implements','inherits','extends','super'], ans:2 },
    { id:25, cat: 'oop', q:'ما هو التحميل الزائد للدوال (Method Overloading)؟', opt:['تغيير محتوى الدالة الموروثة من كلاس الأب','دوال بنفس الاسم ولكن بمتغيرات (Parameters) مختلفة في نفس الكلاس','استدعاء الدالة بشكل متكرر حتى تتوقف البرمجية','استخدام نفس المتغيرات بأسماء مختلفة'], ans:1 },
    { id:26, cat: 'oop', q:'ما هو الغرض من نمط التصميم Singleton؟', opt:['إنشاء كائنات لا نهائية بسرعة','ضمان إنشاء نسخة (Instance) واحدة فقط من الكلاس في البرنامج كله','حماية الكود من الاختراق','وراثة الكلاس من واجهات متعددة'], ans:1 },
    { id:27, cat: 'oop', q:'متى يتم استدعاء دالة البناء (Constructor)؟', opt:['في نهاية البرنامج','عند حذف الكائن','عند إنشاء كائن جديد (Instance) من الكلاس','بشكل يدوي فقط بعد الإنشاء'], ans:2 },
    { id:28, cat: 'oop', q:'ماذا تشير الكلمة المفتاحية "this"؟', opt:['إلى الكلاس الأب','إلى الكلاس الوارث','إلى الدالة الحالية فقط','إلى الكائن (Object) الحالي الذي يتم تنفيذ الكود بداخله'], ans:3 },
    { id:29, cat: 'oop', q:'أي معدل وصول (Access Modifier) يسمح بالوصول من داخل الكلاس ومن الكلاسات الوارثة (Subclasses) فقط؟', opt:['Private','Public','Protected','Default'], ans:2 },
    { id:30, cat: 'oop', q:'إلى ماذا يشير حرف S في مبادئ SOLID؟', opt:['Single Responsibility Principle (مبدأ المسؤولية الفردية)','Secure Architecture (معمارية آمنة)','System Overload (ضغط النظام)','Static Typing (النوع الثابت)'], ans:0 },
    // Cyber
    { id:31, cat: 'cyber', q:'ما الفرق بين التشفير المتماثل (Symmetric) وغير المتماثل (Asymmetric)؟', opt:['المتماثل أقوى بكثير','المتماثل يستخدم نفس المفتاح للتشفير وفك التشفير، وغير المتماثل يستخدم مفتاحين (عام وخاص)','غير المتماثل أسرع في التنفيذ','لا يوجد فرق فعلي'], ans:1 },
    { id:32, cat: 'cyber', q:'ما الخاصية الأهم لدالة الـ Hash (مثل SHA-256)؟', opt:['أنها أحادية الاتجاه (لا يمكن فك التشفير واسترجاع النص الأصلي)','أنها تضغط حجم الملفات','أنها تحتاج لمفتاحين للعمل','أنها سهلة الاختراق العكسي'], ans:0 },
    { id:33, cat: 'cyber', q:'ما هي أفضل طريقة لمنع ثغرات حقن قواعد البيانات (SQL Injection)؟', opt:['تغيير نوع قاعدة البيانات كل أسبوع','استخدام الاستعلامات المحضرة (Prepared Statements)','تشفير قاعدة البيانات بالكامل فقط','منع المستخدمين من إدخال نصوص طويلة'], ans:1 },
    { id:34, cat: 'cyber', q:'ما هو التصيد الاحتيالي (Phishing)؟', opt:['تدمير خوادم الشركة بواسطة فيروسات','سرقة الأجهزة المادية من مقر الشركة','محاولة خداع الضحية للحصول على معلومات حساسة عبر رسائل/مواقع مزيفة','إيقاف شبكة الإنترنت عن مدينة كاملة'], ans:2 },
    { id:35, cat: 'cyber', q:'ما الهدف من هجوم حجب الخدمة الموزع (DDoS)؟', opt:['سرقة كلمات المرور','تشفير ملفات الضحية وطلب فدية','إغراق الخادم بطلبات وهمية لجعله غير متاح للمستخدمين الشرعيين','حقن كود خبيث في قاعدة البيانات'], ans:2 },
    { id:36, cat: 'cyber', q:'ماذا يعني هجوم "رجل في المنتصف" (Man-in-the-Middle)؟', opt:['شخص يجلس حرفياً بين جهازي كمبيوتر ويقطع السلك','هجوم يعترض فيه المهاجم الاتصال بين طرفين للتنصت أو التعديل','فيروس يدمر اللوحة الأم','استخدام جهاز راوتر قديم'], ans:1 },
    { id:37, cat: 'cyber', q:'ما هي ثغرة XSS (Cross-Site Scripting)؟', opt:['اختراق قاعدة البيانات مباشرة وحذفها','حقن كود جافاسكريبت خبيث في موقع ويب ليتم تنفيذه لدى مستخدمين آخرين','سرقة كابلات الألياف الضوئية','تشفير ملفات النظام الأساسية'], ans:1 },
    { id:38, cat: 'cyber', q:'لماذا نستخدم تمليح كلمات المرور (Salting) قبل عمل Hash لها؟', opt:['لتقليل حجم كلمة المرور في قاعدة البيانات','لجعل كلمات المرور المتطابقة تنتج Hash مختلفاً، مما يمنع هجمات جداول قوس قزح (Rainbow Tables)','لجعل كلمة المرور أسرع في التحقق','تغيير لون كلمة المرور في الواجهة'], ans:1 },
    { id:39, cat: 'cyber', q:'ما هي الوظيفة الأساسية للجدار الناري (Firewall)؟', opt:['تنظيف الفيروسات من الهارد ديسك','تسريع اتصال الإنترنت للضعف','مراقبة وتصفية حركة مرور الشبكة الواردة والصادرة بناءً على قواعد أمان','توفير شبكة Wi-Fi مجانية'], ans:2 },
    { id:40, cat: 'cyber', q:'ماذا تعني ثغرة "يوم الصفر" (Zero-day vulnerability)؟', opt:['ثغرة يتم اكتشافها يوم الجمعة فقط','ثغرة أمنية غير معروفة للمطور بعد، ولا يوجد لها تصحيح (Patch) وقت اكتشافها واستغلالها','ثغرة تتطلب 0 ثانية لاختراقها','ثغرة تؤثر فقط على الحواسيب التي عمرها 0 يوم'], ans:1 }
];

/* ==========================================================================
   Login System
   ========================================================================== */
function handleLogin(e) {
    e.preventDefault();
    const nameInput = document.getElementById('login-name');
    const emailInput = document.getElementById('login-email');
    if (!nameInput || !emailInput) return;
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    if(name && email) {
        state.profile.name = name;
        state.profile.email = email;
        localStorage.setItem('ss_profile', JSON.stringify(state.profile));
        document.body.classList.remove('not-logged-in');
        
        const loginOverlay = document.getElementById('login-overlay');
        if (loginOverlay) loginOverlay.style.display = 'none';
        
        updateGlobalUI();
        
        // Go to home page after login
        go('home', document.querySelectorAll('.nav-item')[0]);
        
        showToast(`أهلاً بك يا ${name}! 🚀`, 'success');
    }
}

/* ==========================================================================
   Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const splashOverlay = document.getElementById('splash-overlay');
    const loginOverlay = document.getElementById('login-overlay');
    const landingOverlay = document.getElementById('landing-overlay');
    const isLoggedIn = state.profile.name && state.profile.name !== 'طالب متميز' && state.profile.name.trim() !== '';
    
    if (!isLoggedIn) {
        document.body.classList.add('not-logged-in');
        if (landingOverlay) {
            landingOverlay.style.display = 'flex';
            landingOverlay.classList.remove('hidden');
        }
        if (loginOverlay) loginOverlay.style.display = 'none';
        // Splash auto-hides after 4s (set in DOMContentLoaded below)
    } else {
        if (splashOverlay) { splashOverlay.style.display = 'none'; }
        if (landingOverlay) landingOverlay.style.display = 'none';
        if (loginOverlay) loginOverlay.style.display = 'none';
        // Returning user - show home page
        go('home', document.querySelectorAll('.nav-item')[0]);
    }

    // 1. Load A11y Settings
    applyA11ySettings();
    
    // 2. Load Global UI (Coins, Name, Profile form)
    updateGlobalUI();
    document.getElementById('prof-name').value = state.profile.name;
    if (document.getElementById('prof-email')) document.getElementById('prof-email').value = state.profile.email || '';
    document.getElementById('prof-title').value = state.profile.title;
    document.getElementById('prof-bio').value = state.profile.bio;
    
    // 3. Render Data
    updateCourseCards();
    renderMatching();
    renderBlog();
    renderBtecTabs();
    renderGallery();
    renderResources();
    renderMyVideos();
    renderAchievements();
    renderComments();
    
    // Listen to Escape for lightboxes
    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape') closeLightbox();
    });
});

/* ==========================================================================
   Global Routing & UI
   ========================================================================== */
let quizTimerInterval = null; // Global reference to clean up timer if user navigates away

function go(viewId, navElement = null, isBack = false) {
    // Cleanups
    if(quizTimerInterval) clearInterval(quizTimerInterval);

    // If going to main chat via sidebar, reset to ShineBot
    if(viewId === 'chat' && navElement && navElement.innerText.includes('الشات الذكي')) {
        currentChatTarget = 'bot';
        updateChatUI();
    }

    // History management
    if (!isBack) {
        if (state.history[state.history.length - 1] !== viewId) {
            state.history.push(viewId);
        }
    }
    
    // Toggle Global Back Button
    const globalBackBtn = document.getElementById('global-back-btn');
    if (globalBackBtn) {
        globalBackBtn.style.display = (viewId === 'home' || state.history.length <= 1) ? 'none' : 'flex';
    }

    // Hide all views
    document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
    
    // Show target view
    const target = document.getElementById(`view-${viewId}`);
    if (target) {
        target.classList.add('active');
        // Reset CSS animation
        target.style.animation = 'none';
        target.offsetHeight; 
        target.style.animation = null; 
    }

    // Update Sidebar
    if (navElement) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        navElement.classList.add('active');
        
        // Update Title
        const titleMap = {
            'welcome': '<i class="fas fa-star text-gold"></i> مرحباً بك',
            'home': '<i class="fas fa-home text-cyan"></i> الرئيسية',
            'accessibility': '<i class="fas fa-universal-access text-purple"></i> إعدادات الوصول',
            'btec': '<i class="fas fa-graduation-cap text-cyan"></i> دورات BTEC IT',
            'gallery': '<i class="fas fa-images text-gold"></i> معرض المهام',
            'quiz': '<i class="fas fa-puzzle-piece text-purple"></i> تحدّي المعلومات',
            'achievements': '<i class="fas fa-trophy text-gold"></i> إنجازاتي',
            'courses': '<i class="fas fa-laptop-code text-cyan"></i> بيئة التعلم',
            'course-detail': '<i class="fas fa-book text-cyan"></i> تفاصيل الدورة',
            'calculator': '<i class="fas fa-calculator text-cyan"></i> حاسبة المعدل',
            'matching': '<i class="fas fa-users text-cyan"></i> المطابقة الذكية',
            'rewards': '<i class="fas fa-gift text-gold"></i> المكافآت',
            'blog': '<i class="fas fa-book-open text-purple"></i> المدونة',
            'blog-detail': '<i class="fas fa-book-reader text-purple"></i> قراءة المقال',
            'comments': '<i class="fas fa-comments text-gold"></i> التعليقات العامة',
            'contact': '<i class="fas fa-envelope text-cyan"></i> اتصل بنا',
            'support': '<i class="fas fa-headset text-gold"></i> الدعم الفني',
            'chat': '<i class="fas fa-robot text-cyan"></i> الشات الذكي',
            'resources': '<i class="fas fa-book-reader text-gold"></i> مكتبة الموارد',
            'profile': '<i class="fas fa-user-cog text-dim"></i> الملف الشخصي'
        };
        document.getElementById('page-title').innerHTML = titleMap[viewId] || '';
    }

    // Close Mobile Menu
    if (window.innerWidth <= 992) {
        document.getElementById('sidebar').classList.remove('open');
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.toggle('open');
    if (overlay) {
        overlay.classList.toggle('active');
    }
}

function updateGlobalUI() {
    document.getElementById('sidebar-coins').innerHTML = `<i class="fas fa-coins"></i> ${state.coins} كوين`;
    document.getElementById('sidebar-name').innerText = state.profile.name || 'طالب متميز';
    
    document.getElementById('prof-display-name').innerText = state.profile.name || 'الاسم';
    document.getElementById('prof-display-title').innerText = state.profile.title || 'التخصص';
    document.getElementById('prof-display-coins').innerText = state.coins;
    
    if (document.getElementById('rewards-coins')) document.getElementById('rewards-coins').innerText = state.coins;

    // Apply Avatar to Sidebar
    const savedAvatar = localStorage.getItem('ss_userAvatar');
    const sidebarAvatar = document.getElementById('sidebar-avatar');
    if (savedAvatar && sidebarAvatar) {
        sidebarAvatar.style.backgroundImage = `url(${savedAvatar})`;
        sidebarAvatar.style.backgroundSize = 'cover';
        sidebarAvatar.style.backgroundPosition = 'center';
        sidebarAvatar.innerHTML = '';
    }

    // Apply Avatar to Profile Page
    const profAvatar = document.getElementById('prof-avatar-display');
    if (savedAvatar && profAvatar) {
        profAvatar.style.backgroundImage = `url(${savedAvatar})`;
        profAvatar.style.backgroundSize = 'cover';
        profAvatar.style.backgroundPosition = 'center';
        profAvatar.innerHTML = '';
    } else if (profAvatar) {
        profAvatar.style.backgroundImage = 'none';
        profAvatar.innerHTML = '<i class="fas fa-user-astronaut"></i>';
    }
}

/* ==========================================================================
   Accessibility Module
   ========================================================================== */
function applyA11ySettings() {
    const root = document.documentElement;
    const s = state.a11y;
    
    // Apply CSS Variables
    root.style.setProperty('--font-scale', s.fontScale);
    root.style.fontSize = `${s.fontScale * 16}px`;
    root.style.setProperty('letter-spacing', `${s.letterSpacing}px`);
    root.style.setProperty('word-spacing', `${s.wordSpacing}px`);
    
    // Apply Body Classes
    document.body.classList.toggle('high-contrast', s.highContrast);
    document.body.classList.toggle('reduce-motion', s.reduceMotion);
    document.body.classList.toggle('screen-reader-focus', s.focusIndicator);

    // Sync UI elements
    document.querySelectorAll('#a11y-font-size, #quick-font-size').forEach(el => el.value = s.fontScale);
    document.querySelectorAll('#a11y-high-contrast, #quick-high-contrast').forEach(el => el.checked = s.highContrast);
    if(document.getElementById('a11y-reduce-motion')) document.getElementById('a11y-reduce-motion').checked = s.reduceMotion;
    if(document.getElementById('a11y-letter-spacing')) document.getElementById('a11y-letter-spacing').value = s.letterSpacing;
    if(document.getElementById('a11y-word-spacing')) document.getElementById('a11y-word-spacing').value = s.wordSpacing;
    document.querySelectorAll('#a11y-focus, #quick-focus').forEach(el => el.checked = s.focusIndicator);
}

function updateA11ySettings(key, value) {
    if(key === 'fontScale' || key === 'letterSpacing' || key === 'wordSpacing') value = parseFloat(value);
    state.a11y[key] = value;
    localStorage.setItem('ss_accessibility', JSON.stringify(state.a11y));
    applyA11ySettings();
    showToast('تم تحديث إعدادات الوصول', 'info');
}

function toggleA11yPanel() {
    const panel = document.getElementById('a11y-panel');
    if (panel) {
        panel.classList.toggle('active');
        if (panel.classList.contains('active')) {
            // Close on outside click
            setTimeout(() => {
                document.addEventListener('click', closeA11yOutside);
            }, 10);
        }
    }
}

function closeA11yOutside(e) {
    const panel = document.getElementById('a11y-panel');
    const btn = document.querySelector('.floating-a11y');
    if (panel && !panel.contains(e.target) && !btn.contains(e.target)) {
        panel.classList.remove('active');
        document.removeEventListener('click', closeA11yOutside);
    }
}

function resetA11ySettings() {
    state.a11y = { fontScale: 1, highContrast: false, reduceMotion: false, letterSpacing: 0, wordSpacing: 0, focusIndicator: false };
    localStorage.setItem('ss_accessibility', JSON.stringify(state.a11y));
    applyA11ySettings();
    showToast('تم استعادة إعدادات الوصول الافتراضية', 'success');
}

function toggleA11yPanel() {
    document.getElementById('a11y-panel').classList.toggle('open');
}

/* ==========================================================================
   Lightbox Dialog
   ========================================================================== */
function openLightbox(contentHTML) {
    const dialog = document.getElementById('global-lightbox');
    document.getElementById('lightbox-content').innerHTML = contentHTML;
    dialog.showModal();
}

function closeLightbox() {
    const dialog = document.getElementById('global-lightbox');
    dialog.close();
    document.getElementById('lightbox-content').innerHTML = ''; // Clear iframes so audio stops
}

/* ==========================================================================
   BTEC Videos
   ========================================================================== */
function renderBtecTabs() {
    for(let i=1; i<=3; i++) {
        const grid = document.getElementById(`btec-grid-${i}`);
        if(!grid) continue;
        const videos = btecVideos.filter(v => v.level === i);
        grid.innerHTML = videos.map(v => `
            <div class="glass-card" style="padding: 0; display: flex; flex-direction: column;">
                <div style="position: relative; cursor: pointer;" onclick="playVideo('${v.videoId}')">
                    <img src="https://img.youtube.com/vi/${v.videoId}/mqdefault.jpg" alt="${v.title}" style="width: 100%; border-radius: 24px 24px 0 0; display: block;" loading="lazy">
                    <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-play-circle" style="font-size: 3rem; color: var(--gold); opacity: 0.8; transition: 0.3s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'"></i>
                    </div>
                </div>
                <div style="padding: 1.5rem;">
                    <h3 class="mb-2 text-cyan">${v.title}</h3>
                    <p class="text-dim" style="font-size: 0.9rem;">${v.desc}</p>
                </div>
            </div>
        `).join('');
    }
}

function switchBtecTab(level) {
    // Headers inside BTEC view only
    document.querySelectorAll('#view-btec .tabs-header .tab-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === level - 1);
    });
    // Content inside BTEC view only
    document.querySelectorAll('#view-btec .tab-content').forEach((tab, idx) => {
        tab.classList.toggle('active', idx === level - 1);
    });
}

function playVideo(id) {
    const iframe = `<iframe width="800" height="450" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    openLightbox(iframe);
}

/* ==========================================================================
   Gallery
   ========================================================================== */
function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if(!grid) return;
    grid.innerHTML = galleryItems.map(item => {
        if (item.type === 'image') {
            return `
                <div class="glass-card" style="padding: 0; position: relative; cursor: pointer; overflow: hidden; height: 200px;" onclick="viewImage('${item.url}', '${item.caption}')">
                    <img src="${item.url}" alt="${item.caption}" style="width: 100%; height: 100%; object-fit: cover; transition: 0.5s;" loading="lazy" class="gallery-img-thumb">
                    <div style="position: absolute; bottom: 0; left: 0; width: 100%; background: linear-gradient(transparent, rgba(0,0,0,0.9)); padding: 1rem;">
                        <p style="color: white; font-size: 0.85rem; font-weight: bold;">${item.caption}</p>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="glass-card" style="padding: 0; position: relative; cursor: pointer; overflow: hidden; height: 200px;" onclick="viewVideo('${item.url}', '${item.caption}')">
                    <video src="${item.url}" style="width: 100%; height: 100%; object-fit: cover;"></video>
                    <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-play-circle" style="font-size: 3rem; color: #fff; opacity: 0.8;"></i>
                    </div>
                    <div style="position: absolute; bottom: 0; left: 0; width: 100%; background: linear-gradient(transparent, rgba(0,0,0,0.9)); padding: 1rem;">
                        <p style="color: white; font-size: 0.85rem; font-weight: bold;">${item.caption}</p>
                    </div>
                </div>
            `;
        }
    }).join('');
}

/* ==========================================================================
   Resources Library
   ========================================================================== */
// Resource filtering state
let resourceGrade = '10';
let resourceSemester = '1';
let resourceQuery = '';

function handleResourceSearch(value) {
    resourceQuery = value;
    renderResources();
}

function switchResourceGrade(grade) {
    resourceGrade = grade;
    document.querySelectorAll('#view-resources .tabs-header .tab-btn').forEach((btn, i) => {
        const grades = ['10', '11', '12'];
        btn.classList.toggle('active', grades[i] === grade);
    });
    renderResources();
}

function switchResourceSemester(sem, btn) {
    resourceSemester = sem;
    document.querySelectorAll('.semester-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
        if (b === btn) {
            b.style.borderColor = 'var(--gold)';
            b.style.color = 'var(--gold)';
        } else {
            b.style.borderColor = '';
            b.style.color = '';
        }
    });
    renderResources();
}

function renderResources() {
    const grid = document.getElementById('resources-grid');
    if(!grid) return;
    
    const search = resourceQuery.trim().toLowerCase();
    const filtered = resourcesBooks.filter(b => {
        const matchesGrade = b.grade === resourceGrade && b.semester === resourceSemester;
        if (!matchesGrade) return false;
        if (search === '') return true;
        const haystack = `${b.title} ${b.desc} ${b.category} ${b.author}`.toLowerCase();
        return haystack.includes(search);
    });
    
    const countElem = document.getElementById('resources-count');
    if (countElem) {
        if (search === '') {
            countElem.textContent = filtered.length === 0 ? 'لا توجد كتب متاحة' : `عرض ${filtered.length} نتيجة`;
        } else {
            countElem.textContent = filtered.length === 0 ? `لا توجد نتائج لبحث «${resourceQuery.trim()}»` : `عرض ${filtered.length} نتيجة لبحث «${resourceQuery.trim()}»`;
        }
    }
    
    if (filtered.length === 0) {
        const gradeNames = {10: 'العاشر', 11: 'الأول ثانوي', 12: 'التوجيهي'};
        const semNames = {1: 'الأول', 2: 'الثاني', 3: 'الثالث'};
        grid.innerHTML = `<div class="glass-card" style="grid-column: 1 / -1; text-align: center;">
            <p class="text-dim" style="font-size: 1.1rem; margin-bottom: 1rem;">
                <i class="fas fa-book-reader text-gold" style="font-size: 3rem; display: block; margin-bottom: 1rem;"></i>
                ${search === '' ? `لا توجد كتب متاحة لـ ${gradeNames[resourceGrade]} - الفصل ${semNames[resourceSemester]}` : `لا توجد نتائج لبحث «${resourceQuery.trim()}»`}.
            </p>
            <p class="text-dim">جرّب كلمة مختلفة أو غيّر الفئة التعليمية.</p>
        </div>`;
        return;
    }
    
    grid.innerHTML = filtered.map((book, index) => {
        // Find global index for viewBook
        const globalIndex = resourcesBooks.indexOf(book);
        const isIcon = book.image === 'icon-book';
        return `
        <div class="glass-card resource-card" style="padding: 0; display: flex; flex-direction: column; height: 100%;">
            <div style="padding: 2rem; display: flex; justify-content: center; background: rgba(255,255,255,0.02);">
                ${isIcon 
                    ? `<div style="width: 150px; height: 210px; display: flex; align-items: center; justify-content: center; border-radius: 8px; background: rgba(0, 212, 212, 0.05); border: 2px solid var(--border-glass);">
                        <i class="fas fa-book" style="font-size: 5rem; color: var(--cyan); opacity: 0.6;"></i>
                       </div>`
                    : `<img src="${book.image}" alt="${book.title}" style="width: 150px; height: 210px; object-fit: cover; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); transition: 0.4s;" class="book-cover">`
                }
            </div>
            <div style="padding: 1.5rem; flex: 1; display: flex; flex-direction: column;">
                <div style="font-size: 0.75rem; color: var(--gold); text-transform: uppercase; font-weight: bold; margin-bottom: 0.5rem;">${book.category}</div>
                <h3 class="mb-2" style="font-size: 1.3rem;">${book.title}</h3>
                <p class="text-dim mb-4" style="font-size: 0.9rem; line-height: 1.6; flex: 1;">${book.desc}</p>
                <div style="font-size: 0.85rem; color: var(--text-dim); margin-bottom: 1.5rem;"><i class="fas fa-pen-nib"></i> تأليف: ${book.author}</div>
                <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                    <button class="btn btn-primary" style="flex: 1; min-width: 140px;" onclick="viewBook(${globalIndex})">قراءة الكتاب <i class="fas fa-book-open"></i></button>
                    <button class="btn btn-outline" style="flex: 1; min-width: 140px;" onclick="downloadBook(${globalIndex})">تحميل الكتاب <i class="fas fa-download"></i></button>
                </div>
            </div>
        </div>`;
    }).join('');
}

function viewBook(index) {
    const book = resourcesBooks[index];
    if(!book) return;
    
    const downloadBtn = `
        <div style="display: flex; gap: 1rem; justify-content: center; margin-bottom: 1.5rem; flex-wrap: wrap;">
            <button class="btn btn-primary" onclick="downloadBook(${index})" style="padding: 0.7rem 2rem; font-size: 1rem; border-radius: 12px;">
                <i class="fas fa-download"></i> تحميل الكتاب
            </button>
            <button class="btn btn-outline" onclick="window.print()" style="padding: 0.7rem 2rem; font-size: 1rem; border-radius: 12px;">
                <i class="fas fa-print"></i> طباعة
            </button>
        </div>
    `;
    
    const fullContent = downloadBtn + book.content + downloadBtn;
    openLightbox(fullContent);
}

function downloadBook(index) {
    const book = resourcesBooks[index];
    if(!book) return;

    if (book.pdf) {
        const a = document.createElement('a');
        a.href = book.pdf;
        a.download = book.pdf;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast('يتم تحميل ملف PDF الآن... 📥', 'success');
        return;
    }
    
    const htmlContent = `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <title>${book.title}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Cairo', sans-serif; 
            background: #0a0f1a; 
            color: #e2e8f0; 
            padding: 2rem;
            line-height: 1.8;
        }
        h2 { color: #F0B90B; border-bottom: 2px solid #F0B90B; padding-bottom: 0.5rem; margin-bottom: 1rem; }
        h3 { color: #00D4D4; margin-top: 1.5rem; margin-bottom: 0.5rem; }
        p { margin-bottom: 1rem; }
        strong { color: #F0B90B; }
        .box { 
            background: rgba(0,212,212,0.05); 
            border: 1px solid rgba(255,255,255,0.1); 
            border-radius: 12px; 
            padding: 1.5rem; 
            margin-top: 1.5rem; 
        }
        code { background: rgba(255,255,255,0.1); padding: 0.2rem 0.5rem; border-radius: 4px; }
    </style>
</head>
<body>
    <h1 style="color: #00D4D4; margin-bottom: 2rem;">${book.title}</h1>
    <p style="color: #94A3B8; margin-bottom: 2rem;">المؤلف: ${book.author}</p>
    ${book.content.replace(/<div class="glass-card/g, '<div class="box"').replace(/style="background: rgba\(240, 185, 11, 0\.05\);"/g, 'style="background: rgba(240,185,11,0.05); border:1px solid rgba(240,185,11,0.2); border-radius:12px; padding:1.5rem; margin-top:1.5rem;"')}
    <div style="margin-top: 3rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.1); text-align: center; color: #94A3B8; font-size: 0.85rem;">
        <p>تم التحميل من منصة BTEC GO</p>
    </div>
</body>
</html>`;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${book.title}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('تم تحميل الكتاب بنجاح! 📥', 'success');
}

function viewVideo(url, caption) {
    const content = `
        <video src="${url}" controls autoplay style="width: 100%; max-height: 70vh; border-radius: 12px; margin-bottom: 1rem;"></video>
        <h3 class="text-gold">${caption}</h3>
    `;
    openLightbox(content);
}

function viewImage(url, caption) {
    const content = `<img src="${url}" alt="${caption}" style="width: 100%; max-height: 70vh; border-radius: 12px; margin-bottom: 1rem;"><h3 class="text-gold">${caption}</h3>`;
    openLightbox(content);
}

/* ==========================================================================
   Quiz System (Deep IT Knowledge)
   ========================================================================== */
let currentQuiz = { questions: [], currentIndex: 0, score: 0, timer: 30 };

function startQuiz() {
    const cat = document.getElementById('quiz-category').value;
    let pool = cat === 'all' ? quizQuestions : quizQuestions.filter(q => q.cat === cat);
    
    // Shuffle and pick 10
    pool = pool.sort(() => 0.5 - Math.random()).slice(0, 10);
    if(pool.length === 0) return showToast('لا توجد أسئلة كافية في هذه الفئة.', 'error');

    currentQuiz = { questions: pool, currentIndex: 0, score: 0, timer: 30 };
    
    document.getElementById('quiz-setup').style.display = 'none';
    document.getElementById('quiz-active').style.display = 'block';
    
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    document.getElementById('quiz-progress-text').innerText = `سؤال ${currentQuiz.currentIndex + 1} / 10`;
    document.getElementById('quiz-progress-bar').style.width = `${((currentQuiz.currentIndex) / 10) * 100}%`;
    document.getElementById('quiz-question-text').innerText = q.q;
    
    const optionsHtml = q.opt.map((o, idx) => `
        <button class="quiz-option" onclick="selectQuizOption(${idx}, this)">
            <span style="background: rgba(255,255,255,0.1); width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%;">
                ${String.fromCharCode(65 + idx)}
            </span>
            ${o}
        </button>
    `).join('');
    document.getElementById('quiz-options-container').innerHTML = optionsHtml;

    // Start Timer
    currentQuiz.timer = 30;
    document.getElementById('quiz-timer').innerText = currentQuiz.timer;
    clearInterval(quizTimerInterval);
    quizTimerInterval = setInterval(() => {
        currentQuiz.timer--;
        document.getElementById('quiz-timer').innerText = currentQuiz.timer;
        if(currentQuiz.timer <= 0) {
            clearInterval(quizTimerInterval);
            handleQuizTimeout();
        }
    }, 1000);
}

function selectQuizOption(selectedIndex, btnElement) {
    clearInterval(quizTimerInterval);
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    const isCorrect = selectedIndex === q.ans;
    
    // Disable all options
    const btns = document.getElementById('quiz-options-container').querySelectorAll('.quiz-option');
    btns.forEach(b => b.onclick = null);

    if(isCorrect) {
        btnElement.classList.add('correct');
        currentQuiz.score += 10;
        // Reward: 1 coin per correct answer
        state.coins += 1;
        localStorage.setItem('ss_coins', state.coins);
        updateGlobalUI();
        showToast('+1 كوين للإجابة الصحيحة! 🪙', 'success');
    } else {
        btnElement.classList.add('wrong');
        btns[q.ans].classList.add('correct'); // Highlight correct answer
    }

    setTimeout(nextQuizQuestion, 1500);
}

function handleQuizTimeout() {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    const btns = document.getElementById('quiz-options-container').querySelectorAll('.quiz-option');
    btns.forEach(b => b.onclick = null);
    btns[q.ans].classList.add('correct'); // Highlight correct answer
    showToast('انتهى الوقت!', 'error');
    setTimeout(nextQuizQuestion, 1500);
}

function nextQuizQuestion() {
    currentQuiz.currentIndex++;
    if(currentQuiz.currentIndex >= currentQuiz.questions.length) {
        endQuiz();
    } else {
        renderQuizQuestion();
    }
}

function endQuiz() {
    document.getElementById('quiz-active').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';
    document.getElementById('quiz-score-display').innerText = `${currentQuiz.score} / 100`;
    
    let msg = "";
    if(currentQuiz.score >= 90) msg = "أنت عبقري IT حقيقي! مستوى مبهر. 🏆";
    else if(currentQuiz.score >= 70) msg = "عمل رائع، معلوماتك قوية جداً. 🌟";
    else if(currentQuiz.score >= 50) msg = "نجاح جيد، لكن لا يزال هناك مجال للتطور. 📚";
    else msg = "تحتاج إلى مراجعة بعض المفاهيم، لا تستسلم! 💪";
    document.getElementById('quiz-msg').innerText = msg;

    // Save High Score
    const cat = document.getElementById('quiz-category').value;
    if(!state.quizScores[cat] || currentQuiz.score > state.quizScores[cat]) {
        state.quizScores[cat] = currentQuiz.score;
        localStorage.setItem('ss_quizHighScores', JSON.stringify(state.quizScores));
        showToast('تم تسجيل رقم قياسي جديد لك في هذه الفئة!', 'success');
    }
}

function resetQuizUI() {
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-active').style.display = 'none';
    document.getElementById('quiz-setup').style.display = 'block';
}

function abortQuiz() {
    if(confirm('هل أنت متأكد أنك تريد إنهاء التحدي والعودة؟ لن يتم احتساب أي نقاط.')) {
        clearInterval(quizTimerInterval);
        resetQuizUI();
        showToast('تم إلغاء التحدي.', 'info');
    }
}

/* ==========================================================================
   Achievements
   ========================================================================== */
function renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    if(!grid) return;
    
    if(state.achievements.length === 0) {
        grid.innerHTML = `<div class="glass-card" style="grid-column: 1 / -1; text-align: center;"><p class="text-dim">لا توجد إنجازات بعد. أضف أول إنجاز لك لتفخر به!</p></div>`;
        return;
    }

    grid.innerHTML = state.achievements.map((a, i) => `
        <div class="glass-card" style="position: relative; padding: 1.5rem;">
            <button onclick="deleteAchievement(${i})" style="position: absolute; top: 1rem; left: 1rem; color: var(--danger); font-size: 1.2rem;"><i class="fas fa-trash"></i></button>
            ${a.img ? `<img src="${a.img}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 12px; margin-bottom: 1rem;" loading="lazy">` : `<div style="width:100%; height:80px; display:flex; align-items:center; justify-content:center; font-size:3rem; color:var(--gold); margin-bottom:1rem;"><i class="fas fa-medal"></i></div>`}
            <h3 class="mb-2">${a.title}</h3>
            <p class="text-dim mb-4" style="font-size: 0.85rem;"><i class="fas fa-calendar-alt"></i> ${a.date}</p>
            ${a.link ? `<a href="${a.link}" target="_blank" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.9rem;"><i class="fas fa-link"></i> عرض التفاصيل</a>` : ''}
        </div>
    `).join('');
}

function addAchievement(e) {
    e.preventDefault();
    const title = document.getElementById('achv-title').value;
    const link = document.getElementById('achv-link').value;
    const img = document.getElementById('achv-img').value;

    const newAchv = {
        title, link, img,
        date: new Date().toLocaleDateString('ar-EG')
    };

    state.achievements.unshift(newAchv);
    localStorage.setItem('ss_achievements', JSON.stringify(state.achievements));
    renderAchievements();
    e.target.reset();
    showToast('تمت إضافة الإنجاز بنجاح! 🎉', 'success');
}

function deleteAchievement(index) {
    if(confirm('هل أنت متأكد من حذف هذا الإنجاز؟')) {
        state.achievements.splice(index, 1);
        localStorage.setItem('ss_achievements', JSON.stringify(state.achievements));
        renderAchievements();
        showToast('تم الحذف.', 'info');
    }
}

/* ==========================================================================
   Enhanced Blog
   ========================================================================== */
function renderBlog() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;
    grid.innerHTML = blogArticles.map(article => `
        <div class="glass-card" style="padding: 0; display: flex; flex-direction: column;">
            ${article.image ? `<img src="${article.image}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 24px 24px 0 0;" loading="lazy">` : ''}
            <div style="padding: 1.5rem; flex: 1; display: flex; flex-direction: column;">
                <h3 class="text-cyan mb-2" style="font-size: 1.4rem;">${article.title}</h3>
                <p class="text-dim mb-4" style="flex: 1;">${article.excerpt}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; color: var(--text-dim); border-top: 1px solid var(--border-glass); padding-top: 1rem; margin-bottom: 1rem;">
                    <span><i class="fas fa-calendar"></i> ${article.date}</span>
                    <span><i class="fas fa-eye"></i> ${article.views}</span>
                </div>
                <button class="btn btn-outline w-100" onclick="viewArticle(${article.id})">اقرأ المزيد <i class="fas fa-arrow-left"></i></button>
            </div>
        </div>
    `).join('');
}

function viewArticle(id) {
    const article = blogArticles.find(a => a.id === id);
    if(!article) return;

    document.getElementById('bd-title').innerText = article.title;
    document.getElementById('bd-author').innerText = article.author;
    document.getElementById('bd-date').innerText = article.date;
    document.getElementById('bd-views').innerText = article.views;
    document.getElementById('bd-content').innerHTML = article.content;
    
    const imgEl = document.getElementById('bd-img');
    if(article.image) {
        imgEl.src = article.image;
        imgEl.style.display = 'block';
    } else {
        imgEl.style.display = 'none';
    }

    go('blog-detail');
}

/* ==========================================================================
   Contact Us Form
   ========================================================================== */
function validateField(el) {
    const errEl = document.getElementById(`err-${el.id.split('-')[1]}`);
    if(el.value.trim() === '') {
        el.style.borderColor = 'var(--danger)';
        if(errEl) errEl.style.display = 'block';
        return false;
    } else {
        el.style.borderColor = 'var(--cyan)';
        if(errEl) errEl.style.display = 'none';
        return true;
    }
}

function validateEmail(el) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errEl = document.getElementById('err-email');
    if(!re.test(el.value)) {
        el.style.borderColor = 'var(--danger)';
        if(errEl) errEl.style.display = 'block';
        return false;
    } else {
        el.style.borderColor = 'var(--cyan)';
        if(errEl) errEl.style.display = 'none';
        return true;
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    const isNameValid = validateField(document.getElementById('contact-name'));
    const isEmailValid = validateEmail(document.getElementById('contact-email'));
    const isMsgValid = validateField(document.getElementById('contact-message'));

    if(isNameValid && isEmailValid && isMsgValid) {
        showToast('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً. 📬', 'success');
        e.target.reset();
        document.querySelectorAll('#contact-form .form-control').forEach(el => el.style.borderColor = 'var(--border-glass)');
    } else {
        showToast('يرجى تصحيح الأخطاء في النموذج.', 'error');
    }
}

/* ==========================================================================
   Public Comments
   ========================================================================== */
function renderComments() {
    const list = document.getElementById('comments-list');
    if(!list) return;

    if(state.comments.length === 0) {
        list.innerHTML = `<div class="glass-card text-center text-dim">لا توجد تعليقات بعد. كن أول من يضع بصمته!</div>`;
        return;
    }

    const currentName = state.profile.name || 'طالب متميز';

    list.innerHTML = state.comments.map(c => {
        // Generate a consistent color based on author name
        const colors = ['#00d4d4', '#a855f7', '#f0b90b', '#ef4444', '#10b981', '#3b82f6'];
        const colorIndex = c.author.length % colors.length;
        const avatarBg = colors[colorIndex];
        const firstLetter = c.author.charAt(0);
        
        const repliesHtml = (c.replies || []).map(r => `
            <div style="margin-top: 1rem; padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 12px; border-right: 3px solid var(--text-dim); margin-right: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <strong style="color: var(--cyan); font-size: 0.9rem;">${r.author}</strong>
                    <span class="text-dim" style="font-size: 0.7rem;">${r.date}</span>
                </div>
                <p style="font-size: 0.95rem; line-height: 1.5;">${r.text}</p>
            </div>
        `).join('');

        return `
            <div class="glass-card comment-animate" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; border-right: 4px solid ${avatarBg}; transition: 0.3s;">
                <div style="display: flex; gap: 1.5rem;">
                    <div style="width: 55px; height: 55px; border-radius: 16px; background: ${avatarBg}; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; color: #fff; flex-shrink: 0; box-shadow: 0 5px 15px rgba(0,0,0,0.3);">
                        ${firstLetter}
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                            <div>
                                <h4 style="color: ${avatarBg}; margin-bottom: 0.1rem; font-size: 1.1rem;">${c.author}</h4>
                                <span class="text-dim" style="font-size: 0.75rem;"><i class="far fa-clock"></i> ${c.date}</span>
                            </div>
                            <div style="display: flex; gap: 0.5rem;">
                                ${c.author === currentName ? `<button class="btn-icon-small" onclick="deleteComment('${c.id}')" title="حذف تعليقي" style="color: var(--danger);"><i class="fas fa-trash-alt"></i></button>` : ''}
                            </div>
                        </div>
                        <p style="white-space: pre-wrap; line-height: 1.7; color: var(--text-main); font-size: 1.05rem; margin-bottom: 1rem;">${c.text}</p>
                        <div style="display: flex; gap: 1.5rem; align-items: center;">
                            <button class="comment-action-btn" onclick="likeComment('${c.id}')">
                                <i class="fas fa-heart" style="color: #ef4444;"></i> <span>${c.likes || 0}</span>
                            </button>
                            <button class="comment-action-btn" onclick="toggleReplyInput('${c.id}')">
                                <i class="fas fa-reply text-dim"></i> <span class="text-dim">رد</span>
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Replies Section -->
                <div id="replies-${c.id}" style="margin-right: 2rem;">
                    ${repliesHtml}
                    <div id="reply-form-${c.id}" style="display: none; margin-top: 1rem;">
                        <div style="display: flex; gap: 0.5rem;">
                            <input type="text" id="reply-input-${c.id}" class="form-control" placeholder="اكتب ردك هنا..." style="font-size: 0.9rem; padding: 0.5rem 1rem;">
                            <button class="btn btn-primary" onclick="submitReply('${c.id}')" style="padding: 0.4rem 1rem; font-size: 0.8rem;">نشر</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function likeComment(id) {
    const comment = state.comments.find(c => c.id === id);
    if(comment) {
        comment.likes = (comment.likes || 0) + 1;
        localStorage.setItem('ss_comments', JSON.stringify(state.comments));
        renderComments();
    }
}

function addComment(e) {
    e.preventDefault();
    const textEl = document.getElementById('comment-input');
    const text = textEl.value.trim();
    if(!text) return;

    const newComment = {
        id: Date.now().toString(),
        author: state.profile.name || 'طالب متميز',
        text: text,
        likes: 0,
        date: new Date().toLocaleString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })
    };

    state.comments.unshift(newComment);
    localStorage.setItem('ss_comments', JSON.stringify(state.comments));
    textEl.value = '';
    renderComments();
    showToast('تم نشر التعليق!', 'success');
}

function deleteComment(id) {
    if(confirm('حذف التعليق؟')) {
        state.comments = state.comments.filter(c => c.id !== id);
        localStorage.setItem('ss_comments', JSON.stringify(state.comments));
        renderComments();
        showToast('تم حذف التعليق.', 'info');
    }
}

function toggleReplyInput(commentId) {
    const form = document.getElementById(`reply-form-${commentId}`);
    if (form) {
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
        if (form.style.display === 'block') {
            document.getElementById(`reply-input-${commentId}`).focus();
        }
    }
}

function submitReply(commentId) {
    const input = document.getElementById(`reply-input-${commentId}`);
    const text = input.value.trim();
    if (!text) return;

    const comment = state.comments.find(c => c.id === commentId);
    if (comment) {
        if (!comment.replies) comment.replies = [];
        comment.replies.push({
            author: state.profile.name || 'طالب متميز',
            text: text,
            date: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        });
        
        localStorage.setItem('ss_comments', JSON.stringify(state.comments));
        renderComments();
        showToast('تم إضافة الرد!', 'success');
    }
}

/* ==========================================================================
   Existing Logic (Matching, Courses, Profile, ChatBot)
   ========================================================================== */
const studentsData = [
    { id: 's1', name: 'سارة', location: 'عمّان', level: 'AI متقدمة', color: 'var(--cyan)' },
    { id: 's2', name: 'عمر', location: 'إربد', level: 'JavaScript متوسط', color: 'var(--purple)' },
    { id: 's3', name: 'ليان', location: 'الزرقاء', level: 'Flutter مبتدئة', color: 'var(--gold)' }
];

const courseData = {
    'ai': {
        title: 'الذكاء الاصطناعي وبايثون 🤖', desc: 'مسار متكامل لتعلم بايثون وتطبيقاتها في الذكاء الاصطناعي وتطوير النماذج.',
        lessons: [
            { 
                title: 'أساسيات بايثون (Python Basics)', 
                content: '<p>تعتبر بايثون لغة سهلة القراءة وممتازة للذكاء الاصطناعي. لفهمها يجب أن تعرف:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>المتغيرات:</b> لا تحتاج لتحديد نوع المتغير. مثال: <code>age = 20</code></li><li><b>الشروط:</b> تعتمد على المسافات البادئة <code>if x > 10: print("Yes")</code></li><li><b>الحلقات:</b> تستخدم <code>for</code> و <code>while</code> للتكرار على القوائم.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/k9TUPpGqYTo?si=RjV9gGZ2Z0" target="_blank" class="btn btn-outline" style="border-color: var(--cyan); color: var(--cyan);"><i class="fab fa-youtube text-danger"></i> شاهد دورة بايثون الشاملة</a></div>'
            },
            { 
                title: 'مكتبات الذكاء الاصطناعي', 
                content: '<p>لبناء نماذج ذكية نستخدم مكتبات جاهزة تسهل العمل:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>NumPy:</b> للتعامل مع المصفوفات والعمليات الرياضية.</li><li><b>Pandas:</b> لتحليل وتنظيف البيانات (DataFrames).</li><li><b>Scikit-Learn:</b> لبناء نماذج التعلم الآلي مثل التوقع والتصنيف.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/7eh4d6sabA0?si=mDk" target="_blank" class="btn btn-outline" style="border-color: var(--cyan); color: var(--cyan);"><i class="fab fa-youtube text-danger"></i> شاهد دورة تعلم الآلة</a></div>'
            }
        ], 
        code: 'import random\n\n# توقع نسبة نجاح نموذج بسيط\naccuracy = random.randint(80, 99)\nprint(f"تم تدريب النموذج بنجاح! نسبة الدقة: {accuracy}%")',
        resources: [
            { icon: 'fa-file-alt', text: 'دليل بايثون الرسمي', link: 'https://docs.python.org/' },
            { icon: 'fa-external-link-alt', text: 'مكتبة Scikit-Learn', link: 'https://scikit-learn.org/' },
            { icon: 'fa-users', text: 'مجتمع بايثون العرب', link: '#' }
        ]
    },
    'js': {
        title: 'JavaScript ⚡', desc: 'لغة الويب التفاعلية، عصب واجهات المستخدم الحديثة.',
        lessons: [
            { 
                title: 'أساسيات جافاسكريبت', 
                content: '<p>جافاسكريبت هي ما يعطي الحياة لصفحات الويب:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>المتغيرات:</b> نستخدم <code>let</code> للمتغيرات القابلة للتعديل و <code>const</code> للثوابت.</li><li><b>الدوال (Functions):</b> لتغليف كود يمكن إعادة استخدامه.</li><li><b>التفاعل مع DOM:</b> تحديد العناصر وتغييرها مثل <code>document.getElementById()</code>.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/W6NZfCO5SIk?si=1H3" target="_blank" class="btn btn-outline" style="border-color: var(--cyan); color: var(--cyan);"><i class="fab fa-youtube text-danger"></i> شاهد دورة جافاسكريبت للمبتدئين</a></div>'
            },
            { 
                title: 'البرمجة غير المتزامنة (Asynchronous)', 
                content: '<p>مهمة جداً لجلب البيانات من الخوادم (APIs) بدون تجميد الصفحة:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>Promises:</b> وعود بأن العملية ستكتمل إما بالنجاح أو الفشل.</li><li><b>Async/Await:</b> طريقة أحدث وأسهل لقراءة الكود غير المتزامن.</li></ul>'
            }
        ], 
        code: 'const btn = document.createElement("button");\nbtn.innerText = "اضغط هنا";\nbtn.onclick = () => alert("جافاسكريبت تعمل بنجاح! 🚀");\nconsole.log("الزر جاهز.");',
        resources: [
            { icon: 'fa-book', text: 'MDN Web Docs', link: 'https://developer.mozilla.org/' },
            { icon: 'fa-code', text: 'مشاريع JS تطبيقية', link: '#' },
            { icon: 'fa-bug', text: 'دليل إصلاح الأخطاء', link: '#' }
        ]
    },
    'html': {
        title: 'HTML & CSS 🎨', desc: 'بناء هياكل صفحات الويب وتنسيقها بألوان وتصاميم عصرية.',
        lessons: [
            { 
                title: 'بناء الهيكل باستخدام HTML', 
                content: '<p>الـ HTML هي العظام لصفحة الويب:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>الوسوم (Tags):</b> مثل <code>&lt;h1&gt;</code> للعناوين و <code>&lt;p&gt;</code> للفقرات.</li><li><b>الروابط والصور:</b> <code>&lt;a&gt;</code> للروابط و <code>&lt;img&gt;</code> للصور.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/qz0aGYrrlhU?si=1H" target="_blank" class="btn btn-outline" style="border-color: var(--cyan); color: var(--cyan);"><i class="fab fa-youtube text-danger"></i> شاهد كورس HTML كامل</a></div>'
            },
            { 
                title: 'التنسيق والجمال مع CSS', 
                content: '<p>الـ CSS هي الملابس التي تجعل الموقع جميلاً:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>الألوان والخطوط:</b> <code>color</code> و <code>font-size</code>.</li><li><b>التخطيط (Layout):</b> باستخدام Flexbox و CSS Grid لترتيب العناصر بمرونة.</li><li><b>التجاوب (Responsive):</b> <code>@media queries</code> لتناسب الشاشات المختلفة.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/1Rs2ND1ryYc?si=1M" target="_blank" class="btn btn-outline" style="border-color: var(--cyan); color: var(--cyan);"><i class="fab fa-youtube text-danger"></i> شاهد كورس CSS كامل</a></div>'
            }
        ], 
        code: '<style>\n  .box { \n    background: linear-gradient(45deg, #00d4d4, #007bb5);\n    color: white;\n    padding: 20px;\n    border-radius: 10px;\n    text-align: center;\n  }\n</style>\n<div class="box">\n  <h2>مرحباً BTEC GO!</h2>\n  <p>أنا أتعلم تصميم الويب الآن.</p>\n</div>',
        resources: [
            { icon: 'fa-css3-alt', text: 'موسوعة CSS Grid', link: '#' },
            { icon: 'fa-palette', text: 'موقع تناسق الألوان', link: 'https://coolors.co/' },
            { icon: 'fa-font', text: 'Google Fonts', link: 'https://fonts.google.com/' }
        ]
    },
    'mobile': {
        title: 'تطوير الموبايل بـ Flutter 📱', desc: 'إطار عمل من جوجل لبناء تطبيقات iOS و Android بكود واحد.',
        lessons: [
            { 
                title: 'أساسيات Dart و Flutter', 
                content: '<p>فلاتر يستخدم لغة اسمها Dart:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>الـ Widgets:</b> كل شيء في الشاشة هو Widget (نص، زر، حاوية).</li><li><b>Stateless vs Stateful:</b> الـ Stateless للواجهات الثابتة، والـ Stateful للواجهات التي تتغير بالتفاعل.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/VPvVD8t02U8?si=1X" target="_blank" class="btn btn-outline" style="border-color: var(--cyan); color: var(--cyan);"><i class="fab fa-youtube text-danger"></i> شاهد دورة Flutter للمبتدئين</a></div>'
            },
            { 
                title: 'التخطيط (Layouts)', 
                content: '<p>ترتيب العناصر في فلاتر يشبه الـ Flexbox:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>Row & Column:</b> ترتيب العناصر أفقياً وعمودياً.</li><li><b>Container:</b> مربع يمكنك إعطاؤه لون، هوامش، وأبعاد.</li></ul>'
            }
        ], 
        code: 'import "package:flutter/material.dart";\n\nvoid main() {\n  runApp(\n    MaterialApp(\n      home: Scaffold(\n        appBar: AppBar(title: Text("BTEC GO App")),\n        body: Center(child: Text("مرحباً بك في فلاتر!")),\n      )\n    )\n  );\n}',
        resources: [
            { icon: 'fa-mobile', text: 'توثيق Flutter الرسمي', link: 'https://docs.flutter.dev/' },
            { icon: 'fa-layer-group', text: 'مكتبة Pub.dev', link: 'https://pub.dev/' },
            { icon: 'fa-laptop-code', text: 'نماذج UI احترافية', link: '#' }
        ]
    },
    'cyber': {
        title: 'الأمن السيبراني 🛡️', desc: 'تعلم كيف تحمي الأنظمة وتكتشف الثغرات الأمنية بطرق أخلاقية.',
        lessons: [
            {
                title: 'أساسيات أمن المعلومات',
                content: '<p>الأمن السيبراني يعتمد على مثلث CIA:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>Confidentiality:</b> السرية وضمان وصول المخولين فقط للبيانات.</li><li><b>Integrity:</b> السلامة والتأكد من عدم تعديل البيانات بشكل غير قانوني.</li><li><b>Availability:</b> التوافر وضمان وصول المستخدمين للخدمة في أي وقت.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/z5_D_XFovW0" target="_blank" class="btn btn-outline" style="border-color: #ef4444; color: #ef4444;"><i class="fab fa-youtube text-danger"></i> كورس مقدمة في الأمن السيبراني</a></div>'
            },
            {
                title: 'أنواع الهجمات الشائعة',
                content: '<p>يجب أن تعرف عدوك لتحمي نفسك:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>Phishing:</b> التصيد الاحتيالي عبر الروابط الوهمية.</li><li><b>Malware:</b> البرمجيات الخبيثة مثل الفيروسات وبرامج الفدية.</li><li><b>DDoS:</b> هجمات حجب الخدمة لتعطيل المواقع.</li></ul>'
            }
        ],
        code: '# محاكاة فحص أمني بسيط\ndef scan_port(port):\n    print(f"جاري فحص المنفذ {port}...")\n    return "مفتوح" if port in [80, 443] else "مغلق"\n\nprint(scan_port(80))',
        resources: [
            { icon: 'fa-user-shield', text: 'دليل حماية الخوادم', link: '#' },
            { icon: 'fa-bug', text: 'قاعدة بيانات الثغرات OWASP', link: 'https://owasp.org/' },
            { icon: 'fa-terminal', text: 'دليل أوامر Linux للمخترقين', link: '#' }
        ]
    },
    'sql': {
        title: 'قواعد البيانات SQL 💾', desc: 'اللغة الأساسية للتعامل مع البيانات الضخمة في أي نظام تقني.',
        lessons: [
            {
                title: 'ما هي قواعد البيانات؟',
                content: '<p>قواعد البيانات هي مخزن منظم للبيانات يسهل الوصول إليه وإدارته:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>الجداول:</b> تتكون من صفوف (Records) وأعمدة (Fields).</li><li><b>العلاقات:</b> كيف ترتبط الجداول ببعضها (One-to-Many مثلاً).</li><li><b>SQL:</b> اللغة المستخدمة للاستعلام عن هذه البيانات.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/HXV3zeQKqGY" target="_blank" class="btn btn-outline" style="border-color: #10b981; color: #10b981;"><i class="fab fa-youtube text-danger"></i> تعلم SQL في ساعة واحدة</a></div>'
            },
            {
                title: 'أوامر SQL الأساسية',
                content: '<p>الأوامر الأربعة الأهم (CRUD):</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>SELECT:</b> لجلب البيانات من الجدول.</li><li><b>INSERT:</b> لإضافة بيانات جديدة.</li><li><b>UPDATE:</b> لتعديل بيانات موجودة.</li><li><b>DELETE:</b> لحذف البيانات.</li></ul>'
            }
        ],
        code: '-- مثال لجلب بيانات الطلاب\nSELECT name, title \nFROM students \nWHERE level = "BTEC"\nORDER BY name ASC;',
        resources: [
            { icon: 'fa-database', text: 'موقع SQLZoo للتدريب', link: 'https://sqlzoo.net/' },
            { icon: 'fa-project-diagram', text: 'أداة رسم العلاقات (ERD)', link: 'https://draw.io/' },
            { icon: 'fa-table', text: 'مرجع أوامر SQL', link: '#' }
        ]
    },
    'design': {
        title: 'UI/UX Design 🎨', desc: 'فن تصميم واجهات سهلة الاستخدام وجميلة المنظر.',
        lessons: [
            {
                title: 'الفرق بين UI و UX',
                content: '<p>كثيراً ما يتم الخلط بينهما، لكن الفرق جوهري:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>UX (تجربة المستخدم):</b> تهتم بكيفية عمل الموقع وهل هو سهل الاستخدام؟</li><li><b>UI (واجهة المستخدم):</b> تهتم بالشكل والألوان والخطوط والجماليات.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/c9Wg6ndoxag" target="_blank" class="btn btn-outline" style="border-color: #f472b6; color: #f472b6;"><i class="fab fa-youtube text-danger"></i> أساسيات تصميم الواجهات</a></div>'
            },
            {
                title: 'مبادئ التصميم الجيد',
                content: '<p>قواعد تجعل تصميمك احترافياً:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>التسلسل الهرمي:</b> توضيح أهمية العناصر من خلال الحجم واللون.</li><li><b>التوازن:</b> توزيع العناصر بشكل مريح للعين.</li><li><b>التناسق:</b> استخدام نفس الأنماط في كل صفحات الموقع.</li></ul>'
            }
        ],
        code: '/* تصميم زر احترافي */\n.btn-premium {\n  background: linear-gradient(to right, #f472b6, #db2777);\n  border: none;\n  border-radius: 12px;\n  padding: 12px 24px;\n  color: white;\n  transition: 0.3s;\n}\n\n.btn-premium:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 20px rgba(244, 114, 182, 0.4);\n}',
        resources: [
            { icon: 'fa-bezier-curve', text: 'Figma Community', link: 'https://figma.com/community' },
            { icon: 'fa-image', text: 'مكتبة أيقونات FontAwesome', link: 'https://fontawesome.com/' },
            { icon: 'fa-pencil-ruler', text: 'مبادئ التصميم العشرة', link: '#' }
        ]
    },
    'node': {
        title: 'Node.js Backend 🚀', desc: 'تطوير جانب الخادم باستخدام جافاسكريبت لبناء تطبيقات قوية.',
        lessons: [
            {
                title: 'مقدمة في Node.js',
                content: '<p>نود جي اس تسمح لك بتشغيل جافاسكريبت خارج المتصفح:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>V8 Engine:</b> المحرك السريع الذي يشغل الكود.</li><li><b>Non-blocking I/O:</b> معالجة آلاف الطلبات في وقت واحد بفعالية.</li><li><b>NPM:</b> أكبر مستودع مكتبات برمجية في العالم.</li></ul><div style="margin-top: 1rem;"><a href="https://youtu.be/TlB_eWDSMt4" target="_blank" class="btn btn-outline" style="border-color: #6366f1; color: #6366f1;"><i class="fab fa-youtube text-danger"></i> كورس Node.js كامل</a></div>'
            },
            {
                title: 'إنشاء خادم باستخدام Express',
                content: '<p>إكسبريس هو الإطار الأكثر شهرة لبناء الـ APIs:</p><ul style="margin-right: 20px; margin-top: 10px; margin-bottom: 10px; list-style-type: disc;"><li><b>Routes:</b> تحديد المسارات مثل /home و /api.</li><li><b>Middleware:</b> وظائف تعالج الطلبات قبل وصولها للوجهة النهائية.</li><li><b>JSON:</b> التنسيق الأساسي لتبادل البيانات.</li></ul>'
            }
        ],
        code: 'const express = require("express");\nconst app = express();\n\napp.get("/", (req, res) => {\n  res.send("مرحباً بك في خادم BTEC GO! 🚀");\n});\n\napp.listen(3000, () => console.log("Server running..."));',
        resources: [
            { icon: 'fa-server', text: 'Express.js Guide', link: 'https://expressjs.com/' },
            { icon: 'fa-box-open', text: 'بحث عن مكتبات NPM', link: 'https://www.npmjs.com/' },
            { icon: 'fa-cloud', text: 'دليل رفع المشاريع (Heroku)', link: '#' }
        ]
    },
    'hardware': {
        title: 'صيانة الحاسوب والشبكات 🛠️', desc: 'تعلم فك وتركيب القطع، صيانة العتاد، وتأسيس الشبكات السلكية واللاسلكية.',
        lessons: [
            {
                title: 'أدوات الصيانة والشبكات',
                content: `
                    <p>للعمل كفني محترف، يجب أن تتقن استخدام أدوات القياس والتركيب الموضحة في الصورة أدناه:</p>
                    <div class="glass-card" style="margin: 1.5rem 0; padding: 0.5rem; overflow: hidden;">
                        <img src="media__1778484972542.png" alt="Hardware Tools" style="width: 100%; border-radius: 12px;">
                    </div>
                    <ul style="margin-right: 20px; list-style-type: disc;">
                        <li><b>المفكات (Screwdrivers):</b> بمقاسات مختلفة لفتح أجهزة اللابتوب والديسكتوب.</li>
                        <li><b>أجهزة القياس (Multimeters):</b> لفحص سلامة التيار والجهد في اللوحات الأم.</li>
                        <li><b>أدوات الكبس (Crimping Tools):</b> لتجهيز كوابل الإيثرنت RJ45.</li>
                        <li><b>فاحص الكوابل (Cable Tester):</b> للتأكد من سلامة توصيل الأسلاك في الشبكة.</li>
                    </ul>
                `
            },
            {
                title: 'خطوات الفحص الدوري',
                content: '<p>تتضمن الصيانة الوقائية عدة خطوات:</p><ol style="margin-right: 20px; margin-top: 10px; list-style-type: decimal;"><li>تنظيف الغبار باستخدام نافخ الهواء (Blower).</li><li>تغيير المعجون الحراري (Thermal Paste) للمعالج.</li><li>فحص سلامة القرص الصلب وتوصيلات الطاقة.</li></ol>'
            }
        ],
        code: '# قائمة تدقيق الصيانة\ntools = ["Screwdriver", "Multimeter", "Crimper"]\nfor tool in tools:\n    print(f"تم فحص أداة: {tool} ✅")\n\nprint("العدة جاهزة للعمل!")',
        resources: [
            { icon: 'fa-wrench', text: 'دليل الصيانة الوقائية', link: '#' },
            { icon: 'fa-network-wired', text: 'أساسيات شبكات Cisco', link: 'https://www.netacad.com/' },
            { icon: 'fa-video', text: 'شرح فك وتركيب اللابتوب', link: '#' }
        ]
    }
};

function renderMatching() {
    const grid = document.getElementById('matching-grid');
    if (!grid) return;
    grid.innerHTML = studentsData.map(student => `
        <div class="glass-card">
            <h3 style="color: ${student.color}; margin-bottom: 0.5rem;"><i class="fas fa-user-circle"></i> ${student.name}</h3>
            <p class="text-dim mb-4"><i class="fas fa-map-marker-alt"></i> ${student.location} | ${student.level}</p>
            <button class="btn btn-outline" onclick="openPrivateChat('${student.name}')">خاص <i class="fas fa-comments"></i></button>
        </div>
    `).join('');
}

let currentChatTarget = 'bot';

function openPrivateChat(targetName) {
    currentChatTarget = targetName;
    updateChatUI();
    go('chat');
}

function navigateBack() {
    if (state.history.length > 1) {
        state.history.pop(); // Remove current view
        const prevView = state.history[state.history.length - 1];
        
        // Find corresponding nav element if any
        const navItems = Array.from(document.querySelectorAll('.nav-item'));
        const targetNav = navItems.find(item => {
            const onclickStr = item.getAttribute('onclick') || '';
            return onclickStr.includes(`'${prevView}'`);
        });
        
        go(prevView, targetNav, true);
    }
}

function updateChatUI() {
    const headerTitle = document.getElementById('chat-header-title');
    const backBtn = document.getElementById('chat-back-btn');
    const chatBox = document.getElementById('chat-box');
    
    chatBox.innerHTML = ''; // Clear current messages
    
    if (currentChatTarget === 'bot') {
        headerTitle.innerHTML = '<i class="fas fa-robot text-cyan"></i> المساعد الذكي ShineBot';
        backBtn.style.display = 'none';
        // Initial bot message if empty
        appendMsg('مرحباً بك! أنا هنا لمساعدتك في أي سؤال برمجي أو تقني.', 'bot', false);
    } else {
        headerTitle.innerHTML = `<i class="fas fa-user-circle text-gold"></i> محادثة خاصة مع ${currentChatTarget}`;
        backBtn.style.display = 'block';
        
        // Load messages from state
        const history = state.privateChats[currentChatTarget] || [];
        if (history.length === 0) {
            appendMsg(`مرحباً! لقد بدأت محادثة خاصة مع ${currentChatTarget}.`, 'system', false);
        } else {
            history.forEach(m => appendMsg(m.text, m.sender, false));
        }
    }
}

let currentCourseKey = '';

function openCourse(courseKey) {
    currentCourseKey = courseKey;
    const data = courseData[courseKey];
    if (!data) return;
    
    document.getElementById('course-title').innerText = data.title;
    document.getElementById('course-desc').innerText = data.desc;
    document.getElementById('code-editor').value = data.code;
    
    // Update Lessons
    document.getElementById('course-lessons').innerHTML = data.lessons.map((l, i) => `
        <div class="lesson-card" style="background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 16px; margin-bottom: 1rem; border: 1px solid var(--border-glass);">
            <h4 class="text-cyan mb-2"><i class="fas fa-check-circle" style="color: var(--cyan); opacity: 0.5;"></i> الدرس ${i + 1}: ${l.title}</h4>
            <div class="text-dim">${l.content}</div>
        </div>
    `).join('');

    // Update Progress (Simulated)
    const randomProgress = Math.floor(Math.random() * 60) + 20; // 20% to 80%
    const progressBar = document.getElementById('course-progress-bar');
    const progressText = document.getElementById('course-progress-text');
    if (progressBar) progressBar.style.width = randomProgress + '%';
    if (progressText) progressText.innerText = randomProgress + '%';

    // Update Resources
    const resourcesBox = document.getElementById('course-resources');
    if (resourcesBox) {
        resourcesBox.innerHTML = (data.resources || []).map(r => `
            <a href="${r.link}" target="_blank" style="display: flex; align-items: center; gap: 10px; color: var(--text-main); text-decoration: none; padding: 0.8rem; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid transparent; transition: 0.3s;" onmouseover="this.style.borderColor='var(--cyan)'; this.style.background='rgba(0,212,212,0.05)'" onmouseout="this.style.borderColor='transparent'; this.style.background='rgba(255,255,255,0.05)'">
                <i class="fas ${r.icon} text-cyan"></i>
                <span style="font-size: 0.9rem;">${r.text}</span>
            </a>
        `).join('') || '<p class="text-dim">لا توجد مصادر إضافية حالياً</p>';
    }

    go('course-detail', document.querySelectorAll('.nav-item')[7]);

    // Check Enrollment
    const overlay = document.getElementById('course-enroll-overlay');
    if (state.enrolledCourses.includes(courseKey)) {
        if (overlay) overlay.style.display = 'none';
    } else {
        if (overlay) {
            overlay.style.display = 'flex';
            
            // Customize UI based on course
            const enrollTitle = document.getElementById('enroll-title');
            const enrollIconContainer = document.getElementById('enroll-icon-container');
            
            if (courseKey === 'cyber') {
                enrollTitle.innerText = 'تفعيل الحماية: مسار الأمن السيبراني';
                enrollIconContainer.innerHTML = '<i class="fas fa-user-shield"></i>';
                enrollIconContainer.style.color = '#ef4444';
                enrollIconContainer.style.borderColor = '#ef4444';
                enrollIconContainer.style.boxShadow = '0 0 30px rgba(239, 68, 68, 0.3)';
            } else if (courseKey === 'ai') {
                enrollTitle.innerText = 'استكشاف المستقبل: مسار الذكاء الاصطناعي';
                enrollIconContainer.innerHTML = '<i class="fas fa-brain"></i>';
                enrollIconContainer.style.color = 'var(--cyan)';
                enrollIconContainer.style.borderColor = 'var(--cyan)';
                enrollIconContainer.style.boxShadow = '0 0 30px rgba(0, 212, 212, 0.3)';
            } else {
                enrollTitle.innerText = `انضم لمسار ${data.title}`;
                enrollIconContainer.innerHTML = '<i class="fas fa-user-graduate"></i>';
                enrollIconContainer.style.color = 'var(--cyan)';
                enrollIconContainer.style.borderColor = 'var(--cyan)';
                enrollIconContainer.style.boxShadow = '0 0 30px rgba(0, 212, 212, 0.2)';
            }

            // Pre-fill name if exists
            const nameInp = document.getElementById('enroll-name');
            if (nameInp) nameInp.value = state.profile.name || '';
        }
    }
}

function updateCourseCards() {
    const courses = ['ai', 'js', 'html', 'mobile', 'cyber', 'sql', 'design', 'node', 'hardware'];
    courses.forEach(key => {
        // Select all buttons for this course key
        const btns = document.querySelectorAll(`button[onclick="openCourse('${key}')"]`);
        btns.forEach(btn => {
            const card = btn.closest('.course-card');
            const isEnrolled = state.enrolledCourses.includes(key);
            
            if (isEnrolled) {
                btn.innerHTML = 'دخول المسار <i class="fas fa-play-circle"></i>';
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-primary');
                if (card) {
                    card.style.borderColor = 'rgba(0, 212, 212, 0.4)';
                    card.style.boxShadow = '0 0 20px rgba(0, 212, 212, 0.1)';
                    
                    // Remove lock if present
                    const lock = card.querySelector('.lock-badge');
                    if (lock) lock.remove();
                    
                    // Add success indicator
                    if (!card.querySelector('.unlock-badge')) {
                        const ub = document.createElement('div');
                        ub.className = 'unlock-badge';
                        ub.innerHTML = '<i class="fas fa-check-circle text-cyan"></i>';
                        ub.style.cssText = 'position:absolute; top:15px; right:15px; font-size:1.2rem; filter: drop-shadow(0 0 5px var(--cyan));';
                        card.style.position = 'relative';
                        card.appendChild(ub);
                    }
                }
            } else {
                btn.innerHTML = 'تسجيل وانضمام <i class="fas fa-lock"></i>';
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline');
                if (card) {
                    card.style.borderColor = 'var(--border-glass)';
                    card.style.boxShadow = 'none';
                    
                    // Add lock indicator
                    if (!card.querySelector('.lock-badge')) {
                        const lb = document.createElement('div');
                        lb.className = 'lock-badge';
                        lb.innerHTML = '<i class="fas fa-lock text-dim"></i>';
                        lb.style.cssText = 'position:absolute; top:15px; right:15px; font-size:1.1rem; opacity: 0.5;';
                        card.style.position = 'relative';
                        card.appendChild(lb);
                    }
                }
            }
        });
    });
}

function enrollInCourse() {
    if (!currentCourseKey) return;
    
    const name = document.getElementById('enroll-name').value.trim();
    const email = document.getElementById('enroll-email').value.trim();

    if (!name || !email) {
        return showToast('يرجى تعبئة كافة الحقول المطلوبة', 'error');
    }

    if (!email.includes('@')) {
        return showToast('يرجى إدخال بريد إلكتروني صحيح', 'error');
    }
    
    // Simulate Loading
    const btn = event.currentTarget;
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري معالجة الطلب...';
    btn.disabled = true;

    setTimeout(() => {
        state.enrolledCourses.push(currentCourseKey);
        localStorage.setItem('ss_enrolledCourses', JSON.stringify(state.enrolledCourses));
        
        const overlay = document.getElementById('course-enroll-overlay');
        if (overlay) overlay.style.display = 'none';
        
        showToast(`أهلاً بك يا ${name}! تم تسجيلك في دورة ${courseData[currentCourseKey].title} بنجاح.`, 'success');
        
        updateCourseCards(); // Refresh cards

        // Reset button for next time (though it will be hidden)
        btn.innerHTML = originalContent;
        btn.disabled = false;
        
        // Clear fields
        document.getElementById('enroll-email').value = '';
    }, 2000);
}

function runCode() {
    const code = document.getElementById('code-editor').value;
    if (code.trim() === '') return showToast('يرجى كتابة الكود أولاً', 'error');
    
    if (currentCourseKey === 'html' || currentCourseKey === 'js') {
        let outputContent = code;
        if (currentCourseKey === 'js') {
             outputContent = `
                <script>
                    const originalConsoleLog = console.log;
                    console.log = function(...args) {
                        document.body.innerHTML += '<div style="font-family: monospace; color: #333;">> ' + args.join(' ') + '</div>';
                        originalConsoleLog(...args);
                    };
                    try {
                        ${code}
                    } catch(e) {
                        document.body.innerHTML += '<div style="color:red; font-family: monospace;">Error: ' + e.message + '</div>';
                    }
                </script>
             `;
        }
        const iframeHTML = `
            <h2 class="mb-4 title-gradient" style="text-align: right;">مخرجات الكود:</h2>
            <div style="background: #fff; border-radius: 12px; padding: 10px; height: 400px; width: 100%; min-width: 300px; overflow: hidden;">
                <iframe id="output-iframe" style="width: 100%; height: 100%; border: none; background: #fff;"></iframe>
            </div>
        `;
        openLightbox(iframeHTML);
        setTimeout(() => {
            const iframe = document.getElementById('output-iframe');
            if(iframe) {
                const doc = iframe.contentWindow.document;
                doc.open();
                doc.write(outputContent);
                doc.close();
            }
        }, 100);
    } else {
        let simulatedOutput = "Compiling...\\n[Compiler]: Success!\\nExecuting...\\n";
        if(currentCourseKey === 'ai') simulatedOutput += "\\n[Python]: تم تدريب النموذج بنجاح! نسبة الدقة: " + (Math.floor(Math.random() * 20) + 80) + "%";
        if(currentCourseKey === 'mobile') simulatedOutput += "\\n[Flutter]: App Built Successfully.\\n[Device Emulator]: UI Rendered. (Check console for widget tree)";
        
        const html = `
            <h2 class="mb-4 title-gradient" style="text-align: right;">مخرجات الكود (Terminal):</h2>
            <div style="background: #1e1e1e; color: #0f0; border-radius: 12px; padding: 20px; text-align: left; font-family: monospace; height: 300px; width: 100%; min-width: 300px; overflow: auto;" dir="ltr">
                ${simulatedOutput.replace(/\\n/g, '<br>')}
            </div>
        `;
        openLightbox(html);
    }
    showToast('تم تشغيل الكود! 🚀', 'success');
}

function buyItem(cost, itemName) {
    if (state.coins >= cost) {
        state.coins -= cost;
        localStorage.setItem('ss_coins', state.coins);
        updateGlobalUI();
        showToast(`مبروك! تم شراء ${itemName} 🎁`, 'success');
    } else {
        showToast(`تحتاج إلى ${cost - state.coins} كوين إضافية.`, 'error');
    }
}

function saveProfile() {
    state.profile.name = document.getElementById('prof-name').value;
    state.profile.email = document.getElementById('prof-email') ? document.getElementById('prof-email').value : '';
    state.profile.title = document.getElementById('prof-title').value;
    state.profile.bio = document.getElementById('prof-bio').value;
    localStorage.setItem('ss_profile', JSON.stringify(state.profile));
    updateGlobalUI();
    showToast('تم حفظ الملف الشخصي بنجاح 💾', 'success');
}

function handleAvatarChange(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        localStorage.setItem('ss_userAvatar', dataUrl);
        updateGlobalUI();
        showToast('تم تحديث الصورة الشخصية بنجاح! 📸', 'success');
    };
    reader.readAsDataURL(file);
}

function toggleAvatarMenu(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('avatar-menu');
    if (menu.style.display === 'none' || !menu.style.display) {
        menu.style.display = 'block';
        // Close menu when clicking outside
        setTimeout(() => {
            document.addEventListener('click', closeAvatarMenuOutside);
        }, 10);
    } else {
        menu.style.display = 'none';
        document.removeEventListener('click', closeAvatarMenuOutside);
    }
}

function closeAvatarMenuOutside(e) {
    const menu = document.getElementById('avatar-menu');
    if (menu && !menu.contains(e.target)) {
        menu.style.display = 'none';
        document.removeEventListener('click', closeAvatarMenuOutside);
    }
}

function capturePhoto() {
    // Create a video element to capture from camera
    const modal = document.createElement('div');
    modal.id = 'camera-modal';
    modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.5rem;';
    
    const video = document.createElement('video');
    video.autoplay = true;
    video.playsInline = true;
    video.style.cssText = 'width:320px;height:320px;object-fit:cover;border-radius:50%;border:4px solid var(--cyan);';
    
    const btnContainer = document.createElement('div');
    btnContainer.style.cssText = 'display:flex;gap:1rem;';
    
    const captureBtn = document.createElement('button');
    captureBtn.className = 'btn btn-primary';
    captureBtn.innerHTML = '<i class="fas fa-camera"></i> التقط';
    captureBtn.style.cssText = 'padding:0.75rem 2rem;font-size:1.1rem;border-radius:16px;';
    
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn btn-outline';
    cancelBtn.innerHTML = '<i class="fas fa-times"></i> إلغاء';
    cancelBtn.style.cssText = 'padding:0.75rem 2rem;font-size:1.1rem;border-radius:16px;';
    
    btnContainer.appendChild(captureBtn);
    btnContainer.appendChild(cancelBtn);
    modal.appendChild(video);
    modal.appendChild(btnContainer);
    document.body.appendChild(modal);
    
    let stream = null;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
        .then(s => {
            stream = s;
            video.srcObject = stream;
        })
        .catch(() => {
            modal.remove();
            showToast('لم يتم السماح بالوصول للكاميرا', 'error');
        });
    
    captureBtn.onclick = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        // Draw video frame centered and cropped to square
        const vw = video.videoWidth;
        const vh = video.videoHeight;
        const size = Math.min(vw, vh);
        ctx.drawImage(video, (vw - size) / 2, (vh - size) / 2, size, size, 0, 0, 400, 400);
        const dataUrl = canvas.toDataURL('image/png');
        localStorage.setItem('ss_userAvatar', dataUrl);
        updateGlobalUI();
        showToast('تم التقاط الصورة بنجاح! 📸', 'success');
        if (stream) stream.getTracks().forEach(t => t.stop());
        modal.remove();
    };
    
    cancelBtn.onclick = () => {
        if (stream) stream.getTracks().forEach(t => t.stop());
        modal.remove();
    };
}

function deleteAvatar() {
    if (!localStorage.getItem('ss_userAvatar')) {
        showToast('لا توجد صورة شخصية لحذفها', 'info');
        return;
    }
    localStorage.removeItem('ss_userAvatar');
    updateGlobalUI();
    // Also reset sidebar avatar icon
    const sidebarAvatar = document.getElementById('sidebar-avatar');
    if (sidebarAvatar) {
        sidebarAvatar.style.backgroundImage = 'none';
        sidebarAvatar.innerHTML = '<i class="fas fa-user-astronaut"></i>';
    }
    showToast('تم حذف الصورة الشخصية', 'info');
}

function logout() {
    if(confirm('هل أنت متأكد أنك تريد تسجيل الخروج؟')) {
        state.profile = { name: '', email: '', title: '', bio: '' };
        localStorage.removeItem('ss_profile');
        document.body.classList.add('not-logged-in');
        const landing = document.getElementById('landing-overlay');
        if (landing) {
            landing.style.display = 'flex';
            landing.classList.remove('hidden');
        }
        const login = document.getElementById('login-overlay');
        if (login) login.style.display = 'none';
        const nameInput = document.getElementById('login-name');
        if (nameInput) nameInput.value = '';
        go('home', document.querySelectorAll('.nav-item')[0]);
        showToast('تم تسجيل الخروج بنجاح', 'info');
    }
}

function sendChat() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;
    
    appendMsg(msg, 'user');
    input.value = '';
    
    if (currentChatTarget === 'bot') {
        setTimeout(() => {
            const text = msg.toLowerCase();
            let reply = "";
            
            // 1. Intent Detection
            const isHow = text.includes('كيف') || text.includes('how') || text.includes('طريقة') || text.includes('شلون');
            const isWhat = text.includes('ماذا') || text.includes('ما هو') || text.includes('ماهو') || text.includes('what') || text.includes('يعني') || text.includes('معنى') || text.includes('شرح');
            const isWhy = text.includes('لماذا') || text.includes('ليه') || text.includes('why') || text.includes('لـيش') || text.includes('سبب');
            const isWhere = text.includes('وين') || text.includes('أين') || text.includes('where') || text.includes('من وين');
            const isExample = text.includes('مثال') || text.includes('example') || text.includes('عطيني') || text.includes('مثل');
            
            // 2. Knowledge Base (expanded with 20+ topics)
            const knowledge = {
                python: {
                    what: "بايثون (Python) هي لغة برمجة عالية المستوى، سهلة التعلم وقوية جداً. تستخدم في تطوير الويب (Django, Flask)، الذكاء الاصطناعي، تحليل البيانات، والأتمتة.",
                    how: "للبدء: 1) حمل Python من python.org. 2) ابدأ بأساسيات المتغيرات والجمل الشرطية. 3) تعلم القوائم والدوال. 4) انتقل للمكتبات. أنصحك بقناة 'Corey Schafer' أو 'إياد سليم' على يوتيوب.",
                    why: "لأنها تحتوي على مجتمع ضخم، مكتبات لكل شيء (NumPy, Pandas, TensorFlow)، وكودها يشبه الإنجليزية وسهل القراءة. الأفضل للمبتدئين.",
                    example: "مثال بسيط:\n# حساب المجموع\nnums = [1, 2, 3, 4, 5]\nالمجموع = sum(nums)\nprint(f'المجموع = {المجموع}')\n# النتيجة: المجموع = 15"
                },
                javascript: {
                    what: "جافاسكريبت (JavaScript) هي لغة الويب الأساسية، تجعل المواقع تفاعلية. تعمل في المتصفح وعلى الخادم (Node.js).",
                    how: "ابدأ بـ: 1) HTML/CSS أولاً. 2) أساسيات JS: المتغيرات والدوال. 3) التعامل مع DOM. 4) الأحداث (Events). 5) APIs. مصادر: MDN Web Docs و 'JavaScript.info'.",
                    why: "لأنها لغة الويب الوحيدة في المتصفح. تعلمها يفتح لك مجالات: Frontend (React/Vue)، Backend (Node.js)، وتطبيقات موبايل (React Native).",
                    example: "مثال:\nfunction sayHello(name) {\n  return \\`مرحباً \\${name}!\\`;\n}\nconsole.log(sayHello('سارة'));\n// مرحباً سارة!"
                },
                btec: {
                    what: "نظام BTEC هو مسار تعليمي بريطاني تطبيقي. يركز على المهارات المهنية والعملية بدلاً من الامتحانات النظرية. ينقسم لـ 3 مستويات:\n• المستوى 1 (Introductory) – أساسيات التقنية\n• المستوى 2 (First) – بناء المهارات\n• المستوى 3 (National) – تخصص متقدم",
                    how: "للتوفيق في BTEC: 1) اقرأ معايير التقييم (Assessment Criteria) جيداً. 2) وثق كل خطوة في مشاريعك بالصور والشروحات. 3) اربط التعلم النظري بالتطبيق العملي. 4) ركز على الـ Merit و Distinction. 5) سلم الأعمال قبل الموعد النهائي.",
                    why: "لأنه يؤهلك لسوق العمل مباشرة. شركات كثيرة تفضل خريجي BTEC لأن عندهم خبرة عملية حقيقية ويعرفون يستخدمون الأدوات التقنية فعلياً.",
                    example: "مشروع BTEC: وثّق تركيب شبكة منزلية. اشرح الأدوات المستخدمة، ارسم المخطط الطوبولوجي، وصور كل خطوة. هذا الأسلوب يضمن لك درجة Distinction."
                },
                cyber: {
                    what: "الأمن السيبراني (Cybersecurity) هو حماية الأنظمة والشبكات والبيانات من الهجمات الرقمية والوصول غير المصرح به.",
                    how: "ابدأ بـ: 1) أساسيات الشبكات (TCP/IP). 2) نظام Linux وأوامره. 3) شهادة CompTIA Security+. 4) تدرب على TryHackMe أو Hack The Box. 5) تعلم أحد أدوات: Wireshark، Nmap، Metasploit.",
                    why: "لأن الهجمات الإلكترونية تكلف الشركات المليارات سنوياً. الطلب على خبراء الأمن مرتفع جداً والرواتب ممتازة.",
                    example: "نصيحة أمنية: استخدم VPN لحماية خصوصيتك. جرب Wireshark لتحليل حركة الشبكة في بيئة معملية آمنة."
                },
                ai: {
                    what: "الذكاء الاصطناعي (AI) هو محاكاة الذكاء البشري بواسطة أنظمة حاسوبية. يشمل: التعلم الآلي (ML)، معالجة اللغات الطبيعية (NLP)، ورؤية الحاسوب.",
                    how: "خطوات التعلم: 1) بايثون. 2) الرياضيات الأساسية (الإحصاء والجبر الخطي). 3) مكتبة Scikit-Learn. 4) TensorFlow أو PyTorch. 5) نفذ مشاريع عملية على Kaggle.",
                    why: "لأن AI هو مستقبل التكنولوجيا: السيارات ذاتية القيادة، التشخيص الطبي، الترجمة الفورية، التوصيات الذكية. كل شركة كبرى تستثمر في AI.",
                    example: "مثال تصنيف نصوص:\nfrom sklearn.naive_bayes import MultinomialNB\nmodel = MultinomialNB()\nmodel.fit(X_train, y_train)\npred = model.predict(X_test)"
                },
                networking: {
                    what: "الشبكات (Networking) هي ربط الأجهزة ببعضها لتبادل البيانات. تشمل: LAN (محلية)، WAN (واسعة)، والإنترنت. أساس كل اتصال رقمي.",
                    how: "ابدأ بـ: 1) نموذج OSI (7 طبقات). 2) TCP/IP و UDP. 3) عناوين IP والـ Subnetting. 4) التوجيه (Routing) والتبديل (Switching). 5) شهادة CCNA من Cisco.",
                    why: "لأن كل شيء في IT يعتمد على الشبكات. بدون فهم الشبكات، لا يمكنك التميز في الأمن السيبراني أو الحوسبة السحابية أو إدارة الأنظمة.",
                    example: "جرب بنفسك: افتح CMD واكتب ping google.com لترى وقت الاستجابة بين جهازك وخوادم Google بالمللي ثانية."
                },
                html: {
                    what: "HTML (HyperText Markup Language) هي لغة توصيف النص التشعبي. تستخدم لبناء هيكل صفحات الويب وتنظيم المحتوى.",
                    how: "تعلم: 1) الوسوم الأساسية (headings, paragraphs, links). 2) الصور والجداول. 3) النماذج (Forms) وعناصر الإدخال. 4) HTML5 Semantic Elements (header, footer, article).",
                    why: "لأن HTML هي أساس أي موقع ويب على الإنترنت. بدونها لا يوجد ويب. لغة سهلة وسريعة التعلم.",
                    example: "<h1>مرحباً بالعالم</h1>\n<p>هذه فقرة بسيطة في صفحة HTML.</p>\n<a href='https://btec.go'>زيارة منصتنا</a>"
                },
                css: {
                    what: "CSS (Cascading Style Sheets) هي لغة تنسيق وتجميل صفحات الويب. تتحكم في الألوان والخطوط والتخطيط والخلفيات.",
                    how: "ابدأ بـ: 1) أساسيات CSS (color, font-size, margin). 2) Flexbox و Grid للتخطيط. 3) Responsive Design (Media Queries). 4) Animations و Transitions.",
                    why: "لأن الموقع بدون CSS يبدو مثل وثيقة Word قديمة. CSS هي ما تجعل المواقع جميلة واحترافية وجذابة.",
                    example: "body {\n  background: #0a0f1a;\n  color: #fff;\n  font-family: 'Cairo', sans-serif;\n}"
                },
                databases: {
                    what: "قواعد البيانات (Databases) هي أنظمة تخزن وتنظم البيانات بشكل يسمح بالوصول السريع والإدارة الفعالة. SQL الأكثر شهرة.",
                    how: "تعلم: 1) SQL الأساسية (SELECT, INSERT, UPDATE, DELETE). 2) تصميم ERD (Entity Relationship Diagram). 3) JOINs والعلاقات. 4) MySQL أو PostgreSQL. 5) NoSQL (MongoDB).",
                    why: "لأن كل تطبيق يحتاج لتخزين بيانات: المستخدمين، المنتجات، الطلبات. قواعد البيانات هي قلب أي نظام معلوماتي.",
                    example: "SELECT s.name, c.title\nFROM students s\nJOIN enrollments e ON s.id = e.student_id\nJOIN courses c ON e.course_id = c.id;"
                },
                mobile: {
                    what: "تطوير تطبيقات الموبايل هو بناء تطبيقات للأجهزة الذكية. المنصات الرئيسية: Android (Java/Kotlin) و iOS (Swift).",
                    how: "أسرع طريقة للدخول: 1) Flutter (لغة Dart) – منصة واحدة للاندرويد والآيفون. 2) React Native – جافاسكريبت. 3) ابدأ بتطبيق بسيط (آلة حاسبة) ثم زِد التعقيد.",
                    why: "لأن سوق تطبيقات الموبايل ضخم، مليارات المستخدمين والمليارات تُجنى منه. الطلب على مطوري الموبايل يزداد سنوياً.",
                    example: "في Flutter:\nScaffold(\n  appBar: AppBar(title: Text('BTEC GO')),\n  body: Center(\n    child: Text('مرحباً بالعالم!')\n  )\n)"
                },
                cloud: {
                    what: "الحوسبة السحابية (Cloud Computing) هي تقديم خدمات الحاسوب (خوادم، تخزين، قواعد بيانات) عبر الإنترنت بدلاً من الأجهزة المحلية.",
                    how: "ابدأ بـ: 1) فهم نماذج الخدمة (IaaS, PaaS, SaaS). 2) جرب AWS Free Tier مجاناً. 3) خدمات EC2 و S3. 4) Azure أو Google Cloud. 5) احصل على شهادة مبتدئ.",
                    why: "لأن الشركات تنتقل للسحابة بشكل كامل لتوفير التكاليف وزيادة المرونة والأمان. شهادات السحابة من الأعلى أجراً في سوق العمل.",
                    example: "AWS: أنشئ EC2 instance بنظام Linux مجاني في 5 دقائق. اتعلم من docs.aws.amazon.com"
                },
                github: {
                    what: "GitHub هي منصة لاستضافة وإدارة مشاريع البرمجة باستخدام Git. تتيح التعاون بين المبرمجين وتتبع التغييرات.",
                    how: "تعلم: 1) أوامر Git الأساسية (clone, add, commit, push, pull). 2) إنشاء Repository. 3) Pull Requests و Code Review. 4) GitHub Pages لنشر المواقع.",
                    why: "لأن GitHub هو سيرتك الذاتية كمبرمج. أرباب العمل ينظرون لمشاريعك على GitHub قبل سيرتك الذاتية التقليدية.",
                    example: "git init\ngit add .\ngit commit -m 'مشروع BTEC الأول'\ngit remote add origin URL\ngit push -u origin main"
                },
                siraj: {
                    what: "منصة سراج (Siraj) هي منصة تعليمية سعودية رائدة تقدم محتوى تعليمي متنوع في المجالات التقنية والمهارات الرقمية باللغة العربية.",
                    how: "للاستفادة: 1) زر موقع سراج الإلكتروني. 2) أنشئ حساباً مجانياً. 3) تصفح المسارات التعليمية. 4) اختر المسار المناسب لك وابدأ. 5) احصل على شهادات إتمام.",
                    why: "لأن سراج تقدم محتوى عالي الجودة بالعربية، معتمدة من جهات رسمية، وتوفر مسارات متكاملة في البرمجة والشبكات والأمن السيبراني.",
                    example: "ابدأ بمسار 'مقدمة في البرمجة' على سراج، ستتعلم أساسيات بايثون مع تطبيقات عملية ومشاريع حقيقية."
                },
                it_fundamentals: {
                    what: "أساسيات تقنية المعلومات (IT Fundamentals) تشمل: مكونات الحاسوب، أنظمة التشغيل، البرمجيات، الشبكات البسيطة، والأمن الرقمي. هذا هو أساس أي مسار IT.",
                    how: "ابدأ بـ: 1) تعرف على مكونات الحاسوب (CPU، RAM، HDD/SSD). 2) أنظمة التشغيل (Windows و Linux). 3) إدارة الملفات. 4) أساسيات الإنترنت والبريد الإلكتروني. 5) السلامة الرقمية.",
                    why: "لأنك قبل أن تتعلم البرمجة أو الشبكات المتقدمة، يجب أن تفهم كيف يعمل الحاسوب والإنترنت من الأساس.",
                    example: "مشروع عملي: افتح جهاز حاسوب، حدد القطع الرئيسية (المعالج، الرام، القرص الصلب)، وثق ذلك بالصور."
                },
                linux: {
                    what: "لينكس (Linux) هو نظام تشغيل مفتوح المصدر، مشهور بين المبرمجين وخبراء الأمن. معظم خوادم الإنترنت تعمل عليه.",
                    how: "ابدأ بـ: 1) ثبت Ubuntu على VirtualBox. 2) تعلم أوامر الطرفية (ls, cd, mkdir, chmod). 3) إدارة الملفات والصلاحيات. 4) Packages (apt). 5) Scripting في Bash.",
                    why: "لأن Linux هو النظام المهيمن على الخوادم والسحابة والأجهزة المضمنة. معرفته أساسية لأي تقني.",
                    example: "أمر بسيط:\nls -la /home/\nيمثل محتويات مجلد\nmkdir myproject\nينشئ مجلد جديد"
                },
                web: {
                    what: "تطوير الويب (Web Development) ينقسم لـ: Frontend (واجهة المستخدم: HTML, CSS, JS)، وBackend (الخادم: Node.js, PHP, Python)، وقواعد البيانات.",
                    how: "مسار التعلم: 1) HTML/CSS. 2) JavaScript. 3) إطار عمل واجهات (React/Vue). 4) لغة خادم (Node.js أو PHP). 5) قاعدة بيانات (MySQL). 6) مشروع متكامل.",
                    why: "لأن الويب هو أكبر منصة في العالم. كل شركة تحتاج موقعاً أو تطبيق ويب. مجال مطلوب جداً ورواتبه ممتازة.",
                    example: "مشروع متكامل: موقع شخصي بصفحات HTML، CSS للتصميم، JavaScript للتفاعل، واستضافة مجانية على GitHub Pages أو Vercel."
                },
                php: {
                    what: "PHP هي لغة برمجة من جهة الخادم (Server-side). تستخدم في بناء مواقع ديناميكية. تشغل أكثر من 75% من مواقع الويب (بما فيهم ووردبريس).",
                    how: "ابدأ بـ: 1) أساسيات PHP (متغيرات، دوال، arrays). 2) التعامل مع النماذج (GET/POST). 3) الاتصال بقواعد البيانات (MySQLi, PDO). 4) بناء نظام تسجيل دخول.",
                    why: "لأن PHP مدعومة من معظم شركات الاستضافة، تعلمها سهل، ولها إطارات قوية مثل Laravel. فرص العمل فيها كثيرة.",
                    example: "<?php\n$name = 'BTEC GO';\necho 'مرحباً بك في ' . $name;\n?>"
                },
                projects: {
                    what: "أفكار مشاريع BTEC IT:\n• بناء موقع شخصي (HTML/CSS/JS)\n• نظام إدارة مكتبة صغير (PHP + MySQL)\n• تركيب شبكة منزلية وتوثيقها\n• تطبيق آلة حاسبة بـ Flutter\n• سكربت أتمتة بـ Python\n• موقع Portfolio على GitHub Pages",
                    how: "لأي مشروع BTEC: 1) حدد المشكلة. 2) صمم الحل (استخدم مخططات). 3) نفذ خطوة بخطوة. 4) وثق كل شيء بالصور. 5) اكتب تقرير يشرح مراحل العمل.",
                    why: "المشاريع العملية هي أساس نظام BTEC. الدرجات العالية (Distinction) تأتي من التوثيق الجيد والتنفيذ المتقن.",
                    example: "مشروع مضمون: 'إنشاء شبكة منزلية باستخدام راوتر قديم'. صور الراوتر، اشرح إعدادات IP، اختبر الاتصال بين الأجهزة، وثق في PDF."
                },
                career: {
                    what: "المسارات الوظيفية في IT:\n1) مطور ويب (Frontend/Backend/Fullstack)\n2) مهندس شبكات\n3) محلل أمن سيبراني\n4) عالم بيانات / مهندس AI\n5) مطور تطبيقات موبايل\n6) مهندس سحابي (Cloud)\n7) مدير أنظمة (SysAdmin)",
                    how: "لبدء مسيرتك: 1) اختر تخصصاً واحداً وركز عليه. 2) تعلم الأساسيات من منصات موثوقة. 3) نفذ مشاريع عملية. 4) أنشئ حساب LinkedIn و GitHub. 5) تدرب (Internship) أو قدم مشاريعك.",
                    why: "لأن مجال IT من أسرع المجالات نمواً ورواتب منافسة. التعلم المستمر هو مفتاح النجاح. BTEC يعطيك الأساس القوي.",
                    example: "لو حابب تكون مطور ويب:\nHTML/CSS (شهر) ← JavaScript (شهرين) ← React (شهرين) ← مشاريع ← قدم على وظائف Junior."
                },
                study_tips: {
                    what: "نصائح لطلاب BTEC:\n• اقرأ معايير التقييم قبل بدء المشروع\n• جزئ العمل الكبير لمهام صغيرة\n• استخدم Trello أو Notion لتنظيم المهام\n• صور كل خطوة عملية\n• اكتب التقرير أثناء العمل وليس بعد الانتهاء\n• راجع الأمثلة السابقة الحاصلة على Distinction",
                    how: "خطة دراسة يومية:\n• 30 دقيقة: مراجعة النظرية\n• ساعة: عمل عملي على المشروع\n• 15 دقيقة: توثيق العمل\n• كرر يومياً، لا تترك التراكمات",
                    why: "لأن تنظيم الوقت وتوثيق العمل هما الفرق بين طالب يحصل على Merit وآخر يحصل على Distinction. BTEC يقدر الجهد المستمر.",
                    example: "استراتيجية Distinction:\n1) حدد موضوع المشروع\n2) ابحث عن 3 مصادر مختلفة\n3) خطط الحل (خريطة ذهنية)\n4) نفذ وصور\n5) اكتب تقريراً يحلل النتائج"
                }
            };

            // 3. Conversation flow tracking (simple state)
            if (!window.botContext) window.botContext = {};
            const ctx = window.botContext;

            // 4. Topic Detection (expanded with all topics)
            let foundTopic = null;
            if (text.includes('بايثون') || text.includes('python')) foundTopic = 'python';
            else if (text.includes('جافاسكريبت') || text.includes('javascript') || text.includes('js') || text.includes('جافا')) foundTopic = 'javascript';
            else if (text.includes('بتك') || text.includes('btec') || text.includes('المستوى') || text.includes('توجيهي')) foundTopic = 'btec';
            else if (text.includes('امن') || text.includes('حماية') || text.includes('سيبراني') || text.includes('cyber') || text.includes('اختراق') || text.includes('هكر')) foundTopic = 'cyber';
            else if (text.includes('ذكاء') || text.includes('ai') || text.includes('تعلم آلة') || text.includes('machine learning') || text.includes('ml')) foundTopic = 'ai';
            else if (text.includes('شبكة') || text.includes('شبكات') || text.includes('network') || text.includes('ip') || text.includes('tcp') || text.includes('نت') || text.includes('راوتر') || text.includes('switch')) foundTopic = 'networking';
            else if (text.includes('html') || text.includes('اتش تي ام ال')) foundTopic = 'html';
            else if (text.includes('css') || text.includes('سي اس اس') || text.includes('تصميم') || text.includes('تنسيق') || text.includes('ستايل')) foundTopic = 'css';
            else if (text.includes('قاعدة') || text.includes('بيانات') || text.includes('sql') || text.includes('database') || text.includes('mysql')) foundTopic = 'databases';
            else if (text.includes('موبايل') || text.includes('flutter') || text.includes('فلاتر') || text.includes('ios') || text.includes('android') || text.includes('تطبيق')) foundTopic = 'mobile';
            else if (text.includes('سحابة') || text.includes('cloud') || text.includes('aws') || text.includes('azure') || text.includes('google cloud')) foundTopic = 'cloud';
            else if (text.includes('github') || text.includes('git') || text.includes('جت')) foundTopic = 'github';
            else if (text.includes('سراج') || text.includes('siraj')) foundTopic = 'siraj';
            else if (text.includes('أساسيات') || text.includes('it') || text.includes('حاسوب') || text.includes('كمبيوتر') || text.includes('مكونات') || text.includes('معالج') || text.includes('رام')) foundTopic = 'it_fundamentals';
            else if (text.includes('لينكس') || text.includes('linux') || text.includes('ubuntu') || text.includes('طرفية') || text.includes('bash') || text.includes('terminal')) foundTopic = 'linux';
            else if (text.includes('ويب') || text.includes('web') || text.includes('تطوير') || text.includes('موقع') || text.includes('frontend') || text.includes('backend') || text.includes('fullstack') || text.includes('full stack')) foundTopic = 'web';
            else if (text.includes('php') || text.includes('بي اتش بي')) foundTopic = 'php';
            else if (text.includes('مشروع') || text.includes('فكرة مشروع') || text.includes('افكار') || text.includes('أفكار') || text.includes('project')) foundTopic = 'projects';
            else if (text.includes('وظيفة') || text.includes('وظيفي') || text.includes('مسار') || text.includes('مهنة') || text.includes('شغل') || text.includes('مجال') || text.includes('career') || text.includes('راتب') || text.includes('شركة')) foundTopic = 'career';
            else if (text.includes('نصيحة') || text.includes('دراسة') || text.includes('مذاكرة') || text.includes('كيف أتعلم') || text.includes('وقت') || text.includes('تنظيم') || text.includes('خطة') || text.includes('tips') || text.includes('نظام')) foundTopic = 'study_tips';

            // 5. Follow-up context
            if (ctx.lastTopic && !foundTopic) {
                // Check for follow-up keywords
                if (text.includes('مثال') || text.includes('زيد') || text.includes('more') || text.includes('اكثر') || text.includes('عطني')) {
                    foundTopic = ctx.lastTopic;
                    isExample = true;
                }
            }

            if (foundTopic) {
                ctx.lastTopic = foundTopic;
                const topicData = knowledge[foundTopic];
                if (isHow) reply = topicData.how;
                else if (isWhy) reply = topicData.why;
                else if (isWhere) reply = `${topicData.how.substring(0, 100)}...`;
                else if (isExample || topicData.example) reply = topicData.example || topicData.what;
                else reply = topicData.what;

                // Add suggestion at the end
                const suggestions = ['python', 'javascript', 'html', 'css', 'btec', 'networking', 'databases', 'cyber', 'ai', 'mobile', 'cloud', 'github', 'siraj'];
                const others = suggestions.filter(t => t !== foundTopic).slice(0, 3);
                reply += `\n\n💡 اسألني أيضاً عن: ${others.map(t => {
                    const names = {python:'بايثون', javascript:'جافاسكريبت', html:'HTML', css:'CSS', btec:'نظام BTEC', networking:'الشبكات', databases:'قواعد البيانات', cyber:'الأمن السيبراني', ai:'الذكاء الاصطناعي', mobile:'تطوير الموبايل', cloud:'الحوسبة السحابية', github:'GitHub', siraj:'منصة سراج'};
                    return names[t];
                }).join('، ')}`;
            } else {
                // Greetings and general
                const greetings = ['مرحبا', 'هلا', 'سلام', 'كيفك', 'hi', 'hello', 'مساء', 'صباح'];
                if (greetings.some(kw => text.includes(kw))) {
                    const hour = new Date().getHours();
                    const timeGreeting = hour < 12 ? 'صباح الخير' : hour < 18 ? 'مساء الخير' : 'مساء النور';
                    reply = `${timeGreeting} يا ${state.profile.name}! 🌟 أنا مساعد BTEC GO الذكي. أسألني عن أي موضوع تقني: بايثون، جافاسكريبت، الشبكات، الأمن، الذكاء الاصطناعي، قواعد البيانات، منصة سراج، أو Flutter. ماذا تريد أن تتعلم اليوم؟`;
                } else if (text.includes('شكر') || text.includes('thanks') || text.includes('تسلم')) {
                    reply = `العفو يا ${state.profile.name}! دائماً موجود لمساعدتك. هل هناك شيء آخر تريد معرفته؟ 😊`;
                } else if (text.includes('السلام عليكم') || text.includes('وعليكم السلام')) {
                    reply = `وعليكم السلام ورحمة الله وبركاته يا ${state.profile.name}! كيف أقدر أساعدك اليوم؟`;
                } else if (text.includes('اسم') || text.includes('من انت') || text.includes('تحب')) {
                    reply = `أنا مساعد BTEC GO الذكي! صممت لمساعدة طلاب BTEC IT في تعلم التقنية والبرمجة. أتحدث العربية ومستعد للإجابة عن أسئلتك التقنية 🚀`;
                } else {
                    reply = "سؤالك مهم! 😊 أنا متخصص في المواضيع التقنية. هل يمكنك توضيح أكثر؟ جرب تسأل عن:\n\n" +
                        "▸ لغات البرمجة: بايثون، جافاسكريبت\n" +
                        "▸ الويب: HTML، CSS\n" +
                        "▸ الشبكات وقواعد البيانات\n" +
                        "▸ الأمن السيبراني والذكاء الاصطناعي\n" +
                        "▸ نظام BTEC و Flutter و GitHub\n" +
                        "▸ الحوسبة السحابية (Cloud)\n" +
                        "▸ منصة سراج (Siraj) التعليمية";
                }
            }
            
            appendMsg(reply, 'bot');
        }, 800);
    } else {
        // Simulated Private Chat Response
        setTimeout(() => {
            const responses = [
                "أهلاً بك! كيف يمكنني مساعدتك في الدراسة؟",
                "وعليكم السلام، نعم أنا متاح الآن.",
                "بكل سرور، ما هو السؤال الذي لديك؟",
                "رائع! أنا أيضاً مهتم بهذا الموضوع.",
                "شكراً لتواصلك معي."
            ];
            const randomReply = responses[Math.floor(Math.random() * responses.length)];
            appendMsg(randomReply, 'target');
        }, 1500);
    }
}

function appendMsg(text, sender, save = true) {
    const box = document.getElementById('chat-box');
    if (!box) return;
    
    const isUser = sender === 'user';
    const isBot = sender === 'bot';
    const isSystem = sender === 'system';
    
    const div = document.createElement('div');
    
    // Style based on sender
    if (isSystem) {
        div.style.alignSelf = 'center';
        div.style.background = 'rgba(255, 255, 255, 0.05)';
        div.style.fontSize = '0.85rem';
        div.style.color = 'var(--text-dim)';
        div.style.padding = '0.5rem 1rem';
        div.style.borderRadius = '20px';
    } else {
        div.style.alignSelf = isUser ? 'flex-end' : 'flex-start';
        div.style.background = isUser ? 'rgba(240, 185, 11, 0.1)' : (isBot ? 'rgba(0, 212, 212, 0.1)' : 'rgba(168, 85, 247, 0.1)');
        div.style.border = `1px solid ${isUser ? 'rgba(240, 185, 11, 0.3)' : (isBot ? 'var(--border-glow)' : 'rgba(168, 85, 247, 0.3)')}`;
        div.style.padding = '1rem';
        div.style.borderRadius = isUser ? '12px 12px 0 12px' : '12px 12px 12px 0';
        div.style.maxWidth = '70%';
        div.style.boxShadow = 'var(--shadow-sm)';
    }
    
    div.innerText = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    
    // Save to state if it's a private chat
    if (save && currentChatTarget !== 'bot' && !isSystem) {
        if (!state.privateChats[currentChatTarget]) state.privateChats[currentChatTarget] = [];
        state.privateChats[currentChatTarget].push({ text, sender });
        localStorage.setItem('ss_privateChats', JSON.stringify(state.privateChats));
    }
}

/* ==========================================================================
   Toasts System
   ========================================================================== */
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const iconMap = { 'success': 'fa-check-circle text-success', 'error': 'fa-exclamation-circle text-danger', 'info': 'fa-info-circle text-cyan' };
    toast.innerHTML = `<i class="fas ${iconMap[type]}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOutRight 0.4s forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

/* ==========================================================================
   Global Search
   ========================================================================== */
function handleGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    const resultsContainer = document.getElementById('search-results');
    
    if (!q) {
        resultsContainer.classList.remove('active');
        return;
    }

    let resultsHtml = '';
    
    // Search BTEC Videos
    btecVideos.forEach(v => {
        if (v.title.toLowerCase().includes(q) || v.desc.toLowerCase().includes(q)) {
            resultsHtml += `<div class="search-result-item" onmousedown="playVideo('${v.videoId}')">
                <i class="fas fa-play-circle text-cyan" style="font-size:1.5rem;"></i>
                <div>
                    <div style="font-weight:bold;">${v.title}</div>
                    <div style="font-size:0.8rem;" class="text-dim">دورة BTEC مستوى ${v.level}</div>
                </div>
            </div>`;
        }
    });

    // Search Blog Articles
    blogArticles.forEach(a => {
        if (a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)) {
            resultsHtml += `<div class="search-result-item" onmousedown="viewArticle(${a.id})">
                <i class="fas fa-book-open text-purple" style="font-size:1.5rem;"></i>
                <div>
                    <div style="font-weight:bold;">${a.title}</div>
                    <div style="font-size:0.8rem;" class="text-dim">مقال في المدونة</div>
                </div>
            </div>`;
        }
    });

    // Search Courses
    for (const [key, c] of Object.entries(courseData)) {
        if (c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)) {
            resultsHtml += `<div class="search-result-item" onmousedown="openCourse('${key}')">
                <i class="fas fa-laptop-code text-gold" style="font-size:1.5rem;"></i>
                <div>
                    <div style="font-weight:bold;">${c.title}</div>
                    <div style="font-size:0.8rem;" class="text-dim">بيئة التعلم المباشر</div>
                </div>
            </div>`;
        }
    }

    if (resultsHtml === '') {
        resultsHtml = `<div class="search-result-item" style="justify-content:center; color:var(--text-dim);">لا توجد نتائج مطابقة</div>`;
    }

    resultsContainer.innerHTML = resultsHtml;
    resultsContainer.classList.add('active');
}

/* ==========================================================================
   Lightbox System
   ========================================================================== */
function openLightbox(html) {
    const dialog = document.getElementById('global-lightbox');
    const content = document.getElementById('lightbox-content');
    if (dialog && content) {
        content.innerHTML = html;
        dialog.showModal();
        dialog.classList.add('active');
    }
}

function closeLightbox() {
    const dialog = document.getElementById('global-lightbox');
    if (dialog) {
        dialog.classList.remove('active');
        // Delay closing slightly for animation
        setTimeout(() => {
            dialog.close();
            document.getElementById('lightbox-content').innerHTML = '';
        }, 300);
    }
}

/* ==========================================================================
   Landing & Login Flow
   ========================================================================== */
function showLoginForm() {
    const landing = document.getElementById('landing-overlay');
    const login = document.getElementById('login-overlay');
    if (landing) {
        landing.style.display = 'none';
        landing.classList.add('hidden');
    }
    if (login) {
        login.style.display = 'flex';
    }
}

function hideSplash() {
    const splash = document.getElementById('splash-overlay');
    if (splash) {
        splash.classList.add('splash-hidden');
        setTimeout(() => {
            splash.style.display = 'none';
        }, 800);
    }
}

// Auto-hide splash after animation
document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-overlay');
    if (splash) {
        setTimeout(() => {
            hideSplash();
        }, 6000);
    }
});

/* ==========================================================================
   Technical Support
   ========================================================================== */
function handleSupportSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('support-name').value.trim();
    const email = document.getElementById('support-email').value.trim();
    const category = document.getElementById('support-category').value;
    const subject = document.getElementById('support-subject').value.trim();
    const message = document.getElementById('support-message').value.trim();

    if (!name || !email || !subject || !message) {
        return showToast('يرجى تعبئة جميع الحقول المطلوبة', 'error');
    }

    const ticketData = {
        id: 'TKT-' + Date.now().toString().slice(-6),
        name, email, category, subject, message,
        date: new Date().toLocaleString('ar-EG'),
        status: 'قيد المراجعة'
    };

    // Save to support tickets history
    const tickets = JSON.parse(localStorage.getItem('ss_supportTickets')) || [];
    tickets.unshift(ticketData);
    localStorage.setItem('ss_supportTickets', JSON.stringify(tickets));

    showToast(`تم إرسال تذكرتك رقم ${ticketData.id} بنجاح! سنتواصل معك قريباً. 📬`, 'success');
    e.target.reset();
}

/* ==========================================================================
   BTEC GPA Calculator
   ========================================================================== */
const GRADE_POINTS = { 'P': 60, 'M': 80, 'D': 100 };

function switchCalcTab(tab) {
    document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
    document.querySelector(`.calc-tab[data-tab="${tab}"]`).classList.add('active');
    document.querySelector(`.calc-panel[data-panel="${tab}"]`).classList.add('active');
}

function renderCalcSubjects() {
    ['g11', 'g12'].forEach(prefix => {
        const container = document.getElementById(`${prefix}-subjects`);
        const data = prefix === 'g11' ? state.calc.g11 : state.calc.g12;
        container.innerHTML = data.map((s, i) => `
            <div class="calc-subject-row">
                <div class="subject-field">
                    <label>اسم المادة</label>
                    <input type="text" class="form-control" value="${s.name}" placeholder="اسم المادة" onchange="updateCalcSubject('${prefix}', ${i}, 'name', this.value)">
                </div>
                <div class="subject-field">
                    <label>عدد الساعات</label>
                    <select class="form-control" onchange="updateCalcSubject('${prefix}', ${i}, 'hours', Number(this.value))">
                        <option value="120" ${s.hours === 120 ? 'selected' : ''}>120 ساعة</option>
                        <option value="90" ${s.hours === 90 ? 'selected' : ''}>90 ساعة</option>
                        <option value="60" ${s.hours === 60 ? 'selected' : ''}>60 ساعة</option>
                    </select>
                </div>
                <div class="subject-field">
                    <label>التقدير</label>
                    <select class="form-control" onchange="updateCalcSubject('${prefix}', ${i}, 'grade', this.value)">
                        <option value="" ${!s.grade ? 'selected' : ''}>اختر التقدير</option>
                        <option value="D" ${s.grade === 'D' ? 'selected' : ''}>D - Distinction (100)</option>
                        <option value="M" ${s.grade === 'M' ? 'selected' : ''}>M - Merit (80)</option>
                        <option value="P" ${s.grade === 'P' ? 'selected' : ''}>P - Pass (60)</option>
                    </select>
                </div>
                <button class="btn btn-icon remove-subject" onclick="removeCalcSubject('${prefix}', ${i})" ${data.length <= 1 ? 'disabled' : ''}>
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    });

    // Shared subjects
    const sharedContainer = document.getElementById('shared-subjects');
    const sharedData = state.calc.shared;
    sharedContainer.innerHTML = sharedData.map((s, i) => `
        <div class="shared-row">
            <div class="shared-info">
                <span class="shared-name">${s.name}</span>
                <span class="shared-weight">${s.weightPercent}%</span>
            </div>
            <div class="shared-input">
                <input type="number" class="form-control" min="0" max="100" step="0.1" value="${s.mark || ''}" placeholder="0.0" onchange="updateCalcSubject('shared', ${i}, 'mark', Number(this.value) || 0)">
            </div>
        </div>
    `).join('');

    updateCalcResults();
}

function initCalcState() {
    if (!state.calc) {
        state.calc = {
            g11: [{ name: '', hours: 120, grade: '' }],
            g12: [{ name: '', hours: 120, grade: '' }],
            shared: [
                { name: 'اللغة الإنجليزية', weightPercent: 10, mark: 0 },
                { name: 'اللغة العربية', weightPercent: 10, mark: 0 },
                { name: 'التربية الإسلامية', weightPercent: 6, mark: 0 },
                { name: 'التاريخ', weightPercent: 4, mark: 0 }
            ]
        };
    }
}

function saveCalcState() {
    localStorage.setItem('ss_calc', JSON.stringify(state.calc));
}

function addCalcSubject(prefix) {
    const key = prefix === 'g11' ? 'g11' : 'g12';
    state.calc[key].push({ name: '', hours: 120, grade: '' });
    saveCalcState();
    renderCalcSubjects();
}

function removeCalcSubject(prefix, index) {
    const key = prefix === 'g11' ? 'g11' : 'g12';
    if (state.calc[key].length <= 1) return;
    state.calc[key].splice(index, 1);
    saveCalcState();
    renderCalcSubjects();
}

function updateCalcSubject(prefix, index, field, value) {
    if (prefix === 'shared') {
        state.calc.shared[index][field] = value;
    } else {
        const key = prefix === 'g11' ? 'g11' : 'g12';
        state.calc[key][index][field] = value;
    }
    saveCalcState();
    updateCalcResults();
}

function calculateTrack(subjects) {
    const valid = subjects.filter(s => s.name && s.name.trim() && s.grade && GRADE_POINTS[s.grade]);
    if (valid.length === 0) return null;
    const weightedSum = valid.reduce((sum, s) => sum + GRADE_POINTS[s.grade] * s.hours, 0);
    const totalCredits = valid.reduce((sum, s) => sum + s.hours, 0);
    const maxPossible = valid.reduce((sum, s) => sum + 100 * s.hours, 0);
    return {
        weightedSum,
        totalCredits,
        gpa: totalCredits > 0 ? Math.round(weightedSum / totalCredits * 100) / 100 : 0,
        percentage: maxPossible > 0 ? Math.round(weightedSum / maxPossible * 10000) / 100 : 0
    };
}

function calculateShared(subjects) {
    const valid = subjects.filter(s => s.mark > 0);
    if (valid.length === 0) return null;
    const total = valid.reduce((sum, s) => sum + s.mark * (s.weightPercent / 100), 0);
    const totalWeights = valid.reduce((sum, s) => sum + (s.weightPercent / 100), 0);
    return {
        weightedSum: total,
        totalCredits: valid.length,
        gpa: totalWeights > 0 ? Math.round(total / totalWeights * 100) / 100 : 0,
        percentage: total
    };
}

function updateCalcResults() {
    const g11Result = calculateTrack(state.calc.g11);
    const g12Result = calculateTrack(state.calc.g12);
    const sharedResult = calculateShared(state.calc.shared);

    const g11El = document.getElementById('g11-result');
    const g12El = document.getElementById('g12-result');
    const sharedEl = document.getElementById('shared-result');

    g11El.innerHTML = g11Result ? `<div class="track-score">المعدل: <strong>${g11Result.gpa}%</strong></div>` : '';
    g12El.innerHTML = g12Result ? `<div class="track-score">المعدل: <strong>${g12Result.gpa}%</strong></div>` : '';
    sharedEl.innerHTML = sharedResult ? `<div class="track-score">المعدل: <strong>${sharedResult.gpa}%</strong></div>` : '';
}

function calculateFinalGPA() {
    const g11Result = calculateTrack(state.calc.g11);
    const g12Result = calculateTrack(state.calc.g12);
    const sharedResult = calculateShared(state.calc.shared);

    const g11Contrib = g11Result ? (g11Result.percentage * 0.35) : 0;
    const g12Contrib = g12Result ? (g12Result.percentage * 0.35) : 0;
    const sharedContrib = sharedResult ? (sharedResult.percentage * 0.30) : 0;

    const finalScore = Math.round((g11Contrib + g12Contrib + sharedContrib) * 100) / 100;

    const resultCard = document.getElementById('calc-result-card');
    const finalValue = document.getElementById('calc-final-value');
    const breakdown = document.getElementById('calc-breakdown');

    if (g11Result || g12Result || sharedResult) {
        resultCard.style.display = 'block';
        finalValue.textContent = `${finalScore}%`;

        let bHTML = '';
        if (g11Result) {
            bHTML += `<div class="breakdown-item">
                <span>الأول ثانوي</span>
                <div class="breakdown-bar"><div class="breakdown-fill cyan" style="width: ${g11Result.percentage}%"></div></div>
                <span>${g11Contrib.toFixed(1)}% / 35%</span>
            </div>`;
        }
        if (g12Result) {
            bHTML += `<div class="breakdown-item">
                <span>التوجيهي</span>
                <div class="breakdown-bar"><div class="breakdown-fill cyan" style="width: ${g12Result.percentage}%"></div></div>
                <span>${g12Contrib.toFixed(1)}% / 35%</span>
            </div>`;
        }
        if (sharedResult) {
            bHTML += `<div class="breakdown-item">
                <span>المواد المشتركة</span>
                <div class="breakdown-bar"><div class="breakdown-fill gold" style="width: ${sharedResult.percentage}%"></div></div>
                <span>${sharedContrib.toFixed(1)}% / 30%</span>
            </div>`;
        }
        breakdown.innerHTML = bHTML;
    } else {
        resultCard.style.display = 'none';
        showToast('الرجاء إدخال مواد وتقديرات لحساب المعدل', 'error');
    }
}

// Override the go function to init calc state when calculator view is opened
const originalGo = go;
go = function(viewId, navElement = null, isBack = false) {
    if (viewId === 'calculator') {
        initCalcState();
        renderCalcSubjects();
    }
    originalGo(viewId, navElement, isBack);
};
