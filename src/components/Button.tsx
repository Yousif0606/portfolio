import type { ComponentPropsWithoutRef } from 'react'

type Variant = 'primary' | 'secondary'

type CommonProps = {
  variant?: Variant
  className?: string
}

// With `href` it renders a link; without, a real <button>.
type LinkProps = CommonProps &
  ComponentPropsWithoutRef<'a'> & {
    href: string
    // Opens in a new tab, safely.
    external?: boolean
  }

type NativeButtonProps = CommonProps &
  ComponentPropsWithoutRef<'button'> & {
    href?: undefined
  }

export type ButtonProps = LinkProps | NativeButtonProps

// A sticker on the label: hard edges, a paper shadow that peels up on hover
// and sticks flat when pressed. Reduced motion keeps the states, drops the animation.
const base =
  'inline-flex items-center justify-center gap-2 px-5 py-3 ' +
  'font-mono text-sm font-semibold uppercase tracking-wide [font-stretch:100%] ' +
  'select-none no-underline shadow-sticker ' +
  'transition-[translate,box-shadow,background-color] duration-200 ease-peel ' +
  'hover:-translate-x-px hover:-translate-y-0.5 hover:shadow-sticker-lifted ' +
  'active:translate-x-px active:translate-y-px active:shadow-sticker-pressed active:duration-75 ' +
  'motion-reduce:transition-none ' +
  'disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-label',
  secondary: 'bg-label text-ink ring-[1.5px] ring-inset ring-ink',
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant = 'primary', className = '', external, ...rest } = props
    return (
      <a
        {...rest}
        className={`${base} ${variants[variant]} ${className}`}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      />
    )
  }

  const { variant = 'primary', className = '', type = 'button', ...rest } = props
  return <button {...rest} type={type} className={`${base} ${variants[variant]} ${className}`} />
}
