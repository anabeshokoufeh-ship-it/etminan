export type CategoryId = 'all' | 'suit' | 'blazer' | 'trousers' | 'accessory';

export type ImageFitMode = 'cover' | 'contain';

export interface ProductImage {
  src: string;
  alt: string;
  fit: ImageFitMode;
  position?: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  tag?: string;
  isFeatured: boolean;
  fabric: string;
  fit: string;
  origin: string;
  care: string[];
  details: string[];
  sizes: string[];
  colors: ProductColor[];
  image: ProductImage;
  gallery: ProductImage[];
}

export interface Branch {
  id: string;
  name: string;
  district: string;
  address: string;
  phone: string;
  displayPhone: string;
  hours: string;
}

export interface CategoryOption {
  id: CategoryId;
  label: string;
}

export interface HeritageMilestone {
  year: string;
  title: string;
  description: string;
}

export interface CraftDetail {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: ProductImage;
}

export const BRAND_LOGO = '/assets/aistudio/logo__13__ad5e4527.png';
export const HERO_CAMPAIGN_IMAGE = '/assets/aistudio/IMG_0413_b55e67d6.JPG';
export const FREE_SHIPPING_THRESHOLD = 5_000_000;

export const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'همه محصولات' },
  { id: 'suit', label: 'کت و شلوار' },
  { id: 'blazer', label: 'کت تک' },
  { id: 'trousers', label: 'شلوار فاستونی' },
  { id: 'accessory', label: 'اکسسوری' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'suit-charcoal-classic',
    code: 'ET-1405-01',
    title: 'کت و شلوار فاستونی ذغالی کلاسیک',
    subtitle: 'با سنجاق سینه میناکاری نشان اطمینان',
    category: 'suit',
    categoryLabel: 'کت و شلوار',
    price: 12_800_000,
    tag: 'کالکشن جدید',
    isFeatured: true,
    fabric: 'فاستونی پشمی ۴۵٪ پشم مرینوس (مطهری)',
    fit: 'مدرن فیت · یقه برگردان کلاسیک',
    origin: 'دوخت کارخانه تخصصی اطمینان · مشهد',
    care: ['فقط خشکشویی تخصصی', 'اتو با بخار غیرمستقیم', 'نگهداری با کاور تنفس‌پذیر و چوب‌لباسی شانه‌دار'],
    details: [
      'سنجاق سینه میناکاری اختصاصی اطمینان روی یقه',
      'پوشت و کراوات ست با بافت هم‌خوان',
      'آستر داخلی تنفس‌پذیر برای استفاده طولانی‌مدت در جلسات',
      'شلوار راسته با کمر تقویت‌شده و دوخت دقیق',
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴', '۵۶'],
    colors: [
      { name: 'ذغالی', hex: '#383A3E' },
      { name: 'سرمه‌ای تیره', hex: '#1B2A41' },
    ],
    image: {
      src: '/assets/aistudio/IMG_0542_bfd858e5.JPG',
      alt: 'نمای نزدیک کت و شلوار فاستونی ذغالی اطمینان با سنجاق سینه و کراوات ست',
      fit: 'cover',
      position: 'object-center',
    },
    gallery: [
      {
        src: '/assets/aistudio/IMG_0542_bfd858e5.JPG',
        alt: 'بافت پارچه و یقه کت ذغالی اطمینان',
        fit: 'cover',
        position: 'object-center',
      },
      {
        src: '/assets/aistudio/IMG_0413_b55e67d6.JPG',
        alt: 'نمای کامل ست سرمه‌ای و خاکستری اطمینان',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/470_2e9cfea2.jpg',
        alt: 'جزئیات دکمه حکاکی‌شده اطمینان',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'trousers-taupe-worsted',
    code: 'ET-1405-02',
    title: 'شلوار فاستونی طوسی گرم',
    subtitle: 'پلاک فلزی ETMINAN و گلدوزی اختصاصی',
    category: 'trousers',
    categoryLabel: 'شلوار فاستونی',
    price: 3_450_000,
    tag: 'پرفروش',
    isFeatured: true,
    fabric: 'فاستونی ظریف چهارفصل · بافت مورب',
    fit: 'اسلیم کلاسیک · فاق استاندارد',
    origin: 'دوخت کارخانه تخصصی اطمینان · مشهد',
    care: ['خشکشویی یا شستشوی ملایم با آب سرد', 'اتو از پشت پارچه با دمای متوسط'],
    details: [
      'نشان گلدوزی هم‌رنگ پارچه زیر کمر',
      'پلاک فلزی برنزی با حکاکی ETMINAN بالای جیب',
      'نوار کمر ضدلغزش برای ایستایی کامل پیراهن',
      'مناسب ست کردن با کت تک سرمه‌ای، مشکی و طوسی',
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴', '۵۶'],
    colors: [
      { name: 'طوسی گرم', hex: '#9D8E80' },
      { name: 'خاکستری', hex: '#5E6063' },
    ],
    image: {
      src: '/assets/aistudio/IMG_9917_15001186.JPG',
      alt: 'شلوار فاستونی طوسی گرم اطمینان با نشان گلدوزی و پلاک فلزی',
      fit: 'cover',
      position: 'object-center',
    },
    gallery: [
      {
        src: '/assets/aistudio/IMG_9917_15001186.JPG',
        alt: 'نمای بافت و پلاک فلزی شلوار فاستونی اطمینان',
        fit: 'cover',
        position: 'object-center',
      },
      {
        src: '/assets/aistudio/D_10094988.jpg',
        alt: 'استایل کامل کت و شلوار با پیراهن مشکی',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'blazer-obsidian-merino',
    code: 'ET-1405-03',
    title: 'کت رسمی مشکی بافت ریز',
    subtitle: 'ایستایی ساختارمند مناسب مراسم و مجالس',
    category: 'blazer',
    categoryLabel: 'کت تک',
    price: 8_950_000,
    isFeatured: true,
    fabric: 'پارچه پشم و ویسکوز ضدچروک گرید A',
    fit: 'کلاسیک مدرن · چاک‌دار از پشت',
    origin: 'دوخت کارخانه تخصصی اطمینان · مشهد',
    care: ['فقط خشکشویی', 'بخاردهی سبک جهت بازیابی ایستایی سرشانه'],
    details: [
      'جیب پاکتی دقیق با دوخت مخفی هم‌سطح بافت پارچه',
      'برش سرشانه ساختارمند بدون افتادگی در گذر زمان',
      'قابلیت ست شدن با پیراهن سفید رسمی یا یقه اسکی',
      'مناسب استفاده در مراسم رسمی، جلسات مهم و اداری',
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴', '۵۶'],
    colors: [{ name: 'مشکی پرکلاغی', hex: '#18191B' }],
    image: {
      src: '/assets/aistudio/IMG_9926_a74a4759.PNG',
      alt: 'نمای نزدیک آستین و جیب پاکتی کت رسمی مشکی اطمینان',
      fit: 'cover',
      position: 'object-center',
    },
    gallery: [
      {
        src: '/assets/aistudio/IMG_9931_bf8c3e0e.JPG',
        alt: 'پوستر تایپوگرافی کت رسمی مشکی اطمینان Built To Last',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/IMG_9926_a74a4759.PNG',
        alt: 'جزئیات بافت پارچه کت مشکی اطمینان',
        fit: 'cover',
        position: 'object-center',
      },
      {
        src: '/assets/aistudio/IMG_0542_bfd858e5.JPG',
        alt: 'مقایسه بافت کت رسمی اطمینان',
        fit: 'cover',
      },
    ],
  },
  {
    id: 'suit-slate-editorial',
    code: 'ET-1405-04',
    title: 'ست کت و شلوار خاکستری مدرن',
    subtitle: 'استایل رسمی چهارفصل با پیراهن مشکی',
    category: 'suit',
    categoryLabel: 'کت و شلوار',
    price: 13_400_000,
    tag: 'ویژه فصل',
    isFeatured: true,
    fabric: 'فاستونی شانل ریزبافت · مقاوم در برابر چروک',
    fit: 'مدرن فیت · تک دکمه و دو دکمه',
    origin: 'دوخت کارخانه تخصصی اطمینان · مشهد',
    care: ['خشکشویی تخصصی', 'نگهداری دور از رطوبت مستقیم'],
    details: [
      'بافت ریز شطرنجی خاکستری با عمق رنگ بالا',
      'دوخت تمیز جیب‌های مورب و پلاک فلزی ETMINAN',
      'آستر داخلی طرح‌دار انحصاری مجموعه اطمینان',
      'انتخابی متعادل برای مدیران، استایل کاری و مهمانی',
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴', '۵۶'],
    colors: [
      { name: 'خاکستری', hex: '#5D6065' },
      { name: 'ذغالی', hex: '#383A3E' },
    ],
    image: {
      src: '/assets/aistudio/D_10094988.jpg',
      alt: 'پوستر کالکشن ست کت و شلوار خاکستری مدرن اطمینان با کمربند چرمی',
      fit: 'contain',
    },
    gallery: [
      {
        src: '/assets/aistudio/D_10094988.jpg',
        alt: 'پوستر ست خاکستری مدرن اطمینان',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/470_2e9cfea2.jpg',
        alt: 'جزئیات دکمه و آستر کت خاکستری',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/C_318be3e5.jpg',
        alt: 'جزئیات کمربند چرمی ست شده',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'suit-ceremonial-button',
    code: 'ET-1405-05',
    title: 'کت تک و جلیقه مجلسی ذغالی',
    subtitle: 'دکمه‌های اختصاصی حکاکی‌شده ETMINAN',
    category: 'blazer',
    categoryLabel: 'کت تک',
    price: 9_600_000,
    isFeatured: true,
    fabric: 'فاستونی پشم شانه شده · ظرافت بالا',
    fit: 'مدرن فیت · یقه برگردان متعادل',
    origin: 'دوخت کارخانه تخصصی اطمینان · مشهد',
    care: ['فقط خشکشویی', 'از اتوکشی مستقیم روی دکمه‌ها پرهیز شود'],
    details: [
      'دکمه‌های فلزی مات حکاکی‌شده با نام ETMINAN',
      'پوکه و سجاف داخلی طرح‌دار با دوخت تمیز',
      'جیب‌های بغل درپوش‌دار با زاویه مهندسی‌شده',
      'دوخت مقاوم برای فرم‌دهی ماندگار در ناحیه سینه و کمر',
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴', '۵۶'],
    colors: [{ name: 'خاکستری ذغالی', hex: '#4B4E52' }],
    image: {
      src: '/assets/aistudio/470_2e9cfea2.jpg',
      alt: 'نمای نزدیک دکمه اختصاصی حکاکی‌شده ETMINAN روی کت ذغالی',
      fit: 'contain',
    },
    gallery: [
      {
        src: '/assets/aistudio/470_2e9cfea2.jpg',
        alt: 'دکمه حکاکی‌شده ETMINAN روی کت خاکستری',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/IMG_0542_bfd858e5.JPG',
        alt: 'نمای یقه و سنجاق سینه',
        fit: 'cover',
      },
    ],
  },
  {
    id: 'belt-leather-signature',
    code: 'ET-1405-06',
    title: 'کمربند چرم طبیعی با سگک ریلی',
    subtitle: 'سگک فلزی مات با حکاکی نشان اطمینان',
    category: 'accessory',
    categoryLabel: 'اکسسوری',
    price: 1_950_000,
    isFeatured: true,
    fabric: 'چرم طبیعی گاوی بافت‌دار (پبله)',
    fit: 'عرض ۳.۲ سانتی‌متر · قابل تنظیم دقیق',
    origin: 'تولید اختصاصی اکسسوری اطمینان',
    care: ['نگهداری دور از رطوبت و حرارت مستقیم', 'واکس و نرم‌کننده چرم طبیعی هر ۶ ماه'],
    details: [
      'سگک اتوماتیک ریلی به رنگ دودی مات با نشان اطمینان',
      'چرم طبیعی دولایه مقاوم در برابر ترک و پوسته‌شدن',
      'عرض استاندارد برای عبور راحت از پل شلوار فاستونی',
      'عرضه در جعبه هدیه رسمی پوشاک اطمینان',
    ],
    sizes: ['۹۵', '۱۰۰', '۱۰۵', '۱۱۰', '۱۱۵', '۱۲۰'],
    colors: [{ name: 'مشکی مات', hex: '#202124' }],
    image: {
      src: '/assets/aistudio/C_318be3e5.jpg',
      alt: 'کمربند چرم طبیعی مشکی اطمینان با سگک فلزی حکاکی‌شده روی شلوار فاستونی',
      fit: 'contain',
    },
    gallery: [
      {
        src: '/assets/aistudio/C_318be3e5.jpg',
        alt: 'کمربند چرم طبیعی با سگک ریلی اطمینان',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/D_10094988.jpg',
        alt: 'نمای ست‌شده کمربند با کت و شلوار خاکستری',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'suit-navy-executive',
    code: 'ET-1405-07',
    title: 'ست کامل کت و شلوار سرمه‌ای اداری و دامادی',
    subtitle: 'همراه با پیراهن، کراوات و شلوار ست',
    category: 'suit',
    categoryLabel: 'کت و شلوار',
    price: 14_200_000,
    tag: 'پیشنهاد ویژه',
    isFeatured: false,
    fabric: 'فاستونی مرغوب جامعه و مطهری · تنفس بالا',
    fit: 'مدرن کلاسیک · مناسب استفاده رسمی و سازمانی',
    origin: 'دوخت کارخانه تخصصی اطمینان · مشهد',
    care: ['فقط خشکشویی', 'استفاده از کاور پارچه‌ای ارائه شده در بسته‌بندی'],
    details: [
      'رنگ سرمه‌ای اصیل با قابلیت ست شدن با کفش مشکی و عسلی',
      'موجود برای سفارش تک و همچنین سفارش عمده سازمانی',
      'دوخت تمیز سرشانه و جیب پاکتی تقویت‌شده',
      'تحویل در ساک دستی رسمی پوشاک اطمینان',
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴', '۵۶'],
    colors: [
      { name: 'سرمه‌ای', hex: '#1B2A41' },
      { name: 'خاکستری', hex: '#5D6065' },
    ],
    image: {
      src: '/assets/aistudio/IMG_0413_b55e67d6.JPG',
      alt: 'ست کت و شلوار سرمه‌ای و خاکستری اطمینان روی مانکن چوبی به همراه ساک دستی رسمی',
      fit: 'contain',
    },
    gallery: [
      {
        src: '/assets/aistudio/IMG_0413_b55e67d6.JPG',
        alt: 'نمای کامل دو ست سرمه‌ای و خاکستری اطمینان',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/IMG_0542_bfd858e5.JPG',
        alt: 'نمای نزدیک یقه و سنجاق سینه',
        fit: 'cover',
      },
    ],
  },
];

export const CRAFT_DETAILS: CraftDetail[] = [
  {
    id: 'craft-lapel',
    number: '۰۱',
    title: 'یقه ساختارمند و سنجاق میناکاری',
    subtitle: 'جزئیات امضای اطمینان',
    description:
      'لایی‌کاری چندمرحله‌ای یقه باعث می‌شود فرم برگردان کت در طول روز ثابت بماند و سنجاق سینه میناکاری اطمینان هویت بصری برند را تکمیل کند.',
    image: {
      src: '/assets/aistudio/IMG_0542_bfd858e5.JPG',
      alt: 'جزئیات یقه و سنجاق سینه میناکاری اطمینان',
      fit: 'cover',
      position: 'object-center',
    },
  },
  {
    id: 'craft-hardware',
    number: '۰۲',
    title: 'پلاک فلزی و گلدوزی نشان',
    subtitle: 'شناسنامه ماندگاری لباس',
    description:
      'شلوارهای فاستونی اطمینان با پارچه‌های چهارفصل تنفس‌پذیر، پلاک فلزی حکاکی‌شده و گلدوزی هم‌رنگ پارچه در کارخانه مشهد تکمیل می‌شوند.',
    image: {
      src: '/assets/aistudio/IMG_9917_15001186.JPG',
      alt: 'جزئیات پلاک فلزی و نشان گلدوزی شلوار فاستونی اطمینان',
      fit: 'cover',
      position: 'object-center',
    },
  },
  {
    id: 'craft-weave',
    number: '۰۳',
    title: 'تراکم بافت و دوخت دقیق',
    subtitle: 'انتخاب پارچه بدون چروک‌پذیری بالا',
    description:
      'از انتخاب الیاف پشم و ویسکوز تا لبه‌دوزی دقیق جیب‌های پاکتی، هر قطعه پیش از بسته‌بندی نهایی در واحد کنترل کیفیت بررسی می‌شود.',
    image: {
      src: '/assets/aistudio/IMG_9926_a74a4759.PNG',
      alt: 'بافت نزدیک پارچه و جیب پاکتی کت مشکی اطمینان',
      fit: 'cover',
      position: 'object-center',
    },
  },
];

export const HERITAGE_TIMELINE: HeritageMilestone[] = [
  {
    year: '۱۳۳۲',
    title: 'آغاز در کارگاه دوزندگی مشهد',
    description:
      'نخستین سنگ بنای پوشاک اطمینان توسط نسل اول خانواده حسین‌پور حجار با تمرکز بر دوخت سفارشی و دقت در الگو نهاده شد.',
  },
  {
    year: '۱۳۷۲',
    title: 'توسعه صنعتی و گسترش خط تولید',
    description:
      'با ورود مدیریت نسل جدید (جواد حسین‌پور) و تجهیز کارخانه با ماشین‌آلات پیشرفته، تولید انبوه کت و شلوار با استاندارد کلاسیک آغاز شد.',
  },
  {
    year: 'امروز',
    title: 'بیش از ۱۰۰۰ متر زیربنا و ۳ شعبه فعال',
    description:
      'عرضه مستقیم از کارخانه تا سه شعبه تخصصی مشهد و ارائه خدمات دوخت و تأمین لباس سازمانی برای شرکت‌ها و ارگان‌های کشور.',
  },
];

export const BRANCHES: Branch[] = [
  {
    id: 'moallem',
    name: 'شعبه معلم',
    district: 'بلوار معلم',
    address: 'مشهد، بلوار معلم، چهارراه دانش‌آموز، جنب معلم ۴۱',
    phone: '05138909156',
    displayPhone: '۰۵۱-۳۸۹۰۹۱۵۶',
    hours: 'همه‌روزه ۱۰:۰۰ تا ۱۳:۳۰ · ۱۷:۰۰ تا ۲۲:۰۰',
  },
  {
    id: 'sayyad',
    name: 'شعبه صیاد شیرازی',
    district: 'بلوار صیاد شیرازی',
    address: 'مشهد، بلوار صیاد شیرازی، بین صیاد ۸ و ۱۰ (جنب صیاد ۱۰)',
    phone: '05138918390',
    displayPhone: '۰۵۱-۳۸۹۱۸۳۹۰',
    hours: 'همه‌روزه ۱۰:۰۰ تا ۱۳:۳۰ · ۱۷:۰۰ تا ۲۲:۰۰',
  },
  {
    id: 'hashemiyeh',
    name: 'شعبه هاشمیه',
    district: 'بلوار هاشمیه',
    address: 'مشهد، بلوار هاشمیه، نبش هاشمیه ۳۷',
    phone: '05138838296',
    displayPhone: '۰۵۱-۳۸۸۳۸۲۹۶',
    hours: 'همه‌روزه ۱۰:۳۰ تا ۱۴:۰۰ · ۱۷:۰۰ تا ۲۲:۳۰',
  },
];

export const SIZE_CHART = [
  { size: '۴۶', chest: '۹۲ - ۹۶', waist: '۸۰ - ۸۴', shoulder: '۴۴', length: '۷۲' },
  { size: '۴۸', chest: '۹۶ - ۱۰۰', waist: '۸۴ - ۸۸', shoulder: '۴۵.۵', length: '۷۳.۵' },
  { size: '۵۰', chest: '۱۰۰ - ۱۰۴', waist: '۸۸ - ۹۲', shoulder: '۴۷', length: '۷۵' },
  { size: '۵۲', chest: '۱۰۴ - ۱۰۸', waist: '۹۲ - ۹۶', shoulder: '۴۸.۵', length: '۷۶' },
  { size: '۵۴', chest: '۱۰۸ - ۱۱۲', waist: '۹۶ - ۱۰۲', shoulder: '۵۰', length: '۷۷' },
  { size: '۵۶', chest: '۱۱۲ - ۱۱۶', waist: '۱۰۲ - ۱۰۸', shoulder: '۵۱.۵', length: '۷۸' },
];
