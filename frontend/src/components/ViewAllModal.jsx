import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

export default function ViewAllModal({ isOpen, onClose, title, data = [], columns = [], searchPlaceholder = 'Search...' }) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  // Perform filtering based on search query
  const filteredData = data.filter(row => {
    return Object.values(row).some(val => 
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.45)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 15000,
      padding: '2rem',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }} onClick={onClose}>
      <div style={{
        background: '#fff',
        width: '100%',
        maxWidth: '850px',
        maxHeight: '80vh',
        borderRadius: 16,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: '1px solid #e2e8f0'
      }} onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#fff'
        }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>{title}</h3>
            <span style={{ fontSize: '0.74rem', color: '#64748b' }}>Showing {filteredData.length} of {data.length} records</span>
          </div>
          <button onClick={onClose} style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: '#94a3b8',
            transition: 'color 0.15s',
            lineHeight: 1
          }} onMouseEnter={e => e.target.style.color = '#0F172A'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>×</button>
        </div>

        {/* Modal Search Bar */}
        <div style={{ padding: '1rem 1.5rem', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '360px' }}>
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 1rem 0.5rem 2.2rem',
                border: '1px solid #cbd5e1',
                borderRadius: 8,
                fontSize: '0.82rem',
                outline: 'none',
                background: '#fff',
                transition: 'border-color 0.15s'
              }}
              onFocus={e => e.target.style.borderColor = '#6D28D9'}
              onBlur={e => e.target.style.borderColor = '#cbd5e1'}
            />
            <FiSearch style={{
              position: 'absolute',
              left: '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8',
              fontSize: '0.9rem'
            }} />
          </div>
        </div>

        {/* Modal Content - Table Scrollable Area */}
        <div style={{ overflow: 'auto', flex: 1, padding: '0 0.5rem' }}>
          {filteredData.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
              No matches found for "{searchQuery}"
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0', background: '#fff' }}>
                  {columns.map((col, index) => (
                    <th key={index} style={{
                      padding: '0.9rem 1rem',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: '#475569',
                      letterSpacing: '0.05em'
                    }}>{col.header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row, rowIndex) => (
                  <tr key={rowIndex} style={{
                    borderBottom: '1px solid #f1f5f9',
                    background: rowIndex % 2 === 0 ? '#fff' : '#f8fafc',
                    transition: 'background-color 0.15s'
                  }} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f1f5f9'} onMouseLeave={e => e.currentTarget.style.backgroundColor = rowIndex % 2 === 0 ? '#fff' : '#f8fafc'}>
                    {columns.map((col, colIndex) => {
                      const cellValue = typeof col.accessor === 'function' ? col.accessor(row) : row[col.accessor];
                      return (
                        <td key={colIndex} style={{
                          padding: '0.85rem 1rem',
                          fontSize: '0.8rem',
                          color: '#334155',
                          whiteSpace: 'nowrap'
                        }}>
                          {cellValue}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'flex-end',
          background: '#fff'
        }}>
          <button onClick={onClose} style={{
            padding: '0.45rem 1.1rem',
            background: '#f1f5f9',
            color: '#334155',
            border: 'none',
            borderRadius: 6,
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'background-color 0.15s'
          }} onMouseEnter={e => e.target.style.backgroundColor = '#e2e8f0'} onMouseLeave={e => e.target.style.backgroundColor = '#f1f5f9'}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
