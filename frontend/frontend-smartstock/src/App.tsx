import { useState, useEffect } from 'react';
import { predecirDemanda, obtenerProductos } from './services/api';

function App() {
  const [productos, setProductos] = useState<any[]>([]);
  const [resultado, setResultado] = useState<any>(null);

  const formulario = {
    precio: 129.90,
    stock_actual: 80,
    ventas_7d: 420,
    descuento_pct: 20,
    temporada: 2,
    dias_sin_reabastecer: 18,
    rating_producto: 4.6
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const data = await obtenerProductos();
      setProductos(data);
    } catch (error) {
      console.error("Error al cargar productos", error);
    }
  };

  const manejarPrediccion = async () => {
    try {
      const data = await predecirDemanda(formulario);
      setResultado(data);
    } catch (error) {
      console.error("Error al predecir", error);
    }
  };

  const obtenerDecision = (prediccion: string) => {
    if (prediccion === "DEMANDA_ALTA_REABASTECER") return "Reabastecer urgentemente";
    if (prediccion === "DEMANDA_MEDIA_MONITOREAR") return "Monitorear stock";
    return "Reducir compra";
  };

  return (
    <>
      <style>{`
        body {
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%);
          color: #334155;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }
        .bg-blur-1 {
          position: absolute;
          top: -100px;
          left: -100px;
          width: 500px;
          height: 500px;
          background: rgba(37, 99, 235, 0.12);
          filter: blur(80px);
          border-radius: 50%;
          z-index: 0;
          pointer-events: none;
        }
        .bg-blur-2 {
          position: absolute;
          top: 40%;
          right: -150px;
          width: 600px;
          height: 600px;
          background: rgba(30, 58, 138, 0.08);
          filter: blur(100px);
          border-radius: 50%;
          z-index: 0;
          pointer-events: none;
        }
        .content-container {
          position: relative;
          z-index: 1;
        }
        .saas-card {
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid rgba(226, 232, 240, 0.8);
          box-shadow: 0 4px 15px -5px rgba(0, 0, 0, 0.05);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .saas-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px -10px rgba(37, 99, 235, 0.12);
        }
        .btn-modern {
          background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          padding: 10px 16px;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
          transition: all 0.2s ease;
        }
        .btn-modern:hover {
          background: linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);
          transform: translateY(-1px);
          color: white;
        }
        .btn-modern:active {
          transform: translateY(1px);
        }
        .badge-param {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          color: #475569;
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 0.8rem;
          font-weight: 500;
        }
        .table-custom {
          border-collapse: separate;
          border-spacing: 0;
          width: 100%;
        }
        .table-custom thead th {
          background-color: #2563EB;
          color: white;
          font-weight: 600;
          padding: 12px 16px;
          border: none;
          font-size: 0.9rem;
        }
        .table-custom thead th:first-child {
          border-top-left-radius: 12px;
        }
        .table-custom thead th:last-child {
          border-top-right-radius: 12px;
        }
        .table-custom tbody tr {
          transition: background-color 0.2s ease;
        }
        .table-custom tbody tr:nth-child(even) {
          background-color: #F8FAFC;
        }
        .table-custom tbody tr:hover {
          background-color: #EFF6FF;
        }
        .table-custom tbody td {
          padding: 12px 16px;
          vertical-align: middle;
          border-bottom: 1px solid #F1F5F9;
          font-size: 0.9rem;
        }
      `}</style>

      <div className="bg-blur-1"></div>
      <div className="bg-blur-2"></div>

      <div className="container content-container py-3">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark mb-0" style={{ letterSpacing: '-0.02em' }}>
            SmartStock<span style={{ color: '#2563EB' }}>360</span>
          </h2>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-lg-5">
            <div className="saas-card p-3 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary text-white rounded-3 p-2 me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}>
                      <i className="bi bi-box-seam"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1">Zapatillas Deportivas</h6>
                      <span className="badge bg-success bg-opacity-10 text-success" style={{ fontSize: '0.7rem' }}>SKU: PROD-004</span>
                    </div>
                  </div>
                  <span className="fs-5 fw-bold text-primary">${formulario.precio}</span>
                </div>

                <div className="d-grid gap-2 mb-3">
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-layers text-primary me-2"></i> Stock Disponible</span>
                    <strong className="text-dark">{formulario.stock_actual} uds</strong>
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-cart-check text-primary me-2"></i> Ventas Últimos 7 Días</span>
                    <strong className="text-dark">{formulario.ventas_7d} uds</strong>
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-tag text-primary me-2"></i> Descuento Activo</span>
                    <strong className="text-dark">{formulario.descuento_pct}%</strong>
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-calendar-event text-primary me-2"></i> Temporada Alta / Feriado</span>
                    <strong className="text-dark">Nivel {formulario.temporada}</strong>
                  </div>
                </div>
              </div>

              <button className="btn btn-modern w-100" onClick={manejarPrediccion}>
                <i className="bi bi-lightning-charge-fill me-2"></i> Ejecutar Predicción IA
              </button>
            </div>
          </div>

          <div className="col-lg-7">
            {resultado ? (
              <div className="saas-card p-3 h-100 border-primary" style={{ backgroundColor: '#FAFCFF' }}>
                <div className="d-flex align-items-center justify-content-between border-bottom pb-2 mb-3">
                  <div>
                    <span className="badge bg-primary px-2 py-1 rounded-pill mb-1" style={{ fontSize: '0.7rem' }}>
                      <i className="bi bi-robot me-1"></i> Análisis Completado
                    </span>
                    <h5 className="fw-bold text-dark mb-0">Resultados de Inteligencia de Negocio</h5>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="text-muted small fw-semibold text-uppercase d-block mb-1" style={{ fontSize: '0.7rem' }}>Clasificación Bruta del Modelo</label>
                  <code className="fs-6 bg-light text-primary px-2 py-1 rounded-2 border d-inline-block fw-semibold">
                    {resultado.prediccion}
                  </code>
                </div>

                <div className="p-3 rounded-3 mb-3" style={{ background: resultado.prediccion.includes('ALTA') ? 'rgba(239, 68, 68, 0.08)' : 'rgba(16, 185, 129, 0.08)', borderLeft: `4px solid ${resultado.prediccion.includes('ALTA') ? '#EF4444' : '#10B981'}` }}>
                  <span className="text-uppercase fw-bold d-block mb-1" style={{ fontSize: '0.75rem', color: resultado.prediccion.includes('ALTA') ? '#DC2626' : '#059669' }}>
                    🎯 Decisión Estratégica Recomendada
                  </span>
                  <h4 className="fw-bold mb-0" style={{ color: resultado.prediccion.includes('ALTA') ? '#B91C1C' : '#047857' }}>
                    {obtenerDecision(resultado.prediccion)}
                  </h4>
                </div>

                <h6 className="fw-bold text-dark mb-2" style={{ fontSize: '0.85rem' }}><i className="bi bi-check2-circle text-primary me-2"></i>Acciones de Optimización</h6>
                <div className="d-flex flex-column gap-1">
                  {resultado.recomendaciones.map((rec: string, index: number) => (
                    <div key={index} className="bg-white p-2 rounded-2 border shadow-sm d-flex align-items-start" style={{ fontSize: '0.85rem' }}>
                      <i className="bi bi-arrow-right-short text-primary me-1"></i>
                      <span className="text-secondary fw-medium">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="saas-card p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center bg-light bg-opacity-50 border-dashed">
                <div className="bg-secondary bg-opacity-10 text-secondary p-3 rounded-circle mb-2 fs-3">
                  <i className="bi bi-cpu"></i>
                </div>
                <h6 className="fw-bold text-dark mb-1">Esperando Ejecución</h6>
                <p className="text-muted mb-0" style={{ fontSize: '0.85rem', maxWidth: '280px' }}>
                  Haz clic en el botón <strong>"Ejecutar Predicción IA"</strong> para procesar las variables.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="saas-card p-3">
          <div className="mb-3 border-bottom pb-2">
            <h5 className="fw-bold text-dark mb-1"><i className="bi bi-table text-primary me-2"></i>Inventario en Tiempo Real</h5>
            <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>Base de datos administrada en MySQL y consumida vía Spring Boot</p>
          </div>

          <div className="table-responsive">
            <table className="table-custom">
              <thead>
                <tr>
                  <th><i className="bi bi-hash me-1"></i> ID</th>
                  <th><i className="bi bi-box me-1"></i> Producto</th>
                  <th><i className="bi bi-tag me-1"></i> Precio Unitario</th>
                  <th><i className="bi bi-layers me-1"></i> Stock Actual</th>
                </tr>
              </thead>
              <tbody>
                {productos.length > 0 ? (
                  productos.map(p => (
                    <tr key={p.id}>
                      <td className="fw-semibold text-muted">#{p.id}</td>
                      <td className="fw-bold text-dark">{p.nombre}</td>
                      <td className="fw-semibold text-primary">${p.precio}</td>
                      <td>
                        <span className={`badge ${p.stockActual < 50 ? 'bg-danger bg-opacity-10 text-danger' : 'bg-success bg-opacity-10 text-success'} px-2 py-1 rounded-pill`} style={{ fontSize: '0.75rem' }}>
                          {p.stockActual} uds
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center py-4">
                      <div className="text-muted my-2">
                        <i className="bi bi-inbox fs-3 d-block mb-1"></i>
                        No se encontraron registros en MySQL.
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;