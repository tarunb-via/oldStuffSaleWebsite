import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Eye,
  HandCoins,
  HeartHandshake,
  Layers3,
  MapPin,
  Package2,
  Paintbrush,
  Plus,
  Sparkles,
  TimerReset,
  Truck,
  WandSparkles,
} from 'lucide-react';
import SectionHeading from './components/SectionHeading';
import ListingCard from './components/ListingCard';

const starterListings = [
  {
    id: 1,
    name: 'Oak side table',
    category: 'Furniture',
    condition: 'Good',
    price: '$45',
    room: 'Living room',
    note: 'Solid wood, one tiny scratch on the top.',
  },
  {
    id: 2,
    name: 'Retro brass lamp',
    category: 'Lighting',
    condition: 'Like new',
    price: '$32',
    room: 'Bedroom',
    note: 'Warm bulb included and tested this week.',
  },
  {
    id: 3,
    name: 'Woven accent chair',
    category: 'Seating',
    condition: 'Fair',
    price: '$60',
    room: 'Sunroom',
    note: 'Sturdy frame with a cushion refresh needed.',
  },
  {
    id: 4,
    name: 'Ceramic plant stand',
    category: 'Decor',
    condition: 'Good',
    price: '$22',
    room: 'Hallway',
    note: 'Great for a corner plant or small sculpture.',
  },
];

const sellingTips = [
  {
    icon: Sparkles,
    title: 'Clean and stage first',
    text: 'A quick wipe, fresh light, and a tidy background make old pieces look intentionally curated.',
  },
  {
    icon: CircleDollarSign,
    title: 'Price with room to move',
    text: 'List a fair number and leave a little negotiation space for local buyers.',
  },
  {
    icon: Truck,
    title: 'Make pickup simple',
    text: 'Share the room, dimensions, and pickup window so people can commit faster.',
  },
];

const quickWins = [
  { label: 'Average response time', value: 'under 1 hour' },
  { label: 'Best-selling category', value: 'furniture & decor' },
  { label: 'Top listing window', value: 'Thu-Sun evenings' },
];

const pricingHelp = [
  { item: 'Wooden chairs', range: '$20-$55' },
  { item: 'Small tables', range: '$35-$90' },
  { item: 'Lamps', range: '$15-$40' },
  { item: 'Kitchen extras', range: '$5-$25' },
];

const listingCopy = ['Solid condition', 'Pickup from home', 'Ready this week'];

const defaultForm = {
  name: 'Vintage record cabinet',
  category: 'Furniture',
  condition: 'Good',
  price: '75',
  room: 'Living room',
  note: 'Doors open smoothly and the surface only has light wear.',
};

function toCurrency(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

function App() {
  const [listings, setListings] = useState(starterListings);
  const [form, setForm] = useState(defaultForm);
  const [message, setMessage] = useState('');

  const preview = useMemo(
    () => ({
      ...form,
      price: toCurrency(form.price),
    }),
    [form]
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const price = Number(form.price);

    if (!trimmedName || !Number.isFinite(price) || price <= 0) {
      setMessage('Add a name and a valid price to publish the listing.');
      return;
    }

    setListings((current) => [
      {
        id: Date.now(),
        name: trimmedName,
        category: form.category,
        condition: form.condition,
        price: toCurrency(price),
        room: form.room,
        note: form.note.trim() || 'Ready for a new home.',
      },
      ...current,
    ]);

    setMessage(`${trimmedName} is now added to the board.`);
    setForm(defaultForm);
  }

  function removeListing(id) {
    setListings((current) => current.filter((item) => item.id !== id));
  }

  return (
    <main
      id="top"
      className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(217,119,6,0.16),_transparent_28%),linear-gradient(180deg,#fffaf3_0%,#f7efe4_42%,#fffdf9_100%)] text-ink-900"
    >
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-600">
            Old Stuff Sale
          </p>
          <p className="text-sm text-ink-700">Turn home leftovers into fast local cash.</p>
        </div>
        <a
          href="#list"
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-900/10 transition hover:-translate-y-0.5"
        >
          List an item
          <ChevronRight className="h-4 w-4" />
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-16">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-700 to-accent-700 px-5 py-8 text-white shadow-[0_24px_80px_rgba(60,45,36,0.22)] md:px-8 md:py-12"
        >
          <div className="absolute -right-16 top-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 left-8 h-40 w-40 rounded-full bg-brand-200/20 blur-3xl" />

          <div className="relative grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-50 ring-1 ring-white/20">
                <Sparkles className="h-4 w-4" />
                Resale made simple
              </span>

              <div className="space-y-4">
                <h1 className="max-w-xl text-4xl font-bold tracking-tight text-white md:text-6xl">
                  Give old home stuff a second life and sell it this weekend.
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-brand-50/90 md:text-lg">
                  Post furniture, decor, kitchen extras, and forgotten gadgets in one clean board.
                  You get a polished listing flow, clear pricing help, and a layout that works on
                  a phone first.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#list"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-900 transition hover:-translate-y-0.5"
                >
                  Start a listing
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#inventory"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
                >
                  Browse what sells
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {quickWins.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-50/75">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur md:p-5">
              <div className="rounded-[1.5rem] bg-white p-5 text-ink-900 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-brand-100 p-3 text-brand-700">
                    <HandCoins className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
                      Market pulse
                    </p>
                    <p className="text-lg font-semibold">What moves fastest locally</p>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {pricingHelp.map((row) => (
                    <div
                      key={row.item}
                      className="flex items-center justify-between rounded-2xl bg-sand-50 px-4 py-3"
                    >
                      <span className="text-sm font-medium text-ink-800">{row.item}</span>
                      <span className="text-sm font-semibold text-brand-700">{row.range}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-brand-50 p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-brand-700">
                    <TimerReset className="h-4 w-4" />
                    Fastest sellers are clean, priced, and easy to pick up.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {sellingTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <motion.article
                key={tip.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                viewport={{ once: true, margin: '-80px' }}
                className="rounded-2xl bg-white/90 p-5 shadow-[0_14px_40px_rgba(60,45,36,0.08)] ring-1 ring-white/70"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-brand-100 p-3 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink-900">{tip.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{tip.text}</p>
              </motion.article>
            );
          })}
        </section>

        <section id="inventory" className="mt-16 space-y-6">
          <SectionHeading
            eyebrow="Current board"
            title="Start with the best pieces already in your house."
            description="These sample listings show the style buyers will see. Add your own item, price it quickly, and remove anything once it sells."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {listings.map((item, index) => (
              <ListingCard key={item.id} item={item} index={index} onRemove={removeListing} />
            ))}
          </div>
        </section>

        <section id="list" className="mt-16 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="List an item"
              title="Publish a clean listing in under two minutes."
              description="Use the form below to build a simple resale card. It updates the preview instantly and adds the item to the board when you submit."
            />

            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-[1.75rem] bg-white/90 p-5 shadow-[0_18px_48px_rgba(60,45,36,0.08)] ring-1 ring-white/70"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink-800">Item name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="min-h-[44px] w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base text-ink-900 outline-none transition focus:border-brand-500 focus:bg-white"
                    placeholder="Mid-century lamp"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink-800">Category</span>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="min-h-[44px] w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base text-ink-900 outline-none transition focus:border-brand-500 focus:bg-white"
                  >
                    <option>Furniture</option>
                    <option>Lighting</option>
                    <option>Decor</option>
                    <option>Seating</option>
                    <option>Kitchen</option>
                    <option>Electronics</option>
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink-800">Condition</span>
                  <select
                    name="condition"
                    value={form.condition}
                    onChange={handleChange}
                    className="min-h-[44px] w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base text-ink-900 outline-none transition focus:border-brand-500 focus:bg-white"
                  >
                    <option>Like new</option>
                    <option>Good</option>
                    <option>Fair</option>
                    <option>New</option>
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink-800">Price</span>
                  <input
                    name="price"
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={handleChange}
                    className="min-h-[44px] w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base text-ink-900 outline-none transition focus:border-brand-500 focus:bg-white"
                    placeholder="50"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink-800">Room</span>
                  <input
                    name="room"
                    value={form.room}
                    onChange={handleChange}
                    className="min-h-[44px] w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base text-ink-900 outline-none transition focus:border-brand-500 focus:bg-white"
                    placeholder="Hallway"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-ink-800">Short note</span>
                  <input
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    className="min-h-[44px] w-full rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-base text-ink-900 outline-none transition focus:border-brand-500 focus:bg-white"
                    placeholder="Pickup this weekend"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Add to board
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setForm(defaultForm)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-ink-50 px-6 py-3 text-sm font-semibold text-ink-800 transition hover:bg-ink-100"
                >
                  Reset fields
                </button>
              </div>

              {message ? (
                <p className="flex items-center gap-2 rounded-2xl bg-accent-50 px-4 py-3 text-sm font-medium text-accent-700">
                  <CheckCircle2 className="h-4 w-4" />
                  {message}
                </p>
              ) : null}
            </form>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, margin: '-80px' }}
            className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-sand-50 to-white p-5 shadow-[0_18px_48px_rgba(60,45,36,0.08)] ring-1 ring-white/70"
          >
            <div className="absolute -right-10 top-6 h-36 w-36 rounded-full bg-brand-100 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-brand-100 p-3 text-brand-700">
                  <Eye className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-600">
                    Live preview
                  </p>
                  <p className="text-lg font-semibold text-ink-900">
                    This is what buyers will see
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-sand-100">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
                      {preview.category}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
                      {preview.name}
                    </h3>
                  </div>
                  <span className="rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-white">
                    {preview.price}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {listingCopy.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-ink-700"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <dl className="mt-5 grid gap-3 text-sm">
                  <div className="flex items-center justify-between rounded-2xl bg-sand-50 px-4 py-3">
                    <dt className="flex items-center gap-2 font-medium text-ink-700">
                      <Layers3 className="h-4 w-4 text-brand-600" />
                      Condition
                    </dt>
                    <dd className="font-semibold text-ink-900">{preview.condition}</dd>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-sand-50 px-4 py-3">
                    <dt className="flex items-center gap-2 font-medium text-ink-700">
                      <MapPin className="h-4 w-4 text-brand-600" />
                      Pickup
                    </dt>
                    <dd className="font-semibold text-ink-900">{preview.room}</dd>
                  </div>
                  <div className="rounded-2xl bg-sand-50 px-4 py-3">
                    <dt className="flex items-center gap-2 font-medium text-ink-700">
                      <WandSparkles className="h-4 w-4 text-brand-600" />
                      Notes
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-800">{preview.note}</dd>
                  </div>
                </dl>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-brand-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                      Timing
                    </p>
                    <p className="mt-2 text-sm font-semibold text-ink-900">Add tonight</p>
                  </div>
                  <div className="rounded-2xl bg-brand-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                      Visibility
                    </p>
                    <p className="mt-2 text-sm font-semibold text-ink-900">Phone-friendly</p>
                  </div>
                  <div className="rounded-2xl bg-brand-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                      Goal
                    </p>
                    <p className="mt-2 text-sm font-semibold text-ink-900">Clear the room</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </section>

        <section className="mt-16 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.75rem] bg-ink-900 p-6 text-white shadow-[0_24px_80px_rgba(22,16,13,0.2)]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-200">
              Why this layout works
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Buyers can scan, compare, and message without friction.
            </h2>
            <div className="mt-6 space-y-4">
              {[
                'Strong hero for instant trust',
                'Listings arranged as easy-to-browse cards',
                'Form and preview side by side on larger screens',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-200" />
                  <span className="text-sm text-brand-50">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-white/90 p-6 shadow-[0_18px_48px_rgba(60,45,36,0.08)] ring-1 ring-white/70">
            <SectionHeading
              eyebrow="Helpful reminders"
              title="A few simple rules make listings move faster."
              description="Keep photos honest, descriptions short, and pickup details obvious. It reduces messages and helps buyers say yes faster."
            />

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: CalendarClock, title: 'Post during peak hours', text: 'Early evenings usually get the most eyes.' },
                { icon: HeartHandshake, title: 'Lead with value', text: 'Mention solid materials, condition, or bonus extras.' },
                { icon: Package2, title: 'Bundle small items', text: 'Kitchen tools and decor often sell better in sets.' },
                { icon: Paintbrush, title: 'Fix the background', text: 'A neat corner can make even old pieces look better.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl bg-sand-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-white p-3 text-brand-700 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-semibold text-ink-900">{item.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-700">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-sand-200/70 py-8 text-sm text-ink-700">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">Old Stuff Sale turns clutter into cash with less friction.</p>
            <a href="#top" className="inline-flex items-center gap-2 font-semibold text-brand-700">
              Back to top
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}

export default App;
