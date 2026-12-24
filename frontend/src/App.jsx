
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Invoice_management from './components/Invoice/Invoice_management'
import Dashboard from './components/Dashboard'
import Create_invoice from './components/Invoice/Create_invoice'

function App() {
    return (
        <BrowserRouter>
            <div className="flex min-h-screen">
                <Sidebar />
            <Routes>
                <Route path='/' element={<Dashboard/>} />
                <Route path='/Invoice' element={<Invoice_management/>} /> 
                <Route path='/create-invoice' element={<Create_invoice/>}  />           
             </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App