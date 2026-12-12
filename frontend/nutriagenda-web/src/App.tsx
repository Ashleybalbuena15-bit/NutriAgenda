import ProfileModal from './ProfileModal'
import { useEffect, useMemo, useState } from 'react'
import {
  Activity, Apple, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, CircleDollarSign, Clock3, LayoutDashboard, Leaf, Menu, MoreHorizontal,
  Plus, Search, Settings, ShieldCheck, Users, Wallet, X, Salad, ClipboardList,
  Stethoscope, ChartNoAxesCombined, UserRound, RefreshCw
} from 'lucide-react'
import { api } from './api'
import type { Appointment, Dashboard, Patient } from './types'

type Page = 'Dashboard' | 'Pacientes' | 'Citas' | 'Consultas' | 'Planes alimenticios' | 'Seguimiento' | 'Pagos' | 'Reportes' | 'Configuración'
const nav = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Pacientes', icon: Users },
  { label: 'Citas', icon: CalendarDays },
  { label: 'Consultas', icon: ClipboardList },
  { label: 'Planes alimenticios', icon: Salad },
  { label: 'Seguimiento', icon: Activity },
  { label: 'Pagos', icon: Wallet },
  { label: 'Reportes', icon: ChartNoAxesCombined },
]
const emptyDashboard: Dashboard = { totalPacientes: 0, citasHoy: 0, citasPendientes: 0, consultasCompletadas: 0 }

function App() {
  const [page, setPage] = useState<Page>('Dashboard')
  const [dashboard, setDashboard] = useState<Dashboard>(emptyDashboard)
  const [patients, setPatients] = useState<Patient[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [search, setSearch] = useState('')
  const [showPatientModal, setShowPatientModal] = useState(false)
  const [showAppointmentModal, setShowAppointmentModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function loadAll() {
    setLoading(true); setError('')
    try {
      const [d, p, a] = await Promise.all([api.dashboard(), api.patients(), api.appointments()])
      setDashboard(d); setPatients(p); setAppointments(a)
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo conectar con la API.') }
    finally { setLoading(false) }
  }
  useEffect(() => { void loadAll() }, [])

  const filteredPatients = useMemo(() => patients.filter(p =>
    `${p.nombre} ${p.apellido} ${p.correo}`.toLowerCase().includes(search.toLowerCase())), [patients, search])
  const upcoming = appointments.filter(a => a.estado !== 'Cancelada').slice(0, 5)

  async function addPatient(data: { nombre: string; apellido: string; correo: string; telefono: string; observaciones: string }) {
    await api.createPatient(data); setShowPatientModal(false); setNotice('Paciente registrado correctamente.'); await loadAll()
  }
  async function addAppointment(data: { pacienteId: number; nutricionistaId: number; fechaHora: string; duracionMinutos: number; motivo: string }) {
    await api.createAppointment(data); setShowAppointmentModal(false); setNotice('Cita programada correctamente.'); await loadAll()
  }
  async function changeStatus(id: number, status: string) {
    try { await api.updateAppointmentStatus(id, status); setNotice(`Cita actualizada: ${status}.`); await loadAll() }
    catch (e) { setError(e instanceof Error ? e.message : 'No se pudo actualizar la cita.') }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Leaf size={22}/></div><div><strong>nutriagenda</strong><span>GESTIÓN NUTRICIONAL</span></div></div>
      <div className="workspace-label">ESPACIO DE TRABAJO</div>
      <div className="clinic-switch"><div className="clinic-avatar">NC</div><div><b>NutriCare Studio</b><small>Consultorio principal</small></div><ChevronDown size={16}/></div>
      <div className="nav-label">MENÚ PRINCIPAL</div>
      <nav>{nav.map(item => <button key={item.label} className={`nav-item ${page === item.label ? 'active' : ''}`} onClick={() => setPage(item.label as Page)}><item.icon size={18}/><span>{item.label}</span>{item.label === 'Citas' && <i>{appointments.length}</i>}</button>)}</nav>
      <div className="sidebar-bottom">
        <button className={`nav-item ${page === 'Configuración' ? 'active' : ''}`} onClick={() => setPage('Configuración')}><Settings size={18}/>Configuración</button>
        <div className="help-card"><div className="help-icon"><ShieldCheck size={18}/></div><b>Tu consultorio, organizado</b><p>Administra tus pacientes y citas desde un solo lugar.</p><span>NutriAgenda · v1.0</span></div>
        <div className="profile" role="button" tabIndex={0} style={{ cursor: "pointer" }} onClick={() => setShowProfileModal(true)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setShowProfileModal(true) }}><img className="profile-avatar profile-photo" src="/Frontal.jpeg" alt="Ashley Balbuena" style={{ width: 38, height: 38, flexShrink: 0 }} /><div><b>Ashley Balbuena</b><small>Nutricionista</small></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <div className="breadcrumb"><span>NutriAgenda</span><b>/</b><strong>{page}</strong></div>
        <div className="top-actions"><span className="today-label">{new Date().toLocaleDateString('es-DO', { weekday: 'long', day: 'numeric', month: 'long' })}</span><button className="icon-button" aria-label="Notificaciones"><Bell size={18}/><i/></button><img className="top-avatar profile-photo" src="/Perfil.jpeg" alt="Ashley Balbuena" role="button" tabIndex={0} style={{ width: 38, height: 38, flexShrink: 0, cursor: "pointer" }} onClick={() => setShowProfileModal(true)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setShowProfileModal(true) }} /></div>
      </header>
      <div className="content">
        {error && <div className="alert error"><span>{error}</span><button onClick={() => setError('')}><X size={16}/></button></div>}
        {notice && <div className="alert success"><Check size={16}/><span>{notice}</span><button onClick={() => setNotice('')}><X size={16}/></button></div>}
        {loading && <div className="loading-line"><RefreshCw size={15}/> Actualizando información...</div>}

        {page === 'Dashboard' && <DashboardPage dashboard={dashboard} upcoming={upcoming} onNewAppointment={() => setShowAppointmentModal(true)} onNewPatient={() => setShowPatientModal(true)} onViewAppointments={() => setPage('Citas')} />}
        {page === 'Pacientes' && <PatientsPage patients={filteredPatients} search={search} setSearch={setSearch} onAdd={() => setShowPatientModal(true)} />}
        {page === 'Citas' && <AppointmentsPage appointments={appointments} onAdd={() => setShowAppointmentModal(true)} onStatus={changeStatus} />}
        {!['Dashboard', 'Pacientes', 'Citas'].includes(page) && <ComingSoon page={page}/>}
      </div>
    </main>
    {showPatientModal && <PatientModal onClose={() => setShowPatientModal(false)} onSave={addPatient}/>}
    {showAppointmentModal && <AppointmentModal patients={patients} onClose={() => setShowAppointmentModal(false)} onSave={addAppointment}/>}
    {showProfileModal && <ProfileModal onClose={() => setShowProfileModal(false)} />}
  </div>
}

function DashboardPage({ dashboard, upcoming, onNewAppointment, onNewPatient, onViewAppointments }: { dashboard: Dashboard; upcoming: Appointment[]; onNewAppointment: () => void; onNewPatient: () => void; onViewAppointments: () => void }) {
  return <>
    <div className="welcome-row"><div><div className="eyebrow">RESUMEN GENERAL</div><h1>¡Buenos días, Ashley! <span>✦</span></h1><p>Este es el resumen de tu consultorio para hoy.</p></div><button className="primary-button" onClick={onNewAppointment}><Plus size={17}/> Nueva cita</button></div>
    <div className="hero-banner"><div className="hero-copy"><span className="hero-kicker"><Leaf size={14}/> BIENESTAR EN CADA CONSULTA</span><h2>Pequeños hábitos,<br/>grandes cambios.</h2><p>Organiza tu agenda y acompaña cada paso del progreso de tus pacientes.</p><button onClick={onViewAppointments}>Ver agenda <ArrowUpRight size={15}/></button></div><div className="hero-art"><div className="sun-shape"/><div className="leaf-shape leaf-one"/><div className="leaf-shape leaf-two"/><div className="fruit fruit-one">●</div><div className="fruit fruit-two">●</div><div className="hero-plate"><Apple size={72}/></div></div></div>
    <div className="section-heading"><div><h2>Resumen de actividad</h2><p>Indicadores principales de tu consultorio</p></div><span className="period-pill"><CalendarDays size={14}/> Este mes</span></div>
    <div className="stats-grid">
      <StatCard icon={<Users/>} label="Total de pacientes" value={dashboard.totalPacientes.toString()} detail="Pacientes activos" trend="Base registrada" tone="green"/>
      <StatCard icon={<CalendarDays/>} label="Citas para hoy" value={dashboard.citasHoy.toString()} detail="Atenciones programadas" trend="Agenda diaria" tone="blue"/>
      <StatCard icon={<Clock3/>} label="Citas pendientes" value={dashboard.citasPendientes.toString()} detail="Por atender" trend="Seguimiento" tone="orange"/>
      <StatCard icon={<Activity/>} label="Consultas completadas" value={dashboard.consultasCompletadas.toString()} detail="Atenciones realizadas" trend="Histórico" tone="purple"/>
    </div>
    <div className="lower-grid">
      <section className="panel appointments-panel"><div className="panel-heading"><div><h3>Próximas citas</h3><p>Agenda de atención más cercana</p></div><button className="text-button" onClick={onViewAppointments}>Ver todas <ArrowUpRight size={14}/></button></div>
        {upcoming.length ? <div className="appointment-list">{upcoming.map(a => <AppointmentRow key={a.id} appointment={a}/>)}</div> : <EmptyState text="No hay citas registradas todavía."/>}
      </section>
      <section className="panel quick-panel"><div className="panel-heading"><div><h3>Accesos rápidos</h3><p>Acciones frecuentes</p></div></div><button onClick={onNewAppointment}><span className="quick-icon mint"><CalendarDays/></span><span><b>Programar una cita</b><small>Reservar un nuevo horario</small></span><Plus size={17}/></button><button onClick={onNewPatient}><span className="quick-icon peach"><UserRound/></span><span><b>Registrar paciente</b><small>Agregar a tu directorio</small></span><Plus size={17}/></button><div className="tip-box"><span>✦ CONSEJO DEL DÍA</span><p>Un seguimiento constante ayuda a construir hábitos saludables y sostenibles.</p></div></section>
    </div>
  </>
}

function StatCard({ icon, label, value, detail, trend, tone }: { icon: React.ReactNode; label: string; value: string; detail: string; trend: string; tone: string }) {
  return <div className="stat-card"><div className="stat-top"><span className={`stat-icon ${tone}`}>{icon}</span><span className="stat-menu"><MoreHorizontal size={18}/></span></div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><div className="stat-bottom"><span>{detail}</span><small>{trend}</small></div></div>
}

function AppointmentRow({ appointment }: { appointment: Appointment }) {
  const date = new Date(appointment.fechaHora)
  return <div className="appointment-row"><div className="date-tile"><b>{date.toLocaleDateString('es-DO', { day: '2-digit' })}</b><small>{date.toLocaleDateString('es-DO', { month: 'short' }).replace('.', '')}</small></div><div className="appointment-person"><b>{appointment.paciente}</b><small>{appointment.motivo || 'Consulta nutricional'}</small></div><div className="appointment-time"><b>{date.toLocaleTimeString('es-DO', { hour: '2-digit', minute: '2-digit' })}</b><small>{appointment.duracionMinutos} min</small></div><span className={`status ${appointment.estado.toLowerCase()}`}>{appointment.estado}</span></div>
}
function EmptyState({ text }: { text: string }) { return <div className="empty-state"><CalendarDays size={24}/><p>{text}</p></div> }

function PatientsPage({ patients, search, setSearch, onAdd }: { patients: Patient[]; search: string; setSearch: (v: string) => void; onAdd: () => void }) {
  return <><div className="welcome-row"><div><div className="eyebrow">DIRECTORIO</div><h1>Pacientes</h1><p>Administra la información de las personas que acompañas.</p></div><button className="primary-button" onClick={onAdd}><Plus size={17}/> Nuevo paciente</button></div>
    <section className="panel table-panel"><div className="table-toolbar"><div><h3>Directorio de pacientes</h3><p>{patients.length} registros encontrados</p></div><div className="search-box"><Search size={17}/><input placeholder="Buscar paciente..." value={search} onChange={e => setSearch(e.target.value)}/></div></div>
      <div className="table-wrap"><table><thead><tr><th>PACIENTE</th><th>CORREO</th><th>TELÉFONO</th><th>FECHA DE REGISTRO</th><th>ESTADO</th></tr></thead><tbody>{patients.map(p => <tr key={p.id}><td><div className="table-person"><span>{(p.nombre[0] || '') + (p.apellido[0] || '')}</span><b>{p.nombre} {p.apellido}</b></div></td><td>{p.correo}</td><td>{p.telefono}</td><td>{new Date(p.fechaRegistro).toLocaleDateString('es-DO')}</td><td><span className="status confirmada">Activo</span></td></tr>)}</tbody></table>{patients.length === 0 && <EmptyState text="No se encontraron pacientes."/ >}</div>
    </section></>
}

function AppointmentsPage({ appointments, onAdd, onStatus }: { appointments: Appointment[]; onAdd: () => void; onStatus: (id: number, status: string) => void }) {
  return <><div className="welcome-row"><div><div className="eyebrow">PLANIFICACIÓN</div><h1>Agenda de citas</h1><p>Organiza los horarios y las atenciones de tu consultorio.</p></div><button className="primary-button" onClick={onAdd}><Plus size={17}/> Nueva cita</button></div>
    <section className="panel table-panel"><div className="table-toolbar"><div><h3>Todas las citas</h3><p>{appointments.length} citas registradas</p></div></div><div className="table-wrap"><table><thead><tr><th>PACIENTE</th><th>FECHA Y HORA</th><th>NUTRICIONISTA</th><th>DURACIÓN</th><th>ESTADO</th><th>ACCIÓN</th></tr></thead><tbody>{appointments.map(a => <tr key={a.id}><td><b>{a.paciente}</b></td><td>{new Date(a.fechaHora).toLocaleString('es-DO')}</td><td>{a.nutricionista}</td><td>{a.duracionMinutos} min</td><td><span className={`status ${a.estado.toLowerCase()}`}>{a.estado}</span></td><td><select className="status-select" value={a.estado} onChange={e => onStatus(a.id, e.target.value)}><option>Programada</option><option>Confirmada</option><option>Completada</option><option>Cancelada</option></select></td></tr>)}</tbody></table>{appointments.length === 0 && <EmptyState text="Todavía no hay citas."/ >}</div></section>
  </>
}

function ComingSoon({ page }: { page: string }) {
  const descriptions: Record<string, string> = {
    Consultas: 'Documenta las atenciones, observaciones y recomendaciones profesionales.',
    'Planes alimenticios': 'Diseña planes y organiza alimentos, porciones y horarios.',
    Seguimiento: 'Registra medidas y consulta la evolución de cada paciente.',
    Pagos: 'Controla los cobros y el estado de los pagos.',
    Reportes: 'Consulta indicadores y genera reportes de gestión.',
    'Configuración': 'Administra las preferencias y los datos del consultorio.',
  }
  return <div className="coming-wrap"><div className="coming-icon"><Stethoscope size={30}/></div><div className="eyebrow">MÓDULO DEL SISTEMA</div><h1>{page}</h1><p>{descriptions[page] || 'Módulo en preparación.'}</p><span className="coming-badge">Próxima fase de desarrollo</span></div>
}

function PatientModal({ onClose, onSave }: { onClose: () => void; onSave: (data: { nombre: string; apellido: string; correo: string; telefono: string; observaciones: string }) => Promise<void> }) {
  const [form, setForm] = useState({ nombre: '', apellido: '', correo: '', telefono: '', observaciones: '' })
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  async function submit(e: React.FormEvent) { e.preventDefault(); setBusy(true); setError(''); try { await onSave(form) } catch (e) { setError(e instanceof Error ? e.message : 'Error al guardar') } finally { setBusy(false) } }
  return <Modal title="Registrar paciente" subtitle="Completa los datos básicos para crear el expediente." onClose={onClose}><form onSubmit={submit} className="form-grid"><label>Nombre<input required maxLength={100} value={form.nombre} onChange={e => setForm({...form, nombre:e.target.value})}/></label><label>Apellido<input required maxLength={100} value={form.apellido} onChange={e => setForm({...form, apellido:e.target.value})}/></label><label className="full">Correo electrónico<input type="email" required value={form.correo} onChange={e => setForm({...form, correo:e.target.value})}/></label><label className="full">Teléfono<input required value={form.telefono} onChange={e => setForm({...form, telefono:e.target.value})}/></label><label className="full">Observaciones (opcional)<textarea rows={3} value={form.observaciones} onChange={e => setForm({...form, observaciones:e.target.value})}/></label>{error && <p className="form-error full">{error}</p>}<div className="modal-actions full"><button type="button" className="secondary-button" onClick={onClose}>Cancelar</button><button disabled={busy} className="primary-button">{busy ? 'Guardando...' : 'Guardar paciente'}</button></div></form></Modal>
}

function AppointmentModal({ patients, onClose, onSave }: { patients: Patient[]; onClose: () => void; onSave: (data: { pacienteId: number; nutricionistaId: number; fechaHora: string; duracionMinutos: number; motivo: string }) => Promise<void> }) {
  const [form, setForm] = useState({ pacienteId: '', fecha: '', hora: '09:00', duracionMinutos: 45, motivo: '' })
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  async function submit(e: React.FormEvent) { e.preventDefault(); setBusy(true); setError(''); try { await onSave({ pacienteId:Number(form.pacienteId), nutricionistaId:1, fechaHora:new Date(`${form.fecha}T${form.hora}:00`).toISOString(), duracionMinutos:Number(form.duracionMinutos), motivo:form.motivo }) } catch (e) { setError(e instanceof Error ? e.message : 'Error al programar') } finally { setBusy(false) } }
  return <Modal title="Programar una cita" subtitle="Selecciona el paciente y define el horario de atención." onClose={onClose}><form onSubmit={submit} className="form-grid"><label className="full">Paciente<select required value={form.pacienteId} onChange={e => setForm({...form, pacienteId:e.target.value})}><option value="">Seleccionar paciente</option>{patients.map(p => <option key={p.id} value={p.id}>{p.nombre} {p.apellido}</option>)}</select></label><label>Fecha<input type="date" required min={new Date().toISOString().slice(0,10)} value={form.fecha} onChange={e => setForm({...form, fecha:e.target.value})}/></label><label>Hora<input type="time" required value={form.hora} onChange={e => setForm({...form, hora:e.target.value})}/></label><label>Duración<select value={form.duracionMinutos} onChange={e => setForm({...form, duracionMinutos:Number(e.target.value)})}><option value={30}>30 minutos</option><option value={45}>45 minutos</option><option value={60}>60 minutos</option><option value={90}>90 minutos</option></select></label><label className="full">Motivo<input value={form.motivo} onChange={e => setForm({...form, motivo:e.target.value})} placeholder="Ej. Consulta inicial"/></label>{error && <p className="form-error full">{error}</p>}<div className="modal-actions full"><button type="button" className="secondary-button" onClick={onClose}>Cancelar</button><button disabled={busy || patients.length===0} className="primary-button">{busy ? 'Programando...' : 'Confirmar cita'}</button></div></form></Modal>
}

function Modal({ title, subtitle, onClose, children }: { title: string; subtitle: string; onClose: () => void; children: React.ReactNode }) {
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}><div className="modal"><div className="modal-head"><div><h2>{title}</h2><p>{subtitle}</p></div><button className="icon-button" onClick={onClose}><X size={18}/></button></div>{children}</div></div>
}

export default App



