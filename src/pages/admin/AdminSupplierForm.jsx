import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSupplier, createSupplier, updateSupplier } from "../../api/suppliers";

function unwrapObj(res) {
  if (res?.data && !Array.isArray(res.data)) return res.data;
  return res;
}

export default function AdminSupplierForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    cnpj: "",
    isActive: true
  });

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      loadSupplier();
    }
  }, [id]);

  async function loadSupplier() {
    try {
      setLoading(true);
      const supplier = unwrapObj(await getSupplier(id));
      setForm({
        name: supplier.name || "",
        email: supplier.email || "",
        phone: supplier.phone || "",
        address: supplier.address || "",
        cnpj: supplier.cnpj || "",
        isActive: supplier.isActive !== false
      });
    } catch (e) {
      console.error(e);
      setErr(e?.response?.data?.error || e?.message || "Falha ao carregar fornecedor.");
    } finally {
      setLoading(false);
    }
  }

  async function save(e) {
    e.preventDefault();
    try {
      setMsg("");
      setErr("");

      if (!form.name?.trim()) throw new Error("Nome é obrigatório.");
      if (!form.email?.trim()) throw new Error("Email é obrigatório.");

      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone?.trim() || null,
        address: form.address?.trim() || null,
        cnpj: form.cnpj?.trim() || null,
        isActive: form.isActive
      };

      if (isEdit) {
        await updateSupplier(id, payload);
        setMsg("Fornecedor atualizado com sucesso!");
      } else {
        const created = unwrapObj(await createSupplier(payload));
        nav(`/admin/suppliers/${created.id}`);
      }
    } catch (e) {
      console.error(e);
      setErr(e?.response?.data?.error || e?.message || "Falha ao salvar fornecedor.");
    }
  }

  if (loading) return <div style={{ padding: 16 }}>Carregando…</div>;

  return (
    <div style={{ padding: 16, maxWidth: 600 }}>
      <h2>{isEdit ? "Editar" : "Novo"} Fornecedor</h2>

      <form onSubmit={save} style={{ display: "grid", gap: 12 }}>
        <div>
          <label className="form-label">Nome *</label>
          <input
            className="form-control"
            placeholder="Nome do fornecedor"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="form-label">Email *</label>
          <input
            className="form-control"
            type="email"
            placeholder="email@fornecedor.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="form-label">Telefone</label>
          <input
            className="form-control"
            placeholder="(11) 99999-9999"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div>
          <label className="form-label">Endereço</label>
          <textarea
            className="form-control"
            placeholder="Endereço completo"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            rows={3}
          />
        </div>

        <div>
          <label className="form-label">CNPJ</label>
          <input
            className="form-control"
            placeholder="00.000.000/0000-00"
            value={form.cnpj}
            onChange={(e) => setForm({ ...form, cnpj: e.target.value })}
          />
        </div>

        <div>
          <label className="form-checkbox">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            <span className="ml-2">Fornecedor ativo</span>
          </label>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-primary" type="submit">
            {isEdit ? "Atualizar" : "Criar"} Fornecedor
          </button>
          <button
            className="btn btn-outline"
            type="button"
            onClick={() => nav("/admin/suppliers")}
          >
            Voltar
          </button>
        </div>
      </form>

      {err && <div className="alert alert-error mt-3">{err}</div>}
      {msg && <div className="alert alert-success mt-3">{msg}</div>}
    </div>
  );
}