import Sidebar from "../components/Sidebar";
import CustomLineChart from "../components/LineChart";
import ProgressCircle from "../components/ProgressCircle";
import { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [totalSales, setTotalSales] = useState(0);
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [topProduct, setTopProduct] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const sales = await API.get("/dashboard/total-sales");
      const prod = await API.get("/products");
      const low = await API.get("/dashboard/low-stock");
      const top = await API.get("/dashboard/top-product");

      setTotalSales(sales?.data?.totalSales || 0);
      setProducts(prod?.data || []);
      setLowStock(low?.data || []);
      setTopProduct(top?.data?.[0] || null);

      console.log("Dashboard Data:", {
        sales: sales.data,
        products: prod.data,
        lowStock: low.data,
        top: top.data,
      });

    } catch (err) {
      console.log("Dashboard API ERROR:", err);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen p-4">

      <Sidebar />

      <div className="flex-1 ml-4 bg-white rounded-3xl p-6">

        <h1 className="text-xl font-bold mb-6">
          📊 Sales Dashboard
        </h1>

        {/* TOP CARDS */}
        <div className="grid grid-cols-4 gap-4">

          <div className="bg-black text-white p-5 rounded-xl">
            <p>Total Sales</p>
            <h1 className="text-2xl font-bold">₹{totalSales}</h1>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl">
            <p>Total Products</p>
            <h1 className="text-2xl font-bold">{products.length}</h1>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl">
            <p>Low Stock</p>
            <h1 className="text-2xl font-bold">{lowStock.length}</h1>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl">
            <p>Top Product</p>
            <h1 className="text-lg font-bold">
              {topProduct ? topProduct.totalSold : 0} sold
            </h1>
          </div>

        </div>

        {/* GRAPH + PROGRESS */}
        <div className="grid grid-cols-2 gap-4 mt-6">

          <div className="bg-white p-5 rounded-xl shadow">
            <p className="mb-2">📈 Sales Trend</p>
            <CustomLineChart />
          </div>

          <div className="bg-white p-5 rounded-xl shadow flex flex-col items-center">
            <p>📊 Monthly Progress</p>
            <ProgressCircle value={30} />
          </div>

        </div>

        {/* LOW STOCK ALERT */}
        <div className="mt-6 bg-white p-5 rounded-xl shadow">
          <p className="mb-3">⚠ Low Stock Products</p>

          {lowStock.length === 0 ? (
            <p className="text-gray-400">No low stock items</p>
          ) : (
            lowStock.map((item) => (
              <div key={item._id} className="flex justify-between border-b py-2">
                <span>{item.name}</span>
                <span className="text-red-500">{item.stock}</span>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;