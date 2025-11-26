import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../../components/layout/AdminLayout";

export default function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3000/api/admin/dashboard');
      const data = await response.json();
      setDashboardData(data);
    } catch (err) {
      setError('Erro ao carregar dashboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="container">Carregando...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  const { sales, topProducts, lowStockProducts } = dashboardData;

  return (
    <AdminLayout title="Dashboard">
      <div className="grid grid-3 gap-3 mb-4">
        {/* Card de Vendas */}
        <div className="card">
          <h3>Vendas do Mês</h3>
          <div className="text-2xl font-bold">R$ {sales.totalSales.toFixed(2)}</div>
          <div className="text-sm text-muted">{sales.totalOrders} pedidos</div>
        </div>

        {/* Card de Produtos Mais Vendidos */}
        <div className="card">
          <h3>Produtos em Destaque</h3>
          <div className="text-2xl font-bold">{topProducts.length}</div>
          <div className="text-sm text-muted">top produtos</div>
        </div>

        {/* Card de Estoque Baixo */}
        <div className="card">
          <h3>Estoque Baixo</h3>
          <div className="text-2xl font-bold text-warning">{lowStockProducts.length}</div>
          <div className="text-sm text-muted">produtos com estoque crítico</div>
        </div>
      </div>

      {/* Seção de Produtos com Estoque Baixo */}
      <div className="card">
        <h3>Produtos com Estoque Baixo</h3>
        {lowStockProducts.length === 0 ? (
          <p className="text-muted">Nenhum produto com estoque baixo</p>
        ) : (
          <div className="table">
            <table>
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Marca</th>
                  <th>Estoque Atual</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map(product => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.brand}</td>
                    <td>
                      <span className="badge badge-warning">
                        {product.currentStock} unidades
                      </span>
                    </td>
                    <td>
                      <Link 
                        to={`/admin/products/${product.id}`}
                        className="btn btn-outline"
                      >
                        Gerenciar
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Botão para atualizar */}
      <div className="mt-3">
        <button 
          className="btn btn-primary"
          onClick={fetchDashboardData}
          disabled={loading}
        >
          {loading ? 'Atualizando...' : 'Atualizar Dashboard'}
        </button>
      </div>
    </AdminLayout>
  );
}