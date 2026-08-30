"use client"
import { useState } from 'react'

type FormState = {
  name: string
  email: string
  date: string
  time: string
  people: number
  message: string
}

export default function ReservationForm(){
  const [form, setForm] = useState<FormState>({ name: '', email: '', date: '', time: '', people: 2, message: '' })
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')

  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || ''

  async function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    setStatus('sending')

    const payload = new FormData()
    payload.append('name', form.name)
    payload.append('email', form.email)
    payload.append('date', form.date)
    payload.append('time', form.time)
    payload.append('people', String(form.people))
    payload.append('message', form.message)

    try{
      if(endpoint){
        const res = await fetch(endpoint, { method: 'POST', body: payload })
        if(res.ok) setStatus('success')
        else setStatus('error')
      } else {
        // Placeholder local confirmation
        await new Promise(r=>setTimeout(r,500))
        setStatus('success')
      }
    }catch(err){
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 border rounded">
      {status === 'success' ? (
        <div className="p-3 bg-green-50 text-green-800 rounded">Thanks! Your reservation request has been sent. We'll follow up soon.</div>
      ) : (
        <>
          <div>
            <label className="block text-sm">Name</label>
            <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="mt-1 w-full border rounded px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm">Email</label>
            <input type="email" required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="mt-1 w-full border rounded px-3 py-2" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-sm">Date</label>
              <input type="date" required value={form.date} onChange={e=>setForm({...form, date:e.target.value})} className="mt-1 w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm">Time</label>
              <input type="time" required value={form.time} onChange={e=>setForm({...form, time:e.target.value})} className="mt-1 w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm">People</label>
              <input type="number" min={1} value={form.people} onChange={e=>setForm({...form, people: Number(e.target.value)})} className="mt-1 w-full border rounded px-3 py-2" />
            </div>
          </div>

          <div>
            <label className="block text-sm">Message (optional)</label>
            <textarea value={form.message} onChange={e=>setForm({...form, message:e.target.value})} className="mt-1 w-full border rounded px-3 py-2" rows={3} />
          </div>

          <div>
            <button disabled={status === 'sending'} className="bg-amber-500 text-white px-4 py-2 rounded">{status === 'sending' ? 'Sending...' : 'Request Reservation'}</button>
          </div>
        </>
      )}

      {status === 'error' && <div className="text-red-600">There was an error submitting the form. Please try again later.</div>}
    </form>
  )
}
