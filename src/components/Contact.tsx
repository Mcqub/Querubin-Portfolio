import { useState, type FormEvent } from 'react'
import { contact } from '../data'
import Section from './Section'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for pages where the Clipboard API is blocked, such as plain HTTP
    const area = document.createElement('textarea')
    area.value = text
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

function ContactLink({ label, text, url, value }: { label: string; text: string; url: string; value: string }) {
  const [button, setButton] = useState('Copy')

  async function copy() {
    setButton((await copyText(value)) ? 'Copied!' : 'Copy failed')
    setTimeout(() => setButton('Copy'), 1600)
  }

  return (
    <li className="card flex items-center justify-between gap-3.5 px-5 py-[18px]">
      <div className="min-w-0">
        <span className="tag block">{label}</span>
        <a
          href={url}
          className="font-semibold wrap-anywhere hover:underline"
          {...(url.startsWith('http') && { target: '_blank', rel: 'noopener' })}
        >
          {text}
        </a>
      </div>
      <button type="button" className="btn" onClick={copy}>{button}</button>
    </li>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (!contact.endpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
      location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setStatus('Opening your email app. Press send there to deliver it.')
      return
    }

    setStatus('Sending...')
    try {
      const response = await fetch(contact.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error(String(response.status))
      form.reset()
      setStatus('Message sent. Thank you!')
    } catch {
      setStatus(`Could not send. Please email ${contact.email} instead.`)
    }
  }

  return (
    <form className="card grid gap-4" onSubmit={submit}>
      <label className="field">Name<input name="name" autoComplete="name" required /></label>
      <label className="field">Email<input type="email" name="email" autoComplete="email" required /></label>
      <label className="field">Message<textarea name="message" rows={5} required /></label>
      <button type="submit" className="btn btn-primary">Send message</button>
      <p role="status" className="min-h-[1.4em] text-sm text-accent-2">{status}</p>
    </form>
  )
}

export default function Contact() {
  return (
    <Section id="contact" level="LV. 04 · SEND A MESSAGE" title="Contacts">
      <div className="split">
        <ContactForm />
        <ul className="grid gap-3.5">
          <ContactLink label="EMAIL" text={contact.email} url={`mailto:${contact.email}`} value={contact.email} />
          {contact.links.map((link) => (
            <ContactLink key={link.label} {...link} value={link.url} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
