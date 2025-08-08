import React, { useState } from 'react';
import { apiClient } from '../api/apiClient';

type Transaction = {
  id: number;
  fondoId: number;
  tipo: 'APERTURA' | 'CANCELACION';
  fecha: string;
  nombreFondo: string;
  montoMinimo: number;
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleString('es-ES', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });

const TransactionHistory: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.get<Transaction[]>(`${import.meta.env.VITE_API_URL}/fondos/transacciones`);
      setTransactions(res.data);
    } catch {
      setError('Error al cargar el historial.');
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-3xl mx-auto mt-8">
      <div className="flex items-center mb-6">
        <div className="bg-indigo-500 rounded-full p-3 mr-4">
          <svg width="32" height="32" fill="white" viewBox="0 0 24 24"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Historial de Transacciones</h2>
          <p className="text-gray-500">Consulta tus movimientos recientes</p>
        </div>
      </div>
      <button
        onClick={fetchTransactions}
        className="mb-4 px-6 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-semibold hover:from-indigo-600 hover:to-blue-500 transition"
        disabled={loading}
      >
        {loading ? 'Actualizando...' : 'Actualizar historial'}
      </button>
      {error && <div className="text-red-500 mb-4 text-center">{error}</div>}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Fondo</th>
              <th className="px-4 py-2">Tipo</th>
              <th className="px-4 py-2">Fecha</th>
              <th className="px-4 py-2">Monto Mínimo</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                  No hay transacciones para mostrar.
                </td>
              </tr>
            ) : (
              transactions.map(tx => (
                <tr key={tx.id} className="border-b">
                  <td className="px-4 py-2">{tx.id}</td>
                  <td className="px-4 py-2">{tx.nombreFondo}</td>
                  <td className="px-4 py-2">{tx.tipo}</td>
                  <td className="px-4 py-2">{formatDate(tx.fecha)}</td>
                  <td className="px-4 py-2">${tx.montoMinimo}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;