import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // CREATE & UPDATE
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return alert("Completa todos los campos");

    const priceNum = parseFloat(price.replace(",", "."));
    if (isNaN(priceNum) || priceNum <= 0) return alert("El precio debe ser mayor que 0");

    if (editingId === null) {
      // CREATE
      const newProduct: Product = { id: Date.now(), name: name.trim(), price: priceNum };
      setProducts([newProduct, ...products]);
    } else {
      // UPDATE
      setProducts(products.map(p => (p.id === editingId ? { ...p, name: name.trim(), price: priceNum } : p)));
      setEditingId(null);
    }

    setName("");
    setPrice("");
  };

  // EDIT
  const handleEdit = (product: Product) => {
    setName(product.name);
    setPrice(product.price.toString());
    setEditingId(product.id);
  };

  // DELETE
  const handleDelete = (id: number) => {
    if (!confirm("¿Eliminar este producto?")) return;
    setProducts(products.filter(p => p.id !== id));
  };

  // READ (mostrar la lista)
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>📦 Registro de Productos</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nombre del producto"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Precio"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button type="submit" style={{ padding: 10, borderRadius: 6, border: "none", background: "#111", color: "#fff" }}>
          {editingId === null ? "Guardar" : "Actualizar"}
        </button>
      </form>

      <h2>📋 Lista de productos</h2>
      {products.length === 0 ? (
        <p>No hay productos registrados</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {products.map((p) => (
            <li
              key={p.id}
              style={{
                marginBottom: 10,
                padding: 10,
                border: "1px solid #ddd",
                borderRadius: 6,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <strong>{p.name}</strong> — ${p.price}
              </div>
              <div>
                <button onClick={() => handleEdit(p)} style={{ marginRight: 8, padding: "6px 10px", borderRadius: 6 }}>
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  style={{ padding: "6px 10px", borderRadius: 6, background: "#b91c1c", color: "#fff", border: "none" }}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
