import './Alert.css'

// Why: the blue explanation box shown at the top of several pages.
function Alert({ icon = 'fa-route', children }) {
  return (
    <div className="alert">
      <i className={`fa-solid ${icon}`} />
      <div>{children}</div>
    </div>
  )
}

export default Alert
