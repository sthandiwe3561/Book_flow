import { Link } from 'react-router-dom'

function Sidebar() {
    return (
        // Your JSX goes here
        <aside className="sticky top-0 h-screen w-60 shrink-0 bg-[#163b65] text-white px-5 py-[25px]">
            <h2 className="text-2xl mb-10">Book_flow</h2>
            <nav>

                <Link
                    to="/"
                    className="block text-white no-underline px-3 py-3.5 mb-2 rounded-md"
                >
                    Dashboard
                </Link>
               
                <Link
                    to="/Invoice"
                    className="block text-white no-underline px-3 py-3.5 mb-2 rounded-md"
                >
                    Invoices
                </Link>


                <a href="#"
                className="block text-white no-underline px-3 py-3.5 mb-2 rounded-md"
                >Customers</a>

                <a href="#"
                className="block text-white no-underline px-3 py-3.5 mb-2 rounded-md"
                >Income</a>

                <a href="#" 
                className="block text-white no-underline px-3 py-3.5 mb-2 rounded-md"
                >Expenses</a>
            </nav>
        </aside>
    )
}

export default Sidebar