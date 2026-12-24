import { Link } from 'react-router-dom'

function Invoice_management(){
    return(
    <div className="flex-1 bg-[#f4f7fb] p-8">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Invoice Management
                </h1>
                <p className="text-gray-500 mt-1">
                    Manage your business invoices
                </p>
            </div>

            <Link
                to="/create-invoice"
                className="bg-[#163b65] text-white px-5 py-3 rounded-md hover:bg-[#102d4d]"
            >
                + Create Invoice
            </Link>

        </div>
            
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            <div className="bg-white p-5 rounded-lg shadow-sm">
                <h2 className="text-sm text-gray-500 font-medium">Total Invoices</h2>
                <p className="text-2xl font-bold text-gray-800 mt-2">0</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm">
                <h2  className="text-sm text-gray-500 font-medium">Paid Invoices</h2>
                <p className="text-2xl font-bold text-gray-800 mt-2">0</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm">
                <h2  className="text-sm text-gray-500 font-medium">Unpaid Invoices</h2>
                <p className="text-2xl font-bold text-gray-800 mt-2">0</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm">
                <h2  className="text-sm text-gray-500 font-medium">Outstanding Amount</h2>
                <p className="text-2xl font-bold text-gray-800 mt-2">R0,00</p>
            </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm mt-8">
            <h2 className="text-lg font-semibold mb-5">Recent Invoices</h2>

            <div className="flex items-center gap-3 mb-5">

                {/* Search */}
                <div className="flex-1 relative">
                    <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>

                    <input
                        type="text"
                        placeholder="Search invoice or customer..."
                        className="w-full border border-gray-200 rounded-md pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-200"
                    />
                </div>

                {/* Filter */}
                <select className="border border-gray-200 rounded-md px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-blue-200">
                    <option value="all">All Invoices</option>
                    <option value="paid">Paid</option>
                    <option value="unpaid">Unpaid</option>
                    <option value="partial">Partially Paid</option>
                </select>
            </div>

            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b border-gray-200 text-gray-500">
                        <th className="p-3">Invoice No.</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Amount</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td className="p-3 text-gray-800 font-medium">INV-002</td>
                        <td className="p-3 text-gray-600">Sipho</td>
                        <td className="p-3 text-gray-600">17 Dec 2026</td>
                        <td className="p-3 text-gray-800 font-semibold">R2,500.00</td>
                        <td className="p-3">
                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium">
                                Unpaid
                            </span>
                        </td>
                        <td className="p-3">
                            <div className="flex items-center gap-2">
                                <button
                                    title="View invoice"
                                    className="p-2 rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100"
                                >
                                    <i className="fa-solid fa-eye"></i>
                                </button>

                                <button
                                    title="Edit invoice"
                                    className="p-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200"
                                >
                                    <i className="fa-solid fa-pen-to-square"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
    )
}

export default Invoice_management