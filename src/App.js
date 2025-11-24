import React, { useState } from 'react';

export default function HotelCalculator() {
  const [huespedes, setHuespedes] = useState('');
  const [dias, setDias] = useState('');
  const [resultado, setResultado] = useState(null);

  const TARIFAS = {
    individual: 2500,
    doble: 4600,
    familiar: 5200
  };

  const IVA = 0.19;

  const calcularPrecio = () => {
    const numHuespedes = parseInt(huespedes);
    const numDias = parseInt(dias);

    if (!numHuespedes || numHuespedes < 1 || !numDias || numDias < 1) {
      alert('Por favor ingresa valores válidos');
      return;
    }

    let tarifa = 0;
    let tipoHabitacion = '';
    let descuento = 0;

    if (numHuespedes === 1) {
      tarifa = TARIFAS.individual;
      tipoHabitacion = 'Individual';
      descuento = 0.05;
    } else if (numHuespedes === 2) {
      tarifa = TARIFAS.doble;
      tipoHabitacion = 'Doble';
      descuento = 0.09;
    } else {
      tarifa = TARIFAS.familiar;
      tipoHabitacion = 'Familiar';
      descuento = 0.15;
    }

    const subtotal = tarifa * numDias;
    const valorIVA = subtotal * IVA;
    const totalConIVA = subtotal + valorIVA;
    const valorDescuento = totalConIVA * descuento;
    const totalFinal = totalConIVA - valorDescuento;

    setResultado({
      tipoHabitacion,
      tarifa,
      numHuespedes,
      numDias,
      subtotal,
      valorIVA,
      totalConIVA,
      descuento: descuento * 100,
      valorDescuento,
      totalFinal
    });
  };

  const limpiar = () => {
    setHuespedes('');
    setDias('');
    setResultado(null);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>🏨 Hotel WC</h1>
          <p style={styles.subtitle}>Sistema de Cálculo de Tarifas</p>
        </div>

        {/* Formulario */}
        <div style={styles.formContainer}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>👥 Número de Huéspedes</label>
            <input
              type="number"
              min="1"
              value={huespedes}
              onChange={(e) => setHuespedes(e.target.value)}
              style={styles.input}
              placeholder="Ej: 2"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>📅 Días de Estadía</label>
            <input
              type="number"
              min="1"
              value={dias}
              onChange={(e) => setDias(e.target.value)}
              style={styles.input}
              placeholder="Ej: 3"
            />
          </div>

          <div style={styles.buttonGroup}>
            <button onClick={calcularPrecio} style={styles.buttonPrimary}>
              Calcular Precio
            </button>
            <button onClick={limpiar} style={styles.buttonSecondary}>
              Limpiar
            </button>
          </div>

          {/* Tarifas Info */}
          <div style={styles.tarifasBox}>
            <h3 style={styles.tarifasTitle}>Tarifas por Noche:</h3>
            <div style={styles.tarifasGrid}>
              <div style={styles.tarifaItem}>
                <p style={styles.tarifaLabel}>Individual</p>
                <p style={styles.tarifaPrice}>${TARIFAS.individual.toLocaleString()}</p>
              </div>
              <div style={styles.tarifaItem}>
                <p style={styles.tarifaLabel}>Doble</p>
                <p style={styles.tarifaPrice}>${TARIFAS.doble.toLocaleString()}</p>
              </div>
              <div style={styles.tarifaItem}>
                <p style={styles.tarifaLabel}>Familiar</p>
                <p style={styles.tarifaPrice}>${TARIFAS.familiar.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Resultado */}
        {resultado && (
          <div style={styles.resultContainer}>
            <h2 style={styles.resultTitle}>💰 Desglose de Cobro</h2>

            <div style={styles.resultList}>
              <div style={styles.resultRow}>
                <span style={styles.resultLabel}>Tipo de Habitación:</span>
                <span style={styles.resultValue}>{resultado.tipoHabitacion}</span>
              </div>

              <div style={styles.resultRow}>
                <span style={styles.resultLabel}>Tarifa por Noche:</span>
                <span style={styles.resultValue}>${resultado.tarifa.toLocaleString()}</span>
              </div>

              <div style={styles.resultRow}>
                <span style={styles.resultLabel}>Huéspedes × Días:</span>
                <span style={styles.resultValue}>{resultado.numHuespedes} × {resultado.numDias}</span>
              </div>

              <div style={styles.resultRow}>
                <span style={styles.resultLabel}>Subtotal:</span>
                <span style={styles.resultValue}>${resultado.subtotal.toLocaleString()}</span>
              </div>

              <div style={styles.resultRow}>
                <span style={styles.resultLabel}>IVA (19%):</span>
                <span style={styles.resultValue}>${resultado.valorIVA.toLocaleString()}</span>
              </div>

              <div style={{...styles.resultRow, ...styles.highlightRow}}>
                <span style={styles.resultLabelBold}>Total con IVA:</span>
                <span style={styles.resultValueBold}>${resultado.totalConIVA.toLocaleString()}</span>
              </div>

              <div style={{...styles.resultRow, color: '#10b981'}}>
                <span style={styles.resultLabelBold}>Descuento ({resultado.descuento}%):</span>
                <span style={styles.resultValueBold}>-${resultado.valorDescuento.toLocaleString()}</span>
              </div>

              <div style={styles.totalBox}>
                <span style={styles.totalLabel}>TOTAL A PAGAR:</span>
                <span style={styles.totalValue}>${resultado.totalFinal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '40px 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  card: {
    maxWidth: '700px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    overflow: 'hidden'
  },
  header: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '30px',
    textAlign: 'center',
    color: 'white'
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '36px',
    fontWeight: 'bold'
  },
  subtitle: {
    margin: 0,
    fontSize: '16px',
    opacity: 0.9
  },
  formContainer: {
    padding: '40px'
  },
  inputGroup: {
    marginBottom: '25px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#374151',
    fontSize: '14px'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s',
    outline: 'none'
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    marginBottom: '30px'
  },
  buttonPrimary: {
    flex: 1,
    padding: '14px',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
  },
  buttonSecondary: {
    padding: '14px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: '#374151',
    backgroundColor: '#f3f4f6',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  tarifasBox: {
    backgroundColor: '#f0f4ff',
    padding: '20px',
    borderRadius: '12px',
    border: '2px solid #ddd6fe'
  },
  tarifasTitle: {
    margin: '0 0 15px 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#4c1d95'
  },
  tarifasGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '15px'
  },
  tarifaItem: {
    textAlign: 'center'
  },
  tarifaLabel: {
    margin: '0 0 5px 0',
    fontSize: '14px',
    color: '#6b7280',
    fontWeight: '500'
  },
  tarifaPrice: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#667eea'
  },
  resultContainer: {
    padding: '40px',
    backgroundColor: '#f9fafb',
    borderTop: '4px solid #10b981'
  },
  resultTitle: {
    margin: '0 0 25px 0',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1f2937'
  },
  resultList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  resultRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: '1px solid #e5e7eb'
  },
  resultLabel: {
    color: '#6b7280',
    fontSize: '15px'
  },
  resultValue: {
    fontWeight: '600',
    color: '#1f2937',
    fontSize: '15px'
  },
  resultLabelBold: {
    fontWeight: '600',
    fontSize: '15px'
  },
  resultValueBold: {
    fontWeight: '700',
    fontSize: '15px'
  },
  highlightRow: {
    backgroundColor: '#f3f4f6',
    padding: '12px 16px',
    margin: '0 -16px',
    borderRadius: '8px'
  },
  totalBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px 24px',
    borderRadius: '12px',
    marginTop: '15px'
  },
  totalLabel: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: '18px'
  },
  totalValue: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: '28px'
  }
};