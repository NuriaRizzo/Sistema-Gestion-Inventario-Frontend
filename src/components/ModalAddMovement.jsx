import { useEffect, useState } from "react";

const ModalAddMovement = ({ isOpen, onClose, onSave }) => {
  const [form, setForm] = useState({
    tipoMovimiento: "",
    cantidad: "",
    fecha: "",
    observacion: "",
    id_usuario: "",
    id_producto: "",
  });

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  // Traer usuarios
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3000/users");
      const data = await res.json();
      setUsers(data.rows ?? data);
    } catch (err) {
      console.error("Error al traer usuarios:", err);
    }
  };

  // Traer productos
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/products");
      const data = await res.json();
      setProducts(data.rows ?? data);
    } catch (err) {
      console.error("Error al traer productos:", err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchUsers();
      fetchProducts();
      // Limpiar formulario cada vez que se abre
      setForm({
        tipoMovimiento: "",
        cantidad: "",
        fecha: "",
        observacion: "",
        id_usuario: "",
        id_producto: "",
      });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar campos obligatorios
    if (!form.tipoMovimiento || !form.id_producto || !form.id_usuario || !form.cantidad) {
      alert("Por favor completa todos los campos obligatorios");
      return;
    }

    // Convertir IDs y cantidad a enteros
    const payload = {
      ...form,
      id_producto: parseInt(form.id_producto),
      id_usuario: parseInt(form.id_usuario),
      cantidad: parseInt(form.cantidad),
    };

    try {
      const res = await fetch("http://localhost:3000/movements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Movimiento registrado correctamente");
        onSave(data.movimiento || data); // devuelve el movimiento creado
        onClose();
        // Limpiar formulario
        setForm({
          tipoMovimiento: "",
          cantidad: "",
          fecha: "",
          observacion: "",
          id_usuario: "",
          id_producto: "",
        });
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Error al registrar movimiento:", error);
      alert("Error al registrar movimiento");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-10 backdrop-blur-md">
      <div className="bg-white p-6 rounded w-[650px] shadow-lg">
        
        <h2 className="text-xl font-bold mb-4 text-center">
          Registrar Movimiento
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

          <select
            name="tipoMovimiento"
            value={form.tipoMovimiento}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Seleccione tipo</option>
            <option value="Entrada">Entrada</option>
            <option value="Salida">Salida</option>
          </select>

          <select
            name="id_producto"
            value={form.id_producto}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Seleccione producto</option>
            {products.map((p) => (
              <option key={p.id_producto} value={p.id_producto}>
                {p.nombreproducto}
              </option>
            ))}
          </select>

          <select
            name="id_usuario"
            value={form.id_usuario}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Seleccione usuario</option>
            {users.map((u) => (
              <option key={u.id_usuario} value={u.id_usuario}>
                {u.nombre}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="cantidad"
            placeholder="Cantidad"
            value={form.cantidad}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            name="observacion"
            placeholder="Observación"
            value={form.observacion}
            onChange={handleChange}
            className="border p-2 rounded col-span-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Botón Guardar */}
          <button
            type="submit"
            className="bg-blue-400 text-white py-2 rounded hover:bg-blue-600 transition col-span-2 cursor-pointer"
          >
            Guardar
          </button>
        </form>

        <button
          className="mt-3 w-full py-2 bg-gray-400 hover:bg-gray-500 text-white rounded transition cursor-pointer"
          onClick={onClose}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

