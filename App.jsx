import React, { useState, useEffect, createContext, useContext } from 'react';
import { Sun, Moon, Phone, Wrench, BatteryCharging, HardDrive, Droplet, MapPin, Mail, Clock, Globe, Menu, X, ChevronRight, Package, Users, DollarSign, CheckCircle, Handshake, ShoppingCart, Hammer, Settings } from 'lucide-react';

// Context for managing theme (light/dark mode)
const ThemeContext = createContext();

// Context for managing language (German/Arabic)
const LanguageContext = createContext();

// Translations object
const translations = {
  de: {
    // General
    home: "Startseite",
    services: "Dienstleistungen",
    accessories: "Zubehör",
    repairProcess: "Reparaturprozess",
    contact: "Kontakt",
    about: "Über Uns",
    toggleTheme: "Design wechseln",
    toggleLanguage: "Sprache wechseln",
    copyright: "© 2025 HandyPro. Alle Rechte vorbehalten.",
    learnMore: "Mehr erfahren",
    backToServices: "Zurück zu den Dienstleistungen",
    backToAccessories: "Zurück zum Zubehör",
    backToHome: "Zurück zur Startseite",
    languageGerman: "Deutsch", 
    languageArabic: "العربية", 

    // Hero Section
    heroTitle: "HandyPro – Ihre Experten für Handyreparaturen!",
    heroSubtitle: "Schnell, zuverlässig und professionell!",
    callToAction: "Kontaktieren Sie uns jetzt!",
    statsTitle: "Unsere Erfolge",
    statsCustomers: "Zufriedene Kunden",
    statsRepairs: "Reparaturen durchgeführt",
    statsQuality: "Höchste Qualität",

    // Services Section (Overview)
    servicesTitle: "Unsere Hauptdienstleistungen",
    displayChange: "Displaywechsel",
    batteryChange: "Akkuwechsel",
    dataRecovery: "Datenrettung",
    waterDamage: "Wasserschäden",
    fastSolutions: "Schnelle Lösungen für alle Handyprobleme!",

    // Accessories Section (Overview)
    accessoriesTitle: "Unser Zubehör",
    accessoriesPageText: "Entdecken Sie unser vielfältiges Sortiment an hochwertigem Zubehör für Ihr Smartphone und Tablet. Von Schutzhüllen über Ladegeräte bis hin zu Kopfhörern – wir haben alles, was Sie benötigen, um Ihr Gerät optimal zu nutzen und zu schützen.",
    accessoriesBenefit1: "Hochwertige Schutzhüllen und Displayschutz",
    accessoriesBenefit2: "Schnellladegeräte und Powerbanks",
    accessoriesBenefit3: "Kopfhörer und Audioadapter",
    accessoriesBenefit4: "KFZ-Halterungen und weiteres praktisches Zubehör",
    accessoriesBenefit5: "Kompatibel mit allen gängigen Marken",
    accessoriesBenefit6: "Fachkundige Beratung vor Ort",

    // Repair Process Section
    repairProcessTitle: "So funktioniert unser Reparaturprozess",
    processStep1Title: "1. Problem melden & Beratung",
    processStep1Text: "Sie kommen mit Ihrem defekten Gerät zu uns in den Laden. Unsere erfahrenen Techniker analysieren das Problem und besprechen mit Ihnen die genaue Fehlerursache und die benötigte Reparatur.",
    processStep2Title: "2. Kostenvoranschlag & Zustimmung",
    processStep2Text: "Nach der Diagnose erhalten Sie einen transparenten Kostenvoranschlag. Wir besprechen alle Details und warten auf Ihre Zustimmung, bevor wir mit der Reparatur fortfahren.",
    processStep3Title: "3. Ersatzteilbestellung",
    processStep3Text: "Sollte ein Ersatzteil benötigt werden, bestellen wir dieses umgehend. Wir arbeiten mit zuverlässigen Lieferanten zusammen, um eine schnelle Verfügbarkeit von hochwertigen Original- oder OEM-Teilen zu gewährleisten.",
    processStep4Title: "4. Professionelle Reparatur",
    processStep4Text: "Sobald das Ersatzteil bei uns eingetroffen ist, beginnen wir mit der fachgerechten Reparatur Ihres Geräts. Unsere Techniker arbeiten präzise und sorgfältig, um die bestmögliche Qualität zu gewährleisten.",
    processStep5Title: "5. Qualitätskontrolle & Abholung",
    processStep5Text: "Nach der Reparatur durchläuft Ihr Gerät eine umfassende Qualitätskontrolle. Sobald alles einwandfrei funktioniert, informieren wir Sie, dass Ihr Gerät zur Abholung bereit ist.",

    // About Section
    qualityStatement: "Qualität und Kundenzufriedenheit stehen bei uns an erster Stelle!",
    contactUs: "Besuchen Sie uns oder schreiben Sie uns direkt – wir helfen Ihnen gerne weiter!",

    // Contact Section
    contactTitle: "Kontakt & Öffnungszeiten",
    email: "E-Mail:",
    phone: "Telefon:",
    phoneNumber: "+49 176 12345678",
    address: "Adresse:",
    openingHours: "Öffnungszeiten:",
    monday: "Montag",
    tuesday: "Dienstag",
    wednesday: "Mittwoch",
    thursday: "Donnerstag",
    friday: "Freitag",
    saturday: "Samstag",
    sunday: "Sonntag",
    closed: "Geschlossen",

    // Specific Service Pages
    displayChangePageTitle: "Displaywechsel – Schnell & Zuverlässig",
    displayChangePageText: "Ein gesprungenes Display ist ärgerlich, aber kein Problem für uns! Wir ersetzen Ihr Handy- oder Tablet-Display schnell und professionell mit hochwertigen Ersatzteilen. Egal ob iPhone, Samsung, Huawei oder andere Marken – Ihr Gerät sieht danach wieder aus wie neu.",
    displayChangePageBenefits: "Vorteile:",
    displayChangeBenefit1: "Hochwertige Original- oder OEM-Ersatzteile",
    displayChangeBenefit2: "Schnelle Reparatur, oft innerhalb weniger Stunden",
    displayChangeBenefit3: "Garantie auf die Reparatur",
    displayChangeBenefit4: "Erfahrene Techniker",

    batteryChangePageTitle: "Akkuwechsel – Neue Energie für Ihr Gerät",
    batteryChangePageText: "Lässt der Akku Ihres Handys schnell nach oder schaltet sich das Gerät unerwartet aus? Ein Akkuwechsel kann die Lebensdauer Ihres Geräts erheblich verlängern. Wir verwenden nur zertifizierte Akkus, die eine optimale Leistung und Sicherheit gewährleisten.",
    batteryChangePageBenefits: "Vorteile:",
    batteryChangeBenefit1: "Verlängerte Akkulaufzeit",
    batteryChangeBenefit2: "Sichere und zertifizierte Akkus",
    batteryChangeBenefit3: "Fachgerechter Einbau",
    batteryChangeBenefit4: "Umweltfreundliche Entsorgung des Altakkus",

    dataRecoveryPageTitle: "Datenrettung – Ihre wichtigen Daten sind sicher",
    dataRecoveryPageText: "Versehentlich gelöschte Fotos, Videos oder wichtige Dokumente? Bei HandyPro bieten wir professionelle Datenrettungsdienste für verschiedene Speichermedien an. Wir setzen modernste Techniken ein, um Ihre wertvollen Daten wiederherzustellen.",
    dataRecoveryPageBenefits: "Vorteile:",
    dataRecoveryBenefit1: "Wiederherstellung von Fotos, Videos, Kontakten",
    dataRecoveryBenefit2: "Hohe Erfolgsquote",
    dataRecoveryBenefit3: "Diskretion und Datenschutz",
    dataRecoveryBenefit4: "Kompatibel mit verschiedenen Geräten und Speichermedien",

    waterDamagePageTitle: "Wasserschäden – Rettung in letzter Minute",
    waterDamagePageText: "Ein Wasserschaden kann fatal sein, aber nicht immer das Ende für Ihr Gerät! Bringen Sie Ihr Handy so schnell wie möglich zu uns. Wir führen eine gründliche Diagnose und Reinigung durch, um Korrosion zu minimieren und Ihr Gerät zu retten.",
    waterDamagePageBenefits: "Vorteile:",
    waterDamageBenefit1: "Schnelle Diagnose und Behandlung",
    waterDamageBenefit2: "Spezialausrüstung zur Reinigung",
    waterDamageBenefit3: "Erhöhte Chance auf Rettung des Geräts",
    waterDamageBenefit4: "Transparente Kostenübersicht",
    
    // Modal
    modalTitle: "Hallo",
    modalSubtitle: "Kontaktieren Sie uns über einen dieser Kanäle:",
    whatsapp: "WhatsApp",
    emailOption: "E-Mail",
    instagram: "Instagram",
    facebook: "Facebook",
    
    // Cookie Banner (new)
    cookiePreferenceTitle: "Datenschutz-Präferenzen",
    cookiePreferenceDescription: "Hier finden Sie eine Übersicht über alle verwendeten Cookies. Sie können Ihre Einwilligung für ganze Kategorien geben oder sich weitere Informationen anzeigen lassen und bestimmte Cookies auswählen.",
    cookieEssentialTitle: "Essenziell",
    cookieEssentialDescription: "Essenzielle Cookies ermöglichen grundlegende Funktionen und sind für das ordnungsgemäße Funktionieren der Website erforderlich.",
    cookieStatisticsTitle: "Statistik",
    cookieStatisticsDescription: "Statistik-Cookies sammeln Nutzungsdaten, die uns Aufschluss darüber geben, wie unsere Besucher mit unserer Website umgehen.",
    cookieAcceptAll: "Alle akzeptieren",
    cookieAcceptEssentialOnly: "Nur essentielle Cookies akzeptieren",
    cookieSave: "Speichern",
    cookieShowDetails: "Informationen anzeigen",
    
  },
  ar: {
    // General
    home: "الرئيسية",
    services: "خدماتنا",
    accessories: "إكسسوارات",
    repairProcess: "عملية الإصلاح",
    contact: "اتصل بنا",
    about: "عنا",
    toggleTheme: "تبديل المظهر",
    toggleLanguage: "تبديل اللغة",
    copyright: "© 2025 HandyPro. جميع الحقوق محفوظة.",
    learnMore: "اعرف المزيد",
    backToServices: "العودة إلى الخدمات",
    backToAccessories: "العودة إلى الإكسسوارات",
    backToHome: "العودة إلى الرئيسية",
    languageGerman: "الألمانية", 
    languageArabic: "العربية", 

    // Hero Section
    heroTitle: "HandyPro – خبراء إصلاح الهواتف!",
    heroSubtitle: "سريع، موثوق واحترافي!",
    callToAction: "اتصل بنا الآن!",
    statsTitle: "إنجازاتنا",
    statsCustomers: "عملاء راضون",
    statsRepairs: "إصلاحات تم إجراؤها",
    statsQuality: "أعلى جودة",

    // Services Section (Overview)
    servicesTitle: "خدماتنا الرئيسية",
    displayChange: "تغيير الشاشة",
    batteryChange: "تغيير البطارية",
    dataRecovery: "استعادة البيانات",
    waterDamage: "أضرار المياه",
    fastSolutions: "حلول سريعة لجميع مشاكل الهواتف!",

    // Accessories Section (Overview)
    accessoriesTitle: "إكسسواراتنا",
    accessoriesPageText: "اكتشف مجموعتنا المتنوعة من الإكسسوارات عالية الجودة لهاتفك الذكي والكمبيوتر اللوحي. من أغطية الحماية إلى أجهزة الشحن وسماعات الرأس – لدينا كل ما تحتاجه لاستخدام جهازك وحمايته على النحو الأمثل.",
    accessoriesBenefit1: "أغطية حماية عالية الجودة وحماية الشاشة",
    accessoriesBenefit2: "شواحن سريعة وبنوك طاقة",
    accessoriesBenefit3: "سماعات رأس ومحولات صوت",
    accessoriesBenefit4: "حوامل سيارات وإكسسوارات عملية أخرى",
    accessoriesBenefit5: "متوافق مع جميع العلامات التجارية الرائدة",
    accessoriesBenefit6: "استشارات متخصصة في الموقع",

    // Repair Process Section
    repairProcessTitle: "كيف تعمل عملية الإصلاح لدينا",
    processStep1Title: "1. الإبلاغ عن المشكلة والاستشارة",
    processStep1Text: "تأتي إلينا بجهازك المعطل. يقوم فنيونا ذوو الخبرة بتحليل المشكلة ومناقشة السبب الدقيق للعطل والإصلاح المطلوب معك.",
    processStep2Title: "2. تقدير التكلفة والموافقة",
    processStep2Text: "بعد التشخيص، تتلقى تقديرًا شفافًا للتكلفة. نناقش جميع التفاصيل وننتظر موافقتك قبل متابعة الإصلاح.",
    processStep3Title: "3. طلب قطع الغيار",
    processStep3Text: "إذا كانت هناك حاجة إلى قطع غيار، فإننا نطلبها على الفور. نحن نعمل مع موردين موثوقين لضمان توفر سريع لقطع الغيار الأصلية أو قطع الغيار عالية الجودة.",
    processStep4Title: "4. الإصلاح الاحترافي",
    processStep4Text: "بمجرد وصول قطع الغيار إلينا، نبدأ في الإصلاح الاحترافي لجهازك. يعمل فنيونا بدقة وعناية لضمان أفضل جودة ممكنة.",
    processStep5Title: "5. فحص الجودة والاستلام",
    processStep5Text: "بعد الإصلاح، يخضع جهازك لفحص جودة شامل. بمجرد أن يعمل كل شيء بشكل مثالي، نبلغك بأن جهازك جاهز للاستلام.",
    
    // Specific Service Pages
    displayChangePageTitle: "تغيير الشاشة – سريع وموثوق",
    displayChangePageText: "الشاشة المكسورة مزعجة، لكنها ليست مشكلة بالنسبة لنا! نستبدل شاشة هاتفك أو جهازك اللوحي بسرعة واحترافية بقطع غيار عالية الجودة. سواء كان آيفون أو سامسونج أو هواوي أو علامات تجارية أخرى – سيبدو جهازك جديدًا مرة أخرى.",
    displayChangePageBenefits: "المميزات:",
    displayChangeBenefit1: "قطع غيار أصلية أو OEM عالية الجودة",
    displayChangeBenefit2: "إصلاح سريع، غالبًا في غضون ساعات قليلة",
    displayChangeBenefit3: "ضمان على الإصلاح",
    displayChangeBenefit4: "فنيون ذوو خبرة",

    batteryChangePageTitle: "تغيير البطارية – طاقة جديدة لجهازك",
    batteryChangePageText: "هل بطارية هاتفك تفرغ بسرعة أم أن الجهاز ينطفئ بشكل غير متوقع؟ تغيير البطارية يمكن أن يطيل عمر جهازك بشكل كبير. نحن نستخدم فقط بطاريات معتمدة تضمن أداءً مثاليًا وأمانًا.",
    batteryChangePageBenefits: "المميزات:",
    batteryChangeBenefit1: "عمر بطارية أطول",
    batteryChangeBenefit2: "بطاريات آمنة ومعتمدة",
    batteryChangeBenefit3: "تركيب متخصص",
    batteryChangeBenefit4: "التخلص من البطارية القديمة بطريقة صديقة للبيئة",

    dataRecoveryPageTitle: "استعادة البيانات – بياناتك الهامة آمنة",
    dataRecoveryPageText: "هل قمت بحذف صور أو مقاطع فيديو أو مستندات هامة عن طريق الخطأ؟ في HandyPro، نقدم خدمات احترافية لاستعادة البيانات لمختلف وسائط التخزين. نستخدم أحدث التقنيات لاستعادة بياناتك الثمينة.",
    dataRecoveryPageBenefits: "المميزات:",
    dataRecoveryBenefit1: "استعادة الصور، مقاطع الفيديو، جهات الاتصال",
    dataRecoveryBenefit2: "معدل نجاح مرتفع",
    dataRecoveryBenefit3: "السرية وحماية البيانات",
    dataRecoveryBenefit4: "متوافق مع مختلف الأجهزة ووسائط التخزين",

    waterDamagePageTitle: "أضرار المياه – إنقاذ في اللحظة الأخيرة",
    waterDamagePageText: "أضرار المياه قد تكون كارثية، ولكنها ليست دائمًا نهاية جهازك! أحضر هاتفك إلينا في أسرع وقت ممكن. نجري تشخيصًا وتنظيفًا شاملاً لتقليل التآكل وإنقاذ جهازك.",
    waterDamagePageBenefits: "المميزات:",
    waterDamageBenefit1: "تشخيص وعلاج سريع",
    waterDamageBenefit2: "معدات متخصصة للتنظيف",
    waterDamageBenefit3: "فرصة متزايدة لإنقاذ الجهاز",
    waterDamageBenefit4: "نظرة عامة شفافة على التكاليف",

    // About Section
    qualityStatement: "الجودة ورضا العملاء هما أولويتنا الأولى!",
    contactUs: "زورونا أو راسلونا مباشرة – يسعدنا دائماً مساعدتكم!",

    
    // Modal
    modalTitle: "مرحباً",
    modalSubtitle: "تواصل معنا عبر إحدى هذه القنوات:",
    whatsapp: "واتساب",
    emailOption: "البريد الإلكتروني",
    instagram: "إنستغرام",
    facebook: "فيسبوك",
    
    // Cookie Banner (new)
    cookiePreferenceTitle: "تفضيلات الخصوصية",
    cookiePreferenceDescription: "هنا تجد نظرة عامة على جميع ملفات تعريف الارتباط المستخدمة. يمكنك منح موافقتك على فئات كاملة أو عرض معلومات إضافية واختيار ملفات تعريف ارتباط معينة.",
    cookieEssentialTitle: "أساسي",
    cookieEssentialDescription: "تتيح ملفات تعريف الارتباط الأساسية الوظائف الأساسية وهي ضرورية لكي يعمل الموقع بشكل صحيح.",
    cookieStatisticsTitle: "إحصائيات",
    cookieStatisticsDescription: "تجمع ملفات تعريف الارتباط الخاصة بالإحصائيات بيانات الاستخدام التي تمنحنا رؤى حول كيفية تفاعل زوارنا مع موقعنا.",
    cookieAcceptAll: "قبول الكل",
    cookieAcceptEssentialOnly: "قبول الملفات الأساسية فقط",
    cookieSave: "حفظ",
    cookieShowDetails: "عرض التفاصيل",
    
    // Contact Section
   contactTitle: "التواصل وساعات العمل",
   email: "البريد الإلكتروني:",
   phone: "الهاتف:",
   phoneNumber: "+49 176 12345678",
   address: "العنوان:",
   openingHours: "ساعات العمل:",
   monday: "الاثنين",
   tuesday: "الثلاثاء",
   wednesday: "الأربعاء",
   thursday: "الخميس",
   friday: "الجمعة",
   saturday: "السبت",
   sunday: "الأحد",
   closed: "مغلق",
  },
};

// Theme Provider Component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark'); 

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Language Provider Component
const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('de');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// --- Page Components (New and Updated) ---

// Header Component
const Header = ({ onNavigate }) => {
  const { toggleTheme, theme } = useContext(ThemeContext);
  const { setLanguage, t } = useContext(LanguageContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const handleNavigation = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
    setShowLanguageDropdown(false);
  };

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setShowLanguageDropdown(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/10 dark:bg-gray-900/10 backdrop-blur-md z-50 shadow-lg p-4 flex justify-between items-center rounded-b-xl border-b border-white/20 dark:border-gray-700/50">
      {/* Logo */}
      <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavigation('home')}>
        <img
          src="handypro-ph.png"
          alt="HandyPro Logo"
          className="w-10 h-10 rounded-full border border-blue-400"
        />
        <span className="text-xl font-bold text-white drop-shadow-lg">HandyPro</span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex space-x-6">
        <button onClick={() => handleNavigation('home')} className="text-white hover:text-blue-400 font-medium transition-colors duration-300 transform hover:scale-105">
          {t('home')}
        </button>
        <button onClick={() => handleNavigation('services')} className="text-white hover:text-blue-400 font-medium transition-colors duration-300 transform hover:scale-105">
          {t('services')}
        </button>
        <button onClick={() => handleNavigation('accessories')} className="text-white hover:text-blue-400 font-medium transition-colors duration-300 transform hover:scale-105">
          {t('accessories')}
        </button>
        <button onClick={() => handleNavigation('repairProcess')} className="text-white hover:text-blue-400 font-medium transition-colors duration-300 transform hover:scale-105">
          {t('repairProcess')}
        </button>
        <button onClick={() => handleNavigation('about')} className="text-white hover:text-blue-400 font-medium transition-colors duration-300 transform hover:scale-105">
          {t('about')}
        </button>
        <button onClick={() => handleNavigation('contact')} className="text-white hover:text-blue-400 font-medium transition-colors duration-300 transform hover:scale-105">
          {t('contact')}
        </button>
      </nav>

      {/* Mobile Menu Button & Language/Theme Switchers */}
      <div className="flex items-center space-x-4 relative">
        {/* Language Dropdown Button */}
        <button
          onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
          className="p-2 rounded-full bg-white/20 dark:bg-gray-700/20 text-white hover:bg-white/30 dark:hover:bg-gray-600/30 transition-colors duration-300 backdrop-blur-sm"
          aria-label={t('toggleLanguage')}
        >
          <Globe size={20} />
        </button>

        {/* Language Dropdown Menu */}
        {showLanguageDropdown && (
          <div className="absolute top-full right-0 mt-2 w-32 bg-white/15 backdrop-blur-md rounded-lg shadow-lg border border-white/20 overflow-hidden z-50">
            <button
              onClick={() => handleLanguageSelect('de')}
              className="block w-full text-left px-4 py-2 text-white hover:bg-white/20 transition-colors duration-200"
            >
              {t('languageGerman')}
            </button>
            <button
              onClick={() => handleLanguageSelect('ar')}
              className="block w-full text-left px-4 py-2 text-white hover:bg-white/20 transition-colors duration-200"
            >
              {t('languageArabic')}
            </button>
          </div>
        )}

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white/20 dark:bg-gray-700/20 text-white hover:bg-white/30 dark:hover:bg-gray-600/30 transition-colors duration-300 backdrop-blur-sm"
          aria-label={t('toggleTheme')}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-full bg-white/20 dark:bg-gray-700/20 text-white hover:bg-white/30 dark:hover:bg-gray-600/30 transition-colors duration-300 backdrop-blur-sm"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/80 backdrop-blur-lg z-40 flex flex-col items-center justify-center space-y-8 animate-fade-in">
          <button onClick={() => handleNavigation('home')} className="text-3xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
            {t('home')}
          </button>
          <button onClick={() => handleNavigation('services')} className="text-3xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
            {t('services')}
          </button>
          <button onClick={() => handleNavigation('accessories')} className="text-3xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
            {t('accessories')}
          </button>
          <button onClick={() => handleNavigation('repairProcess')} className="text-3xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
            {t('repairProcess')}
          </button>
          <button onClick={() => handleNavigation('about')} className="text-3xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
            {t('about')}
          </button>
          <button onClick={() => handleNavigation('contact')} className="text-3xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
            {t('contact')}
          </button>
        </div>
      )}
    </header>
  );
};

// Hero Section Component
const HeroSection = ({ onNavigate, setIsModalOpen }) => {
  const { t } = useContext(LanguageContext);
  return (
    <section
      className="relative h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-gray-950 to-black rounded-b-3xl overflow-hidden"
    >
      {/* Background glowing elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 p-8 text-white max-w-4xl mx-auto w-full">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg animate-fade-in-up text-shadow-glow">
          {t('heroTitle')}
        </h1>
        <p className="text-lg md:text-2xl mb-8 opacity-90 animate-fade-in-up delay-200 text-shadow-sm">
          {t('heroSubtitle')}
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 animate-fade-in-up delay-400 relative overflow-hidden group"
        >
          {t('callToAction')}
          <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
        </button>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl animate-fade-in-up delay-600">
          <div className="flex flex-col items-center">
            <Users size={48} className="text-blue-400 mb-2 drop-shadow-lg" />
            <span className="text-4xl font-bold text-white text-shadow-glow">1K+</span>
            <p className="text-lg text-gray-200">{t('statsCustomers')}</p>
          </div>
          <div className="flex flex-col items-center">
            <Wrench size={48} className="text-purple-400 mb-2 drop-shadow-lg" />
            <span className="text-4xl font-bold text-white text-shadow-glow">1K+</span>
            <p className="text-lg text-gray-200">{t('statsRepairs')}</p>
          </div>
          <div className="flex flex-col items-center">
            <CheckCircle size={48} className="text-green-400 mb-2 drop-shadow-lg" />
            <span className="text-4xl font-bold text-white text-shadow-glow">100%</span>
            <p className="text-lg text-gray-200">{t('statsQuality')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Overview Section (for Home Page)
const ServicesOverviewSection = ({ onNavigate }) => {
  const { t } = useContext(LanguageContext);
  const services = [
    { id: 'displayChange', name: t('displayChange'), icon: <Phone size={48} className="text-blue-400" /> },
    { id: 'batteryChange', name: t('batteryChange'), icon: <BatteryCharging size={48} className="text-green-400" /> },
    { id: 'dataRecovery', name: t('dataRecovery'), icon: <HardDrive size={48} className="text-purple-400" /> },
    { id: 'waterDamage', name: t('waterDamage'), icon: <Droplet size={48} className="text-teal-400" /> },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl mx-4 my-8 p-6 shadow-xl border border-white/10 backdrop-blur-sm">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-shadow-glow">
        {t('servicesTitle')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className="flex flex-col items-center p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl-glow transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-white/20"
            onClick={() => onNavigate(service.id)}
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-center mb-3 text-shadow-sm">{service.name}</h3>
            <button
              onClick={(e) => { e.stopPropagation(); onNavigate(service.id); }}
              className="mt-2 text-blue-400 hover:underline flex items-center"
            >
              {t('learnMore')} <ChevronRight size={16} className="ml-1" />
            </button>
          </div>
        ))}
      </div>
      <p className="text-center text-lg mt-12 max-w-3xl mx-auto opacity-90 text-shadow-sm">
        {t('fastSolutions')}
      </p>
    </section>
  );
};

// --- Specific Service Page Components ---

const ServicePage = ({ onNavigate, titleKey, textKey, benefitsKeys, icon }) => {
    const { t } = useContext(LanguageContext);
    const benefits = benefitsKeys.map(key => t(key));
    
    return (
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl mx-4 my-8 p-6 shadow-xl border border-white/10 backdrop-blur-sm min-h-screen-minus-header">
        <div className="max-w-5xl mx-auto w-full">
          <button
            onClick={() => onNavigate('services')}
            className="mb-8 flex items-center text-blue-400 hover:underline transition-colors duration-300"
          >
            <ChevronRight size={20} className="mr-2 transform rotate-180" /> {t('backToServices')}
          </button>
          
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 flex items-center justify-center text-shadow-glow">
            {icon} <span className="ml-4">{t(titleKey)}</span>
          </h2>
          
          <p className="text-lg md:text-xl leading-relaxed mb-10 text-center text-shadow-sm">
            {t(textKey)}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start p-4 bg-white/10 backdrop-blur-md rounded-lg shadow-md border border-white/20">
                <CheckCircle size={24} className="text-green-400 flex-shrink-0 mt-1" />
                <p className="ml-3 text-lg text-shadow-sm">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
};

const DisplayChangePage = ({ onNavigate }) => (
  <ServicePage
    onNavigate={onNavigate}
    titleKey="displayChangePageTitle"
    textKey="displayChangePageText"
    benefitsKeys={['displayChangeBenefit1', 'displayChangeBenefit2', 'displayChangeBenefit3', 'displayChangeBenefit4']}
    icon={<Phone size={48} className="text-blue-400" />}
  />
);

const BatteryChangePage = ({ onNavigate }) => (
  <ServicePage
    onNavigate={onNavigate}
    titleKey="batteryChangePageTitle"
    textKey="batteryChangePageText"
    benefitsKeys={['batteryChangeBenefit1', 'batteryChangeBenefit2', 'batteryChangeBenefit3', 'batteryChangeBenefit4']}
    icon={<BatteryCharging size={48} className="text-green-400" />}
  />
);

const DataRecoveryPage = ({ onNavigate }) => (
  <ServicePage
    onNavigate={onNavigate}
    titleKey="dataRecoveryPageTitle"
    textKey="dataRecoveryPageText"
    benefitsKeys={['dataRecoveryBenefit1', 'dataRecoveryBenefit2', 'dataRecoveryBenefit3', 'dataRecoveryBenefit4']}
    icon={<HardDrive size={48} className="text-purple-400" />}
  />
);

const WaterDamagePage = ({ onNavigate }) => (
  <ServicePage
    onNavigate={onNavigate}
    titleKey="waterDamagePageTitle"
    textKey="waterDamagePageText"
    benefitsKeys={['waterDamageBenefit1', 'waterDamageBenefit2', 'waterDamageBenefit3', 'waterDamageBenefit4']}
    icon={<Droplet size={48} className="text-teal-400" />}
  />
);


// AllServicesPage Component
const AllServicesPage = ({ onNavigate }) => {
  const { t } = useContext(LanguageContext);
  const services = [
    { id: 'displayChange', name: t('displayChange'), icon: <Phone size={36} className="text-blue-400" /> },
    { id: 'batteryChange', name: t('batteryChange'), icon: <BatteryCharging size={36} className="text-green-400" /> },
    { id: 'dataRecovery', name: t('dataRecovery'), icon: <HardDrive size={36} className="text-purple-400" /> },
    { id: 'waterDamage', name: t('waterDamage'), icon: <Droplet size={36} className="text-teal-400" /> },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl mx-4 my-8 p-6 shadow-xl border border-white/10 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-shadow-glow">
          {t('servicesTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => onNavigate(service.id)}
              className="flex items-center p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl-glow transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 text-left border border-white/20"
            >
              <div className="mr-4 flex-shrink-0">{service.icon}</div>
              <span className="text-xl font-semibold text-shadow-sm">{service.name}</span>
              <ChevronRight size={24} className="ml-auto text-gray-300" />
            </button>
          ))}
        </div>
        <button
          onClick={() => onNavigate('home')}
          className="mt-8 flex items-center text-blue-400 hover:underline transition-colors duration-300"
        >
          <ChevronRight size={20} className="mr-2 transform rotate-180" /> {t('backToHome')}
        </button>
      </div>
    </section>
  );
};

// Accessories Page Component
const AccessoriesPage = ({ onNavigate }) => {
  const { t } = useContext(LanguageContext);
  const accessoriesBenefits = [
    t('accessoriesBenefit1'),
    t('accessoriesBenefit2'),
    t('accessoriesBenefit3'),
    t('accessoriesBenefit4'),
    t('accessoriesBenefit5'),
    t('accessoriesBenefit6'),
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl mx-4 my-8 p-6 shadow-xl border border-white/10 backdrop-blur-sm min-h-screen-minus-header">
      <div className="max-w-5xl mx-auto w-full">
        <button
          onClick={() => onNavigate('home')}
          className="mb-8 flex items-center text-blue-400 hover:underline transition-colors duration-300"
        >
          <ChevronRight size={20} className="mr-2 transform rotate-180" /> {t('backToHome')}
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 flex items-center justify-center text-shadow-glow">
          <Package size={48} className="mr-4 text-orange-400" /> {t('accessoriesTitle')}
        </h2>
        <p className="text-lg md:text-xl leading-relaxed mb-10 text-center text-shadow-sm">
          {t('accessoriesPageText')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {accessoriesBenefits.map((benefit, index) => (
            <div key={index} className="flex items-start p-4 bg-white/10 backdrop-blur-md rounded-lg shadow-md border border-white/20">
              <CheckCircle size={24} className="text-green-400 flex-shrink-0 mt-1" />
              <p className="ml-3 text-lg text-shadow-sm">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// RepairProcessPage Component
const RepairProcessPage = ({ onNavigate }) => {
  const { t } = useContext(LanguageContext);
  const processSteps = [
    { title: t('processStep1Title'), text: t('processStep1Text'), icon: <Handshake size={48} className="text-blue-400" /> },
    { title: t('processStep2Title'), text: t('processStep2Text'), icon: <DollarSign size={48} className="text-purple-400" /> },
    { title: t('processStep3Title'), text: t('processStep3Text'), icon: <ShoppingCart size={48} className="text-green-400" /> },
    { title: t('processStep4Title'), text: t('processStep4Text'), icon: <Hammer size={48} className="text-red-400" /> },
    { title: t('processStep5Title'), text: t('processStep5Text'), icon: <CheckCircle size={48} className="text-teal-400" /> },
  ];

  return (
    <section id="repair-process-section" className="py-20 bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl mx-4 my-8 p-6 shadow-xl border border-white/10 backdrop-blur-sm min-h-screen-minus-header">
      <div className="max-w-5xl mx-auto w-full">
        <button
          onClick={() => onNavigate('home')}
          className="mb-8 flex items-center text-blue-400 hover:underline transition-colors duration-300"
        >
          <ChevronRight size={20} className="mr-2 transform rotate-180" /> {t('backToHome')}
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-shadow-glow">
          {t('repairProcessTitle')}
        </h2>
        <div className="space-y-10">
          {processSteps.map((step, index) => (
            <div key={index} className="flex flex-col md:flex-row items-center md:items-start p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20">
              <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
                {step.icon}
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-semibold mb-2 text-shadow-sm">{step.title}</h3>
                <p className="text-lg leading-relaxed text-gray-200 text-shadow-sm">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// About Section Component
const AboutSection = ({ onNavigate }) => {
  const { t } = useContext(LanguageContext);
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl mx-4 my-8 p-6 shadow-xl border border-white/10 backdrop-blur-sm min-h-screen-minus-header">
      <div className="max-w-4xl mx-auto w-full">
        <button
          onClick={() => onNavigate('home')}
          className="mb-8 flex items-center text-blue-400 hover:underline transition-colors duration-300"
        >
          <ChevronRight size={20} className="mr-2 transform rotate-180" /> {t('backToHome')}
        </button>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-shadow-glow">
          HandyPro
        </h2>
        <p className="text-lg md:text-xl leading-relaxed mb-4 text-shadow-sm">
          {t('qualityStatement')}
        </p>
        <p className="text-lg md:text-xl leading-relaxed text-shadow-sm">
          {t('contactUs')}
        </p>
      </div>
    </section>
  );
};

// Contact Section Component
const ContactSection = ({ onNavigate }) => {
  const { t } = useContext(LanguageContext);
  const openingHours = [
    { day: t('monday'), hours: '10:00 - 18:00' },
    { day: t('tuesday'), hours: '10:00 - 18:00' },
    { day: t('wednesday'), hours: '10:00 - 18:00' },
    { day: t('thursday'), hours: '10:00 - 18:00' },
    { day: t('friday'), hours: '10:00 - 18:00' },
    { day: t('saturday'), hours: '10:00 - 16:00' },
    { day: t('sunday'), hours: t('closed') },
  ];

  return (
    <section id="contact-section" className="py-20 bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl mx-4 my-8 p-6 shadow-xl border border-white/10 backdrop-blur-sm min-h-screen-minus-header">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-shadow-glow">
        {t('contactTitle')}
      </h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
        {/* Contact Info */}
        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20">
          <h3 className="text-2xl font-semibold mb-6 flex items-center text-shadow-sm">
            <Mail size={28} className="mr-3 text-blue-400" /> {t('email')}
          </h3>
          <p className="text-lg mb-6 break-words text-shadow-sm">
            <a href="mailto:handypro.kiel@gmail.com" className="text-blue-400 hover:underline">
              handypro.kiel@gmail.com
            </a>
          </p>

          <h3 className="text-2xl font-semibold mb-6 flex items-center text-shadow-sm">
            <Phone size={28} className="mr-3 text-blue-400" /> {t('phone')}
          </h3>
          <p className="text-lg mb-6 break-words text-shadow-sm">
            <a href={`tel:${t('phoneNumber').replace(/\s/g, '')}`} className="text-blue-400 hover:underline">
              {t('phoneNumber')}
            </a>
          </p>

          <h3 className="text-2xl font-semibold mb-6 flex items-center text-shadow-sm">
            <MapPin size={28} className="mr-3 text-red-400" /> {t('address')}
          </h3>
          <p className="text-lg mb-6 text-shadow-sm">
            <a
              href="https://maps.app.goo.gl/3eEuhjMXVaLFpEGK7?g_st=ipc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              Kronshagener Weg 12, 24116 Kiel
            </a>
          </p>
        </div>

        {/* Opening Hours */}
        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20">
          <h3 className="text-2xl font-semibold mb-6 flex items-center text-shadow-sm">
            <Clock size={28} className="mr-3 text-green-400" /> {t('openingHours')}
          </h3>
          <ul className="space-y-3 text-lg">
            {openingHours.map((item, index) => (
              <li key={index} className="flex justify-between border-b border-white/10 pb-2">
                <span>{item.day}:</span>
                <span className="font-medium">{item.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
          onClick={() => onNavigate('home')}
          className="mt-8 flex items-center text-blue-400 hover:underline transition-colors duration-300"
      >
        <ChevronRight size={20} className="mr-2 transform rotate-180" /> {t('backToHome')}
      </button>
    </section>
  );
};

// Footer Component
const Footer = ({ onNavigate, onShowCookieSettings }) => {
  const { t } = useContext(LanguageContext);
  return (
    <footer className="bg-gradient-to-br from-black to-gray-950 text-white py-8 text-center rounded-t-3xl">
      <div className="max-w-4xl mx-auto px-4">
        <nav className="flex flex-wrap justify-center space-x-6 md:space-x-8 mb-4">
          <button onClick={() => onNavigate('home')} className="text-sm md:text-base text-gray-300 hover:text-blue-400 transition-colors duration-300">{t('home')}</button>
          <button onClick={() => onNavigate('services')} className="text-sm md:text-base text-gray-300 hover:text-blue-400 transition-colors duration-300">{t('services')}</button>
          <button onClick={() => onNavigate('accessories')} className="text-sm md:text-base text-gray-300 hover:text-blue-400 transition-colors duration-300">{t('accessories')}</button>
          <button onClick={() => onNavigate('contact')} className="text-sm md:text-base text-gray-300 hover:text-blue-400 transition-colors duration-300">{t('contact')}</button>
        </nav>
        <button 
          onClick={onShowCookieSettings} 
          className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300 mb-2"
        >
          {t('cookiePreferenceTitle')}
        </button>
        <p className="text-sm opacity-80">{t('copyright')}</p>
      </div>
    </footer>
  );
};

// Home Page Component
const HomePage = ({ onNavigate, setIsModalOpen }) => (
  <>
    <HeroSection onNavigate={onNavigate} setIsModalOpen={setIsModalOpen} />
    <ServicesOverviewSection onNavigate={onNavigate} />
    <AboutSection onNavigate={onNavigate} />
    <ContactSection onNavigate={onNavigate} />
  </>
);

const ContactModal = ({ onClose }) => {
  const { t } = useContext(LanguageContext);
  
  // Inline SVG for WhatsApp, Instagram, and Facebook to avoid external dependencies
  const whatsappIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-whatsapp"
  >
    <path d="M21.5 12c0 5.2-4.3 9.5-9.5 9.5-1.6 0-3.1-.4-4.4-1.1l-5.1 1.6 1.6-5.1c-.7-1.3-1.1-2.8-1.1-4.4 0-5.2 4.3-9.5 9.5-9.5s9.5 4.3 9.5 9.5z"/>
    <path d="M16.2 14.5c-.3-.2-1.7-.9-2-1s-.5-.2-.7.2-.8 1-.9 1.1-.3.2-.6.1a7.5 7.5 0 0 1-2.2-1.4 8 8 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.1-.2.2-.3s.1-.2 0-.4-.7-1.8-1-2.5c-.3-.7-.5-.6-.7-.6h-.6c-.2 0-.4.1-.5.3-.2.2-.7.7-.7 1.7s.8 2 1 2.3c.1.2 1.5 2.4 3.6 3.3 2.1.9 2.1.6 2.5.6.4 0 1.3-.5 1.5-1 .2-.5.2-.9.1-1.1-.1-.2-.3-.2-.6-.4z"/>
  </svg>
);


  const instagramIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.5" y1="6.5" y2="6.5"/>
    </svg>
  );

  const facebookIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="lucide lucide-facebook">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[99] p-4 animate-fade-in-up">
      <div className="bg-gray-800 text-white rounded-2xl p-8 max-w-sm w-full mx-auto relative border border-gray-700 shadow-2xl animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors duration-200"
          aria-label="Close"
        >
          <X size={24} />
        </button>
        <h2 className="text-3xl font-bold text-center mb-2 text-shadow-glow">{t('modalTitle')}</h2>
        <p className="text-center text-lg text-gray-300 mb-8">{t('modalSubtitle')}</p>
        <div className="space-y-4">
          <a
            href="https://wa.me/+4917612345678" // Using the provided WhatsApp phone number
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg transition-colors duration-200 hover:bg-white/20"
          >
            {whatsappIcon}
            <span className="text-xl font-medium">{t('whatsapp')}</span>
          </a>
          <a
            href="mailto:handypro.kiel@gmail.com" // Using the provided email address
            className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg transition-colors duration-200 hover:bg-white/20"
          >
            <Mail size={24} />
            <span className="text-xl font-medium">{t('emailOption')}</span>
          </a>
          <a
            href="https://www.instagram.com/handy_pro_kiel/" // Example Instagram link
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg transition-colors duration-200 hover:bg-white/20"
          >
            {instagramIcon}
            <span className="text-xl font-medium">{t('instagram')}</span>
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61573701887734&rdid=rNBV02rlanWJtFQc&share_url=https%3A%2F%2Fwww.facebook.com" // Example Facebook link
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg transition-colors duration-200 hover:bg-white/20"
          >
            {facebookIcon}
            <span className="text-xl font-medium">{t('facebook')}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

const CookieConsent = ({ onShowPreferences }) => {
  const { t } = useContext(LanguageContext);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (consent === null) {
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cookieConsent', JSON.stringify({ essential: true, statistics: true }));
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem('cookieConsent', JSON.stringify({ essential: true, statistics: false }));
    setIsVisible(false);
  };
  
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 bg-gray-800 text-white shadow-xl rounded-t-2xl md:flex md:items-center md:justify-between animate-fade-in-up border-t border-gray-700">
      <div className="md:flex-1">
        <h3 className="font-semibold text-lg mb-2 text-shadow-sm">{t('cookiePreferenceTitle')}</h3>
        <p className="text-sm text-gray-300 md:max-w-2xl text-shadow-sm">
          {t('cookiePreferenceDescription')}
        </p>
      </div>
      <div className="mt-4 md:mt-0 md:ml-4 flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2">
        <button
          onClick={onShowPreferences}
          className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-full transition-colors duration-200 flex items-center justify-center"
        >
          <Settings size={18} className="mr-2" />
          Einstellungen
        </button>
        <button
          onClick={handleAcceptAll}
          className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-full transition-colors duration-200"
        >
          {t('cookieAcceptAll')}
        </button>
      </div>
    </div>
  );
};

const CookiePreferenceModal = ({ onClose }) => {
  const { t } = useContext(LanguageContext);
  const [preferences, setPreferences] = useState({
    essential: true,
    statistics: false,
  });

  const handleToggle = (category) => {
    setPreferences(prev => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleSave = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    onClose();
  };

  const handleAcceptAll = () => {
    localStorage.setItem('cookieConsent', JSON.stringify({ essential: true, statistics: true }));
    onClose();
  };

  const handleAcceptEssentialOnly = () => {
    localStorage.setItem('cookieConsent', JSON.stringify({ essential: true, statistics: false }));
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4 animate-fade-in-up">
      <div className="bg-gray-900 text-white rounded-3xl p-8 max-w-2xl w-full mx-auto relative border border-gray-700 shadow-2xl animate-scale-in">
        <h2 className="text-3xl font-bold mb-4 text-shadow-glow">{t('cookiePreferenceTitle')}</h2>
        <p className="text-md text-gray-300 mb-6">{t('cookiePreferenceDescription')}</p>
        
        <div className="space-y-4">
          {/* Essential Cookies */}
          <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold flex items-center">
                <CheckCircle size={24} className="text-green-500 mr-3" />
                {t('cookieEssentialTitle')}
              </h3>
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input
                  type="checkbox"
                  name="essential"
                  id="toggle-essential"
                  checked={true}
                  disabled
                  className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-green-500 border-4 appearance-none cursor-not-allowed"
                />
                <label htmlFor="toggle-essential" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-600 cursor-not-allowed"></label>
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-4">{t('cookieEssentialDescription')}</p>
          </div>

          {/* Statistics Cookies */}
          <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold flex items-center">
                <Settings size={24} className="text-orange-500 mr-3" />
                {t('cookieStatisticsTitle')}
              </h3>
              <label htmlFor="toggle-statistics" className="flex items-center cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    id="toggle-statistics"
                    className="sr-only"
                    checked={preferences.statistics}
                    onChange={() => handleToggle('statistics')}
                  />
                  <div className="block bg-gray-600 w-12 h-6 rounded-full"></div>
                  <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform"></div>
                </div>
              </label>
            </div>
            <p className="text-gray-400 text-sm mt-4">{t('cookieStatisticsDescription')}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <button
            onClick={handleSave}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-full transition-colors duration-200 text-center"
          >
            {t('cookieSave')}
          </button>
          <button
            onClick={handleAcceptEssentialOnly}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-full transition-colors duration-200 text-center"
          >
            {t('cookieAcceptEssentialOnly')}
          </button>
          <button
            onClick={handleAcceptAll}
            className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-200 text-center"
          >
            {t('cookieAcceptAll')}
          </button>
        </div>
      </div>
    </div>
  );
};


// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [showCookiePreferences, setShowCookiePreferences] = useState(false);
  
  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setShowCookieBanner(true);
    }
  }, []);


  // Helper function for navigating
  const navigateToPage = (pageName) => {
    setCurrentPage(pageName);
    setIsModalOpen(false); // Close modal on navigation
    // Smooth scroll to the top of the page when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render the current page based on the state
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateToPage} setIsModalOpen={setIsModalOpen} />;
      case 'services':
        return <AllServicesPage onNavigate={navigateToPage} />;
      case 'accessories':
        return <AccessoriesPage onNavigate={navigateToPage} />;
      case 'repairProcess':
        return <RepairProcessPage onNavigate={navigateToPage} />;
      case 'about':
        return <AboutSection onNavigate={navigateToPage} />;
      case 'contact':
        return <ContactSection onNavigate={navigateToPage} />;
      case 'displayChange':
        return <DisplayChangePage onNavigate={navigateToPage} />;
      case 'batteryChange':
        return <BatteryChangePage onNavigate={navigateToPage} />;
      case 'dataRecovery':
        return <DataRecoveryPage onNavigate={navigateToPage} />;
      case 'waterDamage':
        return <WaterDamagePage onNavigate={navigateToPage} />;
      default:
        return <HomePage onNavigate={navigateToPage} setIsModalOpen={setIsModalOpen} />;
    }
  };
  
  return (
    <ThemeProvider>
      <LanguageProvider>
        <style>
          {`
          // Add global styles for the app
          .text-shadow-glow {
            text-shadow: 0 0 5px rgba(0, 255, 255, 0.5), 0 0 10px rgba(0, 255, 255, 0.3);
          }
          .text-shadow-sm {
            text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
          }
          .shadow-xl-glow {
            box-shadow: 0 10px 15px -3px rgba(0, 255, 255, 0.2), 0 4px 6px -2px rgba(0, 255, 255, 0.1);
          }
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.6s ease-out forwards;
          }
          .animate-fade-in-up.delay-200 { animation-delay: 0.2s; }
          .animate-fade-in-up.delay-400 { animation-delay: 0.4s; }
          .animate-fade-in-up.delay-600 { animation-delay: 0.6s; }
          .animate-blob {
            animation: blob 7s infinite ease-in-out;
          }
          .animation-delay-2000 { animation-delay: 2s; }
          .animation-delay-4000 { animation-delay: 4s; }
          .min-h-screen-minus-header {
            min-height: calc(100vh - 8rem); // Roughly account for header and footer
          }
          @keyframes scale-in {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          .animate-scale-in {
            animation: scale-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          }
          /* Custom toggle switch for cookie preferences */
          .dot {
            left: 0.25rem;
            top: 0.25rem;
          }
          input:checked + .dot {
          transform: translateX(100%);
          background-color: #3b82f6; /* blue-500 */
          }
          input:checked + .block {
          background-color: #3b82f6; /* blue-500 */
          }

          `}
        </style>
        <div className="font-inter antialiased min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
          <Header onNavigate={navigateToPage} />
          <main className="pt-20">
            {renderPage()}
          </main>
          <Footer 
            onNavigate={navigateToPage} 
            onShowCookieSettings={() => {
              setShowCookiePreferences(true);
              setShowCookieBanner(false);
            }} 
          />
          {isModalOpen && <ContactModal onClose={() => setIsModalOpen(false)} />}
          {showCookieBanner && (
            <CookieConsent onShowPreferences={() => setShowCookiePreferences(true)} />
          )}
          {showCookiePreferences && (
            <CookiePreferenceModal onClose={() => setShowCookiePreferences(false)} />
          )}
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
