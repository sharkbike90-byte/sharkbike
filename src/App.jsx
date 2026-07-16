import React, { useState } from 'react';

const colores = {
  'En proceso': { bg: '#FF6B0022', color: '#FF6B00', border: '#FF6B00' },
  'Listo': { bg: '#25D36622', color: '#25D366', border: '#25D366' },
  'En espera': { bg: '#99999922', color: '#999', border: '#666' },
};

const checkItems = [
  'Leva freno', 'Leva clutch', 'Palanca cambio', 'Palanca freno',
  'Llanta delantera', 'Llanta trasera', 'Disco delantero', 'Disco trasero',
  'Liquidos frenos', 'Radiador', 'Farola', 'Stop',
  'Exosto', 'Pata apoyo', 'Kit de arrastre'
];

const marcas = ['Honda', 'Yamaha', 'KTM', 'Husqvarna', 'Beta', 'Kawasaki', 'Suzuki', 'Otra'];

const datosClientes = {
  '3114567890': {
    nombre: 'Carlos Rios', moto: 'Honda CRF 250 R', placa: 'MTO-492',
    estado: 'En proceso', km: '3.840', tecnico: 'Juan M.', hora: '9:15 am',
    historial: [
      { fecha: '23 Jun 2026', servicio: 'Diagnostico + cadena', km: '3.840' },
      { fecha: '12 Mar 2026', servicio: 'Cambio aceite + filtro', km: '2.840' },
      { fecha: '5 Nov 2025', servicio: 'Kit suspension delantera', km: '1.620' }
    ]
  },
  '3152345678': {
    nombre: 'Andres Lopez', moto: 'KTM EXC 300', placa: 'ABC-123',
    estado: 'Listo', km: '5.200', tecnico: 'Pedro G.', hora: '8:00 am',
    historial: [{ fecha: '23 Jun 2026', servicio: 'Revision general', km: '5.200' }]
  },
  '3189876543': {
    nombre: 'Maria Gomez', moto: 'Yamaha WR 450F', placa: 'XYZ-789',
    estado: 'En espera', km: '1.100', tecnico: 'Sin asignar', hora: '10:45 am',
    historial: []
  },
};

function Login({ onLogin }) {
  const [tipo, setTipo] = useState('tecnico');
  const [cedula, setCedula] = useState('');
  const [clave, setClave] = useState('');

  const s = {
    page: { backgroundColor: '#0D0D0D', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial,sans-serif' },
    card: { backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '16px', padding: '40px 32px', width: '100%', maxWidth: '360px', textAlign: 'center' },
    logo: { fontSize: '40px', fontWeight: '900', color: '#F5F5F5', letterSpacing: '-2px', marginBottom: '4px' },
    orange: { color: '#FF6B00' },
    sub: { fontSize: '11px', color: '#999', letterSpacing: '0.1em', marginBottom: '28px' },
    input: { width: '100%', padding: '12px 14px', backgroundColor: '#222', border: '1px solid #444', borderRadius: '10px', fontSize: '14px', color: '#F5F5F5', marginBottom: '14px', boxSizing: 'border-box' },
    btn: { width: '100%', padding: '13px', backgroundColor: '#FF6B00', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', marginBottom: '10px' },
    tab: (a) => ({ flex: 1, padding: '8px', borderRadius: '8px', border: a ? '1px solid #FF6B00' : '1px solid #444', backgroundColor: a ? '#FF6B0022' : '#222', color: a ? '#FF6B00' : '#999', cursor: 'pointer', fontSize: '12px' }),
  };

  const handleLogin = () => {
    if (tipo === 'cliente') {
      const cel = cedula.replace(/\s/g, '');
      if (datosClientes[cel]) { onLogin({ rol: 'cliente', celular: cel }); }
      else { alert('Numero no registrado. Prueba: 311 456 7890'); }
    } else { onLogin({ rol: tipo }); }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>SHARK<span style={s.orange}>BIKE</span></div>
        <div style={s.sub}>IBAGUE - TALLER Y TIENDA</div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {['tecnico', 'admin', 'cliente'].map(t => (
            <button key={t} style={s.tab(tipo === t)} onClick={() => setTipo(t)}>
              {t === 'tecnico' ? 'Tecnico' : t === 'admin' ? 'Admin' : 'Cliente'}
            </button>
          ))}
        </div>
        <input style={s.input} type="text" placeholder={tipo === 'cliente' ? 'Ej: 311 456 7890' : 'Cedula'} value={cedula} onChange={e => setCedula(e.target.value)} />
        {tipo !== 'cliente' && <input style={s.input} type="password" placeholder="Contrasena" value={clave} onChange={e => setClave(e.target.value)} />}
        <button style={s.btn} onClick={handleLogin}>{tipo === 'cliente' ? 'Ver mi moto' : 'Ingresar'}</button>
        <div style={{ fontSize: '11px', color: '#666' }}>{tipo === 'cliente' ? 'Ingresa tu numero de celular registrado' : ''}</div>
      </div>
    </div>
  );
}

function PortalCliente({ celular, onLogout }) {
  const [tab, setTab] = useState('estado');
  const datos = datosClientes[celular];

  const s = {
    page: { backgroundColor: '#0D0D0D', minHeight: '100vh', fontFamily: 'Arial,sans-serif' },
    topbar: { backgroundColor: '#1A1A1A', borderBottom: '1px solid #333', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    logo: { fontSize: '18px', fontWeight: '900', color: '#F5F5F5' },
    orange: { color: '#FF6B00' },
    body: { padding: '16px', maxWidth: '500px', margin: '0 auto' },
    motoCard: { backgroundColor: '#1A1A1A', border: '1px solid #FF6B00', borderRadius: '12px', padding: '16px', marginBottom: '16px' },
    badge: (est) => ({ display: 'inline-block', fontSize: '12px', padding: '4px 12px', borderRadius: '20px', fontWeight: '500', backgroundColor: colores[est]?.bg || '#222', color: colores[est]?.color || '#999', border: `1px solid ${colores[est]?.border || '#444'}`, marginTop: '8px' }),
    tabRow: { display: 'flex', gap: '0', marginBottom: '20px', border: '1px solid #333', borderRadius: '10px', overflow: 'hidden' },
    tabBtn: (a) => ({ flex: 1, padding: '10px', border: 'none', backgroundColor: a ? '#FF6B00' : '#1A1A1A', color: a ? '#fff' : '#999', cursor: 'pointer', fontSize: '12px', fontWeight: a ? '500' : '400' }),
    secTitle: { fontSize: '13px', color: '#999', fontWeight: '500', marginBottom: '12px' },
    dot: (done) => ({ width: '10px', height: '10px', borderRadius: '50%', marginTop: '4px', flexShrink: 0, backgroundColor: done ? '#FF6B00' : '#333', boxShadow: done ? '0 0 0 3px #FF6B0033' : 'none' }),
    histItem: { backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '10px', padding: '12px', marginBottom: '8px' },
    btnLogout: { padding: '8px 14px', backgroundColor: 'transparent', border: '1px solid #444', borderRadius: '8px', color: '#999', cursor: 'pointer', fontSize: '12px' },
    btnWsp: { width: '100%', padding: '13px', backgroundColor: '#25D366', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', marginTop: '8px' },
  };

  const pasos = [
    { label: 'Ingreso y checklist', hecho: true, sub: 'Moto recibida y documentada' },
    { label: 'Diagnostico', hecho: datos.estado !== 'En espera', sub: 'Revision tecnica completada' },
    { label: 'En reparacion', hecho: datos.estado === 'Listo', sub: 'Trabajos en curso' },
    { label: 'Lista para entrega', hecho: datos.estado === 'Listo', sub: 'Notificacion por WhatsApp' },
  ];

  return (
    <div style={s.page}>
      <div style={s.topbar}>
        <div style={s.logo}>SHARK<span style={s.orange}>BIKE</span></div>
        <button style={s.btnLogout} onClick={onLogout}>Salir</button>
      </div>
      <div style={s.body}>
        <div style={{ fontSize: '16px', fontWeight: '500', color: '#F5F5F5', marginBottom: '4px' }}>Hola, {datos.nombre}</div>
        <div style={{ fontSize: '12px', color: '#999', marginBottom: '16px' }}>Cll 59 4A-37 Floresta - 317 637 3610</div>
        <div style={s.motoCard}>
          <div style={{ fontSize: '16px', fontWeight: '500', color: '#F5F5F5', marginBottom: '4px' }}>{datos.moto}</div>
          <div style={{ fontSize: '13px', color: '#999' }}>Placa: {datos.placa} - Km: {datos.km}</div>
          <div style={{ fontSize: '13px', color: '#999' }}>Tecnico: {datos.tecnico} - Ingreso: {datos.hora}</div>
          <div><span style={s.badge(datos.estado)}>{datos.estado}</span></div>
        </div>
        <div style={s.tabRow}>
          {['estado', 'historial', 'mantenimiento'].map(t => (
            <button key={t} style={s.tabBtn(tab === t)} onClick={() => setTab(t)}>
              {t === 'estado' ? 'Estado' : t === 'historial' ? 'Historial' : 'Proximos'}
            </button>
          ))}
        </div>
        {tab === 'estado' && (
          <div>
            <div style={s.secTitle}>Progreso de la orden</div>
            {pasos.map((p, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', paddingBottom: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={s.dot(p.hecho)}></div>
                  {i < pasos.length - 1 && <div style={{ width: '1px', height: '32px', backgroundColor: p.hecho ? '#FF6B00' : '#333', marginTop: '4px' }}></div>}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '500', color: p.hecho ? '#F5F5F5' : '#666' }}>{p.label}</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>{p.sub}</div>
                </div>
              </div>
            ))}
            <button style={s.btnWsp} onClick={() => alert('Abriendo WhatsApp...')}>Contactar al taller por WhatsApp</button>
          </div>
        )}
        {tab === 'historial' && (
          <div>
            <div style={s.secTitle}>Servicios realizados</div>
            {datos.historial.length === 0 && <div style={{ color: '#666', fontSize: '13px' }}>Sin servicios previos.</div>}
            {datos.historial.map((h, i) => (
              <div key={i} style={s.histItem}>
                <div style={{ fontSize: '13px', fontWeight: '500', color: '#F5F5F5' }}>{h.servicio}</div>
                <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>{h.fecha} - {h.km} km</div>
              </div>
            ))}
          </div>
        )}
        {tab === 'mantenimiento' && (
          <div>
            <div style={s.secTitle}>Proximos mantenimientos</div>
            {[
              { nombre: 'Cambio de aceite', cuando: 'A los 4.840 km', urgencia: 'pronto' },
              { nombre: 'Filtro de aire + bujia', cuando: '160 horas o dic 2026', urgencia: 'ok' },
              { nombre: 'Kit cadena y pinones', cuando: 'A los 6.000 km', urgencia: 'ok' },
            ].map((m, i) => (
              <div key={i} style={{ backgroundColor: '#1A1A1A', border: `1px solid ${m.urgencia === 'pronto' ? '#FF6B00' : '#333'}`, borderRadius: '10px', padding: '12px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '500', color: '#F5F5F5' }}>{m.nombre}</div>
                  <div style={{ fontSize: '12px', color: '#999' }}>{m.cuando}</div>
                </div>
                <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '20px', backgroundColor: m.urgencia === 'pronto' ? '#FF6B0022' : '#25D36622', color: m.urgencia === 'pronto' ? '#FF6B00' : '#25D366', border: `1px solid ${m.urgencia === 'pronto' ? '#FF6B00' : '#25D366'}` }}>
                  {m.urgencia === 'pronto' ? 'Pronto' : 'En tiempo'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function NuevaMoto({ onVolver, onGuardar }) {
  const [paso, setPaso] = useState(1);
  const [form, setForm] = useState({ cliente: '', celular: '', marca: 'Honda', modelo: '', ano: '', placa: '', km: '', horas: '', gasolina: 50, observaciones: '' });
  const [check, setCheck] = useState({});
  const [fotos, setFotos] = useState({});

  const s = {
    page: { backgroundColor: '#0D0D0D', minHeight: '100vh', fontFamily: 'Arial,sans-serif' },
    topbar: { backgroundColor: '#1A1A1A', borderBottom: '1px solid #333', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: '12px' },
    btnBack: { padding: '8px 14px', backgroundColor: 'transparent', border: '1px solid #444', borderRadius: '8px', color: '#999', cursor: 'pointer', fontSize: '12px' },
    title: { fontSize: '16px', fontWeight: '500', color: '#F5F5F5' },
    body: { padding: '20px', maxWidth: '600px', margin: '0 auto' },
    stepRow: { display: 'flex', gap: '8px', marginBottom: '24px' },
    step: (a) => ({ flex: 1, padding: '8px', borderRadius: '8px', border: a ? '1px solid #FF6B00' : '1px solid #333', backgroundColor: a ? '#FF6B0022' : '#1A1A1A', color: a ? '#FF6B00' : '#666', fontSize: '12px', textAlign: 'center' }),
    label: { fontSize: '12px', color: '#999', display: 'block', marginBottom: '6px' },
    input: { width: '100%', padding: '11px 14px', backgroundColor: '#222', border: '1px solid #444', borderRadius: '10px', fontSize: '14px', color: '#F5F5F5', marginBottom: '14px', boxSizing: 'border-box' },
    select: { width: '100%', padding: '11px 14px', backgroundColor: '#222', border: '1px solid #444', borderRadius: '10px', fontSize: '14px', color: '#F5F5F5', marginBottom: '14px', boxSizing: 'border-box' },
    row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
    secTitle: { fontSize: '13px', color: '#999', fontWeight: '500', marginBottom: '12px', borderBottom: '1px solid #333', paddingBottom: '8px' },
    checkGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px' },
    checkBtn: (est) => ({ padding: '10px 12px', borderRadius: '10px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', textAlign: 'left', border: est === 'ok' ? '1px solid #25D366' : est === 'mal' ? '1px solid #E24B4A' : '1px solid #444', backgroundColor: est === 'ok' ? '#25D36622' : est === 'mal' ? '#E24B4A22' : '#1A1A1A', color: est === 'ok' ? '#25D366' : est === 'mal' ? '#E24B4A' : '#999' }),
    fuelTrack: { flex: 1, height: '20px', backgroundColor: '#222', borderRadius: '10px', border: '1px solid #444', overflow: 'hidden' },
    fuelFill: (v) => ({ width: `${v}%`, height: '100%', backgroundColor: v > 60 ? '#25D366' : v > 30 ? '#FF6B00' : '#E24B4A', borderRadius: '10px' }),
    textarea: { width: '100%', padding: '11px 14px', backgroundColor: '#222', border: '1px solid #444', borderRadius: '10px', fontSize: '14px', color: '#F5F5F5', minHeight: '80px', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'Arial,sans-serif' },
    footer: { padding: '16px 20px', borderTop: '1px solid #333', display: 'flex', gap: '12px', backgroundColor: '#0D0D0D' },
    btnSec: { flex: 1, padding: '13px', backgroundColor: '#1A1A1A', color: '#F5F5F5', border: '1px solid #444', borderRadius: '10px', fontSize: '14px', cursor: 'pointer' },
    btnPri: { flex: 2, padding: '13px', backgroundColor: '#FF6B00', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
    fotoGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '16px' },
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleCheck = (item) => {
    const estados = ['ok', 'mal', 'na'];
    const actual = check[item] || 'pendiente';
    const idx = estados.indexOf(actual);
    setCheck(c => ({ ...c, [item]: idx >= 0 ? estados[(idx + 1) % 3] : 'ok' }));
  };

  const handleFoto = (nombre, file) => {
    if (file) { const url = URL.createObjectURL(file); setFotos(f => ({ ...f, [nombre]: { url, tipo: file.type } })); }
  };

  const nombresFotos = ['Frente', 'Lado der.', 'Lado izq.', 'Trasera', 'Motor', 'Danos'];

  return (
    <div style={s.page}>
      <div style={s.topbar}>
        <button style={s.btnBack} onClick={onVolver}>Volver</button>
        <div style={s.title}>Ingreso de moto - Paso {paso} de 3</div>
      </div>
      <div style={s.body}>
        <div style={s.stepRow}>
          {['Datos', 'Checklist', 'Fotos y resumen'].map((n, i) => (
            <div key={n} style={s.step(paso === i + 1)}>{n}</div>
          ))}
        </div>
        {paso === 1 && (
          <div>
            <div style={s.secTitle}>Datos del cliente</div>
            <label style={s.label}>Nombre</label>
            <input style={s.input} placeholder="Carlos Rios" value={form.cliente} onChange={e => set('cliente', e.target.value)} />
            <label style={s.label}>Celular</label>
            <input style={s.input} placeholder="311 456 7890" value={form.celular} onChange={e => set('celular', e.target.value)} />
            <div style={s.secTitle}>Datos de la moto</div>
            <div style={s.row2}>
              <div>
                <label style={s.label}>Marca</label>
                <select style={s.select} value={form.marca} onChange={e => set('marca', e.target.value)}>
                  {marcas.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label style={s.label}>Modelo</label>
                <input style={s.input} placeholder="CRF 250 R" value={form.modelo} onChange={e => set('modelo', e.target.value)} />
              </div>
            </div>
            <div style={s.row2}>
              <div>
                <label style={s.label}>Año</label>
                <input style={s.input} placeholder="2023" value={form.ano} onChange={e => set('ano', e.target.value)} />
              </div>
              <div>
                <label style={s.label}>Placa</label>
                <input style={s.input} placeholder="MTO-492" value={form.placa} onChange={e => set('placa', e.target.value)} />
              </div>
            </div>
            <div style={s.row2}>
              <div>
                <label style={s.label}>Kilometros</label>
                <input style={s.input} placeholder="3.840" value={form.km} onChange={e => set('km', e.target.value)} />
              </div>
              <div>
                <label style={s.label}>Horas motor</label>
                <input style={s.input} placeholder="142 h" value={form.horas} onChange={e => set('horas', e.target.value)} />
              </div>
            </div>
            <label style={s.label}>Gasolina: {form.gasolina}%</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: '#666' }}>0%</span>
              <div style={s.fuelTrack}><div style={s.fuelFill(form.gasolina)}></div></div>
              <span style={{ fontSize: '12px', color: '#666' }}>100%</span>
            </div>
            <input type="range" min="0" max="100" step="5" value={form.gasolina} onChange={e => set('gasolina', parseInt(e.target.value))} style={{ width: '100%', marginBottom: '14px', accentColor: '#FF6B00' }} />
          </div>
        )}
        {paso === 2 && (
          <div>
            <div style={s.secTitle}>Estado al ingreso</div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '12px' }}>Toca cada item: Verde = Bueno - Rojo = Falla - Gris = N/A</div>
            <div style={s.checkGrid}>
              {checkItems.map(item => {
                const est = check[item] || 'pendiente';
                return (
                  <button key={item} style={s.checkBtn(est)} onClick={() => toggleCheck(item)}>
                    <div>{item}</div>
                    <div style={{ fontSize: '11px', marginTop: '2px', opacity: .8 }}>{est === 'ok' ? 'Bueno' : est === 'mal' ? 'Con falla' : est === 'na' ? 'N/A' : 'Revisar'}</div>
                  </button>
                );
              })}
            </div>
            <label style={s.label}>Observaciones</label>
            <textarea style={s.textarea} placeholder="Estado general, danos, ruidos..." value={form.observaciones} onChange={e => set('observaciones', e.target.value)} />
          </div>
        )}
        {paso === 3 && (
          <div>
            <div style={s.secTitle}>Fotos y video de ingreso</div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '12px' }}>Cada recuadro tiene dos opciones: galeria del dispositivo o camara directa.</div>
            <div style={s.fotoGrid}>
              {nombresFotos.map(nombre => {
                const f = fotos[nombre];
                return (
                  <div key={nombre} style={{ aspectRatio: '1', border: f ? '1px solid #FF6B00' : '1px dashed #444', borderRadius: '10px', backgroundColor: '#1A1A1A', overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                    <input type="file" accept="image/*,video/*" style={{ display: 'none' }} id={'gal_' + nombre} onChange={e => handleFoto(nombre, e.target.files[0])} />
                    <input type="file" accept="image/*,video/*" capture="environment" style={{ display: 'none' }} id={'cam_' + nombre} onChange={e => handleFoto(nombre, e.target.files[0])} />
                    {f ? (
                      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                        {f.tipo.startsWith('video') ?
                          <video src={f.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted /> :
                          <img src={f.url} alt={nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        }
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FF6B00CC', color: '#fff', fontSize: '10px', padding: '3px', textAlign: 'center' }}>{nombre}</div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '6px', padding: '8px' }}>
                        <div style={{ fontSize: '12px', color: '#888', marginBottom: '2px', fontWeight: '500' }}>{nombre}</div>
                        <label htmlFor={'gal_' + nombre} style={{ width: '85%', padding: '5px 4px', backgroundColor: '#2A2A2A', border: '1px solid #444', borderRadius: '6px', cursor: 'pointer', fontSize: '10px', color: '#ccc', textAlign: 'center', display: 'block' }}>Galeria</label>
                        <label htmlFor={'cam_' + nombre} style={{ width: '85%', padding: '5px 4px', backgroundColor: '#FF6B0015', border: '1px solid #FF6B00', borderRadius: '6px', cursor: 'pointer', fontSize: '10px', color: '#FF6B00', textAlign: 'center', display: 'block' }}>Camara</label>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div style={s.secTitle}>Resumen</div>
            <div style={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
              <div style={{ fontSize: '15px', fontWeight: '500', color: '#F5F5F5', marginBottom: '8px' }}>{form.marca} {form.modelo} {form.ano}</div>
              <div style={{ fontSize: '13px', color: '#999', marginBottom: '4px' }}>Cliente: {form.cliente} - {form.celular}</div>
              <div style={{ fontSize: '13px', color: '#999', marginBottom: '4px' }}>Placa: {form.placa} - Km: {form.km}</div>
              <div style={{ fontSize: '13px', color: '#999' }}>Gasolina: {form.gasolina}%</div>
            </div>
            <div style={{ backgroundColor: '#FF6B0011', border: '1px solid #FF6B00', borderRadius: '10px', padding: '12px' }}>
              <div style={{ fontSize: '12px', color: '#FF6B00', fontWeight: '500' }}>Al confirmar se enviara WhatsApp al cliente con checklist y fotos.</div>
            </div>
          </div>
        )}
      </div>
      <div style={s.footer}>
        <button style={s.btnSec} onClick={() => paso > 1 ? setPaso(p => p - 1) : onVolver()}>{paso > 1 ? 'Anterior' : 'Cancelar'}</button>
        <button style={s.btnPri} onClick={() => paso < 3 ? setPaso(p => p + 1) : onGuardar(form)}>{paso === 3 ? 'Confirmar y enviar WhatsApp' : 'Siguiente'}</button>
      </div>
    </div>
  );
}

function Dashboard({ rol, onLogout, onNuevaMoto }) {
  const [motos] = useState([
    { id: 1, cliente: 'Carlos Rios', celular: '311 456 7890', marca: 'Honda', modelo: 'CRF 250 R', placa: 'MTO-492', estado: 'En proceso', tecnico: 'Juan M.', hora: '9:15 am' },
    { id: 2, cliente: 'Andres Lopez', celular: '315 234 5678', marca: 'KTM', modelo: 'EXC 300', placa: 'ABC-123', estado: 'Listo', tecnico: 'Pedro G.', hora: '8:00 am' },
    { id: 3, cliente: 'Maria Gomez', celular: '318 987 6543', marca: 'Yamaha', modelo: 'WR 450F', placa: 'XYZ-789', estado: 'En espera', tecnico: 'Sin asignar', hora: '10:45 am' },
  ]);

  const s = {
    page: { backgroundColor: '#0D0D0D', minHeight: '100vh', fontFamily: 'Arial,sans-serif' },
    topbar: { backgroundColor: '#1A1A1A', borderBottom: '1px solid #333', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    logo: { fontSize: '20px', fontWeight: '900', color: '#F5F5F5' },
    orange: { color: '#FF6B00' },
    body: { padding: '20px' },
    statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '20px' },
    stat: { backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '12px', padding: '16px', textAlign: 'center' },
    statNum: { fontSize: '28px', fontWeight: '700', color: '#FF6B00' },
    statLabel: { fontSize: '11px', color: '#999', marginTop: '4px' },
    btnNueva: { width: '100%', padding: '14px', backgroundColor: '#FF6B00', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '500', cursor: 'pointer', marginBottom: '20px' },
    secTitle: { fontSize: '13px', color: '#999', fontWeight: '500', marginBottom: '12px' },
    motoCard: { backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '12px', padding: '14px', marginBottom: '10px' },
    motoHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
    motoNombre: { fontSize: '14px', fontWeight: '500', color: '#F5F5F5' },
    motoSub: { fontSize: '12px', color: '#999', marginBottom: '4px' },
    badge: (est) => ({ fontSize: '11px', padding: '3px 10px', borderRadius: '20px', fontWeight: '500', backgroundColor: colores[est]?.bg || '#222', color: colores[est]?.color || '#999', border: `1px solid ${colores[est]?.border || '#444'}` }),
    btnLogout: { padding: '8px 14px', backgroundColor: 'transparent', border: '1px solid #444', borderRadius: '8px', color: '#999', cursor: 'pointer', fontSize: '12px' },
  };

  return (
    <div style={s.page}>
      <div style={s.topbar}>
        <div style={s.logo}>SHARK<span style={s.orange}>BIKE</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '12px', color: '#FF6B00', fontWeight: '500' }}>{rol.toUpperCase()}</span>
          <button style={s.btnLogout} onClick={onLogout}>Salir</button>
        </div>
      </div>
      <div style={s.body}>
        <div style={s.statsRow}>
          <div style={s.stat}><div style={s.statNum}>{motos.length}</div><div style={s.statLabel}>En taller</div></div>
          <div style={s.stat}><div style={{ ...s.statNum, color: '#25D366' }}>{motos.filter(m => m.estado === 'Listo').length}</div><div style={s.statLabel}>Listas</div></div>
          <div style={s.stat}><div style={{ ...s.statNum, color: '#999' }}>{motos.filter(m => m.estado === 'En espera').length}</div><div style={s.statLabel}>En espera</div></div>
        </div>
        <button style={s.btnNueva} onClick={onNuevaMoto}>+ Ingresar nueva moto</button>
        <div style={s.secTitle}>MOTOS EN TALLER HOY</div>
        {motos.map(m => (
          <div key={m.id} style={s.motoCard}>
            <div style={s.motoHeader}>
              <div style={s.motoNombre}>{m.marca} {m.modelo}</div>
              <span style={s.badge(m.estado)}>{m.estado}</span>
            </div>
            <div style={s.motoSub}>Cliente: {m.cliente} - {m.celular}</div>
            <div style={s.motoSub}>Placa: {m.placa} - Tecnico: {m.tecnico} - {m.hora}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [sesion, setSesion] = useState(null);
  const [pantalla, setPantalla] = useState('dashboard');

  if (!sesion) return <Login onLogin={setSesion} />;
  if (sesion.rol === 'cliente') return <PortalCliente celular={sesion.celular} onLogout={() => setSesion(null)} />;
  if (pantalla === 'nueva') return <NuevaMoto onVolver={() => setPantalla('dashboard')} onGuardar={(f) => { alert('Orden creada para ' + f.cliente); setPantalla('dashboard'); }} />;
  return <Dashboard rol={sesion.rol || sesion} onLogout={() => setSesion(null)} onNuevaMoto={() => setPantalla('nueva')} />;
}

export default App;
