function Sidebar() {
    return (
        // Your JSX goes here
         <aside className="sidebar">
            <h2 className="logo">Book_flow</h2>
            <nav>
                <a href="index.html">Dashboard</a>
                <a href="create_invoice.html">Invoices</a>
                <a href="#">Customers</a>
                <a href="#">Income</a>
                <a href="#">Expenses</a>
            </nav>
        </aside>
    )
}

export default Sidebar