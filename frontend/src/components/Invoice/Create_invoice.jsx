 function Create_invoice(){
    return(
        <div>
            <h1>Customer Information</h1>

            <div>
                <button>Existing Customer</button>
                <button>New Customer</button>
            </div>

            <div>
                <h2>Invoice Details</h2>

                <h3>Invoice Number</h3>
                <input type="text" placeholder="Invoice number" />

                <h3>Payment Terms</h3>
                <select>
                    <option>Due on Receipt</option>
                    <option>7 Days</option>
                    <option>14 Days</option>
                    <option>30 Days</option>
                </select>

                <h3>Currency</h3>
                <select>
                    <option>ZAR (South African Rand)</option>
                </select>

                <h3>Invoice Date</h3>
                <input type="date" />

                <h3>Due Date</h3>
                <input type="date" />
            </div>

            <div className="mt-6">
                <h2 className="text-lg font-semibold mb-4">Items</h2>

                {/* Table headings */}
                <div className="grid grid-cols-12 gap-3 mb-2">
                    <p className="col-span-5 text-sm font-medium">Description</p>
                    <p className="col-span-2 text-sm font-medium">Quantity</p>
                    <p className="col-span-2 text-sm font-medium">Unit Price</p>
                    <p className="col-span-3 text-sm font-medium">Amount</p>
                </div>

                {/* Item row */}
                <div className="grid grid-cols-12 gap-3 items-center">
                    <input
                        type="text"
                        placeholder="Describe the service"
                        className="col-span-5 border rounded-md p-2"
                    />

                    <input
                        type="number"
                        placeholder="1"
                        className="col-span-2 border rounded-md p-2"
                    />

                    <input
                        type="number"
                        placeholder="0.00"
                        className="col-span-2 border rounded-md p-2"
                    />

                    <div className="col-span-3 border rounded-md p-2 text-gray-500">
                        R0.00
                    </div>
                </div>

                {/* Add item button */}
                <button className="mt-4 text-blue-700 text-sm font-medium">
                    + Add Item
                </button>
            </div>

        </div> 
        

    )
 }

 export default Create_invoice