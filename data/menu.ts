export type MenuItem = {
  id: number;
  category: string;
  title: string;
  description: string;
  price: string;
  image?: string;
  hidden?: boolean;
};

export const categories = [
  "همه",
  "اسپرسو بار",
  "دمی بار",
  "نوشیدنی گرم",
  "نوشیدنی‌های سرد کافئین‌دار",
  "شیک‌ها",
  "اسموتی‌ها",
  "نوشیدنی‌های سرد",
  "چای و دمنوش بار",
  "پیش‌غذا",
  "سالادها",
  "پاستا",
  "برگر و ساندویچ‌ها",
  "غذای اصلی",
  "غذای ایرانی",
  "پیتزا",
  "چاشت",
  "قلیان لاین چوبی",
  "قلیان پایه فلزی",
] as const;

export const menuItems: MenuItem[] = [
  {
    "id": 1,
    "category": "اسپرسو بار",
    "title": "اسپرسو",
    "description": "در ۲ لاین عربیکا روبوستا و صد عربیکا سرو می شود",
    "price": "200",
    "image": "/images/menu/1.webp"
  },
  {
    "id": 2,
    "category": "اسپرسو بار",
    "title": "اسپرسو کن پانا",
    "description": "عصاره غلیظ قهوه که درآمیخته با خامه سنگین شده",
    "price": "200",
    "image": "/images/menu/2.webp"
  },
  {
    "id": 3,
    "category": "اسپرسو بار",
    "title": "آمریکانو",
    "description": "عصاره غلیظ قهوه که درآمیخته با آب جوش شده",
    "price": "200",
    "image": "/images/menu/3.webp"
  },
  {
    "id": 4,
    "category": "اسپرسو بار",
    "title": "کورتادو فیوژن",
    "description": "ترکیبی از شیر و قهوه غلیظ با هل و شیره انگور",
    "price": "200",
    "image": "/images/menu/4.webp"
  },
  {
    "id": 5,
    "category": "اسپرسو بار",
    "title": "کاپوچینو",
    "description": "ترکیبی از شیر و قهوه غلیظ با فوم شیر سنگین",
    "price": "200",
    "image": "/images/menu/5.webp"
  },
  {
    "id": 6,
    "category": "اسپرسو بار",
    "title": "کافه لاته",
    "description": "ترکیبی از شیر و قهوه غلیظ با فوم شیر سبک",
    "price": "200",
    "image": "/images/menu/6.webp"
  },
  {
    "id": 7,
    "category": "اسپرسو بار",
    "title": "موکا",
    "description": "ترکیبی از شیر و قهوه غلیظ با طعم شکلات بهمراه خامه",
    "price": "200",
    "image": "/images/menu/7.webp"
  },
  {
    "id": 8,
    "category": "اسپرسو بار",
    "title": "کارامل ماکیاتو",
    "description": "ترکیبی از شیر و قهوه غلیظ با طعم کارامل",
    "price": "200",
    "image": "/images/menu/8.webp"
  },
  {
    "id": 9,
    "category": "اسپرسو بار",
    "title": "پامکین لاته",
    "description": "ترکیبی از شیر و قهوه غلیظ با طعم کدو حلوایی دارچینی",
    "price": "200",
    "image": "/images/menu/9.webp"
  },
  {
    "id": 10,
    "category": "اسپرسو بار",
    "title": "آفوگاتو کلاسیک",
    "description": "ترکیبی از بستنی وانیل و قهوه غلیظ",
    "price": "200",
    "image": "/images/menu/10.webp"
  },
  {
    "id": 11,
    "category": "اسپرسو بار",
    "title": "آفوگاتو فیوژن",
    "description": "ترکیبی از بستنی وانیل پسته و قهوه غلیظ با طعم آجیلی",
    "price": "200",
    "image": "/images/menu/11.webp"
  },
  {
    "id": 12,
    "category": "دمی بار",
    "title": "فیلتر کافی",
    "description": "عصاره قهوه دمی فیلتر شده (صد عربیکا)",
    "price": "200",
    "image": "/images/menu/12.webp"
  },
  {
    "id": 13,
    "category": "دمی بار",
    "title": "فرنچ پرس",
    "description": "قهوه دم شده صد عربیکا با روش فرانسوی",
    "price": "200",
    "image": "/images/menu/13.webp"
  },
  {
    "id": 14,
    "category": "نوشیدنی گرم",
    "title": "ماچا لاته",
    "description": "ترکیبی از چای سبز ژاپنی آسیاب شده با شیر",
    "price": "200",
    "image": "/images/menu/14.webp"
  },
  {
    "id": 15,
    "category": "نوشیدنی گرم",
    "title": "اوبه لاته",
    "description": "ترکیبی از سیب شیرین بنفش با شیر",
    "price": "200",
    "image": "/images/menu/15.webp"
  },
  {
    "id": 16,
    "category": "نوشیدنی گرم",
    "title": "اسپیرولینا لاته",
    "description": "ترکیبی از اسپیرولینا آبی با شیر",
    "price": "200",
    "image": "/images/menu/16.webp"
  },
  {
    "id": 17,
    "category": "نوشیدنی گرم",
    "title": "ماسالا",
    "description": "ترکیبی از ادویه ماسالا با شیر",
    "price": "200",
    "image": "/images/menu/17.webp"
  },
  {
    "id": 18,
    "category": "نوشیدنی گرم",
    "title": "هات چاکلت",
    "description": "ترکیبی از پودر شکلات داغ با شیر و خامه سبک",
    "price": "200",
    "image": "/images/menu/18.webp"
  },
  {
    "id": 19,
    "category": "نوشیدنی گرم",
    "title": "دارک چاکلت",
    "description": "ترکیبی از پودر شکلات داغ تلخ و تیره با شیر و خامه سبک",
    "price": "200",
    "image": "/images/menu/19.webp"
  },
  {
    "id": 20,
    "category": "نوشیدنی گرم",
    "title": "چوکونات",
    "description": "ترکیبی از پودر شکلات داغ و فندق کراش شده با شیر",
    "price": "200",
    "image": "/images/menu/20.webp"
  },
  {
    "id": 21,
    "category": "نوشیدنی گرم",
    "title": "کوکو چاکلت",
    "description": "ترکیبی از کورن فلکس و کره بادام زمینی و شکلات و شیر و آجیل",
    "price": "200",
    "image": "/images/menu/21.webp"
  },
  {
    "id": 22,
    "category": "نوشیدنی گرم",
    "title": "کَرک چای هل",
    "description": "ترکیبی از ادویه کرک و هل و شیر",
    "price": "200",
    "image": "/images/menu/22.webp"
  },
  {
    "id": 23,
    "category": "نوشیدنی گرم",
    "title": "کَرک چای زعفران",
    "description": "ترکیبی از ادویه کَرک و زعفران و شیر",
    "price": "550",
    "image": "/images/menu/23.webp"
  },
  {
    "id": 24,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "آمریکانو",
    "description": "ترکیبی از قهوه غلیظ بهمراه یخ",
    "price": "200",
    "image": "/images/menu/24.webp"
  },
  {
    "id": 25,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "لاته",
    "description": "ترکیبی از قهوه غلیظ بهمراه شیر و یخ",
    "price": "200",
    "image": "/images/menu/25.webp"
  },
  {
    "id": 26,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "موکا",
    "description": "ترکیبی از قهوه غلیظ بهمراه شیر و شکلات و خامه و یخ",
    "price": "200",
    "image": "/images/menu/26.webp"
  },
  {
    "id": 27,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "کارامل ماکیاتو",
    "description": "ترکیبی از قهوه غلیظ بهمراه شیر و کارامل و یخ",
    "price": "200",
    "image": "/images/menu/27.webp"
  },
  {
    "id": 28,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "ماچا انبه",
    "description": "ترکیبی از شیر و ماچا بهمراه انبه و یخ",
    "price": "200",
    "image": "/images/menu/28.webp"
  },
  {
    "id": 29,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "ماچا بری",
    "description": "ترکیبی از شیر و ماچا بهمراه میوه‌های بری و یخ",
    "price": "200",
    "image": "/images/menu/29.webp"
  },
  {
    "id": 30,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "اسپیرولینا انبه",
    "description": "ترکیبی از شیر و اسپرولینا بهمراه انبه و یخ",
    "price": "200",
    "image": "/images/menu/30.webp"
  },
  {
    "id": 31,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "اسپیرولینا بری",
    "description": "ترکیبی از شیر و اسپرولینا بهمراه میوه های بری و یخ",
    "price": "200",
    "image": "/images/menu/31.webp"
  },
  {
    "id": 32,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "اوبه آیریش",
    "description": "ترکیبی از شیر و اوبه بهمراه آیریش و یخ",
    "price": "200",
    "image": "/images/menu/32.webp"
  },
  {
    "id": 33,
    "category": "نوشیدنی‌های سرد کافئین‌دار",
    "title": "سیتروس کافی",
    "description": "ترکیبی از مرکبات و قهوه دمی",
    "price": "200",
    "image": "/images/menu/33.webp"
  },
  {
    "id": 34,
    "category": "شیک‌ها",
    "title": "نات چاکلت",
    "description": "ترکیبی از بستنی وانیلی بهمراه نوتلا و فندق",
    "price": "200",
    "image": "/images/menu/34.webp"
  },
  {
    "id": 35,
    "category": "شیک‌ها",
    "title": "بیسکو باتر",
    "description": "ترکیبی از بستنی پسته بهمراه لوتوس و بادام",
    "price": "200",
    "image": "/images/menu/35.webp"
  },
  {
    "id": 36,
    "category": "شیک‌ها",
    "title": "نات بری",
    "description": "ترکیبی از بستنی وانیلی بهمراه تمشک و آجیل",
    "price": "200",
    "image": "/images/menu/36.webp"
  },
  {
    "id": 37,
    "category": "شیک‌ها",
    "title": "موکا",
    "description": "ترکیبی از بستنی وانیلی بهمراه قهوه و موز کاراملی",
    "price": "200",
    "image": "/images/menu/37.webp"
  },
  {
    "id": 38,
    "category": "شیک‌ها",
    "title": "دیت نات",
    "description": "ترکیبی از بستنی پسته بهمراه خرما دارچینی و گردو",
    "price": "200",
    "image": "/images/menu/38.webp"
  },
  {
    "id": 39,
    "category": "اسموتی‌ها",
    "title": "پرولایت (کم کالری)",
    "description": "ترکیبی از سیب فرانسوی و ماست ایسلندی بهمراه آجیل و موزعسلی",
    "price": "200",
    "image": "/images/menu/39.webp"
  },
  {
    "id": 40,
    "category": "اسموتی‌ها",
    "title": "سوربری",
    "description": "ترکیبی از آلبالو و زرشک بهمراه انار و لیموترش",
    "price": "200",
    "image": "/images/menu/40.webp"
  },
  {
    "id": 41,
    "category": "اسموتی‌ها",
    "title": "سوئیت زست",
    "description": "ترکیبی از آناناس و تمشک بهمراه مرکبات و شیرنارگیل",
    "price": "200",
    "image": "/images/menu/41.webp"
  },
  {
    "id": 42,
    "category": "اسموتی‌ها",
    "title": "اِمبر",
    "description": "ترکیبی از کدوحلوایی دارچینی بهمراه خرمالو زعفرانی",
    "price": "200",
    "image": "/images/menu/42.webp"
  },
  {
    "id": 43,
    "category": "اسموتی‌ها",
    "title": "وانگونا",
    "description": "ترکیبی از انبه و موز بهمراه بستنی خامه ای و هل",
    "price": "200",
    "image": "/images/menu/43.webp"
  },
  {
    "id": 44,
    "category": "اسموتی‌ها",
    "title": "رد واین",
    "description": "ترکیبی از انگور شانی و شاتوت بهمراه شامپاین و پوره بری دست ساز",
    "price": "200",
    "image": "/images/menu/44.webp"
  },
  {
    "id": 45,
    "category": "نوشیدنی‌های سرد",
    "title": "ورجین موهیتو کوبایی",
    "description": "ترکیبی از لیموترش و عصاره نیشکر(رام) بهمراه نعنا موهیتو و سودا کلاسیک",
    "price": "200",
    "image": "/images/menu/45.webp"
  },
  {
    "id": 46,
    "category": "نوشیدنی‌های سرد",
    "title": "لیموناد کلاسیک",
    "description": "ترکیبی از لیموترش و عصاره نیشکر بهمراه سودا کلاسیک",
    "price": "200",
    "image": "/images/menu/46.webp"
  },
  {
    "id": 47,
    "category": "نوشیدنی‌های سرد",
    "title": "مالتو لایم",
    "description": "ترکیبی از لیموترش و آیریش بهمراه آبجو کلاسیک بدون الکل",
    "price": "200",
    "image": "/images/menu/47.webp"
  },
  {
    "id": 48,
    "category": "نوشیدنی‌های سرد",
    "title": "بلومارگاریتا",
    "description": "ترکیبی از لیموترش نمکی و عصاره آگاوه بهمراه اسپرولینا و پرتقال",
    "price": "200",
    "image": "/images/menu/48.webp"
  },
  {
    "id": 49,
    "category": "نوشیدنی‌های سرد",
    "title": "لِمون بری",
    "description": "ترکیبی از انگور قرمز و توت‌فرنگی بهمراه نعنا موهیتو و سودا کلاسیک",
    "price": "200",
    "image": "/images/menu/49.webp"
  },
  {
    "id": 50,
    "category": "نوشیدنی‌های سرد",
    "title": "سیتروس ویلو",
    "description": "ترکیبی از ریحان ایتالیایی و زنجبیل بهمراه مرکبات و سودا کلاسیک",
    "price": "200",
    "image": "/images/menu/50.webp"
  },
  {
    "id": 51,
    "category": "نوشیدنی‌های سرد",
    "title": "پاب بلاک",
    "description": "ترکیبی از مرکبات دارچینی بهمراه سیب ترش فرانسوی و کرنبری",
    "price": "200",
    "image": "/images/menu/51.webp"
  },
  {
    "id": 52,
    "category": "نوشیدنی‌های سرد",
    "title": "لوک لوکی",
    "description": "ترکیبی از لاوندر و نارگیل بهمراه قهوه دمی",
    "price": "200",
    "image": "/images/menu/52.webp"
  },
  {
    "id": 53,
    "category": "چای و دمنوش بار",
    "title": "چای سیاه دمی",
    "description": "ترکیبی از چای سیاه درجه ۱ بهمراه گل سرخ و هل",
    "price": "200",
    "image": "/images/menu/53.webp"
  },
  {
    "id": 54,
    "category": "چای و دمنوش بار",
    "title": "چای سیاه قوری(دو نفره)",
    "description": "ترکیبی از چای سیاه درجه ۱ بهمراه گل سرخ و هل",
    "price": "200",
    "image": "/images/menu/54.webp"
  },
  {
    "id": 55,
    "category": "چای و دمنوش بار",
    "title": "چای باقلوا",
    "description": "ترکیبی از چای سیاه درجه ۱ بهمراه گل سرخ و هل",
    "price": "200",
    "image": "/images/menu/55.webp"
  },
  {
    "id": 56,
    "category": "چای و دمنوش بار",
    "title": "چای سیاه لاهیجان",
    "description": "ترکیبی از چای سیاه ایرانی لاهیجان دستچین شده",
    "price": "200",
    "image": "/images/menu/56.webp"
  },
  {
    "id": 57,
    "category": "چای و دمنوش بار",
    "title": "چای مراکشی",
    "description": "ترکیبی از چای برگاموت و چای سبز و نعنا تازه",
    "price": "200",
    "image": "/images/menu/57.webp"
  },
  {
    "id": 58,
    "category": "چای و دمنوش بار",
    "title": "چای افترایت",
    "description": "ترکیبی از چای سیاه درآمیخته شده با شکلات نعنا",
    "price": "200",
    "image": "/images/menu/58.webp"
  },
  {
    "id": 59,
    "category": "چای و دمنوش بار",
    "title": "چای وایدبری",
    "description": "ترکیبی از چای سیاه درآمیخته شده با میوه های قرمز",
    "price": "200",
    "image": "/images/menu/59.webp"
  },
  {
    "id": 60,
    "category": "چای و دمنوش بار",
    "title": "چای ردفارست",
    "description": "ترکیبی از چای سیاه درآمیخته شده با گیلاس و آلبالو",
    "price": "200",
    "image": "/images/menu/60.webp"
  },
  {
    "id": 61,
    "category": "چای و دمنوش بار",
    "title": "چای جاسمین",
    "description": "ترکیبی از چای سبز ژاپنی درآمیخته شده با شکوفه یاس",
    "price": "200",
    "image": "/images/menu/61.webp"
  },
  {
    "id": 62,
    "category": "چای و دمنوش بار",
    "title": "دمنوش نایت مِلو",
    "description": "ترکیبی از گل‌گاوزبان و گل سرخ و پرتقال و اسطوخودوس",
    "price": "200",
    "image": "/images/menu/62.webp"
  },
  {
    "id": 63,
    "category": "چای و دمنوش بار",
    "title": "دمنوش سیتروس رویبوس",
    "description": "ترکیبی از گیاه رویبوس در آمیخته شده با مرکبات",
    "price": "200",
    "image": "/images/menu/63.webp"
  },
  {
    "id": 64,
    "category": "چای و دمنوش بار",
    "title": "دمنوش اپل پارادایز",
    "description": "ترکیبی از سیب و به و دارچین",
    "price": "200",
    "image": "/images/menu/64.webp"
  },
  {
    "id": 65,
    "category": "چای و دمنوش بار",
    "title": "دمنوش سانرایز",
    "description": "ترکیبی از وانیل و میوه های استوایی",
    "price": "200",
    "image": "/images/menu/65.webp"
  },
  {
    "id": 66,
    "category": "چای و دمنوش بار",
    "title": "دمنوش منگو ملانژ",
    "description": "ترکیبی از رویبوس دستچین شده با انبه",
    "price": "200",
    "image": "/images/menu/66.webp"
  },
  {
    "id": 67,
    "category": "پیش‌غذا",
    "title": "فرنچ فرایز",
    "description": "سیب زمینی خلالی سرخ شده",
    "price": "200",
    "image": "/images/menu/67.webp"
  },
  {
    "id": 68,
    "category": "پیش‌غذا",
    "title": "وولکانو",
    "description": "سیب زمینی اوتلو به همراه بیکن و سس آلفردو و دیپ لوبیا و سس رومسکو",
    "price": "200",
    "image": "/images/menu/68.webp"
  },
  {
    "id": 69,
    "category": "پیش‌غذا",
    "title": "سوپ وایت بارلی",
    "description": "جو پرک تره فرنگی هویج و قارچ شیر و خامه",
    "price": "200",
    "image": "/images/menu/69.webp"
  },
  {
    "id": 70,
    "category": "پیش‌غذا",
    "title": "بروسکتا",
    "description": "نان خمیر ترش به همراه پنیر موزارلا و گوجه چری طعم دار شده و ریحان ایتالیایی درسینگ ریحان",
    "price": "200",
    "image": "/images/menu/70.webp"
  },
  {
    "id": 71,
    "category": "پیش‌غذا",
    "title": "حمص با سارمای گوشت",
    "description": "نخوده پوره شده ارده سیر گوشت رول شده نان پیتا طعم دار شده",
    "price": "200",
    "image": "/images/menu/71.webp"
  },
  {
    "id": 72,
    "category": "پیش‌غذا",
    "title": "اسپرینگ رول با سس هانی چیلی",
    "description": "اسپرینگ رول سبزیجات رول سرخ شده سبزیجات اسپرینگ رول، سبزیجات مدیترانه ای میکس همراه با سس آنتروکت و سس هانی چیلی",
    "price": "200",
    "image": "/images/menu/72.webp"
  },
  {
    "id": 73,
    "category": "سالادها",
    "title": "سزار کلاسیک با مرغ گریل",
    "description": "کاهو رومن و سس سزار و آنتروکت کیپرز زیتون اسلایس گوجه خشک طعم دار شده نان کروتان فیله مرغ گریل پنیر پارمسان",
    "price": "200",
    "image": "/images/menu/73.webp"
  },
  {
    "id": 74,
    "category": "سالادها",
    "title": "سالاد کرن بری با درسینگ باربری",
    "description": "میکس سبزیجات مدیترانه ای میکس بری ها پنیر چیاتلا گردو و کاراملی درسینگ زرشک گلیز بالزامیک",
    "price": "200",
    "image": "/images/menu/74.webp"
  },
  {
    "id": 75,
    "category": "سالادها",
    "title": "سالاد گرین لاین",
    "description": "میکس سبزیجات مدیترانه سیب سبز پرتقال کیوی لیمو ترش بادام هندی سس آنتروکوت سبز",
    "price": "200",
    "image": "/images/menu/75.webp"
  },
  {
    "id": 76,
    "category": "پاستا",
    "title": "پنه الفردو",
    "description": "قارچ سس الفردو پنیر ریگاته فیله مرغ گریل پنیر پارمسان",
    "price": "200",
    "image": "/images/menu/76.webp"
  },
  {
    "id": 77,
    "category": "پاستا",
    "title": "فتوچینی پستو",
    "description": "فیله مرغ قارچ پرک بادام سس پستو و خامه، فتوچینی پنیر پارمسان",
    "price": "200",
    "image": "/images/menu/77.webp"
  },
  {
    "id": 78,
    "category": "پاستا",
    "title": "پومودورو استیک",
    "description": "قارچ گوجه گیلاسی فلفل کاپی سس پومودورو پنیر موزارلا ریگاتونی پنیر موزارلای فرش پنیر چیاتلا استیک ورقه ای طعم دار شده",
    "price": "200",
    "image": "/images/menu/78.webp"
  },
  {
    "id": 79,
    "category": "برگر و ساندویچ‌ها",
    "title": "کلاسیک برگر",
    "description": "میکس گوشت گوساله و گوسفند پنیر ورقه ای چدار سیب زمینی اوتلو سس سیر و کچاپ",
    "price": "200",
    "image": "/images/menu/79.webp"
  },
  {
    "id": 80,
    "category": "برگر و ساندویچ‌ها",
    "title": "بیف برگر",
    "description": "میکس گوشت گوساله و گوسفند گوشت پولد بیف پنیر ورقه ای سیب زمینی اوتلو سس سیر و کچاپ",
    "price": "200",
    "image": "/images/menu/80.webp"
  },
  {
    "id": 81,
    "category": "برگر و ساندویچ‌ها",
    "title": "فرایدِ چیکن با سس رومسکو",
    "description": "نان چاپاتا سس رومسکو دیپ ریکوتا شنیسل سوخاری بیکن سرخ شده پنیر ورقه ای سس سیر و سس هانی چیلی و ساید پیکل خیار",
    "price": "200",
    "image": "/images/menu/81.webp"
  },
  {
    "id": 82,
    "category": "برگر و ساندویچ‌ها",
    "title": "پنینی چیکن پستو",
    "description": "نان چاپاتای روگن سس پستو فیله مرغ گریل سیب زمینی اوتلو سس سیر و کچاپ",
    "price": "200",
    "image": "/images/menu/82.webp"
  },
  {
    "id": 83,
    "category": "برگر و ساندویچ‌ها",
    "title": "فوکا بیف",
    "description": "نان فوکاچا پولد بیف پیاز کاراملی سس دمی گلس دیپ ریکوتا سیب زمینی اوتلو سس سیر و کچاپ",
    "price": "200",
    "image": "/images/menu/83.webp"
  },
  {
    "id": 84,
    "category": "برگر و ساندویچ‌ها",
    "title": "رول شاورما گوشت",
    "description": "راسته گوساله طعم دار شده، نان پیتا، دیپ شاورما، پیازجعفری، گوجه، سیب زمینی وج، سس سیر و کچاپ",
    "price": "200",
    "image": "/images/menu/84.webp"
  },
  {
    "id": 85,
    "category": "غذای اصلی",
    "title": "ریب آی استیک",
    "description": "میکس گوشت گوساله و گوسفند پوره سیب زمینی سبزیجات ساطه شده سس قارچ سس استاک سبزیجات مدیترانه ای",
    "price": "200",
    "image": "/images/menu/85.webp"
  },
  {
    "id": 86,
    "category": "غذای اصلی",
    "title": "چیکن استیک",
    "description": "شنیسل مرغ مزه دار شده سس قارچ سبزیجات مدیترانه ای شده میکس سبزیجات خارجی سیب زمینی اوتلو",
    "price": "200",
    "image": "/images/menu/86.webp"
  },
  {
    "id": 87,
    "category": "غذای اصلی",
    "title": "راگو مرغ و سبزیجات",
    "description": "میکس فیله مرغ و سبزیجات مدیترانه ای شده سس پومودوره",
    "price": "200",
    "image": "/images/menu/87.webp"
  },
  {
    "id": 88,
    "category": "غذای اصلی",
    "title": "لاهماجون",
    "description": "نان دست ساز با تاپینگ گوشت و سبزیجات و ادویه مخصوص",
    "price": "200",
    "image": "/images/menu/88.webp"
  },
  {
    "id": 89,
    "category": "غذای ایرانی",
    "title": "چلو کباب لقمه",
    "description": "۲۵۰ گرم گوشت لقمه، چلو زعفرانی، گوجه و فلفل کبابی، ریحان ساید ماست و ترشی بامیه، لیمو",
    "price": "200",
    "image": "/images/menu/89.webp"
  },
  {
    "id": 90,
    "category": "غذای ایرانی",
    "title": "چلو کباب ازمیری",
    "description": "۲۵۰ گرم گوشت طعم دار شده ترکی، چلو زعفرانی، گوجه و فلفل کبابی، ریحان، ساید ماست، ساید ازمیری، لیمو",
    "price": "200",
    "image": "/images/menu/90.webp"
  },
  {
    "id": 91,
    "category": "غذای ایرانی",
    "title": "چلو جوجه کباب زعفرانی",
    "description": "۲۸۰ گرم جوجه، چلو زعفرانی، گوجه و فلفل کبابی، ریحان، ساید ماست و ترشی بامیه، لیمو",
    "price": "200",
    "image": "/images/menu/91.webp"
  },
  {
    "id": 92,
    "category": "غذای ایرانی",
    "title": "چلو جوجه کباب مصری",
    "description": "۲۸۰ گرم جوجه طعم دار شده عربی، چلو زعفرانی، گوجه و فلفل کبابی، ریحان، ساید ماست و سس زرشک، لیمو",
    "price": "200",
    "image": "/images/menu/92.webp"
  },
  {
    "id": 93,
    "category": "غذای ایرانی",
    "title": "قیمه نثار",
    "description": "",
    "price": "200",
    "image": "/images/menu/93.webp"
  },
  {
    "id": 94,
    "category": "پیتزا",
    "title": "کاپری",
    "description": "خمیر، سس مارینارا، کیپرز، پنیر موزارلا، ریحان ایتالیایی، اورگانو، روغن آروماتیک",
    "price": "200",
    "image": "/images/menu/94.webp"
  },
  {
    "id": 95,
    "category": "پیتزا",
    "title": "پپرونی",
    "description": "خمیر سس مارینارا سس سالسا میکس پپرونی هالوپینو افترکوک رومکسو پنیر بلوچیز روغن آروماتیک",
    "price": "200",
    "image": "/images/menu/95.webp"
  },
  {
    "id": 96,
    "category": "پیتزا",
    "title": "بیانکو",
    "description": "خمیر سس بیانکا پلدبیف روکولا درسینگ ریحان پنیر پارمسان روغن اروماتیک",
    "price": "200",
    "image": "/images/menu/96.webp"
  },
  {
    "id": 97,
    "category": "پیتزا",
    "title": "روکوبیف",
    "description": "خمیر سس بیانکا پولدبیف روکولا پنیر بلو چیز گلیز بالزامیک روغن آروماتیک",
    "price": "200",
    "image": "/images/menu/97.webp"
  },
  {
    "id": 98,
    "category": "پیتزا",
    "title": "بیف کارپاچیو",
    "description": "خمیر سس بیانکا و رومسکو استیک ورقه ای روکولا دیپ پیازچه پنیر بلو چیز",
    "price": "200",
    "image": "/images/menu/98.webp"
  },
  {
    "id": 99,
    "category": "پیتزا",
    "title": "تاکینو پستو",
    "description": "خمیر سس پستو بیکن بوقلمون استیک مرغ کرم استراچاتلا پرک پسته پارمسان روغن آروماتیک",
    "price": "200",
    "image": "/images/menu/99.webp"
  },
  {
    "id": 100,
    "category": "چاشت",
    "title": "کرپ بیکن و سبزیجات",
    "description": "کرپ سبزیجات، بیکن، قارچ، اسفناج، پنیر موزارلا، میکس سبزیجات خارجی، سس آنتروکت سبز",
    "price": "200",
    "image": "/images/menu/100.webp"
  },
  {
    "id": 101,
    "category": "چاشت",
    "title": "فرنچ تست",
    "description": "نان تست فرانسوی، توت فرنگی، موز، خامه طعم دار شده",
    "price": "200",
    "image": "/images/menu/101.webp"
  },
  {
    "id": 102,
    "category": "چاشت",
    "title": "کروسان موز و نوتلا",
    "description": "کروسان، موز، نوتلا، کره پسته",
    "price": "200",
    "image": "/images/menu/102.webp"
  },
  {
    "id": 103,
    "category": "چاشت",
    "title": "فوکابایت",
    "description": "نان فوکاچا، سس پستو، بیکن سرخ شده، روکولا، گوجه خشک طعم دار شده، سبزیجات خارجی، سس آنتروکت",
    "price": "200",
    "image": "/images/menu/103.webp"
  },
  {
    "id": 104,
    "category": "قلیان لاین چوبی",
    "title": "شب های مسکو",
    "description": "",
    "price": "200",
    "image": "/images/menu/104.webp"
  },
  {
    "id": 105,
    "category": "قلیان لاین چوبی",
    "title": "لاو",
    "description": "",
    "price": "200",
    "image": "/images/menu/105.webp"
  },
  {
    "id": 106,
    "category": "قلیان لاین چوبی",
    "title": "لیدی کیلر",
    "description": "",
    "price": "200",
    "image": "/images/menu/106.webp"
  },
  {
    "id": 107,
    "category": "قلیان لاین چوبی",
    "title": "دوسیب",
    "description": "",
    "price": "200",
    "image": "/images/menu/107.webp"
  },
  {
    "id": 108,
    "category": "قلیان پایه فلزی",
    "title": "دوسیب",
    "description": "",
    "price": "200",
    "image": "/images/menu/108.webp"
  },
  {
    "id": 109,
    "category": "قلیان پایه فلزی",
    "title": "شب های مسکو",
    "description": "",
    "price": "200",
    "image": "/images/menu/109.webp"
  },
  {
    "id": 110,
    "category": "قلیان پایه فلزی",
    "title": "لاو",
    "description": "",
    "price": "200",
    "image": "/images/menu/110.webp"
  },
  {
    "id": 111,
    "category": "قلیان پایه فلزی",
    "title": "لیدی کیلر",
    "description": "",
    "price": "200",
    "image": "/images/menu/111.webp"
  },
  {
    "id": 112,
    "category": "قلیان پایه فلزی",
    "title": "تمشک بستنی",
    "description": "",
    "price": "200",
    "image": "/images/menu/112.webp"
  },
  {
    "id": 113,
    "category": "قلیان پایه فلزی",
    "title": "استوایی",
    "description": "",
    "price": "200",
    "image": "/images/menu/113.webp"
  },
  {
    "id": 114,
    "category": "قلیان پایه فلزی",
    "title": "بستنی زعفران",
    "description": "",
    "price": "200",
    "image": "/images/menu/114.webp"
  },
  {
    "id": 115,
    "category": "قلیان پایه فلزی",
    "title": "انبه زعفران",
    "description": "",
    "price": "200",
    "image": "/images/menu/115.webp"
  },
  {
    "id": 116,
    "category": "قلیان پایه فلزی",
    "title": "شیخ مانی",
    "description": "",
    "price": "200",
    "image": "/images/menu/116.webp"
  },
  {
    "id": 117,
    "category": "قلیان پایه فلزی",
    "title": "پرتغال خامه",
    "description": "",
    "price": "200",
    "image": "/images/menu/117.webp"
  },
  {
    "id": 118,
    "category": "قلیان پایه فلزی",
    "title": "پرتغال نعنا",
    "description": "",
    "price": "200",
    "image": "/images/menu/118.webp"
  },
  {
    "id": 119,
    "category": "قلیان پایه فلزی",
    "title": "لیموعمانی",
    "description": "",
    "price": "200",
    "image": "/images/menu/119.webp"
  },
  {
    "id": 120,
    "category": "قلیان پایه فلزی",
    "title": "آدامس دارچین",
    "description": "",
    "price": "200",
    "image": "/images/menu/120.webp"
  },
  {
    "id": 121,
    "category": "قلیان پایه فلزی",
    "title": "آدامس نعنا",
    "description": "",
    "price": "200",
    "image": "/images/menu/121.webp"
  },
  {
    "id": 122,
    "category": "قلیان پایه فلزی",
    "title": "دوسیب آلبالو",
    "description": "",
    "price": "200",
    "image": "/images/menu/122.webp"
  },
  {
    "id": 123,
    "category": "قلیان پایه فلزی",
    "title": "هندوانه یخ",
    "description": "",
    "price": "200",
    "image": "/images/menu/123.webp"
  },
  {
    "id": 124,
    "category": "قلیان پایه فلزی",
    "title": "شهریار",
    "description": "",
    "price": "200",
    "image": "/images/menu/124.webp"
  },
  {
    "id": 125,
    "category": "قلیان پایه فلزی",
    "title": "دژاوو",
    "description": "",
    "price": "200",
    "image": "/images/menu/125.webp"
  }
];
