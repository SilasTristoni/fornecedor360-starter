import { useEffect, useState } from "react";
import { Layout } from "./components/Layout.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { Suppliers } from "./pages/Suppliers.jsx";
import { SupplierDetail } from "./pages/SupplierDetail.jsx";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedSupplierId, setSelectedSupplierId] = useState(null);

  useEffect(() => {
    document.title = "Fornecedor 360";
  }, []);

  function openSupplier(id) {
    setSelectedSupplierId(id);
    setPage("detail");
  }

  return (
    <Layout page={page} setPage={setPage}>
      {page === "dashboard" && <Dashboard openSupplier={openSupplier} />}
      {page === "suppliers" && <Suppliers openSupplier={openSupplier} />}
      {page === "detail" && (
        <SupplierDetail
          supplierId={selectedSupplierId}
          back={() => setPage("suppliers")}
        />
      )}
    </Layout>
  );
}
