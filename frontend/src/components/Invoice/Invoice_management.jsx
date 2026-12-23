function Invoice_management(){
    return(
        <div>
        <h1>Invoice Management</h1>
        <p>Manage your business invoices</p>
        <button>Create Invoice</button>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        <div className="bg-white p-5 rounded-lg shadow-sm">
         <h2>Total Invoices</h2>
         <p>0</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm">
        <h2>Paid Invoices</h2>
        <p>0</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm">
        <h2>Unpaid Invoices</h2>
        <p>0</p>
        </div>

         <div className="bg-white p-5 rounded-lg shadow-sm">
        <h2>Outstanding Amount</h2>
        <p>R0,00</p>
        </div>
</div>

<div className="bg-white p-6 rounded-lg shadow-sm mt-8">
    <h2 className="text-lg font-semibold mb-5">Recent Invoices</h2>

    <table className="w-full text-left text-sm">
        <thead>
            <tr className="border-b border-gray-200 text-gray-500">
                <th className="p-3">Invoice No.</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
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
            </tr>
        </tbody>
    </table>
</div>
        </div>
    )
}

export default Invoice_management