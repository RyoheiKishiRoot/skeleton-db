import { useState, useEffect, useCallback } from 'react'
import { supabase } from './lib/supabase'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ title: '', content: '' })

  const fetchNotes = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) console.error('Fetch error:', error)
    else setNotes(data || [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchNotes() }, [fetchNotes])

  const resetForm = () => {
    setForm({ title: '', content: '' })
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) return

    if (editingId) {
      const { error } = await supabase
        .from('notes')
        .update({ title: form.title, content: form.content, updated_at: new Date().toISOString() })
        .eq('id', editingId)
      if (error) console.error('Update error:', error)
    } else {
      const { error } = await supabase
        .from('notes')
        .insert({ title: form.title, content: form.content })
      if (error) console.error('Insert error:', error)
    }
    resetForm()
    fetchNotes()
  }

  const handleEdit = (note) => {
    setEditingId(note.id)
    setForm({ title: note.title, content: note.content || '' })
  }

  const handleDelete = async (id) => {
    const { error } = await supabase.from('notes').delete().eq('id', id)
    if (error) console.error('Delete error:', error)
    fetchNotes()
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('ja-JP', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  }

  return (
    <div className="container">
      <header>
        <h1>Skeleton</h1>
        <p className="subtitle">CRUD scaffold — replace with anything</p>
      </header>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Content (optional)"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          rows={3}
        />
        <div className="form-actions">
          <button type="submit">
            {editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="btn-cancel">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="list">
        {loading ? (
          <p className="empty">Loading…</p>
        ) : notes.length === 0 ? (
          <p className="empty">No notes yet.</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="card">
              <div className="card-body">
                <h3>{note.title}</h3>
                {note.content && <p>{note.content}</p>}
                <time>{formatDate(note.created_at)}</time>
              </div>
              <div className="card-actions">
                <button onClick={() => handleEdit(note)} className="btn-sm">Edit</button>
                <button onClick={() => handleDelete(note.id)} className="btn-sm btn-danger">Del</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App
