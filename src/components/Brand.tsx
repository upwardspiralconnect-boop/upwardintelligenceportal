import ribbon from '@/assets/brand/ribbon.png'
import wordmark from '@/assets/brand/wordmark.png'
import wordmarkOnNavy from '@/assets/brand/wordmark-on-navy.png'

// Offset the clear space included in the artwork to align it with nearby text.
const styles = {
  header: '-m-2 w-14 sm:-mx-6 sm:-my-3 sm:w-[204px]',
  light: '-mx-6 -my-3 w-[216px]',
  navy: '-mx-8 -my-4 w-[264px] mix-blend-lighten',
}

export default function Brand({ variant = 'light' }: { variant?: keyof typeof styles }) {
  return (
    <picture className={`block shrink-0 ${styles[variant]}`}>
      {variant === 'header' && (
        <source media="(width < 40rem)" srcSet={ribbon} width="180" height="180" />
      )}
      <img
        src={variant === 'navy' ? wordmarkOnNavy : wordmark}
        width="648"
        height="216"
        alt="Upward Intelligence"
        className="h-auto w-full"
      />
    </picture>
  )
}
