import { useEffect, useState } from 'react'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const KEY = 'calendar-2027-notes'

const dateKey = (month, day) =>
  `2027-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export default function App() {
  const today = new Date()
  const [month, setMonth] = useState(today.getFullYear() === 2027 ? today.getMonth() : 0)
  const [selected, setSelected] = useState(null)
  const [notes, setNotes] = useState(loadNotes)
  const [done, setDone] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('calendar-2027-habit')) || {}
  } catch {
    return {}
  }
})

useEffect(() => {
  localStorage.setItem('calendar-2027-habit', JSON.stringify(done))
}, [done])
  const toggle = (key) => setDone({ ...done, [key]: !done[key] })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(notes))
  }, [notes])

  const blanks = (new Date(2027, month, 1).getDay() + 6) % 7 // week starts Monday
  const days = new Date(2027, month + 1, 0).getDate()

  const changeMonth = (step) => {
    setMonth(month + step)
    setSelected(null)
  }

  const button = 'rounded-full bg-[#1d2150] px-4 py-2 text-white disabled:opacity-30'

  return (
    
    <main className="mx-auto max-w-2xl p-4">
      <header className="mb-4 flex items-center justify-between">
        <button className={button} onClick={() => changeMonth(-1)} disabled={month === 0}>Previous</button>
        <h1 className="text-2xl font-bold">{MONTHS[month]} 2027</h1>
        <button className={button} onClick={() => changeMonth(1)} disabled={month === 11}>Next</button>
      </header>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d) => <div key={d} className="py-1 text-sm font-bold">{d}</div>)}
        {Array.from({ length: blanks }, (_, i) => <div key={`blank-${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const key = dateKey(month, i + 1)
          const isToday = today.toDateString() === new Date(2027, month, i + 1).toDateString()
          return (
            <button
              key={key}
              onClick={() => setSelected(key)}
              aria-pressed={selected === key}
              className={`aspect-square rounded-lg ${selected === key ? 'bg-[#ff6f91] text-white' : 'bg-white hover:bg-[#d9defa]'} ${isToday ? 'ring-2 ring-[#1d2150]' : ''}`}
            >
              {i + 1}
              <span className="block h-2 text-xs leading-none">{notes[key] ? '●' : ''}{done[key] ? '✓' : ''}</span>
            </button>
          )
        })}
      </div>

      {selected ? (
        <label className="mt-4 block">
          Note for {selected}
          <textarea
            className="mt-1 w-full rounded-lg bg-white p-3"
            rows="4"
            value={notes[selected] || ''}
            onChange={(e) => setNotes({ ...notes, [selected]: e.target.value })}
          />
        </label>
      ) : (
        <p className="mt-4">Pick a day to add a note.</p>
      )}
      {selected && (
  <label className="mt-3 flex items-center gap-2">
    <input
      type="checkbox"
      checked={!!done[selected]}
      onChange={() => toggle(selected)}
    />
    Read today
  </label>
)}
    </main>
  )
}
