/* MARKER-MAKE-KIT-INVOKED — No @make-kits kit present in this project */
import { useState } from 'react';
import {
  Headphones, Phone, Mail, Search, Bell, User, ShoppingBag, Menu, X, Heart, Plus, Globe, ChevronDown, ChevronRight, Truck, Clock, Calendar, Users, MessageSquare, Package,
} from 'lucide-react';
import svgPaths from '../../imports/Home/svg-v3ltt3h0pb';
import imgHeroBanner from '../../imports/Home/305c61e4bce9912522003233a183b2a1b920a289.png';
import imgHeroLogo from '../../imports/Home/288b16f5086480305a73cf2d3ff014215d4acb7b.png';
import imgThumbWide from '../../imports/Home/ef9b88a726de6c2beb2b71ee5b8d660200359259.png';
import imgThumb1 from '../../imports/Home/72c9a2f679b3ebc0f0e47f920b92df05a922f0a2.png';
import imgThumb2 from '../../imports/Home/282ea92207d5504709d3210a986ded392a48c3a1.png';
import imgThumb3 from '../../imports/Home/fdd75e8897c58ea6c84fa041e21af22bc9b7c06b.png';
import imgThumb4 from '../../imports/Home/532a2634a58cd56485c8047bf28b9cafba68af96.png';
import imgBundle1 from '../../imports/Home/c9ad7da9b392707090ee5fa8cc492f580c4bd4af.png';
import imgBundle2 from '../../imports/Home/7359dfba93572c2309e9d568685262e9a614210d.png';
import imgBundle3 from '../../imports/Home/227c0877a02a8f1eb9328f06d20ccf8daf137cc0.png';
import imgBundle4 from '../../imports/Home/6cd0b70062ec2ba8af677ddebadf8817e5cda900.png';
import imgBrandElfBar from '../../imports/Home/d827f21708334778eb4d9ec5cb66ce0a40074050.png';
import imgBrandLostMary from '../../imports/Home/6c3524800436bad9b8b011073340cdef7f628e9f.png';
import imgBrandVaporesso from '../../imports/Home/ff026169db07f4fc7c3095b851f49337d8dbefcb.png';
import imgBrandIVG from '../../imports/Home/a32c9833922cd8b92171827220bc1cd628e3d4b3.png';
import imgBrandVelo from '../../imports/Home/5a36c95dd688ffd280cae6643d8cfcfd8126cd7e.png';
import imgBrandHayati from '../../imports/Home/780724aef133ebf8d69c7ea6b8b64fdd23b6f38a.png';
import imgCatBigPuffs from '../../imports/Home/7c338ea96ab9502788d40ce4c8d4ec221ab6df7f.png';
import imgCatSmallPuffs from '../../imports/Home/4253a63f63da1f3a2ec722f812574082b6a54099.png';
import imgProduct1 from '../../imports/Home/37955e98a2408824c2d0b628f1cdecdc9b985c4f.png';
import imgProduct2 from '../../imports/Home/a5a72ed5382166709a25454833ca99ea784333ae.png';
import imgProduct3 from '../../imports/Home/5e2a69676cd41cbe753e2db6de3ae4eb54ff0069.png';
import imgUSLogo from '../../imports/Home/57260747492aeeaa68a2a1336fbd648eeccaa31a.png';

// ---------------------------------------------------------------------------
// Shared container
// ---------------------------------------------------------------------------
function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-12 2xl:px-[248px] max-w-[1920px] ${className}`}>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Section heading: "TITLE ─────── VIEW ALL"
// ---------------------------------------------------------------------------
function SectionHeader({ title, viewAll = true }: { title: string; viewAll?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 w-full">
      <span
        className="shrink-0 text-black uppercase whitespace-nowrap text-lg sm:text-xl md:text-[22px] lg:text-[24px]"
        style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
      >
        {title}
      </span>
      <div className="flex-1 h-px bg-[#C7B3D9] min-w-0" />
      {viewAll && (
        <button
          className="shrink-0 text-[#4b0983] uppercase whitespace-nowrap text-base sm:text-lg md:text-[20px] cursor-pointer"
          style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
        >
          View All
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Headset icon (used in promo bar)
// ---------------------------------------------------------------------------
function HeadsetIconWhite() {
  return <Headphones className="shrink-0 w-4 h-4 text-[#f0f1f2]" />;
}

// ---------------------------------------------------------------------------
// 1. PROMO BAR
// ---------------------------------------------------------------------------
function PromoBar() {
  return (
    <div className="bg-[#4b0983] w-full py-2 px-4">
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {/* Left message */}
        <div className="flex items-center gap-1">
          <HeadsetIconWhite />
          <span className="text-[#f0f1f2] text-xs sm:text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span style={{ fontWeight: 600 }}>£20 off</span>{' '}
            <span style={{ fontWeight: 400 }}>on your first purchase!</span>
          </span>
        </div>
        {/* Divider – hidden on xs */}
        <div className="hidden sm:block h-4 w-px bg-[#D2D3D7]" />
        {/* Right message */}
        <div className="hidden sm:flex items-center gap-1">
          <HeadsetIconWhite />
          <span className="text-[#f0f1f2] text-sm" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
            Enjoy Free Shipping on All Orders
          </span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. CONTACT BAR (hidden on mobile)
// ---------------------------------------------------------------------------
function ContactBar() {
  return (
    <div className="hidden lg:block w-full bg-[#e4daec] border-b border-[#f0f1f2]">
      <Container>
        <div className="flex items-center justify-between py-2">
          {/* Left: phone + email */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 shrink-0 text-[#00171A]" />
              <span className="text-black text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>+44 7785 529059</span>
            </div>
            <div className="h-4 w-px bg-[#D2D3D7]" />
            <div className="flex items-center gap-1.5">
              <Mail className="w-4 h-4 shrink-0 text-[#00171A]" />
              <span className="text-black text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>info@urbanshelf.co.uk</span>
            </div>
          </div>
          {/* Right: Contact Us */}
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#00171A]" />
            <span className="text-black text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Contact Us</span>
          </div>
        </div>
      </Container>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Cart icon
// ---------------------------------------------------------------------------
function CartSvg({ color = '#4B0983' }: { color?: string }) {
  return <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" style={{ color }} />;
}

// ---------------------------------------------------------------------------
// 3. NAVIGATION
// ---------------------------------------------------------------------------
const navLinks = [
  { label: 'Shop', active: true },
  { label: 'Latest', active: false },
  { label: 'Sale', active: false },
  { label: 'Hot', active: false },
  { label: 'Coming Soon', active: false },
];

function NavArrow() {
  return <ChevronDown className="w-4 h-4 shrink-0 text-[#00171A]" />;
}

function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="bg-white w-full shadow-[0_1px_4px_rgba(0,0,0,0.06)] sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16 md:h-20 lg:h-[98px]">
          {/* Logo */}
          <div className="shrink-0">
            <img
              src={imgUSLogo}
              alt="Urban Shelf"
              className="h-10 md:h-14 lg:h-24 w-auto object-contain"
            />
          </div>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-end h-full gap-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                className={`flex items-center justify-center px-2 py-2 h-full relative ${link.active ? 'border-b-2 border-[#4b0983]' : ''}`}
              >
                <span
                  className={`text-lg whitespace-nowrap ${link.active ? 'text-[#4b0983]' : 'text-[#1d1d1d]'}`}
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: link.active ? 500 : 400 }}
                >
                  {link.label}
                </span>
              </button>
            ))}
          </nav>

          {/* Right side: search + icons */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
            {/* Search – desktop only */}
            <div className="hidden lg:flex items-center gap-1.5 bg-white border border-[#ede6f3] rounded-[5px] px-2.5 py-2 w-48 xl:w-64 2xl:w-80">
              <Search className="w-5 h-5 shrink-0 text-[#c6c6c6]" />
              <span className="text-[#c6c6c6] text-sm xl:text-[15px]" style={{ fontFamily: "'Poppins', sans-serif" }}>Search</span>
            </div>

            {/* Refer & Earn – desktop only */}
            <button className="hidden xl:flex flex-col items-center bg-white border border-[#ede6f3] rounded-[5px] px-2.5 py-2">
              <span className="text-[#26282c] text-base" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>Refer</span>
              <span className="text-[#4b0983] text-base" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>& Earn</span>
            </button>

            {/* Search icon – mobile/tablet */}
            <button className="lg:hidden p-1">
              <Search className="w-5 h-5 text-[#26282c]" />
            </button>

            {/* Notification */}
            <button className="hidden sm:block relative p-1">
              <Bell className="w-6 h-6 text-[#26282c]" />
              <span className="absolute top-0.5 right-0 bg-[#ee443f] rounded-full w-2.5 h-2.5 flex items-center justify-center">
                <span className="text-white" style={{ fontSize: '6px', fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>1</span>
              </span>
            </button>

            {/* User */}
            <button className="hidden sm:block p-1">
              <User className="w-6 h-6 text-[#26282c]" />
            </button>

            {/* Bag */}
            <button className="relative p-1">
              <ShoppingBag className="w-6 h-6 text-[#26282c]" />
              <span className="absolute top-0.5 right-0 bg-[#ee443f] rounded-full w-2.5 h-2.5 flex items-center justify-center">
                <span className="text-white" style={{ fontSize: '6px', fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>1</span>
              </span>
            </button>

            {/* Hamburger */}
            <button
              className="lg:hidden p-1"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6 text-[#26282c]" /> : <Menu className="w-6 h-6 text-[#26282c]" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#f0f1f2] py-4">
          <Container>
            {/* Mobile search */}
            <div className="flex items-center gap-1.5 bg-white border border-[#ede6f3] rounded-[5px] px-3 py-2 mb-4">
              <Search className="w-5 h-5 shrink-0 text-[#c6c6c6]" />
              <span className="text-[#c6c6c6] text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>Search products...</span>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-left ${link.active ? 'bg-[#f5eefb] text-[#4b0983]' : 'text-[#1d1d1d]'}`}
                >
                  <span className="text-base" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: link.active ? 500 : 400 }}>
                    {link.label}
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ))}
            </nav>
            {/* Contact in mobile menu */}
            <div className="mt-4 pt-4 border-t border-[#f0f1f2] flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#626672]" style={{ fontFamily: "'Poppins', sans-serif" }}>+44 7785 529059</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#626672]" style={{ fontFamily: "'Poppins', sans-serif" }}>info@urbanshelf.co.uk</span>
              </div>
            </div>
          </Container>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. HERO BANNER
// ---------------------------------------------------------------------------
function HeroBanner() {
  return (
    <div className="bg-white w-full py-4 sm:py-6 lg:py-8">
      <Container>
        {/* Hero image with logo overlay inside relative wrapper */}
        <div className="w-full rounded-[8px] overflow-hidden mb-2 relative">
          <img
            src={imgHeroBanner}
            alt="Urban Shelf Hero"
            className="w-full object-cover h-40 xs:h-52 sm:h-64 md:h-80 lg:h-96 xl:h-[420px] 2xl:h-[455px]"
          />
          <div className="hidden 2xl:block absolute bottom-[12.82%] right-[8.61%] w-[14.91%]">
            <img src={imgHeroLogo} alt="" className="w-full object-contain" />
          </div>
        </div>

        {/* Desktop: 1 wide + 4 standard thumbnails */}
        <div className="hidden lg:flex gap-[8px]">
          <div className="flex-[2] rounded-[8px] overflow-hidden">
            <img src={imgThumbWide} alt="Featured" className="w-full h-[242px] object-cover" />
          </div>
          {[imgThumb1, imgThumb2, imgThumb3, imgThumb4].map((img, i) => (
            <div key={i} className="flex-1 rounded-[8px] overflow-hidden">
              <img src={img} alt={`Product ${i + 1}`} className="w-full h-[242px] object-cover" />
            </div>
          ))}
        </div>

        {/* Mobile/tablet: 2×2 grid */}
        <div className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[imgThumb1, imgThumb2, imgThumb3, imgThumb4].map((img, i) => (
            <div key={i} className="rounded-[8px] overflow-hidden">
              <img src={img} alt={`Product ${i + 1}`} className="w-full object-cover h-28 sm:h-36 md:h-44" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. FEATURED BUNDLES
// ---------------------------------------------------------------------------
function FeaturedBundles() {
  const bundles = [imgBundle1, imgBundle2, imgBundle3, imgBundle4];
  return (
    <div className="bg-white w-full py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-5 sm:gap-6">
          <SectionHeader title="Featured Bundles" />
          {/* Horizontal scroll on mobile, grid on larger */}
          <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 snap-x snap-mandatory">
            {bundles.map((img, i) => (
              <div
                key={i}
                className="shrink-0 snap-start w-[72vw] xs:w-[60vw] sm:w-full rounded-xl overflow-hidden drop-shadow-[1.5px_1.5px_1.5px_rgba(0,0,0,0.12)]"
              >
                <img
                  src={img}
                  alt={`Bundle ${i + 1}`}
                  className="w-full object-cover h-28 xs:h-32 sm:h-36 md:h-40 lg:h-[129px]"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. FEATURED BRANDS
// ---------------------------------------------------------------------------
const brands = [
  { name: 'ELF Bar', img: imgBrandElfBar },
  { name: 'Lost Mary', img: imgBrandLostMary },
  { name: 'Vaporesso', img: imgBrandVaporesso },
  { name: 'IVG', img: imgBrandIVG },
  { name: 'VeLO', img: imgBrandVelo },
  { name: 'hAyATI', img: imgBrandHayati },
];

function FeaturedBrands() {
  return (
    <div className="bg-[#fbfbfb] w-full py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-5 sm:gap-6">
          <SectionHeader title="Featured Brand" />
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="bg-white rounded-xl shadow-[0px_0px_6px_0px_rgba(0,0,0,0.12)] overflow-hidden p-4 flex flex-col items-center gap-3"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-[108px] lg:h-[108px] relative">
                  <img
                    src={brand.img}
                    alt={brand.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span
                  className="text-[#26282c] text-sm sm:text-base lg:text-[18px] uppercase text-center"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400 }}
                >
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 7. SHOP BY CATEGORY
// ---------------------------------------------------------------------------
function CategoryCard({ img, label, featured }: { img: string; label: string; featured?: boolean }) {
  return (
    <div className="bg-white border-[#471f7c] border-[2.5px] border-solid flex flex-col gap-2 items-start p-[6.742px] relative rounded-[20px]">
      <div className="overflow-clip relative rounded-[14px] w-full h-36 sm:h-44 md:h-48 lg:h-[193px]">
        <img src={img} alt={label} className="absolute inset-0 w-full h-full object-cover" />
      </div>
      {featured && (
        <div className="-translate-x-1/2 absolute bg-[#440876] flex items-center justify-center left-1/2 overflow-clip py-[1px] px-2 rounded-bl rounded-br shadow-[0px_4px_4px_0px_rgba(0,0,0,0.08)] top-0 z-10">
          <span
            className="text-[13px] text-white uppercase whitespace-nowrap"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
          >
            Featured
          </span>
        </div>
      )}
    </div>
  );
}

function ShopByCategory() {
  return (
    <div className="w-full py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-5 sm:gap-6">
          <SectionHeader title="Shop By Category" />
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-6">
            <CategoryCard img={imgCatBigPuffs} label="Big Puffs" featured />
            <CategoryCard img={imgCatSmallPuffs} label="Small Puffs" featured />
            <CategoryCard img={imgProduct1} label="Disposables" />
            <CategoryCard img={imgProduct2} label="Elf Bar" />
            <CategoryCard img={imgBundle1} label="Bundles" />
            <CategoryCard img={imgThumb1} label="Pouches" />
          </div>
        </div>
      </Container>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 8. FEATURED PRODUCTS
// ---------------------------------------------------------------------------
function ProductCard({
  img,
  badge,
  badgeColor,
  name,
  price,
  loginPrice,
}: {
  img: string;
  badge?: string;
  badgeColor?: string;
  name: string;
  price?: string;
  loginPrice?: boolean;
}) {
  return (
    <div className="relative bg-white rounded-[12px] shadow-[0px_0px_8px_0px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col pt-[13.105px]">
      {/* Badge */}
      {badge && (
        <div
          className="absolute top-0 left-0 z-10 text-white rounded-br-[6.552px] drop-shadow-[0px_3.574px_6.127px_rgba(0,0,0,0.12)]"
          style={{
            backgroundColor: badgeColor || '#ff8d28',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 500,
            fontSize: '16px',
            lineHeight: '16.381px',
            padding: '7.148px 13.105px',
          }}
        >
          {badge}
        </div>
      )}

      {/* Heart button */}
      <button className="absolute top-[0.54px] right-[-0.87px] z-10 bg-white drop-shadow-[0px_3px_5.143px_rgba(0,0,0,0.12)] flex items-center justify-center p-[6px] rounded-bl-[21px]">
        <Heart className="w-8 h-8 text-[#B8B8B8]" />
      </button>

      {/* Inner content group */}
      <div className="flex flex-col gap-[6.552px] items-center w-full">
        {/* Product image + add button */}
        <div className="relative w-full aspect-square">
          <img
            src={img}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute bottom-2 right-2 flex items-center p-[8px]">
            <button className="flex items-center justify-center p-[6.81px] rounded-[23.833px] w-9 h-9 sm:w-[44px] sm:h-[44px] bg-[#4b0983] shadow-[inset_3.667px_0px_0px_0px_rgba(255,255,255,0.25),inset_-5.5px_0px_3.667px_0px_rgba(0,0,0,0.25)]">
              <Plus className="w-5 h-5 sm:w-[31px] sm:h-[31px] text-white" />
            </button>
          </div>
        </div>

        {/* Price row */}
        {!loginPrice && <div className="bg-[#f0f1f2] px-3 py-[3.276px] flex items-center justify-between w-full">
          {price && (
            <span
              className="text-[#141414] text-[18px] sm:text-[24px] overflow-hidden text-ellipsis whitespace-nowrap shrink-0"
              style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, lineHeight: '21.296px' }}
            >
              {price}
            </span>
          )}
          <div className="flex items-center gap-[2px]">
            <CartSvg />
            <span
              className="text-[#4b0983] text-[13px] sm:text-[16px] whitespace-nowrap"
              style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
            >
              0 Qty
            </span>
          </div>
        </div>}

        {/* Product info */}
        <div className="px-3 pb-3 flex flex-col gap-[8px] w-full">
          <span
            className="text-[#474747] text-[13px] sm:text-[15px] overflow-hidden text-ellipsis w-full"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
          >
            {name}
          </span>
          {/* Flavor selector */}
          <div className="bg-white border border-[#e9eaec] rounded-[4px] px-3 py-[6px] flex items-center justify-between">
            <span
              className="text-[#8c8c8c] text-[12px] sm:text-[14px] flex-1"
              style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400, lineHeight: '18px' }}
            >
              Watermelon
            </span>
            <ChevronDown className="w-4 h-4 text-[#1E232C] shrink-0" />
          </div>
          {loginPrice && (
            <>
              <div className="h-px bg-[#F0F1F2]" />
              <div className="flex items-center justify-between">
                <span
                  className="text-[#4b0983] text-[13px] sm:text-[16px] underline"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                >
                  Login to see £..
                </span>
                <button className="rounded-full bg-[#4b0983] w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-white rotate-180" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function FeaturedProducts() {
  const products = [
    { img: imgProduct1, badge: 'Bundle Deal', badgeColor: '#ff8d28', name: 'Velo Tropical Ice Nicotine Pouches - Pack of 10 (10MG)', price: '£2.10' },
    { img: imgProduct2, badge: 'Coming Soon', badgeColor: '#000000', name: 'Velo Tropical Ice Nicotine Pouches - Pack of 10 (10MG)', price: '£2.10' },
    { img: imgProduct2, badge: 'Buy 1 Get 1', badgeColor: '#ff8d28', name: 'Velo Tropical Ice Nicotine Pouches - Pack of 10 (10MG)', price: '£2.10' },
    { img: imgProduct1, badge: 'Save 15%', badgeColor: '#22c55e', name: 'Velo Tropical Ice Nicotine Pouches - Pack of 10 (10MG)', price: '£2.10' },
    { img: imgProduct1, badge: 'Out of Stock', badgeColor: '#9ca3af', name: 'Velo Tropical Ice Nicotine Pouches - Pack of 10 (10MG)', price: '£2.10' },
    { img: imgProduct3, name: 'Velo Tropical Ice Nicotine Pouches - Pack of 10 (10MG)', loginPrice: true },
  ];
  return (
    <div className="bg-white w-full py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-5 sm:gap-6">
          <SectionHeader title="Featured Products" />
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-6">
            {products.map((p, i) => (
              <ProductCard key={i} {...p} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 9. COMPANY INFO
// ---------------------------------------------------------------------------
function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#ede6f3] p-2 rounded-lg shrink-0 flex items-center justify-center">
      {children}
    </div>
  );
}

function CompanyInfo() {
  return (
    <div className="bg-[#fbfbfb] w-full">
      {/* Logo + headline */}
      <Container className="pt-10 sm:pt-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-10">
          <div className="shrink-0 w-48 sm:w-64 lg:w-[441px]">
            <img src={imgUSLogo} alt="Urban Shelf" className="w-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="text-[#4b0983] text-base sm:text-lg" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>
              Welcome to Urban Shelf
            </span>
            <span className="text-[#141414] text-xl sm:text-2xl lg:text-3xl xl:text-[36px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, whiteSpace: 'nowrap' }}>
              Your Trusted Wholesale Partner
            </span>
          </div>
        </div>
      </Container>

      {/* 3 feature columns */}
      <div className="border-t border-b border-[#f0f1f2] mt-4">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#f0f1f2]">
            {/* Fast Delivery */}
            <div className="py-4 sm:py-6 md:pr-8">
              <div className="flex items-center gap-2 mb-2">
                <IconBox><Truck className="w-6 h-6 text-[#4B0983]" /></IconBox>
                <span className="text-[#313339] text-base sm:text-lg" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>Fast Delivery</span>
              </div>
              <p className="text-[#626672] text-sm leading-[21px]" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Urban Shelf partners with trusted courier networks, including DPD and Royal Mail, to ensure every order arrives quickly and securely. We pride ourselves on efficient fulfilment that keeps your shelves stocked and your business running smoothly.
              </p>
            </div>
            {/* Extensive Product Range */}
            <div className="py-4 sm:py-6 md:px-8">
              <div className="flex items-center gap-2 mb-2">
                <IconBox><Package className="w-6 h-6 text-[#4B0983]" /></IconBox>
                <span className="text-[#313339] text-base sm:text-lg" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>Extensive Product Range</span>
              </div>
              <p className="text-[#626672] text-sm leading-[21px]" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Explore thousands of premium products from leading global brands. From electronic devices, atomizers, and refill components to accessories and retail essentials, Urban Shelf offers everything your store needs.
              </p>
            </div>
            {/* Dedicated Account Support */}
            <div className="py-4 sm:py-6 md:pl-8">
              <div className="flex items-center gap-2 mb-2">
                <IconBox><Headphones className="w-6 h-6 text-[#4B0983]" /></IconBox>
                <span className="text-[#313339] text-base sm:text-lg" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>Dedicated Account Support</span>
              </div>
              <p className="text-[#626672] text-sm leading-[21px]" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Every Urban Shelf partner is assigned a personal account representative ready to assist with orders, product advice, or any wholesale enquiries. Our team understands the retail and distribution industry inside out.
              </p>
            </div>
          </div>
        </Container>
      </div>

      {/* Long text + delivery info */}
      <Container className="py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Left: long text */}
          <div className="flex-1 min-w-0">
            <p className="text-[#626672] text-sm leading-[21px] mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              At the core of our mission is a dedication to service with substance. Every partner who works with Urban Shelf gains access to a carefully curated catalogue, expert guidance, and a team committed to helping their business grow.
            </p>
            <p className="text-[#626672] text-sm leading-[21px] mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              We are more than distributors; we are partners in your success, focused on building long-term relationships through trust, reliability, and results.
            </p>
            <p className="text-[#626672] text-sm leading-[21px] mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Urban Shelf understands the fast-moving nature of the UK retail market. That's why we offer a personal consultation service designed to keep your store ahead of the curve.
            </p>
            <p className="text-[#626672] text-sm leading-[21px] mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Urban Shelf has built global partnerships with manufacturers across the UK, Europe, and Asia, enabling us to deliver the newest, most innovative products as soon as they are released.
            </p>
            <p className="text-[#626672] text-sm leading-[21px]" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Join Urban Shelf™ and discover the difference that a dedicated, professionally managed wholesale partnership can make for your business.
            </p>
          </div>
          {/* Right: delivery info */}
          <div className="flex-1 min-w-0 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-[#41444c] text-lg sm:text-xl lg:text-[24px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>
                Enhanced Delivery Services at Urban Shelf™
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { title: 'Exclusive Same-Day Delivery Service', text: 'In the fast-paced world of retail, every hour counts. Urban Shelf offers an exclusive same-day delivery option for wholesale partners who need stock urgently.' },
                  { title: 'Streamlined Order Dispatch', text: 'All weekday orders placed before 4 PM are dispatched the same day. Our rapid processing system keeps your inventory moving smoothly.' },
                  { title: 'Saturday Delivery at No Extra Charge', text: 'Orders placed before 1 PM on Friday are shipped for Saturday delivery at no additional cost, ensuring you\'re prepared for the weekend rush.' },
                ].map((item) => (
                  <div key={item.title}>
                    <p className="text-[#41444c] text-sm sm:text-base lg:text-[18px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>{item.title}</p>
                    <p className="text-[#626672] text-sm leading-normal" style={{ fontFamily: "'Poppins', sans-serif" }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[#41444c] text-sm sm:text-base lg:text-[18px] mb-1" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>Dedicated to Your Success</p>
              <p className="text-[#626672] text-sm leading-normal" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Every element of Urban Shelf's service is built around one purpose: your growth. Experience the new standard in wholesale excellence with Urban Shelf™.
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Contact bar */}
      <Container className="pb-6">
        <div className="bg-[#ede6f3] border border-[#e4daec] rounded-lg px-5 py-4 flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 items-start sm:items-center">
          {/* Chat */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="bg-[#4b0983] p-2 rounded-lg shrink-0">
              <MessageSquare className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <div>
              <p className="text-[#26282c] text-lg sm:text-xl lg:text-[24px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>Chat with Us</p>
              <p className="text-[#626672] text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                For more information or specific enquiries, contact Us{' '}
                <span className="text-[#4b0983]" style={{ fontWeight: 500 }}>We're always happy to help.</span>
              </p>
            </div>
          </div>
          <div className="hidden sm:block h-px sm:h-auto sm:w-px bg-[#e4daec] sm:self-stretch" />
          {/* Phone */}
          <div className="flex items-center gap-2">
            <Phone className="w-9 h-9 sm:w-10 sm:h-10 text-[#4B0983] shrink-0" />
            <div>
              <p className="text-[#626672] text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>Phone</p>
              <p className="text-[#26282c] text-sm sm:text-base lg:text-[18px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>+44 7785 529059</p>
            </div>
          </div>
          <div className="hidden sm:block h-px sm:h-auto sm:w-px bg-[#e4daec] sm:self-stretch" />
          {/* Email */}
          <div className="flex items-center gap-2">
            <Mail className="w-9 h-9 sm:w-10 sm:h-10 text-[#4B0983] shrink-0" />
            <div>
              <p className="text-[#626672] text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>Email</p>
              <p className="text-[#26282c] text-sm sm:text-base lg:text-[18px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>info@urbanshelf.co.uk</p>
            </div>
          </div>
          <div className="hidden sm:block h-px sm:h-auto sm:w-px bg-[#e4daec] sm:self-stretch" />
          {/* Website */}
          <div className="flex items-center gap-2">
            <Globe className="w-9 h-9 sm:w-10 sm:h-10 text-[#4B0983] shrink-0" />
            <div>
              <p className="text-[#626672] text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>Website</p>
              <p className="text-[#26282c] text-sm sm:text-base lg:text-[18px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>www.urbanshelf.co.uk</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 10. SERVICE BENEFITS BAR
// ---------------------------------------------------------------------------
const benefits = [
  {
    title: 'Quick Delivery',
    sub: ['Next Working Day', 'Delivery across the UK'],
    icon: <Truck className="w-6 h-6 text-[#4B0983]" />,
  },
  {
    title: 'Same-Day Dispatch',
    sub: ['Orders before 4PM'],
    icon: <Clock className="w-6 h-6 text-[#4B0983]" />,
  },
  {
    title: 'Saturday Delivery',
    sub: ['At no extra cost'],
    icon: <Calendar className="w-6 h-6 text-[#4B0983]" />,
  },
  {
    title: 'Bespoke Service',
    sub: ['Speak with your Urban Shelf', 'rep for tailored support'],
    icon: <Users className="w-6 h-6 text-[#4B0983]" />,
  },
];

function ServiceBenefits() {
  return (
    <div className="relative z-10 w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-[248px] -mb-14 sm:-mb-16">
      <div className="bg-white border border-[#e9eaec] rounded-lg shadow-sm mx-auto max-w-[1424px]">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#f0f1f2]">
          {benefits.map((b) => (
            <div key={b.title} className="flex flex-col items-center gap-2 py-4 px-2 sm:py-6 text-center">
              <div className="bg-[#ede6f3] p-2 rounded-lg">
                {b.icon}
              </div>
              <div>
                <p className="text-[#191919] text-sm sm:text-[15px] lg:text-[16px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                  {b.title}
                </p>
                {b.sub.map((s, i) => (
                  <p key={i} className="text-[#575a66] text-xs sm:text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>{s}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 11. FOOTER
// ---------------------------------------------------------------------------
const footerCols = [
  {
    heading: 'Shop',
    links: ['New Arrivals', 'Top Sellers', 'Coming Soon'],
  },
  {
    heading: 'Resources',
    links: ['Retail Insights', 'Product Guides', 'Industry Updates', 'Compliance UK'],
  },
  {
    heading: 'Support',
    links: ['Contact Us', 'Returns & Refunds', 'Delivery Information', 'Careers'],
  },
  {
    heading: 'Legal',
    links: ['Terms & Conditions', 'Privacy Policy', 'Modern Slavery Statement'],
  },
];

function Footer() {
  return (
    <div className="w-full bg-white border-t border-[#e9eaec] z-0">
      {/* Extra padding at top to account for ServiceBenefits overlap */}
      <div className="pt-20 sm:pt-24">
        <Container>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pb-8 sm:pb-10">
            {footerCols.map((col) => (
              <div key={col.heading} className="flex flex-col gap-1">
                <p
                  className="text-[#4b0983] text-sm sm:text-base lg:text-[18px] mb-1"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                >
                  {col.heading}
                </p>
                {col.links.map((link) => (
                  <button
                    key={link}
                    className="text-[#626672] text-xs sm:text-sm lg:text-[16px] text-left hover:text-[#4b0983] transition-colors"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {link}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </Container>
        <div className="bg-[#49454f] w-full">
          <Container>
            <div className="py-3 sm:py-4 text-center">
              <p className="text-[#e3e3e3] text-xs sm:text-sm leading-normal" style={{ fontFamily: "'Poppins', sans-serif" }}>
                © 2025 Urban Shelf™ Wholesale Ltd. All Rights Reserved.
              </p>
              <p className="text-[#e3e3e3] text-xs sm:text-sm leading-normal" style={{ fontFamily: "'Poppins', sans-serif" }}>
                You must be over 18 years of age to purchase age-restricted items from this website.
              </p>
              <p className="text-[#e3e3e3] text-xs sm:text-sm leading-normal" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Urban Shelf™ operates in full compliance with UK trading, safety, and consumer protection regulations.
              </p>
            </div>
          </Container>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ROOT EXPORT
// ---------------------------------------------------------------------------
export default function UrbanShelfHome() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      {/* MARKER-MAKE-KIT-INVOKED — no kit present */}
      <PromoBar />
      <ContactBar />
      <Navigation />
      <main className="flex-1 flex flex-col">
        <HeroBanner />
        <FeaturedBundles />
        <FeaturedBrands />
        <ShopByCategory />
        <FeaturedProducts />
        <CompanyInfo />
        <ServiceBenefits />
        <Footer />
      </main>
    </div>
  );
}
