import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route} from 'react-router'
import './App.css'
import Layout from './components/Layout'
import ProductForm from './components/ProductForm'
import ProductListPage from './pages/ProductListPage'
import NewProductPage from './pages/NewProductPage'
import EditProductPage from './pages/EditProductPage'

function App() {

  const [products,setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    cargarProductos();
  },[])


  const cargarProductos = async () => {
    try {
      setLoading(true);
      setError(true);
      const response = await fetch("https://dummyjson.com/products");
      if(!response.ok){
        throw new Error(`ERROR HTTP: ${response.status}`)
      }else{
        const data = await response.json();
        setProducts(data.products);
      }
    } catch (error) {
      setError(error);
      console.error('Error detallado:' ,error);
    }
    finally{
      setLoading(false);
    }
  };


  return(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout products = {products} setProducts = {setProducts} error = {error} setError = {setError}  loading = {loading} setLoading = {setLoading}/>}>
          <Route index element={<ProductListPage/>}/>
          <Route path='/new' element={<NewProductPage/>}/>
          <Route path='/edit/:productId' element={<EditProductPage/>}/>
          <Route path='*'/>
        </Route> 
      </Routes>
    </BrowserRouter>
  )
}

export default App
