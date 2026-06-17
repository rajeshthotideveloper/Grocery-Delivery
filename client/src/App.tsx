import {Toaster} from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import AppLayout from './pages/AppLayout'
import { Home } from 'lucide-react'
import Products from './pages/Products'
import SearchResults from './pages/SearchResults'
import FlashDeals from './pages/FlashDeals'
import Checkout from './pages/Checkout'
import OrderTracking from './pages/OrderTracking'
import MyOrders from './pages/MyOrders'
import ProductPage from './pages/ProductPage'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
    <>
    <Toaster position='top-right' toastOptions={{duration:3000, style:{
      background: '#1B3022' , color:'#fff', border:'12px', fontSize:'14px'
    }}}/>

    <Routes>
      {/* Auth pages - No Navbar / Footer */}

      <Route path='/login' element={<Login/>}/>

      {/* Main pages - with Navbar / Footer */}

      <Route path='/' element={<AppLayout/>}>

        <Route index element={<Home/>}/>
        <Route path='products' element={<Products/>}/>
        <Route path='products/:id' element={<ProductPage/>}/>
        <Route path='search' element={<SearchResults/>}/>
        <Route path='deals' element={<FlashDeals/>}/>
        <Route path='search' element={<SearchResults/>}/>

      <Route element={<ProtectedRoute/>}>
        <Route path='checkout' element={<Checkout/>}/>
        <Route path='orders' element={<MyOrders/>}/>
        <Route path='order/:id' element={<OrderTracking/>}/>
        <Route path='checkout' element={<Checkout/>}/>
      </Route>
      </Route>
    </Routes>
    </>
  )
}

export default App