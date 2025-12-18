// بيانات المنتجات والترجمات والصفحات الجديدة
const appData = {
  translations: {
    ar: {
      // التنقل الأساسي
      home: "الرئيسية",
      search: "البحث",
      buy_sell: "البيع والشراء",
      map: "الخريطة",
      videos: "الفيديوهات",
      about: "عن كانون",
      trips: "الرحلات",
      customer_service: "خدمة العملاء",
      settings: "الإعدادات",
      language: "اللغة",
      logout: "تسجيل الخروج",
      login: "تسجيل الدخول",
      
      // الصفحة الرئيسية
      welcome: "أهلاً وسهلاً في عيش تفاصيل مع كانون",
      welcome_subtitle: "اكتشف عالم التصوير والطباعة الاحترافية",
      about_canon: "نبذة عن كانون",
      canon_description: "شركة كانون هي واحدة من الشركات الرائدة عالمياً في مجال التصوير الفوتوغرافي والطباعة والتصوير الرقمي. تتخصص في تصنيع الكاميرات الاحترافية والطابعات عالية الجودة والماسحات الضوئية والعدسات المتقدمة.",
      canon_mission: "مهمتنا هي توفير أفضل المنتجات والخدمات لعملائنا الكرام",
      our_products: "منتجاتنا",
      cameras: "الكاميرات",
      cameras_desc: "كاميرات احترافية بدقة عالية وأداء متميز",
      printers: "الطابعات",
      printers_desc: "طابعات متعددة الوظائف بجودة طباعة استثنائية",
      lenses: "العدسات",
      lenses_desc: "عدسات احترافية متعددة الأغراض",
      scanners: "الماسحات",
      scanners_desc: "ماسحات ضوئية عالية الدقة",
      accessories: "الملحقات",
      accessories_desc: "ملحقات وإكسسوارات احترافية",
      professional_solutions: "الحلول الاحترافية",
      professional_desc: "حلول متكاملة للمحترفين والشركات",
      
      // صفحة البحث
      search_products: "ابحث عن المنتجات",
      search_placeholder: "ابحث عن كاميرة أو طابعة أو منتج آخر...",
      product_details: "تفاصيل المنتج",
      no_results: "لا توجد نتائج للبحث",
      filter_by_type: "تصفية حسب النوع",
      filter_by_price: "تصفية حسب السعر",
      sort_by: "ترتيب حسب",
      price_low_high: "السعر من الأقل للأعلى",
      price_high_low: "السعر من الأعلى للأقل",
      newest: "الأحدث",
      
      // صفحة البيع والشراء
      buy_sell_title: "البيع والشراء",
      add_listing: "إضافة إعلان",
      price: "السعر",
      condition: "الحالة",
      seller: "البائع",
      contact: "التواصل",
      rating: "التقييم",
      comments: "التعليقات",
      add_comment: "إضافة تعليق",
      new: "جديد",
      used: "مستخدم",
      excellent: "ممتاز",
      good: "جيد",
      fair: "مقبول",
      
      // صفحة الخريطة
      dealers_map: "مواقع وكلاء كانون في الأردن",
      dealer_location: "موقع الوكيل",
      phone: "الهاتف",
      address: "العنوان",
      visit_website: "زيارة الموقع",
      
      // صفحة الفيديوهات
      videos_title: "فيديوهات كانون التعليمية",
      videos_subtitle: "تعلم مع أفضل الخبراء",
      tutorial: "درس تعليمي",
      review: "مراجعة",
      tips: "نصائح",
      
      // صفحة معلومات كانون
      about_canon_full: "معلومات عن كانون",
      company_history: "تاريخ الشركة",
      vision: "الرؤية",
      values: "القيم",
      achievements: "الإنجازات",
      global_presence: "الحضور العالمي",
      innovation: "الابتكار",
      sustainability: "الاستدامة",
      
      // صفحة الرحلات
      trips_title: "الرحلات وتأجير الكاميرات",
      trips_subtitle: "شارك رحلتك واستأجر كاميرة احترافية",
      share_trip: "شارك رحلتك",
      rent_camera: "استأجر كاميرة",
      trip_details: "تفاصيل الرحلة",
      destination: "الوجهة",
      date: "التاريخ",
      duration: "المدة",
      participants: "عدد المشاركين",
      rental_price: "سعر الإيجار",
      per_day: "في اليوم",
      insurance: "التأمين",
      delivery: "التوصيل",
      
      // خدمة العملاء
      customer_service_title: "خدمة العملاء",
      feedback: "الملاحظات",
      survey: "استبيان الرضا",
      faq: "الأسئلة الشائعة",
      contact_us: "اتصل بنا",
      your_feedback: "رأيك مهم لنا",
      rate_experience: "قيّم تجربتك",
      poor: "سيء",
      average: "متوسط",
      very_good: "جيد جداً",
      excellent_exp: "ممتاز",
      comments_feedback: "ملاحظاتك وتعليقاتك",
      submit_feedback: "إرسال الملاحظات",
      
      // الإعدادات
      settings_title: "الإعدادات",
      account: "الحساب",
      theme: "المظهر",
      font_size: "حجم الخط",
      colors: "الألوان",
      primary_color: "اللون الأساسي",
      secondary_color: "اللون الثانوي",
      accent_color: "لون التمييز",
      save_settings: "حفظ الإعدادات",
      username: "اسم المستخدم",
      password: "كلمة المرور",
      email: "البريد الإلكتروني",
      register: "إنشاء حساب",
      
      // رسائل عامة
      welcome_message: "مرحباً بك في موقع عيش تفاصيل مع كانون",
      loading: "جاري التحميل...",
      error: "حدث خطأ",
      success: "تم بنجاح",
      cancel: "إلغاء",
      save: "حفظ",
      delete: "حذف",
      edit: "تعديل",
      view: "عرض",
      more_info: "معلومات أكثر",
      product: "المنتج",
    },
    en: {
      // Navigation
      home: "Home",
      search: "Search",
      buy_sell: "Buy & Sell",
      map: "Map",
      videos: "Videos",
      about: "About Canon",
      trips: "Trips",
      customer_service: "Customer Service",
      settings: "Settings",
      language: "Language",
      logout: "Logout",
      login: "Login",
      
      // Home Page
      welcome: "Welcome to Canon Details",
      welcome_subtitle: "Discover the world of professional photography and printing",
      about_canon: "About Canon",
      canon_description: "Canon is one of the world's leading companies in photography, printing, and digital imaging. It specializes in manufacturing professional cameras, high-quality printers, scanners, and advanced lenses.",
      canon_mission: "Our mission is to provide the best products and services to our valued customers",
      our_products: "Our Products",
      cameras: "Cameras",
      cameras_desc: "Professional cameras with high resolution and outstanding performance",
      printers: "Printers",
      printers_desc: "Multifunction printers with exceptional print quality",
      lenses: "Lenses",
      lenses_desc: "Professional multipurpose lenses",
      scanners: "Scanners",
      scanners_desc: "High-resolution scanners",
      accessories: "Accessories",
      accessories_desc: "Professional accessories and equipment",
      professional_solutions: "Professional Solutions",
      professional_desc: "Integrated solutions for professionals and companies",
      
      // Search Page
      search_products: "Search Products",
      search_placeholder: "Search for a camera, printer, or other product...",
      product_details: "Product Details",
      no_results: "No results found",
      filter_by_type: "Filter by Type",
      filter_by_price: "Filter by Price",
      sort_by: "Sort by",
      price_low_high: "Price: Low to High",
      price_high_low: "Price: High to Low",
      newest: "Newest",
      
      // Buy & Sell
      buy_sell_title: "Buy & Sell",
      add_listing: "Add Listing",
      price: "Price",
      condition: "Condition",
      seller: "Seller",
      contact: "Contact",
      rating: "Rating",
      comments: "Comments",
      add_comment: "Add Comment",
      new: "New",
      used: "Used",
      excellent: "Excellent",
      good: "Good",
      fair: "Fair",
      
      // Map
      dealers_map: "Canon Dealers Map in Jordan",
      dealer_location: "Dealer Location",
      phone: "Phone",
      address: "Address",
      visit_website: "Visit Website",
      
      // Videos
      videos_title: "Canon Educational Videos",
      videos_subtitle: "Learn from the best experts",
      tutorial: "Tutorial",
      review: "Review",
      tips: "Tips",
      
      // About Canon
      about_canon_full: "About Canon",
      company_history: "Company History",
      vision: "Vision",
      values: "Values",
      achievements: "Achievements",
      global_presence: "Global Presence",
      innovation: "Innovation",
      sustainability: "Sustainability",
      
      // Trips
      trips_title: "Trips & Camera Rentals",
      trips_subtitle: "Share your journey and rent a professional camera",
      share_trip: "Share Trip",
      rent_camera: "Rent Camera",
      trip_details: "Trip Details",
      destination: "Destination",
      date: "Date",
      duration: "Duration",
      participants: "Participants",
      rental_price: "Rental Price",
      per_day: "Per Day",
      insurance: "Insurance",
      delivery: "Delivery",
      
      // Customer Service
      customer_service_title: "Customer Service",
      feedback: "Feedback",
      survey: "Satisfaction Survey",
      faq: "FAQ",
      contact_us: "Contact Us",
      your_feedback: "Your feedback is important to us",
      rate_experience: "Rate Your Experience",
      poor: "Poor",
      average: "Average",
      very_good: "Very Good",
      excellent_exp: "Excellent",
      comments_feedback: "Your comments and feedback",
      submit_feedback: "Submit Feedback",
      
      // Settings
      settings_title: "Settings",
      account: "Account",
      theme: "Theme",
      font_size: "Font Size",
      colors: "Colors",
      primary_color: "Primary Color",
      secondary_color: "Secondary Color",
      accent_color: "Accent Color",
      save_settings: "Save Settings",
      username: "Username",
      password: "Password",
      email: "Email",
      register: "Register",
      
      // General Messages
      welcome_message: "Welcome to Canon Details Website",
      loading: "Loading...",
      error: "An error occurred",
      success: "Success",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      view: "View",
      more_info: "More Info",
      product: "Product",
    }
  },
  
  products: [
    {
      id: 1,
      name_ar: "كاميرا كانون EOS R5",
      name_en: "Canon EOS R5 Camera",
      type: "camera",
      description_ar: "كاميرا احترافية بدقة 45 ميجابكسل مع تقنيات متقدمة",
      description_en: "Professional camera with 45 megapixels and advanced technology",
      price: 4500,
      image: "📷",
      category: "professional"
    },
    {
      id: 2,
      name_ar: "طابعة كانون PIXMA",
      name_en: "Canon PIXMA Printer",
      type: "printer",
      description_ar: "طابعة متعددة الوظائف عالية الجودة للمكاتب",
      description_en: "High-quality multifunction printer for offices",
      price: 800,
      image: "🖨️",
      category: "office"
    },
    {
      id: 3,
      name_ar: "عدسة كانون EF 24-70mm",
      name_en: "Canon EF 24-70mm Lens",
      type: "lens",
      description_ar: "عدسة احترافية متعددة الأغراض للتصوير الاحترافي",
      description_en: "Professional multipurpose lens for professional photography",
      price: 1200,
      image: "🔍",
      category: "accessories"
    },
    {
      id: 4,
      name_ar: "ماسح ضوئي كانون",
      name_en: "Canon Scanner",
      type: "scanner",
      description_ar: "ماسح ضوئي عالي الدقة للمستندات والصور",
      description_en: "High-resolution scanner for documents and photos",
      price: 600,
      image: "📄",
      category: "office"
    },
    {
      id: 5,
      name_ar: "كاميرا كانون EOS 90D",
      name_en: "Canon EOS 90D Camera",
      type: "camera",
      description_ar: "كاميرا احترافية بدقة 32.5 ميجابكسل",
      description_en: "Professional camera with 32.5 megapixels",
      price: 3200,
      image: "📷",
      category: "professional"
    },
    {
      id: 6,
      name_ar: "طابعة كانون LBP",
      name_en: "Canon LBP Printer",
      type: "printer",
      description_ar: "طابعة ليزر سريعة وفعالة",
      description_en: "Fast and efficient laser printer",
      price: 1500,
      image: "🖨️",
      category: "office"
    }
  ],
  
  listings: [
    {
      id: 1,
      product_ar: "كاميرا كانون EOS 80D",
      product_en: "Canon EOS 80D Camera",
      seller: "أحمد محمد",
      price: 2500,
      condition: "used",
      rating: 4.5,
      comments: [
        { user: "علي", text: "منتج ممتاز وسعر مناسب", rating: 5 },
        { user: "فاطمة", text: "جودة عالية جداً", rating: 4 }
      ]
    },
    {
      id: 2,
      product_ar: "طابعة كانون جديدة",
      product_en: "New Canon Printer",
      seller: "فاطمة علي",
      price: 900,
      condition: "new",
      rating: 5,
      comments: [
        { user: "محمود", text: "سريعة وفعالة", rating: 5 }
      ]
    }
  ],
  
  dealers: [
    {
      id: 1,
      name_ar: "وكيل كانون عمّان",
      name_en: "Canon Dealer Amman",
      address_ar: "شارع الملك عبدالله، عمّان",
      address_en: "King Abdullah Street, Amman",
      phone: "+962791234567",
      lat: 31.9454,
      lng: 35.9284
    },
    {
      id: 2,
      name_ar: "وكيل كانون الزرقاء",
      name_en: "Canon Dealer Zarqa",
      address_ar: "شارع الجيش، الزرقاء",
      address_en: "Army Street, Zarqa",
      phone: "+962791234568",
      lat: 32.0551,
      lng: 36.1312
    },
    {
      id: 3,
      name_ar: "وكيل كانون إربد",
      name_en: "Canon Dealer Irbid",
      address_ar: "شارع الشهداء، إربد",
      address_en: "Martyrs Street, Irbid",
      phone: "+962791234569",
      lat: 32.2754,
      lng: 35.7597
    }
  ],
  
  videos: [
    {
      id: 1,
      title_ar: "كيفية استخدام الكاميرا الاحترافية",
      title_en: "How to Use Professional Camera",
      type: "tutorial",
      thumbnail: "📷",
      duration: "15:30"
    },
    {
      id: 2,
      title_ar: "مراجعة طابعة كانون الجديدة",
      title_en: "Canon New Printer Review",
      type: "review",
      thumbnail: "🖨️",
      duration: "12:45"
    },
    {
      id: 3,
      title_ar: "نصائح للتصوير الاحترافي",
      title_en: "Professional Photography Tips",
      type: "tips",
      thumbnail: "✨",
      duration: "20:00"
    }
  ],
  
  trips: [
    {
      id: 1,
      destination_ar: "البحر الميت",
      destination_en: "Dead Sea",
      date: "2025-12-20",
      participants: 5,
      rental_price: 50,
      image: "🏜️"
    },
    {
      id: 2,
      destination_ar: "جرش",
      destination_en: "Jerash",
      date: "2025-12-25",
      participants: 8,
      rental_price: 45,
      image: "🏛️"
    }
  ]
};
