/* =========================================
   KIVORA OS - Centralized State & Data Engine
   ========================================= */

const KIVORA_KEYS = {
  MENU: 'kivora_menu_v1',
  ORDERS: 'kivora_orders_v1',
  BOOKINGS: 'kivora_bookings_v1',
  BRANCHES: 'kivora_branches_v1'
};

const DEFAULT_BRANCHES = [
  { id: 'BR-01', name: 'فرع الزمالك - النيل', status: 'مفتوح الآن', tables: 24 },
  { id: 'BR-02', name: 'فرع التجمع الخامس - كايرو فيستيفال', status: 'مفتوح الآن', tables: 32 },
  { id: 'BR-03', name: 'فرع الشيخ زايد - أركان', status: 'مفتوح الآن', tables: 18 }
];

const DEFAULT_MENU = [
  { id: 'ITM-101', name: 'سماش برجر ترافل مزدوج', category: 'وجبات رئيسية', price: 245, prepTime: '14 دقيقة', desc: 'شريحتين لحم أنجوس مشوي مع صوص الترافل الأسود وجبنة شيدر معتقة.' },
  { id: 'ITM-102', name: 'ريزوتو مشروم بري وبارميزان', category: 'وجبات رئيسية', price: 220, prepTime: '18 دقيقة', desc: 'أرز أربوريو إيطالي مطهو ببطء مع تشكيلة فطر بري وجبنة بارميزان.' },
  { id: 'ITM-103', name: 'ستيك ريب آي مشوي (300 جم)', category: 'وجبات رئيسية', price: 460, prepTime: '22 دقيقة', desc: 'قطعة ريب آي طازجة مع زبدة الأعشاب وبطاطس مهروسة.' },
  { id: 'ITM-104', name: 'سبانيش لاتيه مثلج', category: 'مشروبات وقهوة', price: 85, prepTime: '4 دقائق', desc: 'إسبريسو مزدوج محمص بعناية مع حليب مكثف وثلج.' },
  { id: 'ITM-105', name: 'موهيتو باشن فروت ونعناع', category: 'مشروبات وقهوة', price: 90, prepTime: '5 دقائق', desc: 'مزيج منعش من الباشن فروت الطازج وأوراق النعناع والصودا.' },
  { id: 'ITM-106', name: 'تشيز كيك سان سيباستيان', category: 'حلويات', price: 135, prepTime: '3 دقائق', desc: 'تشيز كيك إسباني مخبوز يقدم مع صوص شوكولاتة بلجيكية داكنة.' }
];

const DEFAULT_ORDERS = [
  {
    id: 'ORD-841',
    branch: 'فرع الزمالك - النيل',
    table: 'طاولة 04',
    customer: 'أحمد محمود',
    items: [
      { name: 'سماش برجر ترافل مزدوج', qty: 2, price: 245 },
      { name: 'سبانيش لاتيه مثلج', qty: 2, price: 85 }
    ],
    total: 660,
    status: 'preparing', // new | preparing | ready
    createdAt: 'منذ 6 دقائق'
  },
  {
    id: 'ORD-842',
    branch: 'فرع التجمع الخامس - كايرو فيستيفال',
    table: 'طاولة 11',
    customer: 'سارة خالد',
    items: [
      { name: 'ستيك ريب آي مشوي (300 جم)', qty: 1, price: 460 },
      { name: 'موهيتو باشن فروت ونعناع', qty: 1, price: 90 }
    ],
    total: 550,
    status: 'new',
    createdAt: 'منذ دقيقتين'
  }
];

const DEFAULT_BOOKINGS = [
  { id: 'BKG-301', customer: 'كريم عادل', phone: '01012345678', branch: 'فرع الزمالك - النيل', date: '2026-11-28', time: '20:30', guests: 4, status: 'مؤكد' },
  { id: 'BKG-302', customer: 'نور الدين طارق', phone: '01198765432', branch: 'فرع الشيخ زايد - أركان', date: '2026-11-28', time: '21:15', guests: 2, status: 'مؤكد' }
];

function initKivoraStore() {
  if (!localStorage.getItem(KIVORA_KEYS.BRANCHES)) {
    localStorage.setItem(KIVORA_KEYS.BRANCHES, JSON.stringify(DEFAULT_BRANCHES));
  }
  if (!localStorage.getItem(KIVORA_KEYS.MENU)) {
    localStorage.setItem(KIVORA_KEYS.MENU, JSON.stringify(DEFAULT_MENU));
  }
  if (!localStorage.getItem(KIVORA_KEYS.ORDERS)) {
    localStorage.setItem(KIVORA_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
  }
  if (!localStorage.getItem(KIVORA_KEYS.BOOKINGS)) {
    localStorage.setItem(KIVORA_KEYS.BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
  }
}

const KivoraDB = {
  getBranches: () => JSON.parse(localStorage.getItem(KIVORA_KEYS.BRANCHES) || '[]'),
  getMenu: () => JSON.parse(localStorage.getItem(KIVORA_KEYS.MENU) || '[]'),
  saveMenu: (menu) => localStorage.setItem(KIVORA_KEYS.MENU, JSON.stringify(menu)),

  getOrders: () => JSON.parse(localStorage.getItem(KIVORA_KEYS.ORDERS) || '[]'),
  saveOrders: (orders) => localStorage.setItem(KIVORA_KEYS.ORDERS, JSON.stringify(orders)),

  getBookings: () => JSON.parse(localStorage.getItem(KIVORA_KEYS.BOOKINGS) || '[]'),
  saveBookings: (bookings) => localStorage.setItem(KIVORA_KEYS.BOOKINGS, JSON.stringify(bookings)),

  resetDemo: () => {
    localStorage.setItem(KIVORA_KEYS.BRANCHES, JSON.stringify(DEFAULT_BRANCHES));
    localStorage.setItem(KIVORA_KEYS.MENU, JSON.stringify(DEFAULT_MENU));
    localStorage.setItem(KIVORA_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
    localStorage.setItem(KIVORA_KEYS.BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
  }
};

function showToast(msg) {
  let toast = document.getElementById('kivora-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'kivora-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

initKivoraStore();
