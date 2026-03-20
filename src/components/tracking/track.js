export function track(event, payload = {}) {
  // For now: log to console + dataLayer
  // Later: GTM + backend event endpoint
  // Keep it consistent so buyers + analytics stay clean
  console.log("[track]", event, payload)

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event,
    ...payload,
    ts: new Date().toISOString(),
  })
}
