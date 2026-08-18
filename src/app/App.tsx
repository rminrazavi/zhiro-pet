import { useState, useEffect, useRef, ReactNode } from "react"
import {
  ShoppingCart, Heart, User, Search, Menu, X, Star, Truck, Shield,
  Headphones, Package, Mail, Instagram, Phone, Tag, Bell, ChevronLeft,
  ChevronDown, Home, LayoutGrid, Clock, Plus, Minus,
} from "lucide-react"

// ─── PALETTE CONSTANTS ────────────────────────────────────────────────────────
const C = {
  terracotta: "#D96B3B",
  brown: "#3B3028",
  sage: "#8FAF8B",
  mustard: "#E8B84A",
  cream: "#FFF4DF",
  beige: "#F3E5CC",
  pink: "#E8A6A1",
  text: "#2F2925",
  white: "#FFFFFF",
} as const

// ─── SHADOW / BORDER TOKENS ───────────────────────────────────────────────────
// shadow-[4px_4px_0_#3B3028]   ← raised state
// hover press-in: translate-x-1 translate-y-1 + shadow-none

// ─── UTILS ───────────────────────────────────────────────────────────────────
const CONTAINER = "w-full max-w-[1200px] mx-auto px-6 md:px-4"

// ─── ICONS ───────────────────────────────────────────────────────────────────
function PawPrint({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="currentColor" className={className} aria-hidden>
      <ellipse cx="50" cy="72" rx="22" ry="18" />
      <ellipse cx="24" cy="50" rx="11" ry="15" />
      <ellipse cx="76" cy="50" rx="11" ry="15" />
      <ellipse cx="36" cy="28" rx="9" ry="12" />
      <ellipse cx="64" cy="28" rx="9" ry="12" />
    </svg>
  )
}

// ─── STAR RATING ─────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={11} className={i <= Math.round(rating) ? "fill-[#E8B84A] text-[#E8B84A]" : "fill-[#DDD0B8] text-[#DDD0B8]"} />
      ))}
    </div>
  )
}

// ─── BADGE ───────────────────────────────────────────────────────────────────
function Badge({ children, color = "mustard" }: { children: ReactNode; color?: "mustard" | "terracotta" | "sage" | "pink" }) {
  const bg = { mustard: "#E8B84A", terracotta: "#D96B3B", sage: "#8FAF8B", pink: "#E8A6A1" }[color]
  const fg = color === "mustard" || color === "sage" ? C.text : C.white
  return (
    <span
      className="inline-block text-[10px] font-black px-2 py-0.5 rounded-full border border-[#3B3028] rotate-[-2deg] shadow-[1px_1px_0_#3B3028] leading-none"
      style={{ backgroundColor: bg, color: fg }}
    >
      {children}
    </span>
  )
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
interface Product {
  id: number; petType: string; name: string; cat: string
  price: string; oldPrice?: string; discount?: number
  rating: number; reviews: number; badge?: string | null
  img: string; imgBg: string
}

function ProductCard({ p }: { p: Product }) {
  const [liked, setLiked] = useState(false)
  return (
    <div className="group flex flex-col bg-white border-2 border-[#3B3028] rounded-2xl overflow-hidden shadow-[4px_4px_0_#3B3028] hover:-translate-y-1 hover:shadow-[6px_6px_0_#3B3028] transition-all duration-200">
      <div className="relative overflow-hidden" style={{ backgroundColor: p.imgBg }}>
        <img src={p.img} alt={p.name} className="w-full aspect-[4/3] object-cover" />
        {p.badge && (
          <div className="absolute top-2.5 right-2.5 z-10">
            <Badge color={p.badge === "پرفروش" ? "terracotta" : "mustard"}>{p.badge}</Badge>
          </div>
        )}
        {p.discount && (
          <div className="absolute top-2.5 right-2.5 z-10">
            <Badge color="terracotta">{p.discount}٪ تخفیف</Badge>
          </div>
        )}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-2.5 left-2.5 z-10 bg-white border-2 border-[#3B3028] rounded-full p-1.5 shadow-[2px_2px_0_#3B3028] hover:bg-[#FBECEB] transition-colors"
        >
          <Heart size={13} className={liked ? "fill-[#E8A6A1] text-[#E8A6A1]" : "text-[#3B3028]"} />
        </button>
      </div>
      <div className="p-3.5 flex flex-col flex-1 gap-2">
        <p className="text-[11px] text-[#8FAF8B] font-bold">{p.cat}</p>
        <h3 className="text-sm font-bold text-[#2F2925] leading-snug line-clamp-2 flex-1">{p.name}</h3>
        <div className="flex items-center gap-1.5">
          <StarRating rating={p.rating} />
          <span className="text-[10px] text-gray-400">({p.reviews})</span>
        </div>
        <div className="flex items-end justify-between gap-2 pt-1 border-t border-[#F3E5CC]">
          <div>
            {p.oldPrice && <p className="text-[10px] text-gray-400 line-through">{p.oldPrice}</p>}
            <p className="font-black text-[#D96B3B] leading-none">{p.price} <span className="text-[10px] font-normal text-gray-400">تومان</span></p>
          </div>
          <button className="shrink-0 bg-[#D96B3B] text-white text-[11px] font-black px-3 py-1.5 rounded-xl border-2 border-[#3B3028] shadow-[2px_2px_0_#3B3028] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:scale-95 transition-all duration-100 whitespace-nowrap">
            افزودن
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const ALL_PRODUCTS: Product[] = [
  { id: 1, petType: "dog", name: "شامپو مخصوص سگ و گربه", cat: "بهداشت و مراقبت", price: "۲۱۰,۰۰۰", rating: 4.7, reviews: 71, badge: null, imgBg: "#E8F0E7", img: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=400&h=300&fit=crop&auto=format" },
  { id: 2, petType: "dog", name: "قلاده و پیشبند سگ", cat: "لوازم و اکسسوری", price: "۴۸۰,۰۰۰", oldPrice: "۶۰۰,۰۰۰", discount: 20, rating: 4.1, reviews: 41, imgBg: "#E8F0E7", img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop&auto=format" },
  { id: 3, petType: "dog", name: "ویتامین جوشانه‌ای سگ", cat: "سلامت و ویتامین", price: "۵۲۰,۰۰۰", oldPrice: "۶۵۰,۰۰۰", discount: 25, rating: 4.2, reviews: 29, imgBg: "#FBECE3", img: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=400&h=300&fit=crop&auto=format" },
  { id: 4, petType: "dog", name: "کیف حمل حیوان خانگی", cat: "لوازم و اکسسوری", price: "۸۹۰,۰۰۰", rating: 4.7, reviews: 19, badge: "جدید", imgBg: "#E8F0E7", img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop&auto=format" },
  { id: 5, petType: "cat", name: "غذای خشک گربه بالغ جوسرا", cat: "غذای گربه", price: "۱,۸۹۰,۰۰۰", rating: 4.5, reviews: 96, badge: "جدید", imgBg: "#FBECEB", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop&auto=format" },
  { id: 6, petType: "cat", name: "غذای خشک گربه رویال کنین", cat: "غذای گربه", price: "۱,۲۵۰,۰۰۰", rating: 4.7, reviews: 118, badge: "پرفروش", imgBg: "#FBECE3", img: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=300&fit=crop&auto=format" },
  { id: 7, petType: "cat", name: "خاک بستر گربه کاتولی", cat: "بهداشت و مراقبت", price: "۳۸۰,۰۰۰", oldPrice: "۵۴۴,۰۰۰", discount: 17, rating: 4.5, reviews: 65, imgBg: "#FBF3DC", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop&auto=format" },
  { id: 8, petType: "cat", name: "اسباب‌بازی جغجغه ماتک", cat: "اسباب‌بازی", price: "۳۲۰,۰۰۰", rating: 4.3, reviews: 34, imgBg: "#FBF3DC", img: "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=400&h=300&fit=crop&auto=format" },
  { id: 9, petType: "bird", name: "قفس پرنده مدل استاندارد", cat: "پرندگان", price: "۸۸۰,۰۰۰", oldPrice: "۱,۳۰۰,۰۰۰", discount: 30, rating: 4.4, reviews: 18, imgBg: "#FBECE3", img: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=300&fit=crop&auto=format" },
  { id: 10, petType: "bird", name: "دانه مخطط پرندگان زینتی", cat: "غذای پرندگان", price: "۱۹۵,۰۰۰", rating: 4.4, reviews: 37, badge: "جدید", imgBg: "#FBECEB", img: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=300&fit=crop&auto=format" },
  { id: 11, petType: "bird", name: "چرخ ورزشی جوندگان", cat: "اسباب‌بازی", price: "۴۵۰,۰۰۰", rating: 4.3, reviews: 11, badge: "جدید", imgBg: "#FBF3DC", img: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop&auto=format" },
  { id: 12, petType: "bird", name: "محلول شستشوی قفس", cat: "بهداشت", price: "۱۸۵,۰۰۰", rating: 4.2, reviews: 22, imgBg: "#E8F0E7", img: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=300&fit=crop&auto=format" },
]

const SLIDES = [
  { id: 1, headline: "تا ۳۰٪ تخفیف روی غذای سگ", sub: "فقط این هفته — محدود!", bg: "#FBECE3", accent: "#D96B3B" },
  { id: 2, headline: "ارسال رایگان بالای ۲ میلیون", sub: "سریع و مطمئن به سراسر ایران", bg: "#E8F0E7", accent: "#8FAF8B" },
  { id: 3, headline: "جدیدترین لوازم جانبی گربه", sub: "کالکشن جدید رسید!", bg: "#FBF3DC", accent: "#E8B84A" },
  { id: 4, headline: "پیشنهاد ویژه پرندگان", sub: "غذا، قفس، لوازم با قیمت مناسب", bg: "#FBECEB", accent: "#E8A6A1" },
  { id: 5, headline: "مراقبت ویژه برای حیوان خانگی", sub: "شامپو، ویتامین، بهداشت", bg: "#F3E5CC", accent: "#D96B3B" },
]

const FAQS = [
  { q: "آیا محصولات اصل و با ضمانت هستند؟", a: "بله، تمام محصولات ژیرو پت از نمایندگی‌های رسمی تهیه می‌شوند و دارای گارانتی اصالت هستند." },
  { q: "ارسال سفارشات به کجا انجام می‌شود؟", a: "ژیرو پت به سراسر ایران ارسال دارد. ساکنان تهران از تحویل یک ساعته بهره‌مند می‌شوند." },
  { q: "زمان تحویل سفارش چقدر است؟", a: "تهران: ۱ ساعت. سایر استان‌ها: ۱ تا ۳ روز کاری بسته به محل." },
  { q: "امکان مرجوع کردن محصول وجود دارد؟", a: "بله، تا ۷ روز پس از دریافت می‌توانید بدون هیچ دردسری مرجوع کنید." },
  { q: "روش‌های پرداخت چیست؟", a: "پرداخت آنلاین (کارت بانکی)، پرداخت در محل، و اقساط بانکی برای خریدهای بالای ۵ میلیون." },
  { q: "چطور محصول مناسب حیوانم را پیدا کنم؟", a: "از فیلتر دسته‌بندی بر اساس نوع حیوان استفاده کنید یا با پشتیبانی ما تماس بگیرید." },
]

const MEGA_MENU: Record<string, { title: string; items: string[] }[]> = {
  dog: [
    { title: "غذا", items: ["غذای خشک سگ", "غذای مرطوب", "تنقلات سگ", "رژیمی و درمانی"] },
    { title: "بهداشت", items: ["شامپو و نرم‌کننده", "مسواک و خمیردندان", "قطره گوش", "ناخن‌گیر"] },
    { title: "لوازم", items: ["قلاده و پیشبند", "کیف حمل", "تخت و استراحت", "لباس سگ"] },
  ],
  cat: [
    { title: "غذا", items: ["غذای خشک گربه", "غذای مرطوب", "تنقلات گربه", "رژیمی"] },
    { title: "بهداشت", items: ["خاک بستر", "شامپو گربه", "شانه و برس", "گوش‌شور"] },
    { title: "لوازم", items: ["اسباب‌بازی", "خراش‌انداز", "تخت گربه", "کریر"] },
  ],
  bird: [
    { title: "غذا", items: ["دانه پرندگان", "میوه خشک", "ویتامین", "دانه ویژه"] },
    { title: "قفس", items: ["قفس کوچک", "قفس بزرگ", "قفس تزئینی", "لوازم قفس"] },
    { title: "بهداشت", items: ["محلول شستشو", "ماسه حمام", "قطره", "ضدعفونی"] },
  ],
}

// ─── COUNTDOWN HOOK ───────────────────────────────────────────────────────────
function useCountdown(initialHours = 7, initialMinutes = 23, initialSeconds = 45) {
  const total = useRef(initialHours * 3600 + initialMinutes * 60 + initialSeconds)
  const [seconds, setSeconds] = useState(total.current)
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  const pad = (n: number) => String(n).padStart(2, "0")
  return { h: pad(h), m: pad(m), s: pad(s) }
}

// ─── SECTION LABEL ────────────────────────────────────────────────────────────
function SectionLabel({ icon, title, href }: { icon: ReactNode; title: string; href?: string }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl md:text-2xl font-black text-[#2F2925] flex items-center gap-2.5">
        {icon}
        {title}
      </h2>
      {href && (
        <a href={href} className="text-xs font-bold text-[#D96B3B] border-b border-[#D96B3B] pb-px hover:opacity-70 transition-opacity flex items-center gap-1">
          مشاهده همه <ChevronLeft size={12} />
        </a>
      )}
    </div>
  )
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [megaMenu, setMegaMenu] = useState<string | null>(null)
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [activeTab, setActiveTab] = useState<"dog" | "cat" | "bird">("dog")
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [slide, setSlide] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const countdown = useCountdown(7, 23, 45)

  // Auto-advance slider
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 3500)
    return () => clearInterval(t)
  }, [])

  // Megamenu hover with delay-close
  const openMega = (key: string) => {
    if (megaTimer.current) clearTimeout(megaTimer.current)
    setMegaMenu(key)
  }
  const closeMega = () => {
    megaTimer.current = setTimeout(() => setMegaMenu(null), 120)
  }

  const filteredProducts = ALL_PRODUCTS.filter((p) => p.petType === activeTab)
  const dealProduct = ALL_PRODUCTS[5] // رویال کنین

  // ── RENDER ──────────────────────────────────────────────────────────────────
  return (
    <div
      dir="rtl"
      className="min-h-screen pb-16 sm:pb-0"
      style={{ fontFamily: "'Vazirmatn', sans-serif", backgroundColor: C.cream, color: C.text }}
    >
      {/* ── Mobile top sticky banner ───────────────────────────────────────── */}
      <div className="sm:hidden sticky top-0 z-50 bg-[#3B3028] text-[#FFF4DF] text-center py-2 text-xs font-bold tracking-wide">
        🚀 تهرانی؟ تحویل محصول در یک ساعت در تهران!
      </div>

      {/* ── Desktop announcement ───────────────────────────────────────────── */}
      <div className="hidden sm:block bg-[#3B3028] text-[#FFF4DF] text-center py-2 text-xs font-medium">
        🐾 ارسال رایگان بالای ۲ میلیون تومان &nbsp;|&nbsp; تحویل یک ساعته در تهران
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          HEADER — 2-row desktop
      ════════════════════════════════════════════════════════════════════════ */}
      <header className="bg-white border-b-2 border-[#3B3028] sticky top-0 sm:top-auto z-40">
        {/* Row 1: Logo / Search / Icons */}
        <div className={`${CONTAINER} py-3 flex items-center gap-4`}>
          {/* Logo */}
          <a href="#" className="shrink-0">
            <div className="flex items-center gap-1.5 bg-[#D96B3B] text-white font-black px-4 py-2 rounded-2xl border-2 border-[#3B3028] shadow-[3px_3px_0_#3B3028] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-100 select-none">
              <PawPrint size={17} />
              <span className="text-base">ژیرو پت</span>
            </div>
          </a>

          {/* Search — center, prominent */}
          <div className="flex-1 max-w-md mx-auto hidden sm:flex">
            <div className="w-full flex items-center bg-[#FFF4DF] border-2 border-[#3B3028] rounded-xl overflow-hidden shadow-[2px_2px_0_#3B3028]">
              <button className="bg-[#D96B3B] text-white px-3 py-2.5 border-l-2 border-[#3B3028] hover:translate-x-0.5 hover:translate-y-0.5 transition-transform shrink-0">
                <Search size={16} />
              </button>
              <input
                type="text"
                placeholder="جستجو در بیش از ۵۰۰ محصول..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none text-right placeholder:text-gray-400"
                style={{ fontFamily: "'Vazirmatn', sans-serif" }}
              />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-1 mr-auto shrink-0">
            <button className="hidden sm:flex p-2 hover:bg-[#F3E5CC] rounded-xl transition-colors relative">
              <Bell size={19} />
            </button>
            <button className="p-2 hover:bg-[#F3E5CC] rounded-xl transition-colors">
              <Heart size={19} />
            </button>
            <button className="hidden sm:flex p-2 hover:bg-[#F3E5CC] rounded-xl transition-colors">
              <User size={19} />
            </button>
            <button className="relative p-2 hover:bg-[#F3E5CC] rounded-xl transition-colors">
              <ShoppingCart size={19} />
              <span className="absolute top-0.5 left-0.5 bg-[#D96B3B] text-white text-[9px] font-black rounded-full w-3.5 h-3.5 flex items-center justify-center border border-white">۳</span>
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="sm:hidden p-2 hover:bg-[#F3E5CC] rounded-xl transition-colors">
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Row 2: Navigation with megamenu (desktop) */}
        <div className="hidden sm:block border-t border-[#F3E5CC]">
          <div className={`${CONTAINER} py-0 flex items-center gap-1`}>
            {[
              { key: "dog", label: "سگ" },
              { key: "cat", label: "گربه" },
              { key: "bird", label: "پرندگان" },
            ].map(({ key, label }) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => openMega(key)}
                onMouseLeave={closeMega}
              >
                <button className="flex items-center gap-1 px-4 py-3 text-sm font-bold hover:text-[#D96B3B] transition-colors">
                  {label}
                  <ChevronDown size={13} className={`transition-transform duration-200 ${megaMenu === key ? "rotate-180" : ""}`} />
                </button>
                {/* Megamenu */}
                {megaMenu === key && (
                  <div
                    className="absolute top-full right-0 z-50 bg-white border-2 border-[#3B3028] rounded-2xl shadow-[6px_6px_0_#3B3028] p-5 min-w-[480px] grid grid-cols-3 gap-5"
                    onMouseEnter={() => openMega(key)}
                    onMouseLeave={closeMega}
                  >
                    {MEGA_MENU[key].map((col) => (
                      <div key={col.title}>
                        <h3 className="font-black text-xs text-[#D96B3B] mb-2 pb-1.5 border-b-2 border-[#F3E5CC]">{col.title}</h3>
                        <ul className="space-y-1.5">
                          {col.items.map((item) => (
                            <li key={item}>
                              <a href="#" className="text-xs text-[#2F2925] hover:text-[#D96B3B] hover:font-bold transition-all flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-[#E8B84A] shrink-0" />
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="h-4 w-px bg-[#F3E5CC] mx-1" />
            {["لوازم و اکسسوری", "بهداشت و مراقبت", "جوندگان"].map((item) => (
              <a key={item} href="#" className="px-4 py-3 text-sm font-bold hover:text-[#D96B3B] transition-colors">
                {item}
              </a>
            ))}
            <a
              href="#"
              className="mr-auto px-4 py-2 my-1.5 text-sm font-black bg-[#E8B84A] text-[#2F2925] rounded-xl border-2 border-[#3B3028] shadow-[2px_2px_0_#3B3028] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-100"
            >
              تخفیف‌ها 🔥
            </a>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#FFF4DF] border-t-2 border-[#3B3028] px-4 py-3 space-y-1">
            <div className="flex items-center bg-white border-2 border-[#3B3028] rounded-xl overflow-hidden mb-3 shadow-[2px_2px_0_#3B3028]">
              <button className="bg-[#D96B3B] text-white px-3 py-2.5 border-l-2 border-[#3B3028] shrink-0"><Search size={15} /></button>
              <input type="text" placeholder="جستجو..." className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none text-right placeholder:text-gray-400" style={{ fontFamily: "'Vazirmatn', sans-serif" }} />
            </div>
            {["سگ", "گربه", "پرندگان", "لوازم", "بهداشت", "تخفیف‌ها"].map((item) => (
              <a key={item} href="#" className="block py-2 px-3 text-sm font-bold rounded-xl hover:bg-white border border-transparent hover:border-[#3B3028] transition-all">
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* ═══════════════════════════════════════════════════════════════════
            HERO
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="border-b-2 border-[#3B3028] overflow-hidden" style={{ backgroundColor: C.cream }}>
          <div className={`${CONTAINER} py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center`}>
            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#E8A6A1] text-[#2F2925] text-xs font-black px-3.5 py-1.5 rounded-full border-2 border-[#3B3028] shadow-[2px_2px_0_#3B3028] mb-5">
                <PawPrint size={12} /> ژیرو پت
              </div>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5">
                همه‌چیز برای
                <br />
                <span className="relative text-[#D96B3B]">
                  زندگی بهتر
                  <span className="absolute -bottom-1 inset-x-0 h-2 bg-[#E8B84A] opacity-50 rounded-full -z-10" />
                </span>
                <br />
                حیوان خانگی شما
              </h1>
              <p className="text-sm text-gray-500 mb-7 leading-relaxed max-w-sm">
                غذا، لوازم و محصولات مراقبتی حیوانات خانگی با انتخابی مطمئن و کیفیتی که می‌توانید به آن اعتماد کنید.
              </p>
              <div className="flex gap-3 flex-wrap">
                <button className="bg-[#D96B3B] text-white font-black px-7 py-3.5 rounded-2xl border-2 border-[#3B3028] shadow-[4px_4px_0_#3B3028] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-100">
                  مشاهده فروشگاه
                </button>
                <button className="bg-white text-[#2F2925] font-black px-7 py-3.5 rounded-2xl border-2 border-[#3B3028] shadow-[4px_4px_0_#3B3028] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-100">
                  تخفیف‌ها
                </button>
              </div>
              <div className="flex gap-6 mt-8 pt-6 border-t-2 border-[#F3E5CC]">
                {[{ n: "۵۰۰+", l: "محصول" }, { n: "۱۰,۰۰۰+", l: "مشتری راضی" }, { n: "۱ ساعت", l: "ارسال تهران" }].map((s) => (
                  <div key={s.l}>
                    <p className="text-xl font-black text-[#D96B3B]">{s.n}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Image */}
            <div className="relative flex justify-center">
              <div className="absolute top-0 right-4 w-40 h-40 bg-[#E8B84A] rounded-full opacity-20 border-2 border-[#3B3028]" />
              <div className="absolute bottom-4 left-0 w-24 h-24 bg-[#8FAF8B] rounded-full opacity-30 border-2 border-[#3B3028]" />
              <div className="relative z-10">
                <div className="w-64 h-72 md:w-72 md:h-80 border-4 border-[#3B3028] rounded-[2.5rem] overflow-hidden shadow-[10px_10px_0_#3B3028] bg-[#F3E5CC]">
                  <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=700&fit=crop&auto=format" alt="سگ خوشحال" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-4 -right-5 bg-[#E8B84A] border-2 border-[#3B3028] rounded-2xl px-3 py-1.5 shadow-[2px_2px_0_#3B3028] rotate-[-5deg] z-20 select-none">
                  <p className="font-black text-xs">🐾 خوشحال باشید!</p>
                </div>
                <div className="absolute -bottom-4 -left-5 bg-[#8FAF8B] border-2 border-[#3B3028] rounded-2xl px-3 py-1.5 shadow-[2px_2px_0_#3B3028] rotate-[4deg] z-20 select-none">
                  <p className="font-black text-xs">ارسال یک‌ساعته 🚀</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            AUTO-SCROLL SLIDER — no arrows, no dots
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-8 border-b-2 border-[#3B3028] bg-white overflow-hidden">
          <div className={CONTAINER}>
            <div className="relative overflow-hidden">
              <div
                className="flex gap-4 transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(${slide * (100 / 3)}%)` }}
              >
                {[...SLIDES, ...SLIDES].map((s, i) => (
                  <div
                    key={`${s.id}-${i}`}
                    className="flex-none w-[calc(33.333%-11px)] min-w-[240px] border-2 border-[#3B3028] rounded-2xl p-5 shadow-[3px_3px_0_#3B3028] hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#3B3028] transition-all duration-200 cursor-pointer"
                    style={{ backgroundColor: s.bg }}
                  >
                    <p className="font-black text-sm text-[#2F2925] mb-1">{s.headline}</p>
                    <p className="text-xs text-gray-500">{s.sub}</p>
                    <div className="mt-3">
                      <span className="text-xs font-black px-2.5 py-1 rounded-full border border-[#3B3028] shadow-[1px_1px_0_#3B3028]" style={{ backgroundColor: s.accent, color: s.accent === "#E8B84A" || s.accent === "#8FAF8B" ? C.text : C.white }}>
                        بیشتر بدانید
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            WELCOME BOX + OFFERS ROW
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-10 border-b-2 border-[#3B3028]" style={{ backgroundColor: C.beige }}>
          <div className={`${CONTAINER} grid grid-cols-1 md:grid-cols-3 gap-5`}>
            {/* Welcome box */}
            <div className="md:col-span-1 bg-[#8FAF8B] border-2 border-[#3B3028] rounded-2xl p-6 shadow-[4px_4px_0_#3B3028] flex flex-col justify-between">
              <div>
                <p className="text-2xl font-black text-[#2F2925] mb-1">سلام دوست 👋</p>
                <p className="text-sm text-[#3B3028] leading-relaxed mb-5">برای خرید راحت‌تر و دریافت پیشنهادهای ویژه وارد حسابت شو.</p>
              </div>
              <button className="w-full bg-[#3B3028] text-[#FFF4DF] font-black py-3 rounded-xl border-2 border-[#FFF4DF] shadow-[3px_3px_0_#FFF4DF] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-100">
                ورود / ثبت‌نام
              </button>
            </div>

            {/* Offer cards */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* 15% off card */}
              <div className="group bg-[#D96B3B] border-2 border-[#3B3028] rounded-2xl p-6 shadow-[4px_4px_0_#3B3028] overflow-hidden relative">
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#E8B84A] rounded-full opacity-30 border-2 border-[#3B3028] animate-[spin_8s_linear_infinite]" />
                <div className="relative z-10">
                  <p className="text-4xl font-black text-white mb-1">۱۵٪</p>
                  <p className="text-white font-bold text-sm">تخفیف اولین خرید</p>
                  <p className="text-orange-100 text-xs mt-1 mb-4">فقط برای کاربران جدید</p>
                  <button className="text-xs font-black bg-white text-[#D96B3B] px-4 py-2 rounded-xl border-2 border-[#3B3028] shadow-[2px_2px_0_#3B3028] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-100">
                    استفاده از کد
                  </button>
                </div>
              </div>

              {/* Free delivery card */}
              <div className="bg-[#FBF3DC] border-2 border-[#3B3028] rounded-2xl p-6 shadow-[4px_4px_0_#3B3028] overflow-hidden relative">
                <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-[#8FAF8B] rounded-full opacity-40 border-2 border-[#3B3028] animate-[pulse_2s_ease-in-out_infinite]" />
                <div className="relative z-10">
                  <p className="text-3xl mb-1 select-none">🚚</p>
                  <p className="font-black text-[#2F2925] text-sm mb-1">ارسال رایگان سفارش اول</p>
                  <p className="text-gray-500 text-xs mb-4">بدون حداقل سبد خرید</p>
                  <button className="text-xs font-black bg-[#E8B84A] text-[#2F2925] px-4 py-2 rounded-xl border-2 border-[#3B3028] shadow-[2px_2px_0_#3B3028] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-100">
                    ثبت سفارش
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            CATEGORY TABS + PRODUCT GRID
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-12 border-b-2 border-[#3B3028]" style={{ backgroundColor: C.cream }}>
          <div className={CONTAINER}>
            <SectionLabel icon={<PawPrint size={22} className="text-[#D96B3B]" />} title="محصولات بر اساس حیوان" href="#" />

            {/* Filter tabs */}
            <div className="flex gap-2 mb-7 border-2 border-[#3B3028] rounded-2xl p-1.5 bg-white shadow-[3px_3px_0_#3B3028] w-fit">
              {([["dog", "🐶 سگ"], ["cat", "🐱 گربه"], ["bird", "🦜 پرندگان"]] as const).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-5 py-2 rounded-xl text-sm font-black border-2 transition-all duration-150 ${
                    activeTab === key
                      ? "bg-[#D96B3B] text-white border-[#3B3028] shadow-[2px_2px_0_#3B3028]"
                      : "bg-transparent text-[#2F2925] border-transparent hover:border-[#3B3028] hover:bg-[#F3E5CC]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Product grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            DEAL OF THE DAY — countdown timer
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-12 border-b-2 border-[#3B3028] bg-[#3B3028]">
          <div className={`${CONTAINER} grid grid-cols-1 md:grid-cols-2 gap-10 items-center`}>
            {/* Product side */}
            <div className="bg-[#FFF4DF] border-2 border-[#E8B84A] rounded-2xl overflow-hidden shadow-[6px_6px_0_#E8B84A]">
              <div className="relative bg-[#FBECE3] p-4">
                <img
                  src={dealProduct.img}
                  alt={dealProduct.name}
                  className="w-full h-48 object-cover rounded-xl"
                />
                <div className="absolute top-6 right-6">
                  <Badge color="terracotta">۳۴٪ تخفیف</Badge>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs text-[#8FAF8B] font-bold mb-1">{dealProduct.cat}</p>
                <h3 className="font-black text-base text-[#2F2925] mb-2">{dealProduct.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <StarRating rating={dealProduct.rating} />
                  <span className="text-xs text-gray-400">({dealProduct.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400 line-through">۱,۸۹۰,۰۰۰ تومان</p>
                    <p className="font-black text-[#D96B3B] text-lg">{dealProduct.price} <span className="text-xs font-normal text-gray-400">تومان</span></p>
                  </div>
                  <button className="bg-[#D96B3B] text-white font-black px-5 py-2.5 rounded-xl border-2 border-[#3B3028] shadow-[3px_3px_0_#3B3028] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-100">
                    افزودن به سبد
                  </button>
                </div>
              </div>
            </div>

            {/* Timer side */}
            <div className="text-[#FFF4DF]">
              <div className="inline-flex items-center gap-2 bg-[#D96B3B] border-2 border-[#E8B84A] px-3 py-1.5 rounded-full mb-4 shadow-[2px_2px_0_#E8B84A]">
                <Clock size={13} />
                <span className="text-xs font-black">پیشنهاد روز</span>
              </div>
              <h2 className="text-3xl font-black mb-3 leading-tight">فقط امروز با<br /><span className="text-[#E8B84A]">تخفیف ویژه</span></h2>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">این پیشنهاد فردا تمام می‌شود. همین حالا سفارش بده.</p>

              {/* Countdown */}
              <div className="flex gap-3">
                {[
                  { label: "ساعت", value: countdown.h },
                  { label: "دقیقه", value: countdown.m },
                  { label: "ثانیه", value: countdown.s },
                ].map((unit, i) => (
                  <div key={unit.label} className="flex items-center gap-3">
                    <div className="text-center">
                      <div className="bg-[#FFF4DF] text-[#D96B3B] font-black text-3xl w-20 h-16 flex items-center justify-center rounded-2xl border-2 border-[#E8B84A] shadow-[3px_3px_0_#E8B84A] tabular-nums">
                        {unit.value}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{unit.label}</p>
                    </div>
                    {i < 2 && <span className="text-[#E8B84A] font-black text-2xl mb-5 select-none">:</span>}
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-5">
                <Tag size={11} className="inline ml-1" />
                محدودیت خرید: ۲ عدد در هر سفارش
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            WHY GYRO PET
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-12 border-b-2 border-[#3B3028] bg-[#8FAF8B]">
          <div className={CONTAINER}>
            <h2 className="text-xl md:text-2xl font-black text-center text-[#2F2925] mb-8 flex items-center justify-center gap-2">
              <PawPrint size={22} /> چرا ژیرو پت؟
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: <Truck size={22} />, title: "ارسال سریع", desc: "تحویل یک ساعته در تهران" },
                { icon: <Shield size={22} />, title: "انتخاب مطمئن", desc: "محصولات اصل از برندهای معتبر" },
                { icon: <Headphones size={22} />, title: "پشتیبانی تخصصی", desc: "تیم آشنا با نیاز حیوانات" },
                { icon: <Package size={22} />, title: "تضمین اصالت", desc: "گارانتی بر تمام محصولات" },
              ].map((item, i) => (
                <div key={i} className="bg-white border-2 border-[#3B3028] rounded-2xl p-5 text-center shadow-[4px_4px_0_#3B3028] hover:-translate-y-1 hover:shadow-[6px_6px_0_#3B3028] transition-all duration-200">
                  <div className="inline-flex items-center justify-center bg-[#FFF4DF] border-2 border-[#3B3028] rounded-xl p-2.5 mb-3 text-[#D96B3B]">
                    {item.icon}
                  </div>
                  <h3 className="font-black text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            FAQ ACCORDION
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-12 border-b-2 border-[#3B3028]" style={{ backgroundColor: C.beige }}>
          <div className={`${CONTAINER} max-w-2xl`}>
            <SectionLabel icon={<span className="text-xl select-none">❓</span>} title="سوالات متداول" />
            <div className="space-y-3">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i
                return (
                  <div
                    key={i}
                    className={`bg-white border-2 border-[#3B3028] rounded-2xl overflow-hidden transition-all duration-200 ${isOpen ? "shadow-[4px_4px_0_#3B3028]" : "shadow-[2px_2px_0_#3B3028]"}`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-4 text-right font-bold text-sm hover:bg-[#FFF4DF] transition-colors"
                    >
                      <span>{faq.q}</span>
                      <span className="shrink-0 mr-3 bg-[#F3E5CC] border-2 border-[#3B3028] rounded-full p-0.5">
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t-2 border-[#F3E5CC] pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════════════════════════
          FOOTER — 5 columns
      ═══════════════════════════════════════════════════════════════════════ */}
      <footer className="bg-[#3B3028] text-[#FFF4DF]">
        <div className={`${CONTAINER} py-12`}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
            {/* Col 1: Quick access */}
            <div>
              <h3 className="font-black text-[#E8B84A] mb-4 text-sm">دسترسی سریع</h3>
              <ul className="space-y-2.5">
                {["فروشگاه", "تخفیف‌ها", "محصولات جدید", "پرفروش‌ترین‌ها"].map((l) => (
                  <li key={l}><a href="#" className="text-xs text-gray-400 hover:text-[#FFF4DF] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            {/* Col 2: Purchase guide */}
            <div>
              <h3 className="font-black text-[#E8B84A] mb-4 text-sm">راهنمای خرید</h3>
              <ul className="space-y-2.5">
                {["نحوه ثبت سفارش", "روش‌های پرداخت", "قوانین و مقررات", "راهنمای سایز"].map((l) => (
                  <li key={l}><a href="#" className="text-xs text-gray-400 hover:text-[#FFF4DF] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            {/* Col 3: Support */}
            <div>
              <h3 className="font-black text-[#E8B84A] mb-4 text-sm">پشتیبانی</h3>
              <ul className="space-y-2.5">
                {["پیگیری سفارش", "بازگشت کالا", "تماس با ما", "سوالات متداول"].map((l) => (
                  <li key={l}><a href="#" className="text-xs text-gray-400 hover:text-[#FFF4DF] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            {/* Col 4: About */}
            <div>
              <h3 className="font-black text-[#E8B84A] mb-4 text-sm">درباره ما</h3>
              <ul className="space-y-2.5">
                {["داستان ژیرو پت", "فرصت‌های شغلی", "مسئولیت اجتماعی", "وبلاگ"].map((l) => (
                  <li key={l}><a href="#" className="text-xs text-gray-400 hover:text-[#FFF4DF] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            {/* Col 5: Licenses + Social */}
            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#D96B3B] text-white font-black px-3.5 py-1.5 rounded-2xl border-2 border-[#E8B84A] shadow-[2px_2px_0_#E8B84A] mb-4">
                <PawPrint size={14} />
                <span className="text-sm">ژیرو پت</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">فروشگاه اینترنتی حیوانات خانگی<br />GYRO PET | 0180-PET</p>
              {/* License placeholders */}
              <div className="flex gap-2 mb-4">
                {["NAMAD", "SSL", "ISO"].map((badge) => (
                  <div key={badge} className="bg-gray-700 border border-gray-600 rounded-lg px-2 py-1.5 text-[9px] font-black text-gray-300 text-center">
                    {badge}
                  </div>
                ))}
              </div>
              {/* Social */}
              <div className="flex gap-2">
                {[Instagram, Phone, Mail].map((Icon, i) => (
                  <a key={i} href="#" className="bg-gray-700 p-2 rounded-xl hover:bg-gray-600 transition-colors border border-gray-600">
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-gray-500">
            <p>© ۱۴۰۴ ژیرو پت. تمامی حقوق محفوظ است.</p>
            <p>GYRO PET © 2025 — All rights reserved</p>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════════════════════════
          MOBILE BOTTOM NAV — fixed, icons only
      ═══════════════════════════════════════════════════════════════════════ */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t-2 border-[#3B3028] flex items-center justify-around py-2 shadow-[0_-4px_0_#3B3028]">
        {[
          { icon: <Home size={20} />, label: "خانه", active: true },
          { icon: <LayoutGrid size={20} />, label: "دسته‌ها", active: false },
          { icon: <Search size={20} />, label: "جستجو", active: false },
          { icon: <ShoppingCart size={20} />, label: "سبد", active: false },
          { icon: <User size={20} />, label: "حساب", active: false },
        ].map((item) => (
          <button
            key={item.label}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors ${item.active ? "text-[#D96B3B]" : "text-gray-400 hover:text-[#3B3028]"}`}
          >
            {item.icon}
            <span className="text-[9px] font-bold">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
