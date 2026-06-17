export type Lang = 'ar' | 'en';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const content = {
  ar: {
    dir: 'rtl' as const,
    lang: 'ar',

    meta: {
      title: 'منصات | تصميم مواقع مخصصة للمنشآت والمشاريع الصغيرة',
      description:
        'منصات خدمة رقمية لتصميم مواقع تعريفية وتسويقية مخصصة للمنشآت والأفراد والمطاعم والأكاديميات والمشاريع الصغيرة، مع تجهيز الدومين والاستضافة والإيميلات.',
      ogTitle: 'منصات | تصميم مواقع مخصصة',
      ogDescription:
        'نصمم مواقع تعريفية وتسويقية مخصصة للمنشآت والأفراد والمطاعم والأكاديميات ومكاتب المحاماة والمشاريع الصغيرة.',
    },

    header: {
      nav: [
        { label: 'الرئيسية',       href: '#top' },
        { label: 'ماذا نصمم؟',    href: '#what-we-build' },
        { label: 'رحلة العميل',   href: '#client-journey' },
        { label: 'مختبر الظهور',  href: '#appearance-lab' },
        { label: 'نماذج التصميم', href: `${base}design-patterns` },
        { label: 'كيف نبدأ؟',    href: '#how-it-starts' },
        { label: 'الأسئلة الشائعة', href: '#faq' },
        { label: 'تواصل معنا',    href: '#contact' },
      ],
      cta: 'ابدأ مشروعك',
      langSwitch: 'EN',
      langSwitchHref: `${base}en/`,
    },

    hero: {
      headline: 'موقعك ليس قالبًا… بل منصة مصممة لهدفك',
      subheadline:
        'نصمم مواقع تعريفية وتسويقية للمنشآت والأفراد والمشاريع الصغيرة، من الفكرة إلى النشر: واجهة واضحة، تجربة متجاوبة، محتوى منظم، وتجهيز للدومين والاستضافة والإيميلات.',
      cta1: 'ابدأ مشروعك',
      cta2: 'استكشف الإمكانيات',
    },

    problem: {
      title: 'أغلب المواقع لا تفشل بسبب التصميم فقط… بل بسبب غياب الفكرة',
      points: [
        'موقع جميل لكن لا يشرح الخدمة',
        'تصميم لا يناسب الجوال',
        'محتوى غير مرتب',
        'تواصل غير واضح',
        'شكل لا يعكس هوية المشروع',
      ],
      approach: 'في منصات، نبدأ من الهدف… ثم نبني الشكل.',
    },

    whatWeBuild: {
      title: 'ماذا يمكن أن نصمم لك؟',
      cta: 'يناسب مشروعي',
      cards: [
        {
          title: 'موقع تعريفي لمنشأة',
          description: 'يشرح نشاطك، يعرض خدماتك، ويبني الثقة مع عملائك الجدد',
          bestFor: 'الشركات، العيادات، المكاتب، مقدمو الخدمات',
          sections: 'الرئيسية، من نحن، خدماتنا، تواصل',
          icon: '🏢',
        },
        {
          title: 'موقع مطعم أو كافيه',
          description: 'يعرض قائمتك، يبرز أجواءك، ويسهّل التواصل أو الحجز',
          bestFor: 'المطاعم، الكافيهات، المحلات الغذائية',
          sections: 'الرئيسية، القائمة، من نحن، تواصل',
          icon: '🍽️',
        },
        {
          title: 'موقع أكاديمية أو مركز تدريبي',
          description: 'يعرض برامجك ويوجّه المتدربين نحو الاستفسار والتسجيل',
          bestFor: 'الأكاديميات، المراكز التدريبية، المدارس الخاصة',
          sections: 'الرئيسية، البرامج، المدربون، التسجيل',
          icon: '🎓',
        },
        {
          title: 'موقع مكتب محاماة أو استشارات',
          description: 'يعكس احترافيتك ويبني ثقة العملاء قبل أول اتصال',
          bestFor: 'المحامون، الاستشاريون، مكاتب الخبراء',
          sections: 'الرئيسية، التخصصات، الفريق، تواصل',
          icon: '⚖️',
        },
        {
          title: 'موقع شخصي أو Portfolio',
          description: 'يعرض هويتك المهنية وأعمالك بأسلوب يميزك',
          bestFor: 'المصممون، المصورون، المستقلون، المهنيون',
          sections: 'الرئيسية، أعمالي، عني، تواصل',
          icon: '🧑‍💻',
        },
        {
          title: 'صفحة هبوط لحملة أو خدمة',
          description: 'صفحة واحدة مركزة تحول الزائر إلى عميل أو مشترك',
          bestFor: 'الحملات الإعلانية، إطلاق المنتجات، العروض الخاصة',
          sections: 'صفحة واحدة متكاملة',
          icon: '🎯',
        },
        {
          title: 'موقع خدمات لشركة صغيرة',
          description: 'يعرّف بمشروعك بوضوح ويجعل التواصل سهلًا وسريعًا',
          bestFor: 'الشركات الناشئة، المشاريع الصغيرة، رواد الأعمال',
          sections: 'الرئيسية، الخدمات، من نحن، تواصل',
          icon: '🚀',
        },
        {
          title: 'موقع متعدد الصفحات',
          description: 'موقع متكامل لمشروع يحتاج تقديم عدة خدمات أو أقسام بعمق',
          bestFor: 'المشاريع المتنوعة، الشركات ذات التخصصات المتعددة',
          sections: 'يُحدَّد حسب الاحتياج',
          icon: '📄',
        },
      ],
    },

    clientJourney: {
      title: 'رحلتك معنا من الفكرة إلى الإطلاق',
      steps: [
        { num: '01', label: 'نفهم الفكرة',               desc: 'نسمع منك عن مشروعك وجمهورك وأهدافك' },
        { num: '02', label: 'نحدد هدف الموقع',           desc: 'نحدد معك ما يجب أن يفعله الموقع بالضبط' },
        { num: '03', label: 'نجمع المحتوى والهوية',      desc: 'نطلب منك الشعار، الصور، النصوص، والبيانات' },
        { num: '04', label: 'نبني خريطة الصفحات',        desc: 'نرسم بنية الموقع وترتيب الأقسام معك' },
        { num: '05', label: 'نقترح اتجاه الظهور',        desc: 'نعرض عليك مزاج بصري واتجاه تصميمي مناسب' },
        { num: '06', label: 'نصمم ونطوّر',              desc: 'نبني الموقع كاملًا: تصميم + كود + محتوى' },
        { num: '07', label: 'نراجع ونحسّن',             desc: 'تراجع الموقع معنا ونعدّل حتى الرضا الكامل' },
        { num: '08', label: 'ننشر الموقع',               desc: 'نربط الدومين ونطلق الموقع على الإنترنت' },
        { num: '09', label: 'نسلّم الموقع والإيميلات',  desc: 'تستلم كل شيء مع تعليمات واضحة للاستخدام' },
      ],
    },

    appearanceLab: {
      sectionName: 'مختبر الظهور',
      title: 'كيف تريد أن يشعر الزائر عندما يدخل موقعك؟',
      note: 'هذه ليست قوالب جاهزة، بل اتجاهات تساعدنا على فهم طريقة الظهور المناسبة لمشروعك.',
      previewDefault: 'اختر شعورًا لترى اقتراح الاتجاه البصري',
      choices: [
        {
          id: 'trust',
          label: 'يثق بي بسرعة',
          mood: 'حضور هادئ',
          moodEn: 'Calm Presence',
          layout: 'تصميم منظم، مسافات واسعة، ألوان هادئة',
          interaction: 'انتقالات سلسة، حركة خفية',
          cta: 'تواصل معنا — احجز استشارتك',
        },
        {
          id: 'clarity',
          label: 'يفهم خدماتي بوضوح',
          mood: 'حضور سريع ومباشر',
          moodEn: 'Fast Direct Presence',
          layout: 'بطاقات واضحة، أيقونات، قوائم مرئية',
          interaction: 'تفاعل فوري، لا تعقيد',
          cta: 'اعرف أكثر — استكشف خدماتنا',
        },
        {
          id: 'premium',
          label: 'يشعر أن المشروع فاخر',
          mood: 'حضور فاخر',
          moodEn: 'Premium Presence',
          layout: 'خطوط رقيقة، صور عالية الجودة، مسافات فضفاضة',
          interaction: 'حركة ناعمة، ظهور تدريجي للعناصر',
          cta: 'تواصل بثقة — نستحق وقتك',
        },
        {
          id: 'engage',
          label: 'يتحمس للتسجيل أو التواصل',
          mood: 'حضور جريء',
          moodEn: 'Bold Presence',
          layout: 'ألوان قوية، عناوين كبيرة، CTA في كل قسم',
          interaction: 'ردود فعل فورية، تأثيرات hover واضحة',
          cta: 'سجّل الآن — لا تؤجل فرصتك',
        },
        {
          id: 'visual',
          label: 'يرى أعمالي وصوري',
          mood: 'حضور بصري',
          moodEn: 'Visual-First Presence',
          layout: 'شبكة صور، عرض سينمائي، الصورة تتكلم',
          interaction: 'تكبير خفيف عند التمرير، تحولات بصرية',
          cta: 'شاهد أعمالي — استوحِ الفكرة',
        },
        {
          id: 'whatsapp',
          label: 'يصل للواتساب بأسرع طريقة',
          mood: 'حضور سريع ومباشر',
          moodEn: 'Fast Direct Presence',
          layout: 'بسيط ومباشر، زر واتساب ثابت، معلومات بارزة',
          interaction: 'لا انتظار، كل شيء في متناول الإصبع',
          cta: 'تواصل عبر واتساب الآن',
        },
      ],
    },

    ideaToInterface: {
      label: 'من فكرة إلى واجهة',
      title: 'نحوّل المدخلات إلى موقع واضح',
      inputsLabel: 'ما تُدخله',
      outputsLabel: 'ما يخرج',
      inputs: [
        { num: '01', label: 'الهدف',            desc: 'ما الذي تريد أن يفعله موقعك بالضبط؟' },
        { num: '02', label: 'المحتوى',           desc: 'نصوصك، خدماتك، صورك، قصتك' },
        { num: '03', label: 'الهوية',            desc: 'شعارك، ألوانك، أسلوبك البصري' },
        { num: '04', label: 'طريقة التواصل',     desc: 'واتساب، نموذج، إيميل، موقعك الحالي' },
      ],
      processLabel: 'منصات',
      outputs: [
        'صفحات مرتبة وواضحة',
        'CTA يحرّك الزائر نحو الاتصال',
        'تجربة جوال سلسة',
        'نشر على دومينك',
        'إيميلات رسمية عند الحاجة',
      ],
    },

    whatWeNeed: {
      title: 'حتى نصمم موقعًا يشبه مشروعك، نحتاج أن نفهمه',
      items: [
        'اسم المشروع',
        'مجال النشاط',
        'الشعار والهوية إن وجدت',
        'وصف الخدمات أو المنتجات',
        'الصور أو نوع الصور المطلوبة',
        'بيانات التواصل',
        'روابط السوشيال ميديا',
        'الدومين والاستضافة إن وجدت',
        'اللغة المطلوبة',
        'أمثلة مواقع تعجبك',
      ],
      cta: 'جهّز معلوماتك، ونحن نحوّلها إلى موقع واضح.',
    },

    pricing: {
      title: 'كل موقع له حجم مختلف… لذلك يكون العرض حسب الاحتياج',
      text: 'يعتمد عرض السعر على نوع الموقع، عدد الصفحات، توفر المحتوى، عدد اللغات، مستوى التفاعل، وتجهيز الدومين والاستضافة، وعدد الإيميلات المطلوبة.',
      factors: [
        'نوع الموقع',
        'عدد الصفحات',
        'المحتوى والصور',
        'اللغة',
        'مستوى التفاعل',
        'الدومين والاستضافة',
        'الإيميلات الرسمية',
        'الصيانة بعد التسليم',
      ],
      note: 'نراجع التصميم معك على مراحل واضحة حتى نصل إلى نتيجة مناسبة ضمن نطاق المشروع.',
    },

    faq: {
      title: 'الأسئلة الشائعة',
      items: [
        {
          q: 'هل تصممون من الصفر أم قوالب؟',
          a: 'نبني كل موقع من الصفر بحسب متطلبات مشروعك وهويتك البصرية وجمهورك. لا نستخدم قوالب جاهزة.',
        },
        {
          q: 'هل أحتاج دومين واستضافة؟',
          a: 'نعم، كل موقع يحتاج دومين واستضافة. يمكننا مساعدتك في اختيارها وتجهيزها ضمن المشروع.',
        },
        {
          q: 'هل يمكن تجهيز الإيميلات الرسمية؟',
          a: 'نعم، نجهز الإيميلات الرسمية المرتبطة بدومين مشروعك عند الحاجة، مثل info@yourproject.com.',
        },
        {
          q: 'هل تكتبون محتوى الموقع؟',
          a: 'يفضل أن يأتي المحتوى الأساسي منك لأنك الأعرف بمشروعك. يمكننا مساعدتك في ترتيبه وصياغته.',
        },
        {
          q: 'هل يمكن أن يكون الموقع عربي وإنجليزي؟',
          a: 'نعم، نبني مواقع ثنائية اللغة مع RTL صحيح للعربية وLTR للإنجليزية.',
        },
        {
          q: 'هل الموقع سريع على الجوال؟',
          a: 'نبني بمبدأ mobile-first مع تحسين الصور والأكواد، والهدف الحصول على أداء عالٍ في Lighthouse.',
        },
        {
          q: 'هل الأسعار ثابتة؟',
          a: 'يتحدد السعر حسب حجم المشروع، الصفحات، اللغات، والمتطلبات. نرسل لك عرضًا واضحًا بعد فهم احتياجك.',
        },
        {
          q: 'هل يمكن إضافة واتساب ونموذج تواصل؟',
          a: 'نعم، نضيف زر واتساب ونموذج تواصل بسيط وآمن حسب الحاجة.',
        },
        {
          q: 'هل تعملون أنظمة كبيرة أو تطبيقات؟',
          a: 'منصات تتخصص في المواقع التعريفية والتسويقية. أنظمة الإدارة الكبيرة وتطبيقات الجوال خارج نطاق خدمتنا الحالية.',
        },
        {
          q: 'ماذا يحدث بعد التسليم؟',
          a: 'نسلمك الموقع مع تعليمات الاستخدام وملاحظات التحديث. يمكن الاتفاق على صيانة دورية بشكل منفصل.',
        },
      ],
    },

    finalCta: {
      title: 'جاهز نحوّل فكرتك إلى موقع واضح؟',
      text: 'أرسل لنا نوع مشروعك، وسنساعدك في تحديد شكل الموقع المناسب، الصفحات المطلوبة، وطريقة الإطلاق.',
      btn1: 'ابدأ الآن',
      btn2: 'تواصل عبر واتساب',
    },

    footer: {
      description:
        'منصات تصمم مواقع تعريفية وتسويقية مخصصة، تساعد المشاريع على الظهور بوضوح والوصول إلى عملائها بطريقة أسهل.',
      copyright: `© ${new Date().getFullYear()} منصات. جميع الحقوق محفوظة.`,
      langSwitch: 'English',
      langSwitchHref: `${base}en/`,
    },
  },

  en: {
    dir: 'ltr' as const,
    lang: 'en',

    meta: {
      title: 'Manasat | Custom Websites for Small Businesses and Projects',
      description:
        'Manasat designs custom business and marketing websites for small businesses, individuals, restaurants, academies, offices, and growing projects, with support for domain, hosting, and business email setup.',
      ogTitle: 'Manasat | Custom Website Design',
      ogDescription:
        'We design custom marketing and business websites for small businesses, individuals, restaurants, academies, law offices, and growing projects.',
    },

    header: {
      nav: [
        { label: 'Home',           href: '#top' },
        { label: 'What We Build',  href: '#what-we-build' },
        { label: 'Client Journey', href: '#client-journey' },
        { label: 'Appearance Lab', href: '#appearance-lab' },
        { label: 'Design Patterns', href: `${base}design-patterns` },
        { label: 'How It Starts',  href: '#how-it-starts' },
        { label: 'FAQ',            href: '#faq' },
        { label: 'Contact',        href: '#contact' },
      ],
      cta: 'Start Your Website',
      langSwitch: 'عربي',
      langSwitchHref: `${base}ar/`,
    },

    hero: {
      headline: 'Your website is not a template — it is a platform built around your goal.',
      subheadline:
        'We design custom marketing and business websites for small businesses, individuals, restaurants, academies, offices, and growing projects — from idea to launch, with a clear interface, responsive experience, organized content, and support for domain, hosting, and business email setup.',
      cta1: 'Start Your Website',
      cta2: 'Explore Possibilities',
    },

    problem: {
      title: 'Most websites do not fail because of design alone — they fail because the idea is unclear.',
      points: [
        'A nice-looking website that does not explain the service',
        'A design that does not work well on mobile',
        'Unorganized content',
        'Unclear contact path',
        'A visual style that does not reflect the project identity',
      ],
      approach: 'At Manasat, we start with the goal — then shape the website around it.',
    },

    whatWeBuild: {
      title: 'What can we build for you?',
      cta: 'Fits my project',
      cards: [
        {
          title: 'Business website',
          description: 'Explains your business, showcases your services, and builds trust with new clients',
          bestFor: 'Companies, clinics, offices, and service providers',
          sections: 'Home, About, Services, Contact',
          icon: '🏢',
        },
        {
          title: 'Restaurant or café website',
          description: 'Showcases your menu, highlights your atmosphere, and makes contact or reservations easy',
          bestFor: 'Restaurants, cafés, and food businesses',
          sections: 'Home, Menu, About, Contact',
          icon: '🍽️',
        },
        {
          title: 'Academy or training center website',
          description: 'Presents your programs and guides visitors toward inquiry and registration',
          bestFor: 'Academies, training centers, and private schools',
          sections: 'Home, Programs, Trainers, Registration',
          icon: '🎓',
        },
        {
          title: 'Law office or consulting website',
          description: 'Reflects your professionalism and builds client trust before the first call',
          bestFor: 'Lawyers, consultants, and expert offices',
          sections: 'Home, Specializations, Team, Contact',
          icon: '⚖️',
        },
        {
          title: 'Personal or portfolio website',
          description: 'Showcases your professional identity and work in a style that sets you apart',
          bestFor: 'Designers, photographers, freelancers, and professionals',
          sections: 'Home, Portfolio, About, Contact',
          icon: '🧑‍💻',
        },
        {
          title: 'Landing page for a campaign or service',
          description: 'A focused single page that converts visitors into clients or subscribers',
          bestFor: 'Ad campaigns, product launches, and special offers',
          sections: 'Single integrated page',
          icon: '🎯',
        },
        {
          title: 'Small service business website',
          description: 'Clearly introduces your project and makes it easy and fast to get in touch',
          bestFor: 'Startups, small projects, and entrepreneurs',
          sections: 'Home, Services, About, Contact',
          icon: '🚀',
        },
        {
          title: 'Multi-page website',
          description: 'A complete website for projects that need to present multiple services or sections in depth',
          bestFor: 'Diverse projects and multi-specialty businesses',
          sections: 'Built per requirement',
          icon: '📄',
        },
      ],
    },

    clientJourney: {
      title: 'Your journey from idea to launch',
      steps: [
        { num: '01', label: 'Understand the idea',          desc: 'We listen to you about your project, audience, and goals' },
        { num: '02', label: 'Define the website goal',      desc: 'We define exactly what the website needs to accomplish' },
        { num: '03', label: 'Collect content and assets',   desc: 'We gather your logo, images, text, and details' },
        { num: '04', label: 'Build the page structure',     desc: 'We map out the website layout and section order with you' },
        { num: '05', label: 'Suggest the visual direction', desc: 'We present a visual mood and design direction for your review' },
        { num: '06', label: 'Design and develop',           desc: 'We build the complete website: design, code, and content' },
        { num: '07', label: 'Review and refine',            desc: 'You review with us and we adjust until you are fully satisfied' },
        { num: '08', label: 'Launch the website',           desc: 'We connect the domain and publish the website live' },
        { num: '09', label: 'Handover website and emails',  desc: 'You receive everything with clear usage instructions' },
      ],
    },

    appearanceLab: {
      sectionName: 'Appearance Lab',
      title: 'What should visitors feel when they enter your website?',
      note: 'These are not ready-made templates. They are directions that help us understand how your project should appear.',
      previewDefault: 'Select a feeling to see the suggested visual direction',
      choices: [
        {
          id: 'trust',
          label: 'Trust me quickly',
          mood: 'Calm Presence',
          moodEn: 'Calm Presence',
          layout: 'Organized design, generous spacing, calm tones',
          interaction: 'Smooth transitions, subtle motion',
          cta: 'Contact us — book your consultation',
        },
        {
          id: 'clarity',
          label: 'Understand my services clearly',
          mood: 'Fast Direct Presence',
          moodEn: 'Fast Direct Presence',
          layout: 'Clear cards, icons, visual lists',
          interaction: 'Instant response, no complexity',
          cta: 'Learn more — explore our services',
        },
        {
          id: 'premium',
          label: 'Feel the project is premium',
          mood: 'Premium Presence',
          moodEn: 'Premium Presence',
          layout: 'Thin lines, high-quality imagery, generous whitespace',
          interaction: 'Soft motion, gradual reveal of elements',
          cta: 'Connect with confidence — we are worth your time',
        },
        {
          id: 'engage',
          label: 'Feel encouraged to register or contact',
          mood: 'Bold Presence',
          moodEn: 'Bold Presence',
          layout: 'Strong colors, large headings, CTA in every section',
          interaction: 'Instant feedback, clear hover effects',
          cta: 'Register now — do not miss your opportunity',
        },
        {
          id: 'visual',
          label: 'See my work and visuals',
          mood: 'Visual-First Presence',
          moodEn: 'Visual-First Presence',
          layout: 'Photo grid, cinematic display, images do the talking',
          interaction: 'Subtle zoom on scroll, visual transitions',
          cta: 'View my work — get inspired',
        },
        {
          id: 'whatsapp',
          label: 'Reach WhatsApp as fast as possible',
          mood: 'Fast Direct Presence',
          moodEn: 'Fast Direct Presence',
          layout: 'Simple and direct, fixed WhatsApp button, prominent info',
          interaction: 'No waiting, everything within a tap',
          cta: 'Contact via WhatsApp now',
        },
      ],
    },

    ideaToInterface: {
      label: 'From idea to interface',
      title: 'We turn your inputs into a clear website',
      inputsLabel: 'What you bring',
      outputsLabel: 'What comes out',
      inputs: [
        { num: '01', label: 'Goal',            desc: 'What should your website accomplish?' },
        { num: '02', label: 'Content',         desc: 'Your text, services, images, and story' },
        { num: '03', label: 'Identity',        desc: 'Your logo, colors, and visual style' },
        { num: '04', label: 'Contact path',    desc: 'WhatsApp, form, email, or existing links' },
      ],
      processLabel: 'Manasat',
      outputs: [
        'Organized, clear pages',
        'A CTA that drives visitors to act',
        'Smooth mobile experience',
        'Published on your domain',
        'Professional business emails when needed',
      ],
    },

    whatWeNeed: {
      title: 'To design a website that fits your project, we need to understand it first.',
      items: [
        'Project name',
        'Business field',
        'Logo and visual identity if available',
        'Services or products description',
        'Images or preferred image direction',
        'Contact details',
        'Social media links',
        'Domain and hosting if available',
        'Required languages',
        'Example websites you like',
      ],
      cta: 'Prepare your details — and we will turn them into a clear website.',
    },

    pricing: {
      title: 'Every website has a different scope — so the offer depends on the need.',
      text: 'The proposal depends on the website type, number of pages, available content, number of languages, interaction level, domain and hosting setup, and the number of required business emails.',
      factors: [
        'Website type',
        'Number of pages',
        'Content and images',
        'Language requirements',
        'Interaction level',
        'Domain and hosting',
        'Business emails',
        'Post-launch maintenance',
      ],
      note: 'We review the design with you through clear stages until we reach a suitable result within the project scope.',
    },

    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do you design from scratch or use templates?',
          a: 'We build every website from scratch based on your project needs, visual identity, and audience. We do not use ready-made templates.',
        },
        {
          q: 'Do I need a domain and hosting?',
          a: 'Yes, every website needs a domain and hosting. We can help you select and set them up as part of the project.',
        },
        {
          q: 'Can you set up business emails?',
          a: 'Yes, we set up professional email addresses connected to your domain when needed, such as info@yourproject.com.',
        },
        {
          q: 'Do you write website content?',
          a: 'We prefer the core content comes from you since you know your project best. We can help you organize and refine it.',
        },
        {
          q: 'Can the website be Arabic and English?',
          a: 'Yes, we build bilingual websites with correct RTL for Arabic and LTR for English.',
        },
        {
          q: 'Will the website be fast on mobile?',
          a: 'We build mobile-first with optimized images and code, targeting strong Lighthouse performance scores.',
        },
        {
          q: 'Are prices fixed?',
          a: 'Pricing depends on project scope, number of pages, languages, and requirements. We send you a clear proposal after understanding your needs.',
        },
        {
          q: 'Can WhatsApp and contact forms be added?',
          a: 'Yes, we add a WhatsApp button and a simple, secure contact form as needed.',
        },
        {
          q: 'Do you build large systems or mobile apps?',
          a: 'Manasat specializes in business and marketing websites. Large management systems and mobile apps are outside our current service scope.',
        },
        {
          q: 'What happens after handover?',
          a: 'We hand over the website with usage instructions and update notes. Ongoing maintenance can be arranged separately.',
        },
      ],
    },

    finalCta: {
      title: 'Ready to turn your idea into a clear website?',
      text: 'Send us your project type, and we will help you define the right website structure, pages, visual direction, and launch path.',
      btn1: 'Start Now',
      btn2: 'Contact on WhatsApp',
    },

    footer: {
      description:
        'Manasat designs custom business and marketing websites that help projects appear clearly and connect with clients more easily.',
      copyright: `© ${new Date().getFullYear()} Manasat. All rights reserved.`,
      langSwitch: 'عربي',
      langSwitchHref: `${base}ar/`,
    },
  },
} as const;

export type Content = typeof content;
export type LangContent = Content['ar'] | Content['en'];
