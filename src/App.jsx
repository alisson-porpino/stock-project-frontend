import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Products from './pages/Products';
import RawMaterials from './pages/RawMaterials';
import ProductDetails from './pages/ProductDetails';
import Suggestions from './pages/Suggestions';

/**
 * App Component — the root of the application.
 *
 * ROUTING EXPLAINED:
 * BrowserRouter — enables URL-based navigation (like a real multi-page site).
 * Routes — container for all route definitions.
 * Route — maps a URL path to a component.
 *
 * The "/" path uses <Navigate> to redirect to "/products" by default.
 *
 * Layout uses <Outlet /> which renders the matched child route.
 * So visiting "/products" renders: Layout → Products inside it.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/products" replace />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetails />} />
          <Route path="raw-materials" element={<RawMaterials />} />
          <Route path="suggestions" element={<Suggestions />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
