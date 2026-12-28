export default function ActionLink({ href, children, variant = 'primary', download, target }) {
  const className = `action-link action-link--${variant}`

  return (
    <a
      className={className}
      href={href}
      download={download}
      target={target}
      rel={target === '_blank' ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  )
}
