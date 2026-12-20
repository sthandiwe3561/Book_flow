function Dashboard(){ 
   return (
        // Dashboard content goes here
         <main className="flex-1 bg-[#f4f7fb] p-8">

         <h1>Book_flow Dashboard</h1>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            <div className="bg-white p-5 rounded-xl shadow-sm">

            <h2 className="text-sm font-medium text-gray-500">Total Income</h2>
            <p className="text-2xl font-bold text-gray-800 mt-2">R0.00</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm">

            <h2 className="text-sm font-medium text-gray-500">Total Expenses</h2>
            <p className="text-2xl font-bold text-gray-800 mt-2">R0.00</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm">
            <h2 className="text-sm font-medium text-gray-500">Outstanding Invoices</h2>
            <p className="text-2xl font-bold text-gray-800 mt-2">0</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm">
            <h2 className="text-sm font-medium text-gray-500">Total Customers</h2>
            <p className="text-2xl font-bold text-gray-800 mt-2">0</p>
            </div>
         </div>
         <div>
           <div className="mt-10">
    <h2 className="text-xl font-semibold text-gray-800 mb-5">
        Recent Transactions
    </h2>

    <div className="bg-white rounded-xl shadow-sm p-5">
        <table className="w-full text-left">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Type</th>
                    <th>Amount</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td>15 Dec 2026</td>
                    <td>Garden maintenance</td>
                    <td>Income</td>
                    <td>R1,500.00</td>
                </tr>
            </tbody>
        </table>
    </div>
</div>

            <h3>Recent Invoices</h3>
            <p>None Available</p>
         </div>

        </main>
    )
}
export default Dashboard