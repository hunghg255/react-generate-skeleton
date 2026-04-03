import { Skeleton } from 'react-generate-skeleton'
import './App.css'
import { useState } from 'react'

const products = [
  {
    name: 'Dragon Fruit',
    price: '$8.99',
    category: 'Exotic Fruits',
    emoji: '\uD83C\uDF53',
    gradient: 'from-pink-500 to-rose-400',
    bg: 'bg-pink-50',
  },
  {
    name: 'Avocado Toast',
    price: '$12.50',
    category: 'Gourmet Dishes',
    emoji: '\uD83E\uDD51',
    gradient: 'from-green-500 to-emerald-400',
    bg: 'bg-green-50',
  },
  {
    name: 'Mango Smoothie',
    price: '$6.75',
    category: 'Beverages',
    emoji: '\uD83E\uDD6D',
    gradient: 'from-amber-400 to-orange-400',
    bg: 'bg-amber-50',
  },
  {
    name: 'Acai Bowl',
    price: '$14.00',
    category: 'Superfood',
    emoji: '\uD83C\uDFB6',
    gradient: 'from-purple-500 to-violet-400',
    bg: 'bg-purple-50',
  },
  {
    name: 'Fresh Sushi',
    price: '$18.99',
    category: 'Japanese',
    emoji: '\uD83C\uDF63',
    gradient: 'from-red-400 to-pink-400',
    bg: 'bg-red-50',
  },
  {
    name: 'Passion Fruit',
    price: '$5.50',
    category: 'Tropical',
    emoji: '\uD83C\uDF4B',
    gradient: 'from-yellow-400 to-lime-400',
    bg: 'bg-yellow-50',
  },
]

const features = [
  {
    icon: '\uD83C\uDF3F',
    title: '100% Organic',
    desc: 'Sourced from certified organic farms with sustainable practices.',
  },
  {
    icon: '\uD83D\uDE9A',
    title: 'Same-Day Delivery',
    desc: 'Fresh from farm to your door within hours, not days.',
  },
  {
    icon: '\u2764\uFE0F',
    title: 'Handpicked Quality',
    desc: 'Every item is carefully selected by our expert curators.',
  },
  {
    icon: '\uD83C\uDF0D',
    title: 'Globally Sourced',
    desc: 'Exotic flavors from over 40 countries delivered to you.',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Food Blogger',
    text: 'The freshest produce I have ever had delivered. The dragon fruit was absolutely stunning!',
    avatar: 'SC',
  },
  {
    name: 'Marcus Johnson',
    role: 'Home Chef',
    text: 'Their gourmet selection transformed my cooking. Every ingredient feels premium.',
    avatar: 'MJ',
  },
  {
    name: 'Emily Nakamura',
    role: 'Nutritionist',
    text: 'I recommend Fresh & Fancy to all my clients. Quality and freshness are unmatched.',
    avatar: 'EN',
  },
]

function App() {
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 antialiased">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <a href="#" className="font-display text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            Fresh<span className="text-emerald-500">&</span>Fancy
          </a>

          {/* Mobile menu button */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#products" className="text-sm font-medium text-gray-600 transition hover:text-gray-900">Menu</a>
            <a href="#features" className="text-sm font-medium text-gray-600 transition hover:text-gray-900">Why Us</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-600 transition hover:text-gray-900">Reviews</a>
            <a href="#newsletter" className="text-sm font-medium text-gray-600 transition hover:text-gray-900">Contact</a>
            <button
              className="rounded-full bg-gray-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700"
              onClick={() => setLoading(!loading)}
            >
              {loading ? 'Loading...' : 'Generate Skeleton'}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 pb-4 md:hidden">
            <div className="flex flex-col gap-1 pt-2">
              <a href="#products" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50">Menu</a>
              <a href="#features" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50">Why Us</a>
              <a href="#testimonials" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50">Reviews</a>
              <a href="#newsletter" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50">Contact</a>
              <button
                className="mt-2 w-full rounded-full bg-gray-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700"
                onClick={() => { setLoading(!loading); setMenuOpen(false); }}
              >
                {loading ? 'Loading...' : 'Generate Skeleton'}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-24 pb-14 sm:px-6 sm:pt-32 sm:pb-20 lg:pt-44 lg:pb-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 h-48 w-48 rounded-full bg-emerald-100 opacity-60 blur-3xl sm:h-72 sm:w-72" />
          <div className="absolute top-40 right-1/4 h-64 w-64 rounded-full bg-orange-100 opacity-40 blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute bottom-0 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-pink-100 opacity-50 blur-3xl sm:h-64 sm:w-64" />
        </div>
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 sm:mb-6 sm:px-4 sm:py-1.5 sm:text-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse sm:h-2 sm:w-2" />
            Fresh arrivals daily
          </div>
          <h1 className="font-display mx-auto max-w-4xl text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-8xl lg:leading-none">
            Exquisite Food,{' '}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Freshly Curated
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-500 sm:mt-6 sm:text-lg lg:text-xl">
            Discover a world of premium fruits and gourmet delicacies, handpicked
            from the finest farms and kitchens across the globe.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <button className="group relative inline-flex w-full items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-gray-900/20 transition hover:-translate-y-0.5 hover:shadow-2xl sm:w-auto sm:px-8 sm:py-4 sm:text-base">
              Explore Menu
              <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:shadow-lg sm:w-auto sm:px-8 sm:py-4 sm:text-base">
              Watch Story
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          </div>
          {/* Stats */}
          <Skeleton loading={loading} animate={true} name='card-stats'>
            <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4 border-t border-gray-100 pt-8 sm:mt-20 sm:gap-8 sm:pt-10">
              {[
                ['200+', 'Premium Products'],
                ['50K+', 'Happy Customers'],
                ['40+', 'Countries Sourced'],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">{num}</div>
                  <div className="mt-1 text-xs text-gray-500 sm:text-sm">{label}</div>
                </div>
              ))}
            </div>
          </Skeleton>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="bg-gray-50/50 px-4 py-14 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-widest text-emerald-600 uppercase sm:text-sm">Curated Selection</span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:mt-3 sm:text-4xl lg:text-5xl">
              Our Finest Picks
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 sm:mt-4 sm:text-base">
              Each item is thoughtfully selected to bring you the most exceptional flavors and freshness.
            </p>
          </div>
          <Skeleton loading={loading} animate={true} name='card-our-picks'>
            <div className="mt-8 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {products.map((item) => (
                <div
                  key={item.name}
                  className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gray-200/50 sm:rounded-3xl sm:p-8"
                >
                  <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${item.bg} text-3xl transition-transform duration-300 group-hover:scale-110 sm:mb-6 sm:h-20 sm:w-20 sm:rounded-2xl sm:text-4xl`}>
                    {item.emoji}
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-gray-900 sm:mt-2 sm:text-xl">{item.name}</h3>
                  <div className="mt-3 flex items-center justify-between sm:mt-4">
                    <span className={`bg-gradient-to-r ${item.gradient} bg-clip-text text-xl font-bold text-transparent sm:text-2xl`}>
                      {item.price}
                    </span>
                    <button className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white transition-all duration-300 hover:bg-gray-700 sm:h-10 sm:w-10 sm:opacity-0 sm:group-hover:opacity-100">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <div className={`absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-gradient-to-br ${item.gradient} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-10`} />
                </div>
              ))}
            </div>
          </Skeleton>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-14 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 sm:gap-16 lg:grid-cols-2">
            <div>
              <span className="text-xs font-semibold tracking-widest text-emerald-600 uppercase sm:text-sm">Why Choose Us</span>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:mt-3 sm:text-4xl lg:text-5xl">
                Quality you can <br />
                <span className="italic text-emerald-600">taste & trust</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-500 sm:mt-6 sm:text-lg">
                We believe in bringing nature's best to your table. From exotic tropical fruits to
                artisanal gourmet creations, every product tells a story of passion and excellence.
              </p>
              <Skeleton loading={loading} animate={true} name='card-quality'>
                <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6">
                  {features.map((f) => (
                    <div key={f.title} className="rounded-xl border border-gray-100 p-4 transition hover:border-emerald-100 hover:bg-emerald-50/30 sm:rounded-2xl sm:p-5">
                      <span className="text-2xl">{f.icon}</span>
                      <h3 className="mt-2 text-sm font-semibold text-gray-900 sm:mt-3 sm:text-base">{f.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </Skeleton>
            </div>

            <div className="relative">
              <Skeleton loading={loading} animate={true} name='card-quality-right-1'>
              <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-100 via-teal-50 to-amber-50 p-6 sm:rounded-[2.5rem] sm:p-12">
                <div className="grid h-full grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
                    <div className="flex items-center justify-center rounded-2xl bg-white/80 text-4xl shadow-lg backdrop-blur-sm sm:rounded-3xl sm:text-7xl">
                      {'\uD83C\uDF4E'}
                    </div>

                    <div className="flex items-center justify-center rounded-2xl bg-white/80 text-4xl shadow-lg backdrop-blur-sm sm:rounded-3xl sm:text-7xl">
                      {'\uD83C\uDF47'}
                    </div>

                    <div className="flex items-center justify-center rounded-2xl bg-white/80 text-4xl shadow-lg backdrop-blur-sm sm:rounded-3xl sm:text-7xl">
                      {'\uD83E\uDD5D'}
                    </div>
                    <div className="flex items-center justify-center rounded-2xl bg-white/80 text-4xl shadow-lg backdrop-blur-sm sm:rounded-3xl sm:text-7xl">
                      {'\uD83E\uDD5D'}
                    </div>
                </div>
              </div>
              </Skeleton>

              <Skeleton loading={loading} animate={true} name='card-quality-right-2'>

              <div className="absolute -bottom-4 -left-2 rounded-xl border border-gray-100 bg-white p-3 shadow-xl sm:-bottom-6 sm:-left-6 sm:rounded-2xl sm:p-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-lg sm:h-12 sm:w-12 sm:text-xl">
                    {'\u2705'}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900 sm:text-sm">Farm Verified</div>
                    <div className="text-[10px] text-gray-500 sm:text-xs">100% Organic Certified</div>
                  </div>
                </div>
              </div>
              </Skeleton>
            </div>
        </div>
    </div>
      </section >

    {/* Testimonials */ }
    <section  id = "testimonials" className = "bg-gray-950 px-4 py-14 text-white sm:px-6 sm:py-24 lg:py-32" >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-widest text-emerald-400 uppercase sm:text-sm">Testimonials</span>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl">
            Loved by Food Enthusiasts
          </h2>
        </div>

          <div className="mt-8 grid gap-4 sm:mt-16 sm:gap-8 md:grid-cols-3">
            {testimonials.map((t, indx) => (
              <div key={t.name} className="rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:rounded-3xl sm:p-8">
                <Skeleton loading={loading} animate={true} name={`card-testimonials-${indx}`} color='#101828'>
                <div className="mb-3 flex gap-1 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-amber-400 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base">"{t.text}"</p>
                <div className="mt-4 flex items-center gap-3 sm:mt-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-xs font-bold text-white sm:h-10 sm:w-10 sm:text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-gray-500 sm:text-sm">{t.role}</div>
                  </div>
                </div>
            </Skeleton>
              </div>
            ))}
          </div>
      </div>
      </section >

    {/* Newsletter / CTA */ }
    <section  id = "newsletter" className = "relative overflow-hidden px-4 py-14 sm:px-6 sm:py-24 lg:py-32" >
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/3 h-64 w-64 rounded-full bg-emerald-50 blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute bottom-0 right-1/3 h-48 w-48 rounded-full bg-amber-50 blur-3xl sm:h-64 sm:w-64" />
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold tracking-widest text-emerald-600 uppercase sm:text-sm">Stay Fresh</span>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:mt-3 sm:text-4xl lg:text-5xl">
            Get Weekly Inspiration
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 sm:mt-4 sm:text-base">
            Subscribe for curated recipes, seasonal picks, and exclusive member-only offers.
          </p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:mt-10 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-full border border-gray-200 px-5 py-3 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 sm:px-6 sm:py-4"
            />
            <button className="rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 sm:px-8 sm:py-4">
              Subscribe
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-400 sm:mt-4">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section >

    {/* Footer */ }
    <footer  className = "border-t border-gray-100 bg-white px-4 py-8 sm:px-6 sm:py-12" >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:gap-6 md:flex-row md:text-left">
          <a href="#" className="font-display text-lg font-bold text-gray-900 sm:text-xl">
            Fresh<span className="text-emerald-500">&</span>Fancy
          </a>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500 sm:gap-8 sm:text-sm">
            <a href="#" className="transition hover:text-gray-900">About</a>
            <a href="#" className="transition hover:text-gray-900">Menu</a>
            <a href="#" className="transition hover:text-gray-900">Delivery</a>
            <a href="#" className="transition hover:text-gray-900">Contact</a>
            <a href="#" className="transition hover:text-gray-900">Privacy</a>
          </div>
          <p className="text-xs text-gray-400 sm:text-sm">&copy; 2026 Fresh&Fancy. All rights reserved.</p>
        </div>
      </div>
      </footer >
    </div >
  )
}

export default App
