import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition will-change-transform select-none'

const variants = {
  primary:
    'bg-[var(--accent)] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_12px_30px_rgba(59,130,246,0.18)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_16px_40px_rgba(59,130,246,0.22)]',
  secondary:
    'bg-[var(--surface-subtle)] text-[var(--text-strong)] ring-1 ring-inset ring-[var(--border)] hover:bg-[var(--surface-subtle-hover)]',
}

export default function Button({
  as: Comp = 'a',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const styles = `${base} ${variants[variant] ?? variants.primary} ${className}`

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.99 }}>
      <Comp className={styles} {...props}>
        {children}
      </Comp>
    </motion.div>
  )
}

