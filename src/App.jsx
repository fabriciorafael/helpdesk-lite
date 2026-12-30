import { useState, useEffect } from 'react'
import './App.css'
import DetalhesChamado from './DetalhesChamado'

const initialTickets = [
  {
    id: 1001,
    title: 'Computador não liga',
    user: 'Carlos Silva',
    department: 'Financeiro',
    priority: 'Alta',
    status: 'Aberto',
  },
  {
    id: 1002,
    title: 'Problema com impressora',
    user: 'Mariana Costa',
    department: 'RH',
    priority: 'Média',
    status: 'Em andamento',
  },
  {
    id: 1003,
    title: 'Acesso ao sistema',
    user: 'João Pedro',
    department: 'Vendas',
    priority: 'Baixa',
    status: 'Concluído',
  },
]

const emptyForm = {
  title: '',
  user: '',
  department: '',
  priority: 'Média',
}

function App() {
  const [tickets, setTickets] = useState(() => {
    const savedTickets = localStorage.getItem('helpdesk-tickets')

    return savedTickets ? JSON.parse(savedTickets) : initialTickets
  })

  useEffect(() => {
    localStorage.setItem('helpdesk-tickets', JSON.stringify(tickets))
  }, [tickets])

  const [filter, setFilter] = useState('Todos')
  const [showForm, setShowForm] = useState(false)
  const [menu, setMenu] = useState('dashboard')
  const [selectedId, setSelectedId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const selectedTicket = tickets.find(ticket => ticket.id === selectedId)

  const filteredTickets =
    filter === 'Todos'
      ? tickets
      : tickets.filter(ticket => ticket.status === filter)

  function handleSubmit(e) {
    e.preventDefault()

    const newTicket = {
      id: Date.now(),
      ...form,
      status: 'Aberto',
    }

    setTickets([newTicket, ...tickets])
    setForm(emptyForm)
    setShowForm(false)
  }

  function addNote(id, text) {
    const note = { id: Date.now(), text, date: new Date().toLocaleString('pt-BR') }

    setTickets(tickets.map(ticket =>
      ticket.id === id
        ? { ...ticket, history: [...(ticket.history || []), note] }
        : ticket
    ))
  }

  function updateStatus(id, status) {
    setTickets(tickets.map(ticket =>
      ticket.id === id ? { ...ticket, status } : ticket
    ))
  }

  const total = tickets.length
  const open = tickets.filter(t => t.status === 'Aberto').length
  const progress = tickets.filter(t => t.status === 'Em andamento').length
  const completed = tickets.filter(t => t.status === 'Concluído').length

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">H</div>
          <span>HelpDesk<span className="brand-light">Lite</span></span>
        </div>

        <p className="menu-label">MENU PRINCIPAL</p>

        <nav>
          <a
            href="#dashboard"
            className={`nav-link ${menu === 'dashboard' ? 'active' : ''}`}
            onClick={() => setMenu('dashboard')}
          >
            <span>▦</span> Dashboard
          </a>
          <a
            href="#tickets"
            className={`nav-link ${menu === 'tickets' ? 'active' : ''}`}
            onClick={() => setMenu('tickets')}
          >
            <span>▤</span> Chamados
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Administrador</strong>
              <small>Suporte técnico</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">
              Workspace / {menu === 'dashboard' ? 'Dashboard' : 'Chamados'}
            </span>
            <h1>{menu === 'dashboard' ? 'Dashboard' : 'Chamados'}</h1>
          </div>

          <button className="primary-button" onClick={() => setShowForm(true)}>
            + Novo chamado
          </button>
        </header>

        <section id="dashboard" style={{ display: menu === 'dashboard' ? 'block' : 'none' }}>
          <div className="welcome">
            <div>
              <h2>Olá, Administrador! 👋</h2>
              <p>Acompanhe os chamados e atividades do suporte técnico.</p>
            </div>
            <span className="welcome-icon">💻</span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">▤</div>
              <p>Total de chamados</p>
              <h2>{total}</h2>
              <small>Chamados registrados</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">◷</div>
              <p>Abertos</p>
              <h2>{open}</h2>
              <small>Aguardando atendimento</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">⚙</div>
              <p>Em andamento</p>
              <h2>{progress}</h2>
              <small>Em atendimento</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">✓</div>
              <p>Concluídos</p>
              <h2>{completed}</h2>
              <small>Atendimentos finalizados</small>
            </div>
          </div>
        </section>

        <section id="tickets" className="tickets-section">
          <div className="section-heading">
            <div>
              <h2>Chamados recentes</h2>
              <p>Gerencie e acompanhe as solicitações.</p>
            </div>

            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option>Todos</option>
              <option>Aberto</option>
              <option>Em andamento</option>
              <option>Concluído</option>
            </select>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Solicitação</th>
                  <th>Solicitante</th>
                  <th>Setor</th>
                  <th>Prioridade</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTickets.map(ticket => (
                  <tr key={ticket.id}>
                    <td>#{String(ticket.id).slice(-4)}</td>
                    <td className="ticket-title">
                      <button type="button" onClick={() => setSelectedId(ticket.id)}>
                        {ticket.title}
                      </button>
                    </td>
                    <td>{ticket.user}</td>
                    <td>{ticket.department}</td>
                    <td>
                      <span className={`priority ${ticket.priority.toLowerCase()}`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td>
                      <select
                        className={`status-select ${ticket.status === 'Aberto' ? 'status-open' : ticket.status === 'Concluído' ? 'status-done' : 'status-progress'}`}
                        value={ticket.status}
                        onChange={e => updateStatus(ticket.id, e.target.value)}
                      >
                        <option>Aberto</option>
                        <option>Em andamento</option>
                        <option>Concluído</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {filteredTickets.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty">
                      Nenhum chamado encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {selectedTicket && (
          <DetalhesChamado
            chamado={selectedTicket}
            onVoltar={() => setSelectedId(null)}
            onAddNota={addNote}
          />
        )}

        {showForm && (
          <div className="modal-overlay">
            <form className="modal" onSubmit={handleSubmit}>
              <div className="modal-heading">
                <h2>Novo chamado</h2>
                <button type="button" onClick={() => setShowForm(false)}>✕</button>
              </div>

              <label>Descrição do problema</label>
              <input
                required
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="Ex: Computador com problema"
              />

              <label>Nome do solicitante</label>
              <input
                required
                value={form.user}
                onChange={e => setForm({ ...form, user: e.target.value })}
                placeholder="Nome completo"
              />

              <label>Setor</label>
              <input
                required
                value={form.department}
                onChange={e => setForm({ ...form, department: e.target.value })}
                placeholder="Ex: Financeiro"
              />

              <label>Prioridade</label>
              <select
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value })}
              >
                <option>Baixa</option>
                <option>Média</option>
                <option>Alta</option>
              </select>

              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="primary-button">
                  Criar chamado
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  )
}

export default App