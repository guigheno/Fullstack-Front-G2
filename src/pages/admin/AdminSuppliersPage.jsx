import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminLayout from "../../components/layout/AdminLayout";
import { listSuppliers, deleteSupplier } from "../../api/suppliers";

const toArray = (res) => {
  if (Array.isArray(res)) return res;
  if (res?.data && Array.isArray(res.data)) return res.data;
  if (res?.data?.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
};

export default function AdminSuppliersPage() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");

  async function fetchSuppliers() {
    try {
      setLoading(true);
      setErr("");
      const params = search ? { name: search } : {};
      const data = await listSuppliers(params);
      setSuppliers(toArray(data));
    } catch (e) {
      console.error(e);
      setErr(e?.response?.data?.error || e?.message || "Erro ao carregar fornecedores.");
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSuppliers();
  }, [search]);

  async function handleDelete(id, name) {
    if (!confirm(`Tem certeza que deseja excluir o fornecedor "${name}"?`)) return;
    try {
      await deleteSupplier(id);
      await fetchSuppliers();
    } catch (e) {
      alert(e?.response?.data?.error || e?.message || "Falha ao excluir fornecedor.");
    }
  }

  const actions = (
    <Link className="btn btn-primary" to="/admin/suppliers/new">
      Novo Fornecedor
    </Link>
  );

  return (
    <AdminLayout title="Fornecedores" actions={actions}>
      <div className="mb-3">
        <input
          className="form-control"
          placeholder="Buscar fornecedor por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {err && <div className="alert alert-error mb-2">{err}</div>}
      {loading && <div className="spinner" />}

      {!loading && (
        <div className="table">
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>CNPJ</th>
                <th>Status</th>
                <th>Produtos</th>
                <th className="text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier.id}>
                  <td>{supplier.name}</td>
                  <td>{supplier.email}</td>
                  <td>{supplier.phone || "-"}</td>
                  <td>{supplier.cnpj || "-"}</td>
                  <td>
                    {supplier.isActive ? (
                      <span className="badge badge-success">Ativo</span>
                    ) : (
                      <span className="badge badge-danger">Inativo</span>
                    )}
                  </td>
                  <td>
                    <span className="badge badge-outline">
                      {supplier.products?.length || 0} produtos
                    </span>
                  </td>
                  <td className="text-right">
                    <Link 
                        className="btn btn-outline" 
                        to={`/admin/suppliers/${supplier.id}`}
                    >
                        Editar
                    </Link>
                    <button
                        className="btn btn-danger ml-2"
                        onClick={() => handleDelete(supplier.id, supplier.name)}
                        disabled={supplier.products?.length > 0}
                        title={supplier.products?.length > 0 ? "Não é possível excluir fornecedor com produtos vinculados" : ""}
                    >
                        Excluir
                    </button>
                    </td>
                </tr>
              ))}

              {!suppliers.length && (
                <tr>
                  <td colSpan={7}>
                    <div className="p-2 text-center">
                      {search ? "Nenhum fornecedor encontrado." : "Nenhum fornecedor cadastrado."}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}