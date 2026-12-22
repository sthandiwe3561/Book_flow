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
        </div>
    )
}

export default Invoice_management