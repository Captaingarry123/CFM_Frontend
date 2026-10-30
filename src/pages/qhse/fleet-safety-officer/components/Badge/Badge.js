import './Badge.css'

// Why: small coloured status label (Draft, Submitted, Major NC ...).
// color = green | red | gold | blue | teal | gray | purple | brand
function Badge({ color = 'gray', children }) {
  return <span className={`badge badge--${color}`}>{children}</span>
}

export default Badge
