// ============================================
// عيش تفاصيل مع كانون - تطبيق جافاسكريبت المحدث
// ============================================

class CanonApp {
  constructor() {
    this.currentLanguage = localStorage.getItem('language') || 'ar';
    this.currentPage = 'home';
    this.users = JSON.parse(localStorage.getItem('users')) || [];
    this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    this.listings = JSON.parse(localStorage.getItem('listings')) || appData.listings;
    this.userColors = JSON.parse(localStorage.getItem('userColors')) || {
      primary: '#DC143C',
      secondary: '#FFFFFF',
      accent: '#000000'
    };
    this.fontSize = localStorage.getItem('fontSize') || '16px';
    this.surveys = JSON.parse(localStorage.getItem('surveys')) || [];
    
    this.init();
  }

  init() {
    this.applyLanguage();
    this.applyUserColors();
    this.applyFontSize();
    this.setupEventListeners();
    this.showPage('home');
    this.updateUIForUser();
  }

  // ============================================
  // إدارة اللغة
  // ============================================

  applyLanguage() {
    document.documentElement.lang = this.currentLanguage;
    document.body.classList.toggle('en', this.currentLanguage === 'en');
    document.body.classList.toggle('ar', this.currentLanguage === 'ar');
    localStorage.setItem('language', this.currentLanguage);
    this.updatePageContent();
  }

  toggleLanguage() {
    this.currentLanguage = this.currentLanguage === 'ar' ? 'en' : 'ar';
    this.applyLanguage();
  }

  t(key) {
    return appData.translations[this.currentLanguage][key] || key;
  }

  updatePageContent() {
    const pages = {
      home: () => this.renderHome(),
      search: () => this.renderSearch(),
      buy_sell: () => this.renderBuySell(),
      map: () => this.renderMap(),
      videos: () => this.renderVideos(),
      about: () => this.renderAbout(),
      trips: () => this.renderTrips(),
      customer_service: () => this.renderCustomerService(),
      settings: () => this.renderSettings()
    };

    if (pages[this.currentPage]) {
      pages[this.currentPage]();
    }
  }

  // ============================================
  // إدارة الألوان
  // ============================================

  applyUserColors() {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', this.userColors.primary);
    root.style.setProperty('--secondary-color', this.userColors.secondary);
    root.style.setProperty('--accent-color', this.userColors.accent);
    localStorage.setItem('userColors', JSON.stringify(this.userColors));
  }

  updateColor(colorType, colorValue) {
    this.userColors[colorType] = colorValue;
    this.applyUserColors();
    if (this.currentPage === 'settings') {
      const colorElement = document.getElementById(colorType + '-color-value');
      if (colorElement) {
        colorElement.textContent = colorValue;
      }
    }
  }

  // ============================================
  // إدارة حجم الخط
  // ============================================

  applyFontSize() {
    document.documentElement.style.setProperty('--font-size-base', this.fontSize);
    localStorage.setItem('fontSize', this.fontSize);
  }

  updateFontSize(size) {
    this.fontSize = size;
    this.applyFontSize();
    this.renderSettings();
  }

  // ============================================
  // إدارة المستخدمين
  // ============================================

  register(username, email, password) {
    if (this.users.find(u => u.email === email)) {
      return { success: false, message: this.t('error') };
    }

    const newUser = {
      id: Date.now(),
      username,
      email,
      password: btoa(password)
    };

    this.users.push(newUser);
    localStorage.setItem('users', JSON.stringify(this.users));
    return { success: true, message: this.t('success') };
  }

  login(email, password) {
    const user = this.users.find(u => u.email === email && u.password === btoa(password));
    
    if (user) {
      this.currentUser = user;
      localStorage.setItem('currentUser', JSON.stringify(user));
      return { success: true, message: this.t('success') };
    }

    return { success: false, message: this.t('error') };
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
    this.updateUIForUser();
  }

  updateUIForUser() {
    const loginBtn = document.querySelector('.login-btn');
    const logoutBtn = document.querySelector('.logout-btn');

    if (this.currentUser) {
      if (loginBtn) loginBtn.style.display = 'none';
      if (logoutBtn) logoutBtn.style.display = 'inline-block';
    } else {
      if (loginBtn) loginBtn.style.display = 'inline-block';
      if (logoutBtn) logoutBtn.style.display = 'none';
    }
  }

  // ============================================
  // إدارة الصفحات
  // ============================================

  showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    const page = document.getElementById(pageName + '-page');
    if (page) {
      page.classList.add('active');
    }

    document.querySelectorAll('nav a').forEach(link => {
      link.classList.remove('active');
    });

    const activeLink = document.querySelector(`nav a[data-page="${pageName}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }

    this.currentPage = pageName;

    const renderMethods = {
      home: () => this.renderHome(),
      search: () => this.renderSearch(),
      buy_sell: () => this.renderBuySell(),
      map: () => this.renderMap(),
      videos: () => this.renderVideos(),
      about: () => this.renderAbout(),
      trips: () => this.renderTrips(),
      customer_service: () => this.renderCustomerService(),
      settings: () => this.renderSettings()
    };

    if (renderMethods[pageName]) {
      renderMethods[pageName]();
    }
  }

  // ============================================
  // تصيير الصفحات
  // ============================================

  renderHome() {
    const container = document.getElementById('home-page');
    if (!container) return;

    container.innerHTML = `
      <div class="hero">
        <h1>📷 ${this.t('welcome')}</h1>
        <p>${this.t('welcome_subtitle')}</p>
      </div>

      <div class="about-section">
        <h2>${this.t('about_canon')}</h2>
        <p>${this.t('canon_description')}</p>
        <p style="margin-top: 1rem; font-weight: bold;">${this.t('canon_mission')}</p>
      </div>

      <h2 style="color: var(--primary-color); margin-top: 2rem; margin-bottom: 1rem;">
        ${this.t('our_products')}
      </h2>

      <div class="cards-grid">
        <div class="card">
          <div class="card-emoji">📷</div>
          <h3>${this.t('cameras')}</h3>
          <p>${this.t('cameras_desc')}</p>
        </div>

        <div class="card">
          <div class="card-emoji">🖨️</div>
          <h3>${this.t('printers')}</h3>
          <p>${this.t('printers_desc')}</p>
        </div>

        <div class="card">
          <div class="card-emoji">🔍</div>
          <h3>${this.t('lenses')}</h3>
          <p>${this.t('lenses_desc')}</p>
        </div>

        <div class="card">
          <div class="card-emoji">📄</div>
          <h3>${this.t('scanners')}</h3>
          <p>${this.t('scanners_desc')}</p>
        </div>

        <div class="card">
          <div class="card-emoji">🎁</div>
          <h3>${this.t('accessories')}</h3>
          <p>${this.t('accessories_desc')}</p>
        </div>

        <div class="card">
          <div class="card-emoji">💼</div>
          <h3>${this.t('professional_solutions')}</h3>
          <p>${this.t('professional_desc')}</p>
        </div>
      </div>
    `;

    this.addCardHoverEffects();
  }

  renderSearch() {
    const container = document.getElementById('search-page');
    if (!container) return;

    container.innerHTML = `
      <div class="search-header">
        <h1>${this.t('search_products')}</h1>
        <p>${this.t('welcome_subtitle')}</p>
      </div>

      <div class="search-container">
        <div class="search-box">
          <input 
            type="text" 
            id="search-input" 
            placeholder="${this.t('search_placeholder')}"
            onkeyup="app.performSearch()"
          >
          <select id="filter-type" onchange="app.performSearch()">
            <option value="">${this.t('filter_by_type')}</option>
            <option value="camera">📷 ${this.t('cameras')}</option>
            <option value="printer">🖨️ ${this.t('printers')}</option>
            <option value="lens">🔍 ${this.t('lenses')}</option>
            <option value="scanner">📄 ${this.t('scanners')}</option>
          </select>
          <button onclick="app.performSearch()">${this.t('search_products')}</button>
        </div>

        <div id="search-results"></div>
      </div>
    `;

    this.setupSearchListeners();
  }

  renderBuySell() {
    const container = document.getElementById('buy_sell-page');
    if (!container) return;

    container.innerHTML = `
      <h1 style="color: var(--primary-color); margin-bottom: 1.5rem;">
        ${this.t('buy_sell_title')}
      </h1>

      <button class="btn btn-primary" onclick="app.showAddListingForm()" style="margin-bottom: 2rem;">
        ➕ ${this.t('add_listing')}
      </button>

      <div id="add-listing-form" style="display: none; margin-bottom: 2rem;">
        <div class="settings-section">
          <h3>${this.t('add_listing')}</h3>
          <div class="form-group">
            <label>${this.t('product')}</label>
            <input type="text" id="listing-product" placeholder="${this.t('product')}">
          </div>
          <div class="form-group">
            <label>${this.t('price')}</label>
            <input type="number" id="listing-price" placeholder="${this.t('price')}">
          </div>
          <div class="form-group">
            <label>${this.t('condition')}</label>
            <select id="listing-condition">
              <option value="new">${this.t('new')}</option>
              <option value="used">${this.t('used')}</option>
            </select>
          </div>
          <div class="button-group">
            <button class="btn btn-primary" onclick="app.addListing()">
              ${this.t('add_listing')}
            </button>
            <button class="btn btn-secondary" onclick="app.hideAddListingForm()">
              ${this.t('cancel')}
            </button>
          </div>
        </div>
      </div>

      <div id="listings-container">
        ${this.listings.map((listing, index) => `
          <div class="listing-item">
            <div class="listing-header">
              <div>
                <div class="listing-name">
                  ${this.currentLanguage === 'ar' ? listing.product_ar : listing.product_en}
                </div>
                <div style="color: var(--dark-gray); font-size: 0.9rem;">
                  ${this.t('seller')}: ${listing.seller}
                </div>
              </div>
              <div class="listing-price">${listing.price} د.ا</div>
            </div>

            <div class="listing-description">
              ${this.t('condition')}: 
              <span style="font-weight: bold;">
                ${listing.condition === 'new' ? this.t('new') : this.t('used')}
              </span>
            </div>

            <div class="rating">
              <span class="stars">${'⭐'.repeat(Math.floor(listing.rating))}</span>
              <span>${listing.rating} / 5</span>
            </div>

            <div class="comments-section">
              <h4 style="color: var(--primary-color); margin-bottom: 1rem;">
                ${this.t('comments')}
              </h4>
              ${listing.comments.map(comment => `
                <div class="comment">
                  <div class="comment-user">${comment.user}</div>
                  <div class="comment-text">${comment.text}</div>
                  <div class="stars" style="font-size: 0.9rem;">
                    ${'⭐'.repeat(comment.rating)}
                  </div>
                </div>
              `).join('')}

              <div class="comment-form">
                <textarea 
                  placeholder="${this.t('add_comment')}"
                  id="comment-text-${index}"
                ></textarea>
                <button onclick="app.addComment(${index})">
                  ${this.t('add_comment')}
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderMap() {
    const container = document.getElementById('map-page');
    if (!container) return;

    container.innerHTML = `
      <h1 style="color: var(--primary-color); margin-bottom: 1.5rem;">
        🗺️ ${this.t('dealers_map')}
      </h1>

      <div class="map-container">
        <iframe 
          width="100%" 
          height="100%" 
          frameborder="0" 
          style="border:0" 
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d211.87!2d35.9284!3d31.9454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sCanon%20dealers%20Jordan!5e0!3m2!1sar!2sjo!4v1234567890" 
          allowfullscreen="" 
          loading="lazy" 
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>

      <h2 style="color: var(--primary-color); margin-top: 2rem; margin-bottom: 1.5rem;">
        📍 ${this.t('dealer_location')}
      </h2>

      <div class="dealers-list">
        ${appData.dealers.map(dealer => `
          <div class="dealer-card">
            <div class="dealer-name">
              ${this.currentLanguage === 'ar' ? dealer.name_ar : dealer.name_en}
            </div>
            <div class="dealer-info">
              <span class="dealer-info-icon">📍</span>
              <span>
                ${this.currentLanguage === 'ar' ? dealer.address_ar : dealer.address_en}
              </span>
            </div>
            <div class="dealer-info">
              <span class="dealer-info-icon">📞</span>
              <span>${dealer.phone}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderVideos() {
    const container = document.getElementById('videos-page');
    if (!container) return;

    const videos = JSON.parse(localStorage.getItem('videos')) || [];

    container.innerHTML = `
      <h1 style="color: var(--primary-color); margin-bottom: 0.5rem;">
        🎬 ${this.t('videos_title')}
      </h1>
      <p style="margin-bottom: 2rem; color: var(--dark-gray);">${this.t('videos_subtitle')}</p>

      <button class="btn btn-primary" onclick="app.showAddVideoForm()" style="margin-bottom: 2rem;">
        ➕ إضافة فيديو جديد
      </button>

      <div id="add-video-form" style="display: none; margin-bottom: 2rem;">
        <div class="settings-section">
          <h3>إضافة فيديو جديد</h3>
          <div class="form-group">
            <label>عنوان الفيديو</label>
            <input type="text" id="video-title" placeholder="عنوان الفيديو">
          </div>
          <div class="form-group">
            <label>رابط الفيديو (YouTube)</label>
            <input type="text" id="video-url" placeholder="https://youtube.com/...">
          </div>
          <div class="form-group">
            <label>الوصف</label>
            <textarea id="video-description" placeholder="وصف الفيديو" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: 8px; min-height: 80px;"></textarea>
          </div>
          <div class="form-group">
            <label>النوع</label>
            <select id="video-type">
              <option value="tutorial">درس تعليمي</option>
              <option value="review">مراجعة</option>
              <option value="tips">نصائح</option>
            </select>
          </div>
          <div class="button-group">
            <button class="btn btn-primary" onclick="app.addVideo()">
              إضافة الفيديو
            </button>
            <button class="btn btn-secondary" onclick="app.hideAddVideoForm()">
              إلغاء
            </button>
          </div>
        </div>
      </div>

      <div class="video-grid" id="videos-container">
        ${videos.length === 0 ? `
          <div class="no-results" style="grid-column: 1 / -1;">
            🎬 لا توجد فيديوهات حالياً. أضف فيديو جديد!
          </div>
        ` : videos.map((video, index) => `
          <div class="video-card">
            <div class="video-thumbnail" style="background: linear-gradient(135deg, var(--primary-color), var(--primary-light)); display: flex; align-items: center; justify-content: center; font-size: 3rem;">
              🎥
            </div>
            <div class="video-info">
              <div class="video-title">${video.title}</div>
              <span class="video-type">
                ${video.type === 'tutorial' ? 'درس تعليمي' : (video.type === 'review' ? 'مراجعة' : 'نصائح')}
              </span>
              <div class="video-duration" style="margin: 0.5rem 0; color: var(--dark-gray); font-size: 0.9rem;">${video.description}</div>
              <a href="${video.url}" target="_blank" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem; padding: 0.5rem; text-decoration: none; display: inline-block; text-align: center;">
                مشاهدة الفيديو
              </a>
              <button class="btn btn-danger" style="width: 100%; margin-top: 0.5rem; padding: 0.5rem;" onclick="app.deleteVideo(${index})">
                حذف
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  showAddVideoForm() {
    const form = document.getElementById('add-video-form');
    if (form) {
      form.style.display = 'block';
      form.scrollIntoView({ behavior: 'smooth' });
    }
  }

  hideAddVideoForm() {
    const form = document.getElementById('add-video-form');
    if (form) {
      form.style.display = 'none';
    }
  }

  addVideo() {
    const title = document.getElementById('video-title').value;
    const url = document.getElementById('video-url').value;
    const description = document.getElementById('video-description').value;
    const type = document.getElementById('video-type').value;

    if (!title || !url) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const videos = JSON.parse(localStorage.getItem('videos')) || [];
    videos.push({
      id: Date.now(),
      title,
      url,
      description,
      type
    });

    localStorage.setItem('videos', JSON.stringify(videos));
    alert('تم إضافة الفيديو بنجاح!');
    this.hideAddVideoForm();
    document.getElementById('video-title').value = '';
    document.getElementById('video-url').value = '';
    document.getElementById('video-description').value = '';
    this.renderVideos();
  }

  deleteVideo(index) {
    if (confirm('هل أنت متأكد من حذف هذا الفيديو؟')) {
      const videos = JSON.parse(localStorage.getItem('videos')) || [];
      videos.splice(index, 1);
      localStorage.setItem('videos', JSON.stringify(videos));
      this.renderVideos();
    }
  }

  renderAbout() {
    const container = document.getElementById('about-page');
    if (!container) return;

    container.innerHTML = `
      <div class="hero">
        <h1>ℹ️ ${this.t('about_canon_full')}</h1>
        <p>${this.t('canon_description')}</p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">
        <div class="about-section">
          <h3 style="color: var(--primary-color); margin-bottom: 1rem;">📖 ${this.t('company_history')}</h3>
          <p>تأسست شركة كانون عام 1937 وأصبحت من أكبر الشركات المصنعة للكاميرات والطابعات في العالم.</p>
        </div>

        <div class="about-section">
          <h3 style="color: var(--primary-color); margin-bottom: 1rem;">🎯 ${this.t('vision')}</h3>
          <p>رؤيتنا هي أن نكون الشركة الأولى في مجال التصوير والطباعة الرقمية عالمياً.</p>
        </div>

        <div class="about-section">
          <h3 style="color: var(--primary-color); margin-bottom: 1rem;">💎 ${this.t('values')}</h3>
          <p>الجودة والابتكار والاستدامة والخدمة العملاء هي قيمنا الأساسية.</p>
        </div>

        <div class="about-section">
          <h3 style="color: var(--primary-color); margin-bottom: 1rem;">🏆 ${this.t('achievements')}</h3>
          <p>حصلنا على عشرات الجوائز العالمية في الابتكار والجودة.</p>
        </div>

        <div class="about-section">
          <h3 style="color: var(--primary-color); margin-bottom: 1rem;">🌍 ${this.t('global_presence')}</h3>
          <p>نعمل في أكثر من 100 دولة حول العالم.</p>
        </div>

        <div class="about-section">
          <h3 style="color: var(--primary-color); margin-bottom: 1rem;">🚀 ${this.t('innovation')}</h3>
          <p>نستثمر بكثافة في البحث والتطوير لتقديم منتجات مبتكرة.</p>
        </div>
      </div>
    `;
  }

  renderTrips() {
    const container = document.getElementById('trips-page');
    if (!container) return;

    const trips = JSON.parse(localStorage.getItem('trips')) || [];

    container.innerHTML = `
      <h1 style="color: var(--primary-color); margin-bottom: 0.5rem;">
        ✈️ ${this.t('trips_title')}
      </h1>
      <p style="margin-bottom: 2rem; color: var(--dark-gray);">${this.t('trips_subtitle')}</p>

      <button class="btn btn-primary" onclick="app.showAddTripForm()" style="margin-bottom: 2rem;">
        ➕ إضافة رحلة جديدة
      </button>

      <div id="add-trip-form" style="display: none; margin-bottom: 2rem;">
        <div class="settings-section">
          <h3>إضافة رحلة جديدة</h3>
          <div class="form-group">
            <label>الوجهة</label>
            <input type="text" id="trip-destination" placeholder="مثال: البحر الميت">
          </div>
          <div class="form-group">
            <label>التاريخ</label>
            <input type="date" id="trip-date">
          </div>
          <div class="form-group">
            <label>عدد المشاركين</label>
            <input type="number" id="trip-participants" placeholder="5" min="1">
          </div>
          <div class="form-group">
            <label>نوع الكاميرة</label>
            <input type="text" id="trip-camera-type" placeholder="مثال: Canon EOS R5">
          </div>
          <div class="form-group">
            <label>سعر الإيجار (في اليوم)</label>
            <input type="number" id="trip-price" placeholder="50" min="1">
          </div>
          <div class="form-group">
            <label>التأمين</label>
            <select id="trip-insurance">
              <option value="yes">نعم</option>
              <option value="no">لا</option>
            </select>
          </div>
          <div class="form-group">
            <label>التوصيل</label>
            <select id="trip-delivery">
              <option value="yes">نعم</option>
              <option value="no">لا</option>
            </select>
          </div>
          <div class="form-group">
            <label>الوصف</label>
            <textarea id="trip-description" placeholder="وصف الرحلة والمميزات" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: 8px; min-height: 80px;"></textarea>
          </div>
          <div class="button-group">
            <button class="btn btn-primary" onclick="app.addTrip()">
              إضافة الرحلة
            </button>
            <button class="btn btn-secondary" onclick="app.hideAddTripForm()">
              إلغاء
            </button>
          </div>
        </div>
      </div>

      <div class="trips-grid" id="trips-container">
        ${trips.length === 0 ? `
          <div class="no-results" style="grid-column: 1 / -1;">
            ✈️ لا توجد رحلات حالياً. أضف رحلة جديدة!
          </div>
        ` : trips.map((trip, index) => `
          <div class="trip-card">
            <div class="trip-image" style="background: linear-gradient(135deg, var(--primary-color), var(--primary-light)); display: flex; align-items: center; justify-content: center; font-size: 3rem;">
              ✈️
            </div>
            <div class="trip-info">
              <div class="trip-destination">${trip.destination}</div>
              <div class="trip-details">📅 ${trip.date}</div>
              <div class="trip-details">👥 ${trip.participants} مشاركين</div>
              <div class="trip-details">📷 ${trip.cameraType}</div>
              <div class="trip-details">🛡️ التأمين: ${trip.insurance === 'yes' ? 'نعم' : 'لا'}</div>
              <div class="trip-details">🚚 التوصيل: ${trip.delivery === 'yes' ? 'نعم' : 'لا'}</div>
              <div class="trip-details" style="color: var(--dark-gray); font-size: 0.9rem; margin-top: 0.5rem;">${trip.description}</div>
              <div class="trip-price">
                💰 ${trip.price}د.ا في اليوم
              </div>
              <button class="btn btn-primary" style="width: 100%; margin-top: 0.5rem;">
                حجز الآن
              </button>
              <button class="btn btn-danger" style="width: 100%; margin-top: 0.5rem; padding: 0.5rem;" onclick="app.deleteTrip(${index})">
                حذف
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  showAddTripForm() {
    const form = document.getElementById('add-trip-form');
    if (form) {
      form.style.display = 'block';
      form.scrollIntoView({ behavior: 'smooth' });
    }
  }

  hideAddTripForm() {
    const form = document.getElementById('add-trip-form');
    if (form) {
      form.style.display = 'none';
    }
  }

  addTrip() {
    const destination = document.getElementById('trip-destination').value;
    const date = document.getElementById('trip-date').value;
    const participants = document.getElementById('trip-participants').value;
    const cameraType = document.getElementById('trip-camera-type').value;
    const price = document.getElementById('trip-price').value;
    const insurance = document.getElementById('trip-insurance').value;
    const delivery = document.getElementById('trip-delivery').value;
    const description = document.getElementById('trip-description').value;

    if (!destination || !date || !participants || !cameraType || !price) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const trips = JSON.parse(localStorage.getItem('trips')) || [];
    trips.push({
      id: Date.now(),
      destination,
      date,
      participants: parseInt(participants),
      cameraType,
      price: parseInt(price),
      insurance,
      delivery,
      description
    });

    localStorage.setItem('trips', JSON.stringify(trips));
    alert('تم إضافة الرحلة بنجاح!');
    this.hideAddTripForm();
    document.getElementById('trip-destination').value = '';
    document.getElementById('trip-date').value = '';
    document.getElementById('trip-participants').value = '';
    document.getElementById('trip-camera-type').value = '';
    document.getElementById('trip-price').value = '';
    document.getElementById('trip-description').value = '';
    this.renderTrips();
  }

  deleteTrip(index) {
    if (confirm('هل أنت متأكد من حذف هذه الرحلة؟')) {
      const trips = JSON.parse(localStorage.getItem('trips')) || [];
      trips.splice(index, 1);
      localStorage.setItem('trips', JSON.stringify(trips));
      this.renderTrips();
    }
  }

  renderCustomerService() {
    const container = document.getElementById('customer_service-page');
    if (!container) return;

    container.innerHTML = `
      <h1 style="color: var(--primary-color); margin-bottom: 1.5rem;">
        💬 ${this.t('customer_service_title')}
      </h1>

      <div class="survey-container">
        <h2 style="color: var(--primary-color); margin-bottom: 1rem;">
          ⭐ ${this.t('rate_experience')}
        </h2>
        <p style="margin-bottom: 1.5rem; color: var(--dark-gray);">
          ${this.t('your_feedback')}
        </p>

        <div class="form-group">
          <label>${this.t('rate_experience')}</label>
          <div class="rating-group">
            <button class="rating-btn" onclick="app.selectRating(1)">😞</button>
            <button class="rating-btn" onclick="app.selectRating(2)">😐</button>
            <button class="rating-btn" onclick="app.selectRating(3)">🙂</button>
            <button class="rating-btn" onclick="app.selectRating(4)">😊</button>
            <button class="rating-btn" onclick="app.selectRating(5)">😍</button>
          </div>
        </div>

        <div class="form-group">
          <label>${this.t('comments_feedback')}</label>
          <textarea 
            id="survey-comments" 
            placeholder="${this.t('comments_feedback')}"
            style="width: 100%; padding: 1rem; border: 2px solid var(--border-color); border-radius: 8px; min-height: 120px;"
          ></textarea>
        </div>

        <button class="btn btn-primary" onclick="app.submitSurvey()" style="width: 100%;">
          ${this.t('submit_feedback')}
        </button>
      </div>
    `;
  }

  renderSettings() {
    const container = document.getElementById('settings-page');
    if (!container) return;

    container.innerHTML = `
      <div class="settings-container">
        <h1 style="color: var(--primary-color); margin-bottom: 2rem;">
          ⚙️ ${this.t('settings_title')}
        </h1>

        ${!this.currentUser ? `
          <div class="settings-section">
            <h3>${this.t('account')}</h3>
            <div class="form-group">
              <label>${this.t('email')}</label>
              <input type="email" id="login-email" placeholder="${this.t('email')}">
            </div>
            <div class="form-group">
              <label>${this.t('password')}</label>
              <input type="password" id="login-password" placeholder="${this.t('password')}">
            </div>
            <div class="button-group">
              <button class="btn btn-primary" onclick="app.handleLogin()">
                ${this.t('login')}
              </button>
              <button class="btn btn-secondary" onclick="app.showRegisterForm()">
                ${this.t('register')}
              </button>
            </div>
          </div>
        ` : `
          <div class="settings-section">
            <h3>${this.t('account')}</h3>
            <p style="margin-bottom: 1rem;">
              <strong>${this.t('username')}:</strong> ${this.currentUser.username}
            </p>
            <p style="margin-bottom: 1.5rem;">
              <strong>${this.t('email')}:</strong> ${this.currentUser.email}
            </p>
            <button class="btn btn-danger" onclick="app.handleLogout()">
              ${this.t('logout')}
            </button>
          </div>
        `}

        <div class="settings-section">
          <h3>🎨 ${this.t('theme')}</h3>
          <div class="form-group">
            <label>📏 ${this.t('font_size')} (الحالي: ${this.fontSize})</label>
            <select id="font-size-select" onchange="app.updateFontSize(this.value)">
              <option value="14px" ${this.fontSize === '14px' ? 'selected' : ''}>صغير جداً (14px)</option>
              <option value="16px" ${this.fontSize === '16px' ? 'selected' : ''}>صغير (16px)</option>
              <option value="18px" ${this.fontSize === '18px' ? 'selected' : ''}>عادي (18px)</option>
              <option value="20px" ${this.fontSize === '20px' ? 'selected' : ''}>كبير (20px)</option>
              <option value="22px" ${this.fontSize === '22px' ? 'selected' : ''}>كبير جداً (22px)</option>
            </select>
          </div>
        </div>

        <div class="settings-section">
          <h3>${this.t('colors')}</h3>
          <p style="margin-bottom: 1.5rem; color: var(--dark-gray);">اختر الألوان المفضلة لديك:</p>
          <div class="color-picker-group">
            <div class="form-group">
              <label>${this.t('primary_color')} (اللون الأساسي)</label>
              <div class="color-input">
                <input 
                  type="color" 
                  id="primary-color" 
                  value="${this.userColors.primary}"
                  onchange="app.updateColor('primary', this.value)"
                >
                <span id="primary-color-value" style="margin-right: 0.5rem;">${this.userColors.primary}</span>
              </div>
            </div>
            <div class="form-group">
              <label>${this.t('secondary_color')} (اللون الثانوي)</label>
              <div class="color-input">
                <input 
                  type="color" 
                  id="secondary-color" 
                  value="${this.userColors.secondary}"
                  onchange="app.updateColor('secondary', this.value)"
                >
                <span id="secondary-color-value" style="margin-right: 0.5rem;">${this.userColors.secondary}</span>
              </div>
            </div>
            <div class="form-group">
              <label>${this.t('accent_color')} (لون التمييز)</label>
              <div class="color-input">
                <input 
                  type="color" 
                  id="accent-color" 
                  value="${this.userColors.accent}"
                  onchange="app.updateColor('accent', this.value)"
                >
                <span id="accent-color-value" style="margin-right: 0.5rem;">${this.userColors.accent}</span>
              </div>
            </div>
          </div>
          <button class="btn btn-primary" onclick="app.resetColors()" style="margin-top: 1rem;">
            🔄 استعادة الألوان الافتراضية
          </button>
        </div>
      </div>
    `;
  }

  // ============================================
  // وظائف مساعدة
  // ============================================

  setupEventListeners() {
    document.querySelectorAll('nav a[data-page]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.showPage(link.dataset.page);
      });
    });

    const langToggle = document.querySelector('.lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => this.toggleLanguage());
    }

    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
      loginBtn.addEventListener('click', () => this.showLoginModal());
    }

    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.handleLogout());
    }

    document.addEventListener('click', (e) => {
      const modal = document.getElementById('login-modal');
      if (modal && e.target === modal) {
        this.closeLoginModal();
      }
    });
  }

  addCardHoverEffects() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px) scale(1.02)';
      });

      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
    });
  }

  performSearch() {
    const searchInput = document.getElementById('search-input');
    const filterType = document.getElementById('filter-type');
    const query = searchInput.value.toLowerCase();
    const typeFilter = filterType ? filterType.value : '';
    const resultsContainer = document.getElementById('search-results');

    if (query.length === 0 && !typeFilter) {
      resultsContainer.innerHTML = '';
      return;
    }

    let results = appData.products.filter(product => {
      const name = this.currentLanguage === 'ar' ? product.name_ar : product.name_en;
      const desc = this.currentLanguage === 'ar' ? product.description_ar : product.description_en;
      const matchesQuery = name.toLowerCase().includes(query) || desc.toLowerCase().includes(query);
      const matchesType = !typeFilter || product.type === typeFilter;
      return matchesQuery && matchesType;
    });

    if (results.length === 0) {
      resultsContainer.innerHTML = `<div class="no-results">🔍 ${this.t('no_results')}</div>`;
      return;
    }

    resultsContainer.innerHTML = results.map(product => `
      <div class="product-item">
        <div class="product-header">
          <div>
            <div class="product-name">
              ${this.currentLanguage === 'ar' ? product.name_ar : product.name_en}
            </div>
            <div style="color: var(--dark-gray); font-size: 0.9rem;">
              ${product.image}
            </div>
          </div>
          <div class="product-price">${product.price} د.ا</div>
        </div>
        <div class="product-description">
          ${this.currentLanguage === 'ar' ? product.description_ar : product.description_en}
        </div>
      </div>
    `).join('');
  }

  setupSearchListeners() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.focus();
    }
  }

  showAddListingForm() {
    const form = document.getElementById('add-listing-form');
    if (form) {
      form.style.display = 'block';
      form.scrollIntoView({ behavior: 'smooth' });
    }
  }

  hideAddListingForm() {
    const form = document.getElementById('add-listing-form');
    if (form) {
      form.style.display = 'none';
    }
  }

  addListing() {
    const product = document.getElementById('listing-product').value;
    const price = document.getElementById('listing-price').value;
    const condition = document.getElementById('listing-condition').value;

    if (!product || !price) {
      alert(this.t('error'));
      return;
    }

    const newListing = {
      id: this.listings.length + 1,
      product_ar: product,
      product_en: product,
      seller: this.currentUser ? this.currentUser.username : 'مستخدم',
      price: parseFloat(price),
      condition: condition,
      rating: 0,
      comments: []
    };

    this.listings.push(newListing);
    localStorage.setItem('listings', JSON.stringify(this.listings));

    alert(this.t('success'));
    this.hideAddListingForm();
    this.renderBuySell();
  }

  addComment(listingIndex) {
    const textarea = document.getElementById(`comment-text-${listingIndex}`);
    const text = textarea.value;

    if (!text) {
      alert(this.t('error'));
      return;
    }

    if (!this.listings[listingIndex].comments) {
      this.listings[listingIndex].comments = [];
    }

    this.listings[listingIndex].comments.push({
      user: this.currentUser ? this.currentUser.username : 'مستخدم',
      text: text,
      rating: 5
    });

    localStorage.setItem('listings', JSON.stringify(this.listings));
    this.renderBuySell();
  }

  selectRating(rating) {
    document.querySelectorAll('.rating-btn').forEach(btn => {
      btn.classList.remove('selected');
    });
    event.target.classList.add('selected');
    this.currentRating = rating;
  }

  submitSurvey() {
    const comments = document.getElementById('survey-comments').value;
    const rating = this.currentRating || 0;

    if (rating === 0) {
      alert('يرجى تقييم تجربتك');
      return;
    }

    const survey = {
      id: Date.now(),
      rating: rating,
      comments: comments,
      date: new Date().toLocaleDateString()
    };

    this.surveys.push(survey);
    localStorage.setItem('surveys', JSON.stringify(this.surveys));

    alert('شكراً لملاحظاتك!');
    this.renderCustomerService();
  }

  showLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
      modal.classList.add('active');
    }
  }

  closeLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
      modal.classList.remove('active');
    }
  }

  handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
      alert(this.t('error'));
      return;
    }

    const result = this.login(email, password);
    alert(result.message);

    if (result.success) {
      this.closeLoginModal();
      this.updateUIForUser();
    }
  }

  handleLogout() {
    this.logout();
    alert(this.t('success'));
    this.showPage('home');
  }

  showRegisterForm() {
    const modal = document.getElementById('login-modal');
    const form = document.querySelector('.login-form');

    if (form) {
      form.innerHTML = `
        <span class="close-btn" onclick="app.closeLoginModal()">&times;</span>
        <h2>${this.t('register')}</h2>
        <div class="form-group">
          <label>${this.t('username')}</label>
          <input type="text" id="register-username" placeholder="${this.t('username')}">
        </div>
        <div class="form-group">
          <label>${this.t('email')}</label>
          <input type="email" id="register-email" placeholder="${this.t('email')}">
        </div>
        <div class="form-group">
          <label>${this.t('password')}</label>
          <input type="password" id="register-password" placeholder="${this.t('password')}">
        </div>
        <button class="btn btn-primary" onclick="app.handleRegister()" style="width: 100%; margin-top: 1rem;">
          ${this.t('register')}
        </button>
      `;
    }
  }

  handleRegister() {
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    if (!username || !email || !password) {
      alert(this.t('error'));
      return;
    }

    const result = this.register(username, email, password);
    alert(result.message);

    if (result.success) {
      this.closeLoginModal();
    }
  }

  resetColors() {
    this.userColors = {
      primary: '#DC143C',
      secondary: '#FFFFFF',
      accent: '#000000'
    };
    this.applyUserColors();
    this.renderSettings();
    alert(this.t('success'));
  }
}

// تهيئة التطبيق عند تحميل الصفحة
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new CanonApp();
});
