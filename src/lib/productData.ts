// src/lib/productData.ts
import { BRAND_COLORS, type BrandColor } from "@/lib/utils";

export interface ProductSpec {
  label: string;
  labelFa: string;
  value: string;
}

export interface ProductFeature {
  title: string;
  titleFa: string;
  body: string;
  bodyFa: string;
}

export interface ProductDetail {
  code: string;
  slug: string;
  accent: BrandColor;
  image: string;
  thickness: string;
  specs: ProductSpec[];
  features: ProductFeature[];
  applications: { en: string[]; fa: string[] };
  name: { en: string; fa: string };
  subtitle: { en: string; fa: string };
  description: { en: string; fa: string };
  heroTagline: { en: string; fa: string };
  certBadges: string[];
}

export const PRODUCTS: ProductDetail[] = [
  {
    code: "ASP-RO",
    slug: "asp-ro",
    accent: "green",
    image: "/images/P01.webp",
    thickness: "30–200mm",
    heroTagline: {
      en: "High-performance insulated roof panels engineered for industrial and commercial structures.",
      fa: "پانل‌های سقفی عایق با عملکرد بالا، مهندسی‌شده برای سازه‌های صنعتی و تجاری.",
    },
    name: { en: "Roof Panels", fa: "پانل سقفی" },
    subtitle: { en: "5-rib & 3-rib corrugated profiles", fa: "پروفیل‌های موجدار ۵ دنده و ۳ دنده" },
    description: {
      en: "High-performance insulated roof panels with exceptional thermal efficiency and structural integrity. Available in 5-rib and 3-rib corrugated profiles, engineered to handle extreme loads and weather conditions while maintaining superior insulation performance.",
      fa: "پانل‌های سقفی عایق با راندمان حرارتی استثنایی و یکپارچگی سازه‌ای. موجود در پروفیل‌های موجدار ۵ دنده و ۳ دنده، مهندسی‌شده برای تحمل بارهای سنگین و شرایط جوی سخت با حفظ عملکرد عایق‌کاری برتر.",
    },
    specs: [
      { label: "Thermal Conductivity", labelFa: "ضریب هدایت حرارتی", value: "λD = 0.022 W/m·K" },
      { label: "Fire Rating", labelFa: "درجه مقاومت آتش", value: "BS1D0 / BS2D0" },
      { label: "Effective Width", labelFa: "عرض موثر", value: "1000mm" },
      { label: "Thickness Range", labelFa: "محدوده ضخامت", value: "30–200mm" },
      { label: "Density", labelFa: "چگالی", value: "40 ± 2 kg/m³" },
      { label: "Steel Coating", labelFa: "پوشش فولاد", value: "AZ120 / Z120" },
      { label: "Face Sheet", labelFa: "ورق رویه", value: "0.4 – 0.7mm" },
      { label: "Blowing Agent", labelFa: "عامل انبساط", value: "Pentane – Kyoto compliant" },
      { label: "Compressive Strength", labelFa: "مقاومت فشاری", value: "≥ 120 kPa" },
    ],
    features: [
      {
        title: "High Index PIR Core",
        titleFa: "هسته PIR با شاخص بالا",
        body: "Our proprietary High Index PIR foam achieves thermal conductivity of λD = 0.022 W/m·K — among the best in its class. The dense, closed-cell structure minimises heat transfer, reducing energy costs year-round.",
        bodyFa: "فوم اختصاصی High Index PIR ما به هدایت حرارتی λD = 0.022 W/m·K دست می‌یابد — از بهترین‌ها در این رده. ساختار سلول بسته و متراکم انتقال حرارت را به حداقل می‌رساند و هزینه‌های انرژی را در طول سال کاهش می‌دهد.",
      },
      {
        title: "BS1D0 / BS2D0 Fire Classification",
        titleFa: "طبقه‌بندی آتش BS1D0 / BS2D0",
        body: "Certified to the most stringent European fire standards. The PIR core forms a stable char layer under heat, does not melt, does not drip, and self-extinguishes immediately when the ignition source is removed.",
        bodyFa: "تأییدشده طبق سخت‌ترین استانداردهای آتش اروپایی. هسته PIR در برابر حرارت یک لایه کربنی پایدار تشکیل می‌دهد، ذوب نمی‌شود، قطره نمی‌افتد و بلافاصله پس از حذف منبع اشتعال خودبه‌خود خاموش می‌شود.",
      },
      {
        title: "Structural Corrugated Profiles",
        titleFa: "پروفیل‌های موجدار سازه‌ای",
        body: "Available in 5-rib and 3-rib configurations, these profiles deliver exceptional load-bearing capacity and rigidity. CNC precision forming ensures dimensional accuracy with ±1° bend tolerance across every panel.",
        bodyFa: "موجود در تنظیمات ۵ دنده و ۳ دنده، این پروفیل‌ها ظرفیت باربری و استحکام استثنایی ارائه می‌دهند. شکل‌دهی دقیق CNC تضمین می‌کند که دقت ابعادی با تلرانس خمش ±۱ درجه در هر پانل حفظ شود.",
      },
      {
        title: "Solar-Ready Design",
        titleFa: "طراحی آماده برای خورشیدی",
        body: "Profiles are engineered with solar mounting compatibility built in. The rib geometry supports photovoltaic panel installation without additional structural reinforcement, making green energy retrofits simple and cost-effective.",
        bodyFa: "پروفیل‌ها با سازگاری نصب خورشیدی مهندسی شده‌اند. هندسه دنده از نصب پانل‌های فتوولتاییک بدون تقویت سازه‌ای اضافی پشتیبانی می‌کند و بازسازی انرژی سبز را ساده و مقرون‌به‌صرفه می‌کند.",
      },
    ],
    applications: {
      en: ["Industrial warehouses", "Logistics & distribution hubs", "Agricultural buildings", "Solar-ready roof structures", "Cold chain facilities", "Sports arenas & exhibition halls"],
      fa: ["انبارهای صنعتی", "مراکز لجستیک و توزیع", "ساختمان‌های کشاورزی", "سازه‌های سقفی آماده خورشیدی", "تأسیسات زنجیره سرد", "سالن‌های ورزشی و نمایشگاهی"],
    },
    certBadges: ["ISO 9001:2014", "BS EN 14509", "BS1D0 / BS2D0", "HACCP Ready"],
  },
  {
    code: "ASP-WA",
    slug: "asp-wa",
    accent: "blue",
    image: "/images/P02.webp",
    thickness: "40–150mm",
    heroTagline: {
      en: "Multi-layer composite wall system delivering superior thermal and mechanical performance.",
      fa: "سیستم دیواری کامپوزیت چند لایه با عملکرد حرارتی و مکانیکی برتر.",
    },
    name: { en: "Wall Panels", fa: "پانل دیواری" },
    subtitle: { en: "Standard external & internal cladding", fa: "روکش استاندارد خارجی و داخلی" },
    description: {
      en: "Multi-layer composite wall system delivering superior thermal and mechanical performance for commercial and industrial applications.",
      fa: "سیستم دیواری کامپوزیت چند لایه با عملکرد حرارتی و مکانیکی برتر برای کاربردهای تجاری و صنعتی.",
    },
    specs: [
      { label: "Thermal Conductivity", labelFa: "ضریب هدایت حرارتی", value: "λD = 0.022 W/m·K" },
      { label: "U-value", labelFa: "مقدار U", value: "from 0.15 W/m²K" },
      { label: "Effective Width", labelFa: "عرض موثر", value: "1000mm" },
      { label: "Thickness Range", labelFa: "محدوده ضخامت", value: "40–150mm" },
      { label: "Density", labelFa: "چگالی", value: "40 ± 2 kg/m³" },
      { label: "Steel Coating", labelFa: "پوشش فولاد", value: "AZ120 / Z120" },
    ],
    features: [
      {
        title: "Superior U-Value Performance",
        titleFa: "عملکرد مقدار U برتر",
        body: "Achieves U-values from 0.15 W/m²K, exceeding the most stringent energy efficiency requirements in major markets.",
        bodyFa: "به مقادیر U از 0.15 W/m²K دست می‌یابد و سخت‌ترین الزامات کارایی انرژی را در بازارهای اصلی فراتر می‌رود.",
      },
      {
        title: "Versatile Cladding System",
        titleFa: "سیستم روکش چندکاره",
        body: "Suitable for both external facades and internal partitions. Smooth and micro-ribbed face sheet options adapt to any architectural requirement.",
        bodyFa: "مناسب برای نماهای خارجی و پارتیشن‌های داخلی. گزینه‌های ورق رویه صاف و ریزدنده با هر نیاز معماری سازگار می‌شود.",
      },
    ],
    applications: {
      en: ["Commercial buildings", "Industrial facades", "Agricultural structures", "Retail warehouses", "Office complexes"],
      fa: ["ساختمان‌های تجاری", "نماهای صنعتی", "سازه‌های کشاورزی", "انبارهای خرده‌فروشی", "مجتمع‌های اداری"],
    },
    certBadges: ["ISO 9001:2014", "BS EN 14509", "BS1D0"],
  },
  {
    code: "ASP-SF",
    slug: "asp-sf",
    accent: "purple",
    image: "/images/P03.webp",
    thickness: "40–200mm",
    heroTagline: {
      en: "Architectural facade panels with hidden fixing system delivering seamless, premium surfaces.",
      fa: "پانل‌های نمای معماری با سیستم اتصال مخفی برای سطوح یکپارچه و ممتاز.",
    },
    name: { en: "Secret Fix Panels", fa: "پانل سکرت فیکس" },
    subtitle: { en: "Concealed fastener system", fa: "سیستم بست مخفی" },
    description: {
      en: "Architectural facade panels with hidden fixing system delivering seamless, premium surfaces for high-end commercial and hospitality projects.",
      fa: "پانل‌های نمای معماری با سیستم اتصال مخفی برای سطوح یکپارچه و ممتاز برای پروژه‌های تجاری و هتلداری.",
    },
    specs: [
      { label: "Fixing System", labelFa: "سیستم اتصال", value: "Concealed" },
      { label: "Surface Finish", labelFa: "پرداخت سطح", value: "Ultra-smooth" },
      { label: "Fire Rating", labelFa: "درجه مقاومت آتش", value: "BS1D0" },
      { label: "Thickness Range", labelFa: "محدوده ضخامت", value: "40–200mm" },
    ],
    features: [
      {
        title: "Zero Visible Fasteners",
        titleFa: "بدون پیچ و مهره ظاهری",
        body: "The concealed fixing system eliminates visible fasteners from the facade, producing a clean architectural finish that meets premium hotel and office building standards.",
        bodyFa: "سیستم اتصال مخفی پیچ و مهره‌های ظاهری را از نما حذف می‌کند و یک پرداخت معماری تمیز ایجاد می‌کند.",
      },
      {
        title: "Ultra-Smooth Surface",
        titleFa: "سطح فوق‌العاده صاف",
        body: "Ultra-smooth face sheet finish suitable for high-visibility architectural applications. Accepts a wide range of coatings including PVDF and Plastisol.",
        bodyFa: "پرداخت ورق رویه فوق‌العاده صاف برای کاربردهای معماری با دید بالا مناسب است.",
      },
    ],
    applications: {
      en: ["Hotel facades", "Shopping centres", "Office buildings", "Cultural institutions", "Premium residential"],
      fa: ["نماهای هتل", "مراکز خرید", "ساختمان‌های اداری", "مؤسسات فرهنگی", "مسکونی ممتاز"],
    },
    certBadges: ["ISO 9001:2014", "BS EN 14509", "BS1D0"],
  },
  {
    code: "ASP-CS",
    slug: "asp-cs",
    accent: "ice",
    image: "/images/P04.webp",
    thickness: "60–200mm",
    heroTagline: {
      en: "Engineered for extreme cold environments with 4-layer edge protection.",
      fa: "مهندسی‌شده برای محیط‌های سرد شدید با محافظت ۴ لایه لبه.",
    },
    name: { en: "Cold Storage Panels", fa: "پانل سردخانه" },
    subtitle: { en: "Tongue & groove insulated panels", fa: "پانل‌های عایق زبانه و شیار" },
    description: {
      en: "Engineered for extreme cold environments. 4-layer edge protection with minimum heat transfer at joints. HACCP compliant.",
      fa: "مهندسی‌شده برای محیط‌های سرد شدید. محافظت ۴ لایه لبه با حداقل انتقال حرارت در درزها. مطابق با HACCP.",
    },
    specs: [
      { label: "Temperature Range", labelFa: "محدوده دما", value: "-40°C to +15°C" },
      { label: "Edge System", labelFa: "سیستم لبه", value: "4-layer T&G" },
      { label: "HACCP", labelFa: "HACCP", value: "Compliant" },
      { label: "Thickness Range", labelFa: "محدوده ضخامت", value: "60–200mm" },
    ],
    features: [
      {
        title: "4-Layer Tongue & Groove Edge",
        titleFa: "لبه زبانه و شیار ۴ لایه",
        body: "Patented 4-layer interlocking edge system virtually eliminates thermal bridging at joints — the most critical point of heat loss in any cold storage facility.",
        bodyFa: "سیستم لبه قفل‌شونده ۴ لایه اختصاصی پل حرارتی در درزها را عملاً حذف می‌کند.",
      },
      {
        title: "HACCP Certified",
        titleFa: "گواهینامه HACCP",
        body: "Surface materials and construction method meet HACCP food safety standards. Hygienic, easy-clean finish is approved for direct use in food storage and processing environments.",
        bodyFa: "مواد سطحی و روش ساخت استانداردهای ایمنی غذایی HACCP را برآورده می‌کنند.",
      },
    ],
    applications: {
      en: ["Cold storage warehouses", "Food processing plants", "Pharmaceutical cold chain", "Ice cream factories", "Fish & meat processing"],
      fa: ["انبارهای سردخانه", "کارخانه‌های فرآوری غذا", "زنجیره سرد دارویی", "کارخانه‌های بستنی", "پردازش ماهی و گوشت"],
    },
    certBadges: ["ISO 9001:2014", "HACCP", "BS EN 14509"],
  },
  {
    code: "ASP-CR",
    slug: "asp-cr",
    accent: "ice",
    image: "/images/P05.webp",
    thickness: "50–150mm",
    heroTagline: {
      en: "Zero-contamination panels for controlled pharmaceutical and semiconductor environments.",
      fa: "پانل‌های بدون آلودگی برای محیط‌های کنترل‌شده دارویی و نیمه‌هادی.",
    },
    name: { en: "Clean Room Panels", fa: "پانل کلین روم" },
    subtitle: { en: "Antibacterial seamless system", fa: "سیستم یکپارچه ضدباکتری" },
    description: {
      en: "Zero-contamination panels for controlled environments. Antibacterial surface, seamless joints, HACCP certified.",
      fa: "پانل‌های بدون آلودگی برای محیط‌های کنترل‌شده. سطح ضدباکتری، درزهای یکپارچه، گواهینامه HACCP.",
    },
    specs: [
      { label: "Surface Treatment", labelFa: "عملیات سطح", value: "Antibacterial" },
      { label: "Joint System", labelFa: "سیستم درز", value: "Seamless" },
      { label: "Grade", labelFa: "درجه", value: "Pharmaceutical" },
      { label: "Thickness Range", labelFa: "محدوده ضخامت", value: "50–150mm" },
    ],
    features: [
      {
        title: "Antibacterial Surface",
        titleFa: "سطح ضدباکتری",
        body: "Proprietary antibacterial coating inhibits microbial growth on panel surfaces — critical for pharmaceutical manufacturing and food processing clean rooms.",
        bodyFa: "پوشش ضدباکتری اختصاصی از رشد میکروبی روی سطوح پانل جلوگیری می‌کند.",
      },
      {
        title: "Seamless Joint Technology",
        titleFa: "فناوری درز یکپارچه",
        body: "Precision-engineered joint system creates a completely seamless interior surface with zero particle traps — meeting ISO Class 3 clean room requirements.",
        bodyFa: "سیستم درز مهندسی‌شده یک سطح داخلی کاملاً یکپارچه ایجاد می‌کند.",
      },
    ],
    applications: {
      en: ["Pharmaceutical plants", "Food factories", "Semiconductor fabs", "Biotechnology labs", "Hospital operating rooms"],
      fa: ["کارخانه‌های دارویی", "کارخانه‌های غذایی", "کارخانه‌های نیمه‌هادی", "آزمایشگاه‌های بیوتکنولوژی", "اتاق‌های عمل بیمارستانی"],
    },
    certBadges: ["ISO 9001:2014", "HACCP", "Pharmaceutical Grade", "ISO Class 3"],
  },
];

export function getProduct(slug: string): ProductDetail | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
