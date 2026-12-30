import { useState } from 'react'

function DetalhesChamado({ chamado, onVoltar, onAddNota }) {
  const [nota, setNota] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!nota.trim()) return
    onAddNota(chamado.id, nota.trim())
    setNota('')
  }

  return (
    <div className="modal-overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <div className="modal-heading">
          <h2>{chamado.title}</h2>
          <button type="button" onClick={onVoltar}>✕</button>
        </div>

        <p><strong>Solicitante:</strong> {chamado.user}</p>
        <p><strong>Setor:</strong> {chamado.department}</p>
        <p><strong>Prioridade:</strong> {chamado.priority}</p>
        <p><strong>Status:</strong> {chamado.status}</p>

        <h3>Histórico</h3>
        {(chamado.history || []).length === 0 && <p>Nenhuma anotação ainda.</p>}
        {(chamado.history || []).map(item => (
          <p key={item.id}><small>{item.date}</small><br />{item.text}</p>
        ))}

        <label>Nova anotação</label>
        <input
          value={nota}
          onChange={e => setNota(e.target.value)}
          placeholder="Ex: Reiniciei o computador"
        />

        <div className="modal-actions">
          <button type="submit" className="primary-button">Adicionar</button>
        </div>
      </form>
    </div>
  )
}

export default DetalhesChamado