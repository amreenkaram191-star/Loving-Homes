const toggleButton = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// دالة لتطبيق الثيم وتغيير أيقونة الزر
function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    if (toggleButton) {
        toggleButton.textContent = theme === 'dark' ? '🌞' : '🌙';
    }
}
const savedTheme = localStorage.getItem('theme');
// التحقق من الثيم المحفوظ في المتصفح أو استخدام ثيم النظام
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

if (savedTheme) {
    applyTheme(savedTheme);
} else if (systemTheme === 'dark') {
    applyTheme('dark');
} else {
    applyTheme('light');
}

// إضافة مستمع لزر تغيير الثيم فقط إذا كان موجوداً
if (toggleButton) {
    toggleButton.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Language Toggle Logic
const langToggleButton = document.getElementById('lang-toggle');

// 1. قاموس الترجمات
const translations = {
  // Navigation (shared across all pages)
  'nav_home': { en: 'Home', ar: 'الرئيسية' },
  'nav_about': { en: 'About', ar: 'من نحن' },
  'nav_contact': { en: 'Contact Us', ar: 'تواصل معنا' },
  'nav_services': { en: 'Services', ar: 'الخدمات' },
  'nav_packages': { en: 'Packages', ar: 'الحزم' },

  // Hero Section (index.html)
  'hero_title_text': { en: 'Care for your pet with ', ar: 'اعتني في حيوانك الاليف مع ' },
  'hero_desc': { en: 'We do not just provide a space for accommodation, but we provide a second home that gives your dog the comfort and safety he deserves. We started from our deep passion for pets to design a world-class hotel in the heart of Hong Kong.', ar: 'نحن لا نوفر مجرد مساحة للإقامة، بل نقدم وطناً ثانياً يمنح كلبك الراحة والأمان الذي يستحقه. انطلقنا من شغفنا العميق بالحيوانات الأليفة لنصمم فندقاً بمعايير عالمية في قلب هونج كونج، حيث نجمع بين الرعاية الصحية المحترفة، والترفيه اليومي، والبيئة الآمنة والمريحة. مهمتنا هي منحك راحة البال وأنت بعيد، مع ضمان أن أصدقاءنا الأوفياء يقضون وقتاً ممتعاً مليئاً بالحب والرعاية تحت إشراف متخصصين.' },
  'btn_services': { en: 'Services', ar: 'الخدمات ' },
  'btn_about': { en: 'About Us', ar: 'من نحن ' },

  // Features Section (index.html)
  'features_title': { en: 'Our Features', ar: 'مميزاتنا' },
  'feat_1_title': { en: 'Fast & Efficient', ar: 'سرعة وكفاءة' },
  'feat_1_desc': { en: 'We understand the value of your time, so we designed a fast booking system that allows you to secure a place for your dog within minutes.', ar: 'نحن ندرك قيمة وقتك، لذا صممنا نظام حجز سريع يتيح لك تأمين مكان لكلبك خلال دقائق، مع ضمان تقديم رعاية احترافية فور وصوله.' },
  'feat_2_title': { en: 'Professional Service', ar: 'خدمة احترافية' },
  'feat_2_desc': { en: 'We provide professional care service ensuring your dog comfort, health and happiness, with a team of trained specialists.', ar: 'نحن نقدم خدمة رعاية احترافية تضمن راحة كلبك وصحةً وسعادةً، مع فريق من المتخصصين المدربين على أعلى مستويات الجودة.' },
  'feat_3_title': { en: 'Global Reach', ar: 'الوصول العالمي' },
  'feat_3_desc': { en: 'We provide world-class premium care service, ensuring your pet gets the best care regardless of location.', ar: 'نحن نوفر خدمة رعاية متميزة على مستوى عالمي، مما يضمن أن حيوانك يحصل على أفضل الرعاية بغض النظر عن موقعه.' },

  // Footer (shared across all pages)
  'footer_desc': { en: 'Care for your pet', ar: 'اعتني في حيوانك الاليف  ' },
  'footer_links_title': { en: 'Quick Links', ar: 'روابط سريعة' },
  'footer_contact_title': { en: 'Contact Us', ar: 'تواصل معنا' },

  // About Page
  'about_page_title': { en: 'About Us', ar: 'من نحن' },
  'about_page_desc': { en: 'Welcome to Loving Homes, the leading destination for dog care in the heart of Hong Kong. We are more than just a hotel; we are a second home that provides the highest standards of hospitality and luxury for your loyal friends.', ar: 'مرحباً بكم في Loving Homes، الوجهة الرائدة للعناية بالكلاب في قلب هونج كونج. نحن لسنا مجرد فندق، بل نحن بيتٌ ثانٍ يوفر أرقى معايير الضيافة والرفاهية لأصدقائكم الأوفياء. يقع مقرنا الاستراتيجي في منطقة حيوية لخدمة أصحاب الحيوانات الأليفة، حيث نقدم باقات إقامة متكاملة تجمع بين الرعاية الصحية والنشاط البدني.' },
  'about_story_title': { en: 'The Story', ar: 'القصة' },
  'about_story_p1': { en: 'Loving Homes was founded in 2020, born from our deep passion for pets and our desire to provide a safe and comfortable environment for dogs while their owners are away.', ar: 'تأسست Loving Homes في عام 2020، انطلاقاً من شغفنا العميق بالحيوانات الأليفة ورغبتنا في توفير بيئة آمنة ومريحة للكلاب أثناء غياب أصحابها. بدأنا بفكرة بسيطة: تقديم رعاية استثنائية تجمع بين الحب والاحترافية، مما جعلنا نتحول بسرعة إلى وجهة مفضلة لأصحاب الكلاب في هونج كونج. اليوم، نحن نفخر بأن نكون جزءاً من حياة العديد من العائلات، حيث نمنح كل كلب تجربة فريدة مليئة بالحب والرعاية تحت إشراف فريق متخصص ومدرب على أعلى مستويات الجودة.' },
  'about_story_p2': { en: 'At Loving Homes, we believe that every dog deserves the best care, which is why we focus on providing comprehensive services that meet their individual needs.', ar: 'في Loving Homes، نؤمن بأن كل كلب يستحق أفضل رعاية، ولهذا السبب نركز على تقديم خدمات شاملة تلبي احتياجاتهم الفردية. من الرعاية الصحية اليومية إلى الأنشطة الترفيهية، نحن هنا لضمان أن كل كلب يشعر بالراحة والسعادة أثناء إقامته معنا. مهمتنا هي منح أصحاب الكلاب راحة البال وهم بعيدون، مع ضمان أن أصدقائنا الأوفياء يقضون وقتاً ممتعاً مليئاً بالحب والرعاية تحت إشراف متخصصين.' },
  'about_exp_years': { en: 'Years of Experience', ar: 'سنوات <br>من الخيرة' },
  'stat_dogs': { en: 'Dogs Hosted', ar: 'Dogs Hosted' },
  'stat_clients': { en: 'Customer Satisfaction', ar: 'رضا العملاء' },
  'stat_services': { en: 'Services', ar: 'الخدمات' },
  'stat_exp': { en: 'Years of Experience', ar: 'سنوات من الخبرة' },

  // Contact Page
  'contact_page_title': { en: 'Contact Us', ar: 'تواصل معنا' },
  'contact_page_desc': { en: 'We would love to hear from you! Whether you have questions, comments, or just want to say hello, feel free to reach out.', ar: 'نحن نحب أن نسمع منك! سواء كان لديك أسئلة أو تعليقات أو فقط تريد القول مرحباً، فلا تتردد في التواصل معنا.' },
  'contact_info_title': { en: 'Contact Information', ar: 'معلومات التواصل' },
  'contact_info_p': { en: 'You can contact us:', ar: 'يمكنك التواصل معنا:' },
  'contact_loc_title': { en: 'Location', ar: 'الموقع' },
  'contact_loc_p': { en: 'Hong Kong', ar: 'هونج كونج' },
  'contact_phone_title': { en: 'Phone', ar: 'الهاتف' },
  'contact_email_title': { en: 'Email', ar: 'البريد الإلكتروني' },
  'contact_follow_title': { en: 'Follow Us', ar: 'تابعنا' },
  'form_name_label': { en: 'Name', ar: 'الاسم' },
  'form_email_label': { en: 'Email', ar: 'البريد الإلكتروني' },
  'form_subject_label': { en: 'Subject', ar: 'الموضوع' },
  'form_message_label': { en: 'Message', ar: 'الرسالة' },
  'form_send_btn': { en: 'Send Message', ar: 'إرسال الرسالة' },

  // Services Page
  'services_page_title': { en: 'Services / Packages Offered', ar: 'الخدمات /الحزم المقدمة' },
  'service1_title': { en: 'Grooming Salon & Spa', ar: 'صاله حلاقه ومنتجع' },
  'service1_p': { en: 'We offer grooming and personal care services in our salon and spa, where our professional team takes care of your beauty and gives you a unique relaxation experience.', ar: 'نقدم خدمات الحلاقة والعناية الشخصية في صالة حلاقة ومنتجعنا، حيث يعتني فريقنا المحترف بجمالك ويمنحك تجربة استرخاء فريدة.' },
  'service2_title': { en: 'Room with Underfloor Heating/Cooling and TV', ar: 'غرفه مزودة بتدفئة / تبريد تحت الارضية والتلفزيون' },
  'service2_p': { en: 'Our modern rooms provide underfloor heating, cooling, and a TV to ensure client comfort during the service.', ar: 'توفر غرفنا الحديثة تدفئة وتدفئة تحت الأرضية والتلفزيون لضمان راحة العملاء أثناء الخدمة.' },
  'service3_title': { en: 'Delivery Service "To and From Anywhere"', ar: 'خدمة التوصيل "من والى اي مكان "' },
  'service3_p': { en: 'We execute the plan by developing and implementing technology solutions tailored to your needs.', ar: 'نحن ننفذ الخطة من خلال تطوير وتنفيذ حلول التقنية المخصصة لاحتياجاتك.' },
  'service4_title': { en: 'Safe Outdoor Pastures', ar: 'مراعي خارجية امنة' },
  'service4_p': { en: 'Our outdoor pastures provide a safe and comfortable environment for your pets during their stay.', ar: 'توفر مراعينا الخارجية آمنة ومريحة لحيواناتك الأليفة أثناء إقامتها.' },
  'service5_title': { en: '24-Hour Veterinary Services Available', ar: 'خدمات بيطرية متاحة على مدار 24 ساعه' },
  'service5_p': { en: 'We provide 24-hour veterinary services to ensure comprehensive care for your pets.', ar: 'نحن نوفر خدمات بيطرية متاحة على مدار 24 ساعة لضمان رعاية شاملة لحيواناتك الأليفة.' },
  'service6_title': { en: 'Other services such as:', ar: 'خدمات اخرى مثل:' },
  'service6_p1': { en: 'Pet monitoring', ar: 'مراقبة الحيوانات الاليفة' },
  'service6_p2': { en: 'Forest walks', ar: 'التمشبة في الغابات' },
  'service6_p3': { en: 'Private grass area', ar: 'مساحة عشب خاصة' },
  'service6_p4': { en: 'Indoor playpen', ar: 'حظيرة لعب داخلية' },

  // Packages Page
  'packages_page_title': { en: 'Some of the Packages', ar: 'البعض من الحزمات' },
  'pkg_classic_title': { en: 'Classic', ar: 'الكلاسيكية' },
  'pkg_per_package': { en: '/Package', ar: '/الحزمة' },
  'pkg_classic_feat1': { en: '✅---Three walks/three activities per day', ar: '✅---المشي ثلاثة مرات/ممارسة ثلاثة انشطة يوميا' },
  'pkg_classic_feat2': { en: '✅---Indoor playpen', ar: '✅---حظيرة لعب داخلية' },
  'pkg_classic_feat3': { en: '✅---Relaxation area', ar: '✅---منطقة لللاسترخاء' },
  'pkg_classic_feat4': { en: '✅---Grooming and cleaning session', ar: '✅--- جلسة حلاقة وتنظيف' },
  'pkg_choose': { en: 'Choose Package', ar: 'اختار الحزمة' },
  'pkg_popular_badge': { en: 'Most Popular', ar: 'الاكثر طلبا' },
  'pkg_premium_title': { en: 'Premium', ar: 'المميزة' },
  'pkg_premium_feat1': { en: '✅---Four walks/four activities per day', ar: '✅---المشي اربعة مرات/ ممارسة اربعة انشطة يوميا' },
  'pkg_premium_feat2': { en: '✅---Private grass area', ar: '✅---مساحة عشب خاصة' },
  'pkg_premium_feat3': { en: '✅---Daily updates/photos', ar: '✅---تحديثات/صور يومية' },
  'pkg_premium_feat4': { en: '✅---Treats (as agreed with pet owner)', ar: '✅--- مكافات (على النحو المتفق عليه مع صاحب الحيوان الاليف)' },
  'pkg_day_title': { en: 'Day', ar: 'اليوم' },
  'pkg_day_feat1': { en: '✅---Two walks per day', ar: '✅---المشي مرتين يوميا' },
  'pkg_day_feat2': { en: '✅---Outdoor play area', ar: '✅--- منطقة لعب خارجية' },
  'pkg_day_feat3': { en: '✅---Agility course', ar: '✅--- مسار الرشاقة' },
  'pkg_day_feat4': { en: '✅---Sandpit digging', ar: '✅--- حفر حفرة في الرمل' },
  'extra_pkg_title': { en: 'Additional Packages', ar: 'الحزم الاضافية' },
  'extra_pkg_p': { en: 'Custom packages are available for long stays or for dogs with additional requirements. Clients should contact the company to arrange any custom packages.', ar: 'تتوفر حزم مخصصة للإقامات الطويلة أو للكلاب ذات المتطلبات الإضافية. يجب على العملاء الاتصال بالشركة لترتيب أي حزم مخصصة.' },
};

// 2. دالة لتحديث النصوص بناءً على اللغة المختارة
function translatePage(lang) {
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    if (translations[key] && translations[key][lang]) {
      // Use innerHTML to render <br> tags correctly
      element.innerHTML = translations[key][lang];
    }
  });
}

// دالة لتطبيق إعدادات اللغة (مثل اتجاه النص) وتفعيل الترجمة
function applyLang(lang) {
    htmlElement.setAttribute('lang', lang);
    htmlElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (langToggleButton) {
        langToggleButton.textContent = lang === 'ar' ? 'العربية' : 'English';
    }
    // Call the translation function
    translatePage(lang);
}

// التحقق من اللغة المحفوظة وتطبيقها، أو استخدام اللغة العربية كافتراضي
const savedLang = localStorage.getItem('lang') || 'ar'; // Default to Arabic as per HTML
applyLang(savedLang);

// إضافة مستمع لزر تغيير اللغة فقط إذا كان موجوداً
if (langToggleButton) {
    langToggleButton.addEventListener('click', () => {
        const currentLang = htmlElement.getAttribute('lang');
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        applyLang(newLang);
        localStorage.setItem('lang', newLang);
    });
}

// كود القائمة الجانبية للهواتف
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.getElementById('main-list');

if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('show');
        const isExpanded = navList.classList.contains('show');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        menuToggle.textContent = isExpanded ? 'X' : '≡';
    });
}
