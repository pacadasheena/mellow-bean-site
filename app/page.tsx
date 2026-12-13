import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Clock,
  Coffee,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";

const serif = "font-[family-name:var(--font-fraunces)]";

const menu = [
  {
    category: "Espresso",
    items: [
      { name: "Velvet Latte", desc: "Double shot, steamed oat or whole milk", price: "4.50" },
      { name: "Honey Cortado", desc: "Equal parts espresso and warm milk, a drizzle of wildflower honey", price: "4.00" },
      { name: "Flat White", desc: "Silky microfoam over a ristretto base", price: "4.25" },
    ],
  },
  {
    category: "Slow Brew",
    items: [
      { name: "Pour Over", desc: "Single-origin of the week, brewed to order", price: "5.00" },
      { name: "Cold Brew", desc: "Steeped for 18 hours, served over ice", price: "4.75" },
      { name: "Cardamom Drip", desc: "House blend with a hint of toasted cardamom", price: "3.75" },
    ],
  },
  {
    category: "Bakery",
    items: [
      { name: "Butter Croissant", desc: "Baked every morning, flaky and golden", price: "3.50" },
      { name: "Brown Sugar Bun", desc: "Soft cinnamon swirl with caramelised crust", price: "3.75" },
      { name: "Basque Cheesecake", desc: "Creamy, burnt top, by the slice", price: "5.50" },
    ],
  },
];

const values = [
  {
    icon: Leaf,
    title: "Ethically sourced",
    text: "We buy directly from small farms and pay fairly, so every cup tastes good and does good.",
  },
  {
    icon: Coffee,
    title: "Roasted in small batches",
    text: "Roasted weekly in our back room so your beans are always fresh, never stale.",
  },
  {
    icon: Heart,
    title: "A place to slow down",
    text: "Warm light, soft music, good chairs. Stay for an hour or stay all afternoon.",
  },
];

const reviews = [
  { name: "Maya R.", text: "The cosiest corner in town. The Velvet Latte is unreal." },
  { name: "Jonas K.", text: "Best pour over I've had, and the croissants sell out for a reason." },
  { name: "Ella T.", text: "My favourite spot to read and work. Calm, warm, and friendly." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6EFE6] text-[#2B1B12]">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-[#2B1B12]/10 bg-[#F6EFE6]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className={`${serif} flex items-center gap-2 text-xl font-semibold`}>
            <Coffee className="h-5 w-5 text-[#B5651D]" />
            Mellow Bean
          </a>
          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#about" className="hover:text-[#B5651D]">Our Story</a>
            <a href="#menu" className="hover:text-[#B5651D]">Menu</a>
            <a href="#reviews" className="hover:text-[#B5651D]">Reviews</a>
            <a href="#visit" className="hover:text-[#B5651D]">Visit</a>
          </div>
         <Button
  render={<a href="#visit" />}
  nativeButton={false}
  className="rounded-full bg-[#2B1B12] text-[#F6EFE6] hover:bg-[#4a3022]"
>
  Find us
</Button>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#E8C9A0]/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#C98B5B]/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-32">
          <div>
            <Badge className="mb-6 rounded-full border border-[#B5651D]/30 bg-[#B5651D]/10 px-4 py-1 text-[#8a4a12] hover:bg-[#B5651D]/10">
              Small-batch coffee &amp; bakery
            </Badge>
            <h1 className={`${serif} text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl`}>
              Slow mornings,
              <br />
              <span className="italic text-[#B5651D]">good coffee.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#2B1B12]/70">
              A little corner café where every cup is brewed with care, every pastry is baked fresh,
              and nobody is in a rush.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
             render={<a href="#menu" />}
             nativeButton={false}
             size="lg"
            className="rounded-full bg-[#B5651D] px-7 text-white hover:bg-[#9b5516]"
>
            See the menu <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
             <Button
             render={<a href="#about" />}
             nativeButton={false}
             size="lg"
             variant="outline"
             className="rounded-full border-[#2B1B12]/20 bg-transparent px-7 hover:bg-[#2B1B12]/5"
>
             Our story
            </Button>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm text-[#2B1B12]/70">
              <div className="flex text-[#B5651D]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              Loved by 2,000+ regulars
            </div>
          </div>

          {/* Decorative cup illustration */}
          <div className="relative mx-auto flex h-[380px] w-[380px] items-center justify-center md:h-[440px] md:w-[440px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#E8C9A0] to-[#C98B5B]" />
            <div className="absolute inset-6 rounded-full border border-[#F6EFE6]/50" />
            <div className="absolute inset-14 rounded-full border border-[#F6EFE6]/30" />
            <div className="relative flex flex-col items-center">
              <div className="flex gap-3 pb-2">
                <span className="h-10 w-1 animate-pulse rounded-full bg-[#F6EFE6]/70" />
                <span className="h-14 w-1 animate-pulse rounded-full bg-[#F6EFE6]/70 [animation-delay:300ms]" />
                <span className="h-9 w-1 animate-pulse rounded-full bg-[#F6EFE6]/70 [animation-delay:600ms]" />
              </div>
              <Coffee className="h-40 w-40 text-[#2B1B12] md:h-52 md:w-52" strokeWidth={1.1} />
              <p className={`${serif} mt-2 text-lg italic text-[#2B1B12]/80`}>Est. 2021</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#B5651D]">Our story</p>
          <h2 className={`${serif} mt-3 text-4xl font-semibold md:text-5xl`}>
            Brewed with patience, served with warmth
          </h2>
          <p className="mt-5 leading-relaxed text-[#2B1B12]/70">
            Mellow Bean started with one small espresso machine and a big idea: coffee should feel like a
            hug. We work with farmers we know by name and roast in tiny batches, so you get a cup that
            tastes like care.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="rounded-3xl border-[#2B1B12]/10 bg-white/60 shadow-none transition hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B5651D]/10 text-[#B5651D]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className={`${serif} text-xl font-semibold`}>{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2B1B12]/70">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-[#2B1B12] py-20 text-[#F6EFE6] md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-[#E8C9A0]">The menu</p>
            <h2 className={`${serif} mt-3 text-4xl font-semibold md:text-5xl`}>Something for every mood</h2>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {menu.map((group) => (
              <div key={group.category}>
                <h3 className={`${serif} mb-6 border-b border-[#F6EFE6]/20 pb-3 text-2xl italic text-[#E8C9A0]`}>
                  {group.category}
                </h3>
                <ul className="space-y-6">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-medium">{item.name}</span>
                        <span className="flex-1 border-b border-dotted border-[#F6EFE6]/25" />
                        <span className="text-[#E8C9A0]">${item.price}</span>
                      </div>
                      <p className="mt-1 text-sm text-[#F6EFE6]/60">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#B5651D]">Kind words</p>
          <h2 className={`${serif} mt-3 text-4xl font-semibold md:text-5xl`}>What our regulars say</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <Card key={r.name} className="rounded-3xl border-[#2B1B12]/10 bg-white/60 shadow-none">
              <CardContent className="p-8">
                <div className="mb-4 flex text-[#B5651D]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className={`${serif} text-lg italic leading-relaxed`}>&ldquo;{r.text}&rdquo;</p>
                <p className="mt-5 text-sm font-medium text-[#2B1B12]/60">{r.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#E8C9A0] to-[#C98B5B] p-10 md:p-16">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className={`${serif} text-4xl font-semibold md:text-5xl`}>Come say hello</h2>
              <p className="mt-4 max-w-sm text-[#2B1B12]/75">
                Pop in for a quick espresso or settle in with a book. The first coffee&apos;s always a
                good one.
              </p>
              <Button size="lg" className="mt-8 rounded-full bg-[#2B1B12] px-7 text-[#F6EFE6] hover:bg-[#4a3022]">
                Get directions
              </Button>
            </div>
            <ul className="space-y-5 text-[#2B1B12]">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
                <span>123 Roastery Lane, Your City, 1000</span>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0" />
                <span>
                  Mon–Fri 7:00–18:00
                  <br />
                  Sat–Sun 8:00–20:00
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0" />
                <span>+00 000 000 0000</span>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0" />
                <span>hello@mellowbean.example</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#2B1B12]/10 py-8 text-center text-sm text-[#2B1B12]/60">
       © 2026 Mellow Bean Coffee. Made with care and a lot of caffeine.
      </footer>
    </main>
  );
}