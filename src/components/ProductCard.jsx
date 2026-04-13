import { cn } from '../lib/cn.js'

/** Balanced height with long readable titles */
const CARD_H = 'min-h-[23.5rem] h-full sm:min-h-[25.5rem]'

export default function ProductCard({ title, image, price, category, className }) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)

  return (
    <article
      className={cn(
        'group flex w-full flex-col overflow-hidden rounded-2xl border border-purple-200/50 bg-white shadow-sm ring-1 ring-purple-100/40 transition-all duration-300 hover:z-[1] hover:-translate-y-0.5 hover:border-purple-300/60 hover:shadow-lg hover:shadow-purple-200/40',
        CARD_H,
        className,
      )}
    >
      <div className="relative flex h-44 w-full shrink-0 items-center justify-center bg-gradient-to-b from-slate-50/90 to-purple-50/40 px-2 sm:h-52">
        <img
          src={image}
          alt={title}
          className="max-h-[7.5rem] w-auto max-w-[92%] object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-[1.05] sm:max-h-[9.5rem]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-1.5 p-3 sm:gap-2 sm:p-3.5">
        {category ? (
          <span className="inline-flex w-fit max-w-full truncate rounded-md bg-purple-100/80 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wider text-purple-800">
            {category}
          </span>
        ) : null}
        <h2 className="overflow-hidden text-sm font-semibold leading-snug text-purple-950 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:12] sm:text-[0.95rem] sm:[-webkit-line-clamp:13]">
          {title}
        </h2>
        <div className="mt-auto shrink-0 pt-1">
          <p className="text-base font-bold tabular-nums text-purple-800 sm:text-lg">{formatted}</p>
        </div>
      </div>
    </article>
  )
}
