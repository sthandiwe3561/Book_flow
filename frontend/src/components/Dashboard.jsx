function Dashboard(){ 
   return (
        // Dashboard content goes here
         <main className="main-content">

            <h1 className="text-3xl font-bold text-blue-800">Dashboard</h1>
            <p>Welcome to Book_flow. Manage your business finances in one place.</p>

            <section class="dashboard-section">

                <h2>Invoice Management</h2>

                <p>Create and manage invoices for your customers.</p>

                <a href="create_invoice.html" class="create-button">
                    + Create Invoice
                </a>

            </section>

        </main>
    )
}
export default Dashboard