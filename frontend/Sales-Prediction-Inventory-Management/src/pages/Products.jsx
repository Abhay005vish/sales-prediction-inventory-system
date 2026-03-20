import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

  // Fetch Products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
  try {
    const res = await API.get("/products");

    console.log("API DATA:", res.data); // 👈 ADD THIS LINE

    setProducts(res.data || []);
  } catch (err) {
    console.log("API ERROR:", err);
  }
};

  // Add Product
  const handleAdd = async () => {
    try {
      await API.post("/products", form);
      setForm({ name: "", price: "", stock: "" });
      fetchProducts();
    } catch (err) {
      console.log("Error adding product:", err);
    }
  };

  // Delete Product
  const handleDelete = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.log("Error deleting:", err);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen p-4">

      <Sidebar />

      <div className="flex-1 ml-4 bg-white rounded-3xl p-6">

        <h1 className="text-xl font-bold mb-6">📦 Products</h1>

        {/* ADD FORM */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <input
            className="p-2 border rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="p-2 border rounded"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            className="p-2 border rounded"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />

          <button
            onClick={handleAdd}
            className="bg-black text-white rounded-lg"
          >
            Add
          </button>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-center">

            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-4 text-gray-500">
                    No products found
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="border-b">

                    <td className="p-3">{p.name}</td>
                    <td>₹{p.price}</td>

                    <td className={p.stock < 10 ? "text-red-500 font-bold" : ""}>
                      {p.stock}
                    </td>

                    <td>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default Products;