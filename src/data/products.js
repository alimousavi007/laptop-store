
export const products = [
    // دسته بندی: کیف و کاور
    {
        id: 1,
        name: 'کوله پشتی لپتاپ ضد آب',
        price: 850000,
        image: 'https://picsum.photos/seed/p1-main/600/400',
        category: 'bags',
        stock: 100,
        stockUnit:'عدد',
        lowStockThreshold: 3,
        subcategory: 'کوله پشتی',
        description: 'این کوله پشتی با طراحی مدرن و پارچه ضد آب، بهترین گزینه برای حمل امن لپ‌تاپ و وسایل جانبی شما در هر شرایط آب و هوایی است. دارای چندین جیب داخلی برای سازماندهی بهتر وسایل.',
        specs: {
            'جنس': 'برزنت ضد آب',
            'ابعاد': '45cm x 30cm x 15cm',
            'وزن': '750 گرم',
            'سازگار با': 'لپ‌تاپ‌های تا ۱۵.۶ اینچ'
        },
        gallery: [
            'https://picsum.photos/seed/p1-main/600/400',
            'https://picsum.photos/seed/p1-gallery2/600/400',
            'https://picsum.photos/seed/p1-gallery3/600/400',
        ],
        featured: true,
    },
    {
        id: 2,
        name: 'کیف دستی چرمی کلاسیک',
        price: 12000,
        image: 'https://picsum.photos/seed/p2-main/600/400',
        category: 'bags',
        subcategory: 'کیف دستی',
        stock: 40,
        stockUnit:'عدد',
        lowStockThreshold: 4,
        description: 'یک کیف دستی شیک و بادوام از چرم مصنوعی با کیفیت بالا. مناسب برای جلسات کاری و استفاده روزمره. فضای داخلی برای نگهداری اسناد و لپ‌تاپ بهینه شده است.',
        specs: {
            'جنس': 'چرم مصنوعی',
            'رنگ': 'قهوه‌ای تیره',
            'وزن': '950 گرم',
            'سازگار با': 'لپ‌تاپ‌های تا ۱۴ اینچ'
        },
        gallery: [
            'https://picsum.photos/seed/p2-main/600/400',
            'https://picsum.photos/seed/p2-gallery2/600/400',
        ],
        featured: false,
    },
    // دسته بندی: ابزارهای ورودی
    {
        id: 4,
        name: 'موس بی‌سیم ارگونومیک',
        price: 550000,
        image: 'https://picsum.photos/seed/p4-main/600/400',
        category: 'input',
        stock: 0,
        stockUnit:'عدد',
        lowStockThreshold: 3,
        subcategory: 'موس',
        description: 'طراحی ارگونومیک برای راحتی دست در استفاده‌های طولانی. با دقت بالا و اتصال بی‌سیم پایدار، بهره‌وری شما را افزایش می‌دهد.',
        specs: {
            'نوع اتصال': 'بی‌سیم (Wireless 2.4GHz)',
            'دقت': '1600 DPI',
            'نوع باتری': '1 عدد قلمی AA',
            'تعداد کلیدها': '6 عدد'
        },
        gallery: [
            'https://picsum.photos/seed/p4-main/600/400',
            'https://picsum.photos/seed/p4-gallery2/600/400',
        ],
        featured: true,
    },
    {
        id: 5,
        name: 'کیبورد مکانیکال گیمینگ RGB',
        price: 15000,
        image: 'https://picsum.photos/seed/p5-main/600/400',
        category: 'input',
        stock: 16,
        stockUnit:'عدد',
        lowStockThreshold: 5,
        subcategory: 'کیبورد',
        description: 'تجربه تایپ و بازی بی‌نظیر با سوئیچ‌های مکانیکال و نورپردازی RGB قابل تنظیم. بدنه آلومینیومی مستحکم و طراحی جذاب.',
        specs: {
            'نوع سوئیچ': 'مکانیکال (آبی)',
            'نورپردازی': 'RGB با ۱۶.۸ میلیون رنگ',
            'جنس بدنه': 'آلومینیوم',
            'نوع اتصال': 'باسیم USB-C'
        },
        gallery: [
            'https://picsum.photos/seed/p5-main/600/400',
            'https://picsum.photos/seed/p5-gallery2/600/400',
            'https://picsum.photos/seed/p5-gallery3/600/400',
        ],
        featured: true,
    },
    // دسته بندی: صدا و تصویر
    {
        id: 7,
        name: 'هدست حذف نویز',
        price: 250000,
        image: 'https://picsum.photos/seed/p7-main/600/400',
        category: 'audio_video',
        subcategory: 'هدست',
        stock: 0,
        stockUnit:'عدد',
        lowStockThreshold: 3,
        description: 'با تکنولوژی حذف نویز فعال (ANC)، در موسیقی و مکالمات خود غرق شوید. کیفیت صدای استثنایی و راحتی بی‌نظیر برای استفاده طولانی مدت.',
        specs: {
            'نوع آکوستیک': 'پشت بسته (Closed-back)',
            'حذف نویز': 'فعال (ANC)',
            'عمر باتری': 'تا ۳۰ ساعت',
            'نوع اتصال': 'بلوتوث ۵.۲'
        },
        gallery: [
            'https://picsum.photos/seed/p7-main/600/400',
            'https://picsum.photos/seed/p7-gallery2/600/400',
        ],
        featured: false,
    },
    // دسته بندی: کابل و شارژر
    {
        id: 9,
        name: 'شارژر ۹۰ وات GaN USB-C',
        price: 650000,
        image: 'https://picsum.photos/seed/p9-main/600/400',
        category: 'cables_chargers',
        subcategory: 'شارژر لپتاپ',
        stock: 20,
        stockUnit:'عدد',
        lowStockThreshold: 3,
        description: 'شارژر فوق سریع و کوچک با تکنولوژی GaN. قادر به شارژ سریع لپ‌تاپ، تبلت و گوشی‌های هوشمند شما با یک آداپتور کوچک و قابل حمل.',
        specs: {
            'تکنولوژی': 'GaN (Gallium Nitride)',
            'توان خروجی': '۹۰ وات',
            'تعداد پورت': '2 عدد USB-C',
            'پشتیبانی از': 'Power Delivery 3.0'
        },
        gallery: [
            'https://picsum.photos/seed/p9-main/600/400',
        ],
        featured: false,
    }
];