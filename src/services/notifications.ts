const SERVICE_WORKER_PATH = '/service-worker.js'

export const registerServiceWorker = async () => {
  if (!('serviceWorker' in navigator)) {
    return
  }

  try {
    await navigator.serviceWorker.register(SERVICE_WORKER_PATH)
  } catch {
    // Silent fail keeps login and routes unaffected.
  }
}

export const triggerCareNotification = async () => {
  if (!('Notification' in window)) {
    alert('Notifications are not supported in this browser.')
    return
  }

  const permission = await Notification.requestPermission()

  if (permission !== 'granted') {
    alert('Notification permission denied. Please allow notifications.')
    return
  }

  const registration = await navigator.serviceWorker.ready
  registration.showNotification('CareOps Alert', {
    body: 'High-risk patient follow-up is due in the next 30 minutes.',
    icon: '/vite.svg',
    tag: 'careops-reminder',
  })
}
