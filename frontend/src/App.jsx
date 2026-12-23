
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Invoice_management from './components/Invoice/Invoice_management'

function App() {
    return (
        <BrowserRouter>
            <div className="flex min-h-screen">
                <Sidebar />
            <Routes>
                <Route path='/' element={<Dashboard/>} />
                <Route path='/Invoice' element={<Invoice_management/>} />               
             </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App