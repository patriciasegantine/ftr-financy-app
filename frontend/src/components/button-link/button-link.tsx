import { Link, type LinkProps } from 'react-router'
import { buttonStyles, type ButtonStyleProps } from '../button/button-styles'

type ButtonLinkProps = LinkProps & ButtonStyleProps

/** Looks like a Button, but goes to another page. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={buttonStyles({ variant, size, className })} {...props} />
}
