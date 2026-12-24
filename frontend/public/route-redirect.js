(function () {
  var notFound = document.documentElement.getAttribute('data-not-found') === 'true'
  if (!notFound && location.hash) return

  var path = location.pathname || '/'
  if (path.endsWith('/index.html')) path = path.slice(0, -10) || '/'

  var base = path.replace(/\/[^/]*$/, '/')
  var last = path.split('/').filter(Boolean).pop() || ''

  if (!notFound && (path === '/' || path === '')) return
  if (last && last.indexOf('.') === -1) {
    location.replace(base + '#/' + last + location.search)
    return
  }
  if (notFound) location.replace(base + '#/')
})()
