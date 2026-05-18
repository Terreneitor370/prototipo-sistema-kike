import { useState } from 'react';

// Datos de ejemplo
const pedidosData = [
  { id: 'PED-001', fecha: '2026-05-18', cliente: 'Juan Pérez', producto: 'Laptop HP Pavilion', proveedor: 'Tech Solutions', cantidad: 1, costo: 15000, status: 'entregado', repartidor: 'Carlos Méndez', ciudad: 'Mexicali' },
  { id: 'PED-002', fecha: '2026-05-18', cliente: 'María González', producto: 'Mouse Logitech MX', proveedor: 'Tech Solutions', cantidad: 2, costo: 800, status: 'en_transito', repartidor: 'Luis Torres', ciudad: 'Mexicali' },
  { id: 'PED-003', fecha: '2026-05-17', cliente: 'Roberto Silva', producto: 'Monitor Samsung 24"', proveedor: 'ElectroMax', cantidad: 1, costo: 3500, status: 'pendiente', repartidor: null, ciudad: 'Mexicali' },
  { id: 'PED-004', fecha: '2026-05-17', cliente: 'Ana Martínez', producto: 'Teclado Mecánico', proveedor: 'Tech Solutions', cantidad: 1, costo: 1200, status: 'entregado', repartidor: 'Carlos Méndez', ciudad: 'Mexicali' },
  { id: 'PED-005', fecha: '2026-05-16', cliente: 'Pedro Ramírez', producto: 'Webcam Logitech C920', proveedor: 'Importadora Digital', cantidad: 3, costo: 4500, status: 'entregado', repartidor: 'Luis Torres', ciudad: 'Mexicali' },
  { id: 'PED-006', fecha: '2026-05-16', cliente: 'Sofía López', producto: 'Audífonos Sony WH-1000', proveedor: 'ElectroMax', cantidad: 1, costo: 6500, status: 'en_transito', repartidor: 'Pedro Jiménez', ciudad: 'Mexicali' },
  { id: 'PED-007', fecha: '2026-05-15', cliente: 'Diego Torres', producto: 'SSD Samsung 1TB', proveedor: 'Tech Solutions', cantidad: 2, costo: 4000, status: 'pendiente', repartidor: null, ciudad: 'Mexicali' },
];

const inventarioData = [
  { id: 'PROD-001', producto: 'Laptop HP Pavilion', proveedor: 'Tech Solutions', clave: 'LAP-HP-001', stock: 5, minStock: 3, categoria: 'Laptops' },
  { id: 'PROD-002', producto: 'Mouse Logitech MX', proveedor: 'Tech Solutions', clave: 'MOU-LOG-002', stock: 15, minStock: 10, categoria: 'Accesorios' },
  { id: 'PROD-003', producto: 'Monitor Samsung 24"', proveedor: 'ElectroMax', clave: 'MON-SAM-003', stock: 2, minStock: 5, categoria: 'Monitores' },
  { id: 'PROD-004', producto: 'Teclado Mecánico', proveedor: 'Tech Solutions', clave: 'TEC-MEC-004', stock: 8, minStock: 5, categoria: 'Accesorios' },
  { id: 'PROD-005', producto: 'Webcam Logitech C920', proveedor: 'Importadora Digital', clave: 'WEB-LOG-005', stock: 0, minStock: 3, categoria: 'Accesorios' },
  { id: 'PROD-006', producto: 'Audífonos Sony WH-1000', proveedor: 'ElectroMax', clave: 'AUD-SON-006', stock: 12, minStock: 5, categoria: 'Audio' },
  { id: 'PROD-007', producto: 'SSD Samsung 1TB', proveedor: 'Tech Solutions', clave: 'SSD-SAM-007', stock: 4, minStock: 8, categoria: 'Almacenamiento' },
];

const proveedoresData = [
  { id: 'PROV-001', nombre: 'Tech Solutions', contacto: 'Roberto Gómez', email: 'contacto@techsolutions.com', telefono: '686-555-0101', productos: 12, activo: true },
  { id: 'PROV-002', nombre: 'ElectroMax', contacto: 'María Fernández', email: 'ventas@electromax.mx', telefono: '686-555-0102', productos: 8, activo: true },
  { id: 'PROV-003', nombre: 'Importadora Digital', contacto: 'Carlos Ruiz', email: 'info@importadoradigital.com', telefono: '686-555-0103', productos: 5, activo: true },
  { id: 'PROV-004', nombre: 'CompuMundo', contacto: 'Ana Torres', email: 'atencion@compumundo.mx', telefono: '686-555-0104', productos: 10, activo: false },
];

const repartidoresData = [
  { id: 'REP-001', nombre: 'Carlos Méndez', telefono: '686-555-0201', entregas_hoy: 5, entregas_mes: 87, status: 'disponible' },
  { id: 'REP-002', nombre: 'Luis Torres', telefono: '686-555-0202', entregas_hoy: 3, entregas_mes: 92, status: 'en_ruta' },
  { id: 'REP-003', nombre: 'Pedro Jiménez', telefono: '686-555-0203', entregas_hoy: 2, entregas_mes: 78, status: 'en_ruta' },
];

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Login View
  if (currentView === 'login') {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.3)', padding: 48, width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ width: 64, height: 64, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 28, color: 'white', fontWeight: 700 }}>SG</div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a202c', margin: '0 0 8px' }}>Sistema de Gestión</h1>
            <p style={{ fontSize: 14, color: '#718096', margin: 0 }}>Ingresa para continuar</p>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Correo electrónico</label>
            <input type="email" placeholder="admin@ejemplo.com" style={{ width: '100%', padding: '12px 16px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Contraseña</label>
            <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '12px 16px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }} />
          </div>
          <button onClick={() => setCurrentView('dashboard')} style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={e => e.target.style.transform = 'scale(1.02)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'}>
            Iniciar Sesión
          </button>
          <p style={{ textAlign: 'center', fontSize: 13, color: '#718096', marginTop: 24 }}>Prototipo de demostración</p>
        </div>
      </div>
    );
  }

  // Main App Layout
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f7fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      {/* Sidebar */}
      <div style={{ width: sidebarOpen ? 260 : 70, background: '#1a202c', transition: 'width 0.3s', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: sidebarOpen ? 'space-between' : 'center' }}>
          {sidebarOpen && <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: 'white', fontWeight: 700 }}>SG</div>
            <span style={{ color: 'white', fontSize: 16, fontWeight: 600 }}>Sistema</span>
          </div>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', padding: 8, fontSize: 18 }}>☰</button>
        </div>
        <nav style={{ flex: 1, padding: 16 }}>
          <NavItem icon="▣" label="Dashboard" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} collapsed={!sidebarOpen} />
          <NavItem icon="□" label="Pedidos" active={currentView === 'pedidos'} onClick={() => setCurrentView('pedidos')} collapsed={!sidebarOpen} />
          <NavItem icon="▤" label="Inventario" active={currentView === 'inventario'} onClick={() => setCurrentView('inventario')} collapsed={!sidebarOpen} />
          <NavItem icon="▦" label="Proveedores" active={currentView === 'proveedores'} onClick={() => setCurrentView('proveedores')} collapsed={!sidebarOpen} />
          <NavItem icon="▧" label="Repartidores" active={currentView === 'repartidores'} onClick={() => setCurrentView('repartidores')} collapsed={!sidebarOpen} />
        </nav>
        <div style={{ padding: 16, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <NavItem icon="●" label="Kike" collapsed={!sidebarOpen} />
          <NavItem icon="→" label="Salir" onClick={() => setCurrentView('login')} collapsed={!sidebarOpen} />
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        {/* Header */}
        <div style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a202c', margin: '0 0 4px' }}>
              {currentView === 'dashboard' && 'Dashboard'}
              {currentView === 'pedidos' && 'Gestión de Pedidos'}
              {currentView === 'inventario' && 'Control de Inventario'}
              {currentView === 'proveedores' && 'Gestión de Proveedores'}
              {currentView === 'repartidores' && 'Gestión de Repartidores'}
            </h1>
            <p style={{ fontSize: 14, color: '#718096', margin: 0 }}>Lunes, 18 de Mayo 2026</p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button style={{ padding: '10px 20px', background: '#667eea', color: 'white', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>+ Nuevo Pedido</button>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>●</div>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, padding: 32 }}>
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'pedidos' && <PedidosView />}
          {currentView === 'inventario' && <InventarioView />}
          {currentView === 'proveedores' && <ProveedoresView />}
          {currentView === 'repartidores' && <RepartidoresView />}
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, collapsed }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '12px 0' : '12px 16px', marginBottom: 4, borderRadius: 8, background: active ? 'rgba(102, 126, 234, 0.15)' : 'transparent', color: active ? '#a5b4fc' : '#a0aec0', cursor: 'pointer', transition: 'all 0.2s', justifyContent: collapsed ? 'center' : 'flex-start' }} onMouseEnter={e => { if (!active) e.target.style.background = 'rgba(255,255,255,0.05)'; }} onMouseLeave={e => { if (!active) e.target.style.background = 'transparent'; }}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      {!collapsed && <span style={{ fontSize: 14, fontWeight: 500 }}>{label}</span>}
    </div>
  );
}

function DashboardView() {
  return (
    <div>
      {/* Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, marginBottom: 32 }}>
        <MetricCard title="Pedidos Pendientes" value="2" color="#f59e0b" />
        <MetricCard title="En Tránsito" value="2" color="#3b82f6" />
        <MetricCard title="Entregados Hoy" value="3" color="#10b981" />
        <MetricCard title="Stock Bajo" value="2" color="#ef4444" />
      </div>

      {/* Charts Area */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
        <div style={{ background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1a202c', marginBottom: 20 }}>Pedidos de la Semana</h3>
          <div style={{ height: 200, display: 'flex', alignItems: 'flex-end', gap: 16, justifyContent: 'space-around' }}>
            {[3, 5, 4, 7, 6, 8, 4].map((val, i) => (
              <div key={i} style={{ flex: 1, background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)', borderRadius: '4px 4px 0 0', height: `${val * 12}%`, position: 'relative' }}>
                <span style={{ position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)', fontSize: 12, fontWeight: 600, color: '#4b5563' }}>{val}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 16, fontSize: 12, color: '#9ca3af' }}>
            <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1a202c', marginBottom: 20 }}>Productos con Stock Bajo</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <StockAlert producto='Monitor Samsung 24"' stock={2} />
            <StockAlert producto="Webcam Logitech C920" stock={0} critical />
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, color }) {
  return (
    <div style={{ background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <p style={{ fontSize: 13, color: '#718096', margin: '0 0 8px', fontWeight: 500 }}>{title}</p>
      <p style={{ fontSize: 32, fontWeight: 700, color, margin: 0 }}>{value}</p>
    </div>
  );
}

function StockAlert({ producto, stock, critical }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, background: critical ? '#fef2f2' : '#fef3c7', borderRadius: 8, border: `1px solid ${critical ? '#fecaca' : '#fde68a'}` }}>
      <div>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#1f2937', margin: '0 0 4px' }}>{producto}</p>
        <p style={{ fontSize: 12, color: '#6b7280', margin: 0 }}>{stock} unidades</p>
      </div>
      <span style={{ fontSize: 20 }}>{critical ? '●' : '○'}</span>
    </div>
  );
}

function PedidosView() {
  const [filter, setFilter] = useState('todos');
  const filtered = filter === 'todos' ? pedidosData : pedidosData.filter(p => p.status === filter);

  return (
    <div>
      {/* Filtros */}
      <div style={{ background: 'white', borderRadius: 12, padding: 20, marginBottom: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <FilterButton label="Todos" active={filter === 'todos'} onClick={() => setFilter('todos')} />
        <FilterButton label="Pendientes" active={filter === 'pendiente'} onClick={() => setFilter('pendiente')} color="#f59e0b" />
        <FilterButton label="En Tránsito" active={filter === 'en_transito'} onClick={() => setFilter('en_transito')} color="#3b82f6" />
        <FilterButton label="Entregados" active={filter === 'entregado'} onClick={() => setFilter('entregado')} color="#10b981" />
      </div>

      {/* Tabla */}
      <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>ID</th>
                <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Fecha</th>
                <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Cliente</th>
                <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Producto</th>
                <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Repartidor</th>
                <th style={{ padding: '16px 20px', textAlign: 'right', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Costo</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((pedido) => (
                <tr key={pedido.id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'} onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                  <td style={{ padding: '16px 20px', fontSize: 13, fontWeight: 600, color: '#667eea' }}>{pedido.id}</td>
                  <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{pedido.fecha}</td>
                  <td style={{ padding: '16px 20px', fontSize: 13, color: '#1f2937' }}>{pedido.cliente}</td>
                  <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{pedido.producto}</td>
                  <td style={{ padding: '16px 20px' }}><StatusBadge status={pedido.status} /></td>
                  <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{pedido.repartidor || '—'}</td>
                  <td style={{ padding: '16px 20px', fontSize: 13, fontWeight: 600, color: '#1f2937', textAlign: 'right' }}>${pedido.costo.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function InventarioView() {
  return (
    <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Producto</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Proveedor</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Clave</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Categoría</th>
              <th style={{ padding: '16px 20px', textAlign: 'center', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Stock</th>
              <th style={{ padding: '16px 20px', textAlign: 'center', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {inventarioData.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'} onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                <td style={{ padding: '16px 20px', fontSize: 13, fontWeight: 600, color: '#1f2937' }}>{item.producto}</td>
                <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{item.proveedor}</td>
                <td style={{ padding: '16px 20px', fontSize: 13, color: '#6b7280', fontFamily: 'monospace' }}>{item.clave}</td>
                <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{item.categoria}</td>
                <td style={{ padding: '16px 20px', fontSize: 14, fontWeight: 600, color: '#1f2937', textAlign: 'center' }}>{item.stock}</td>
                <td style={{ padding: '16px 20px', textAlign: 'center' }}><StockStatus stock={item.stock} minStock={item.minStock} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProveedoresView() {
  return (
    <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>ID</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Nombre</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Contacto</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Email</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Teléfono</th>
              <th style={{ padding: '16px 20px', textAlign: 'center', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Productos</th>
              <th style={{ padding: '16px 20px', textAlign: 'center', fontSize: 12, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {proveedoresData.map((prov) => (
              <tr key={prov.id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'} onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                <td style={{ padding: '16px 20px', fontSize: 13, fontWeight: 600, color: '#667eea' }}>{prov.id}</td>
                <td style={{ padding: '16px 20px', fontSize: 13, fontWeight: 600, color: '#1f2937' }}>{prov.nombre}</td>
                <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{prov.contacto}</td>
                <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{prov.email}</td>
                <td style={{ padding: '16px 20px', fontSize: 13, color: '#4b5563' }}>{prov.telefono}</td>
                <td style={{ padding: '16px 20px', fontSize: 14, fontWeight: 600, color: '#1f2937', textAlign: 'center' }}>{prov.productos}</td>
                <td style={{ padding: '16px 20px', textAlign: 'center' }}>
                  <span style={{ display: 'inline-block', padding: '4px 12px', background: prov.activo ? '#d1fae5' : '#fee2e2', color: prov.activo ? '#10b981' : '#ef4444', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                    {prov.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RepartidoresView() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {repartidoresData.map((rep) => (
          <div key={rep.id} style={{ background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1f2937', margin: '0 0 4px' }}>{rep.nombre}</h3>
                <p style={{ fontSize: 13, color: '#6b7280', margin: 0 }}>{rep.telefono}</p>
              </div>
              <span style={{ display: 'inline-block', padding: '4px 12px', background: rep.status === 'disponible' ? '#d1fae5' : '#dbeafe', color: rep.status === 'disponible' ? '#10b981' : '#3b82f6', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                {rep.status === 'disponible' ? 'Disponible' : 'En Ruta'}
              </span>
            </div>
            <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: '#6b7280' }}>Entregas hoy:</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1f2937' }}>{rep.entregas_hoy}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, color: '#6b7280' }}>Entregas este mes:</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1f2937' }}>{rep.entregas_mes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FilterButton({ label, active, onClick, color = '#667eea' }) {
  return (
    <button onClick={onClick} style={{ padding: '10px 20px', background: active ? color : '#f3f4f6', color: active ? 'white' : '#6b7280', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => { if (!active) e.target.style.background = '#e5e7eb'; }} onMouseLeave={e => { if (!active) e.target.style.background = '#f3f4f6'; }}>
      {label}
    </button>
  );
}

function StatusBadge({ status }) {
  const config = {
    pendiente: { label: 'Pendiente', color: '#f59e0b', bg: '#fef3c7' },
    en_transito: { label: 'En Tránsito', color: '#3b82f6', bg: '#dbeafe' },
    entregado: { label: 'Entregado', color: '#10b981', bg: '#d1fae5' }
  };
  const c = config[status];
  return <span style={{ display: 'inline-block', padding: '4px 12px', background: c.bg, color: c.color, borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{c.label}</span>;
}

function StockStatus({ stock, minStock }) {
  if (stock === 0) return <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />;
  if (stock <= minStock) return <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />;
  return <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />;
}

export default App;