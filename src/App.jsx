import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProductProvider } from './context/ProductContext'
import MainLayout from './components/MainLayout'
import HomePage from './pages/HomePage'
import ProductDetailPage from './pages/ProductDetailPage'
import AddProductPage from './pages/AddProductPage'

function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="produk/:id" element={<ProductDetailPage />} />
            <Route path="tambah" element={<AddProductPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProductProvider>
  )
}

export default App
