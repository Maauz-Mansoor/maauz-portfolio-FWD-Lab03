const form = document.getElementById('contactForm')
const nameEl = document.getElementById('name')
const emailEl = document.getElementById('email')
const messageEl = document.getElementById('message')
const nameError = document.getElementById('nameError')
const emailError = document.getElementById('emailError')
const messageError = document.getElementById('messageError')
const statusEl = document.getElementById('formStatus')
const sendBtn = document.getElementById('sendBtn')
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
const TARGET_EMAIL = 'muhammadmaauz2018@gmail.com'
let emailjsEnabled = false
try {
  if (EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
    emailjs.init(EMAILJS_PUBLIC_KEY)
    emailjsEnabled = true
  }
} catch (e) {
  emailjsEnabled = false
}
function validate() {
  let v = true
  nameError.textContent = ''
  emailError.textContent = ''
  messageError.textContent = ''
  if (!nameEl.value.trim()) {
    nameError.textContent = 'Name required'
    v = false
  }
  if (!emailEl.value.trim()) {
    emailError.textContent = 'Email required'
    v = false
  } else if (!/^\S+@\S+\.\S+$/.test(emailEl.value.trim())) {
    emailError.textContent = 'Invalid email'
    v = false
  }
  if (messageEl.value.trim().length < 10) {
    messageError.textContent = 'Message too short'
    v = false
  }
  return v
}
form.addEventListener('submit', (e) => {
  e.preventDefault()
  if (!validate()) {
    statusEl.textContent = 'Fix errors'
    statusEl.className = 'text-danger'
    return
  }
  sendBtn.disabled = true
  sendBtn.textContent = 'Sending...'
  const data = {
    from_name: nameEl.value.trim(),
    from_email: emailEl.value.trim(),
    message: messageEl.value.trim(),
    to_email: TARGET_EMAIL,
    submitted_at: new Date().toLocaleString(),
  }
  if (emailjsEnabled) {
    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, data)
      .then(
        () => {
          statusEl.textContent = 'Sent successfully'
          statusEl.className = 'text-success'
          form.reset()
        },
        () => {
          statusEl.textContent = 'Error — opening mail client'
          statusEl.className = 'text-warning'
          fallback(data)
        }
      )
      .finally(() => {
        sendBtn.disabled = false
        sendBtn.textContent = 'Send'
      })
  } else {
    statusEl.textContent = 'Opening mail client...'
    statusEl.className = 'text-info'
    fallback(data)
    sendBtn.disabled = false
    sendBtn.textContent = 'Send'
    form.reset()
  }
})
function fallback(p) {
  const s = encodeURIComponent('Portfolio Contact — ' + p.from_name)
  const b = encodeURIComponent(
    'Name: ' +
      p.from_name +
      '\nEmail: ' +
      p.from_email +
      '\n\nMessage:\n' +
      p.message +
      '\n\nSent ' +
      p.submitted_at
  )
  window.location.href = `mailto:${TARGET_EMAIL}?subject=${s}&body=${b}`
}
document.getElementById('downloadBtn').addEventListener('click', () => {
  new bootstrap.Modal(document.getElementById('downloadModal')).show()
})
const faders = document.querySelectorAll('.fade-in')
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('show')
      }
    })
  },
  { threshold: 0.2 }
)
faders.forEach((el) => observer.observe(el))
