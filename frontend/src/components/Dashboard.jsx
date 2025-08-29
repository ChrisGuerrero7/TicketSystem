import { useState, useEffect } from 'react';
import { api } from '../services/api';
import RequestsByArea from './RequestsByArea';

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const response = await api.getDashboardMetrics();
      setMetrics(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las métricas');
      console.error('Error fetching metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
            <div className="mt-4">
              <button
                onClick={fetchMetrics}
                className="bg-red-600 text-white px-3 py-1 text-sm rounded hover:bg-red-700"
              >
                Reintentar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getPercentage = (value, total) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Resumen de métricas del sistema de tickets</p>
      </div>

      {/* Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-lg">📊</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total de Tickets</dt>
                  <dd className="text-lg font-medium text-gray-900">{metrics.totalTickets}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-lg">🟢</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Tickets Abiertos</dt>
                  <dd className="text-lg font-medium text-gray-900">{metrics.openTickets}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span className="text-yellow-600 text-lg">🟡</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">En Proceso</dt>
                  <dd className="text-lg font-medium text-gray-900">{metrics.inProgressTickets}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-lg">⚫</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Tickets Cerrados</dt>
                  <dd className="text-lg font-medium text-gray-900">{metrics.closedTickets}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribución por Estado */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Distribución por Estado</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Abiertos</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{metrics.openTickets}</span>
                <span className="text-sm text-gray-500">
                  ({getPercentage(metrics.openTickets, metrics.totalTickets)}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${getPercentage(metrics.openTickets, metrics.totalTickets)}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">En Proceso</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{metrics.inProgressTickets}</span>
                <span className="text-sm text-gray-500">
                  ({getPercentage(metrics.inProgressTickets, metrics.totalTickets)}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-yellow-500 h-2 rounded-full" 
                style={{ width: `${getPercentage(metrics.inProgressTickets, metrics.totalTickets)}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gray-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Cerrados</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{metrics.closedTickets}</span>
                <span className="text-sm text-gray-500">
                  ({getPercentage(metrics.closedTickets, metrics.totalTickets)}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gray-500 h-2 rounded-full" 
                style={{ width: `${getPercentage(metrics.closedTickets, metrics.totalTickets)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Distribución por Área */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Distribución por Área</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">DRM</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{metrics.areaDistribution.DRM}</span>
                <span className="text-sm text-gray-500">
                  ({getPercentage(metrics.areaDistribution.DRM, metrics.totalTickets)}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full" 
                style={{ width: `${getPercentage(metrics.areaDistribution.DRM, metrics.totalTickets)}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-purple-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">D&T</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{metrics.areaDistribution['D&T']}</span>
                <span className="text-sm text-gray-500">
                  ({getPercentage(metrics.areaDistribution['D&T'], metrics.totalTickets)}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full" 
                style={{ width: `${getPercentage(metrics.areaDistribution['D&T'], metrics.totalTickets)}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-indigo-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">RDFNO</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{metrics.areaDistribution.RDFNO}</span>
                <span className="text-sm text-gray-500">
                  ({getPercentage(metrics.areaDistribution.RDFNO, metrics.totalTickets)}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-500 h-2 rounded-full" 
                style={{ width: `${getPercentage(metrics.areaDistribution.RDFNO, metrics.totalTickets)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Distribución por Tipo */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Distribución por Tipo de Solicitud</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="w-6 h-6 bg-purple-500 rounded mr-2"></div>
              <span className="text-lg font-medium text-gray-900">Prefactibilidad</span>
            </div>
            <div className="text-3xl font-bold text-purple-600">{metrics.typeDistribution.prefactibilidad}</div>
            <div className="text-sm text-gray-500">
              {getPercentage(metrics.typeDistribution.prefactibilidad, metrics.totalTickets)}% del total
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="w-6 h-6 bg-blue-500 rounded mr-2"></div>
              <span className="text-lg font-medium text-gray-900">Factibilidad</span>
            </div>
            <div className="text-3xl font-bold text-blue-600">{metrics.typeDistribution.factibilidad}</div>
            <div className="text-sm text-gray-500">
              {getPercentage(metrics.typeDistribution.factibilidad, metrics.totalTickets)}% del total
            </div>
          </div>
        </div>
      </div>

      {/* Resumen */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-blue-900 mb-2">Resumen Ejecutivo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <p><strong>Total de tickets:</strong> {metrics.totalTickets}</p>
            <p><strong>Tasa de resolución:</strong> {getPercentage(metrics.closedTickets, metrics.totalTickets)}%</p>
          </div>
          <div>
            <p><strong>Tickets activos:</strong> {metrics.openTickets + metrics.inProgressTickets}</p>
            <p><strong>Área más activa:</strong> {
              Object.entries(metrics.areaDistribution).reduce((a, b) => 
                metrics.areaDistribution[a] > metrics.areaDistribution[b[0]] ? a : b[0], 
                Object.keys(metrics.areaDistribution)[0]
              )
            }</p>
          </div>
        </div>
      </div>

      {/* Solicitudes por Área */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Solicitudes por Área</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RequestsByArea area="DRM" />
          <RequestsByArea area="D&T" />
          <RequestsByArea area="RDFNO" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
