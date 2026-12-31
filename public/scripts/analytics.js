const trackingId = 'G-CWSLFLSFP4'
const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname)

window.dataLayer = window.dataLayer || []
window.gtag = function gtag() {
  window.dataLayer.push(arguments)
}

if (!isLocal) {
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`
  document.head.appendChild(script)

  window.gtag('js', new Date())
  window.gtag('config', trackingId)
}
