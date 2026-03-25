import clsx from 'clsx';
import { motion } from 'framer-motion';
import { BadgeCheck, MapPin, PencilLine, Trash2 } from 'lucide-react';

const conditionStyles = {
  New: 'bg-accent-50 text-accent-700',
  'Like new': 'bg-brand-100 text-brand-700',
  Good: 'bg-sand-100 text-ink-700',
  Fair: 'bg-ink-50 text-ink-700',
};

export default function ListingCard({ item, onRemove, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-2xl bg-white/90 p-5 shadow-[0_12px_32px_rgba(60,45,36,0.08)] ring-1 ring-white/70 backdrop-blur"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-brand-600 to-accent-500" />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-600">
            {item.category}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-ink-900">{item.name}</h3>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-ink-50 text-ink-700 transition hover:bg-ink-100"
          aria-label={`Remove ${item.name}`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={clsx(
            'rounded-full px-3 py-1 text-xs font-semibold',
            conditionStyles[item.condition] || 'bg-ink-50 text-ink-700'
          )}
        >
          <BadgeCheck className="mr-1 inline h-3.5 w-3.5" />
          {item.condition}
        </span>
        <span className="rounded-full bg-brand-900 px-3 py-1 text-xs font-semibold text-white">
          {item.price}
        </span>
      </div>

      <div className="mt-4 space-y-3 text-sm text-ink-700">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-brand-600" />
          {item.room}
        </p>
        <p className="flex items-center gap-2">
          <PencilLine className="h-4 w-4 text-accent-600" />
          {item.note}
        </p>
      </div>
    </motion.article>
  );
}
