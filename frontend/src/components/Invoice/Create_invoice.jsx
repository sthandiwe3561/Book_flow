 function Create_invoice() {
    return (
        <div className="flex-1 bg-[#f4f7fb] p-8">

            {/* Page Heading */}
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Create Invoice
            </h1>

            {/* Main Page Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Customer Information */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Customer Information
                        </h2>

                        <div className="flex gap-3">
                            <button
                                type="button"
                                className="px-4 py-2 rounded-md bg-[#163b65] text-white"
                            >
                                Existing Customer
                            </button>

                            <button
                                type="button"
                                className="px-4 py-2 rounded-md border border-gray-200 text-gray-700 hover:bg-gray-50"
                            >
                                New Customer
                            </button>
                        </div>
                    </div>

                    {/* Invoice Details */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Invoice Details
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Invoice Number
                                </label>
                                <input
                                    type="text"
                                    placeholder="Invoice number"
                                    className="w-full border border-gray-200 rounded-md p-2.5"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Payment Terms
                                </label>
                                <select className="w-full border border-gray-200 rounded-md p-2.5 bg-white">
                                    <option>Due on Receipt</option>
                                    <option>7 Days</option>
                                    <option>14 Days</option>
                                    <option>30 Days</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Currency
                                </label>
                                <select className="w-full border border-gray-200 rounded-md p-2.5 bg-white">
                                    <option>ZAR (South African Rand)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Invoice Date
                                </label>
                                <input
                                    type="date"
                                    className="w-full border border-gray-200 rounded-md p-2.5"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Due Date
                                </label>
                                <input
                                    type="date"
                                    className="w-full border border-gray-200 rounded-md p-2.5"
                                />
                            </div>

                        </div>
                    </div>

                    {/* Items */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Items
                        </h2>

                        <div className="grid grid-cols-12 gap-3 mb-2">
                            <p className="col-span-5 text-sm font-medium text-gray-700">
                                Description
                            </p>
                            <p className="col-span-2 text-sm font-medium text-gray-700">
                                Quantity
                            </p>
                            <p className="col-span-2 text-sm font-medium text-gray-700">
                                Unit Price
                            </p>
                            <p className="col-span-3 text-sm font-medium text-gray-700">
                                Amount
                            </p>
                        </div>

                        <div className="grid grid-cols-12 gap-3 items-center">
                            <input
                                type="text"
                                placeholder="Describe the service"
                                className="col-span-5 min-w-0 border border-gray-200 rounded-md p-2"
                            />

                            <input
                                type="number"
                                placeholder="1"
                                className="col-span-2 min-w-0 border border-gray-200 rounded-md p-2"
                            />

                            <input
                                type="number"
                                placeholder="0.00"
                                className="col-span-2 min-w-0 border border-gray-200 rounded-md p-2"
                            />

                            <div className="col-span-3 border border-gray-200 rounded-md p-2 text-gray-500">
                                R0.00
                            </div>
                        </div>

                        <button
                            type="button"
                            className="mt-4 text-blue-700 text-sm font-medium hover:text-blue-900"
                        >
                            + Add Item
                        </button>
                    </div>


                    {/* Notes and Attachments */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">

                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Notes and Attachments
                        </h2>

                        {/* Notes */}
                        <div className="mb-5">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Notes
                            </label>

                            <textarea
                                rows="4"
                                placeholder="Add any additional information or payment instructions..."
                                className="w-full border border-gray-200 rounded-md p-3 outline-none focus:ring-2 focus:ring-blue-200 resize-none"
                            ></textarea>
                        </div>

                        {/* Attachments */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Attachments
                            </label>

                            <input
                                type="file"
                                multiple
                                className="w-full border border-gray-200 rounded-md p-3 text-sm text-gray-600"
                            />

                            <p className="text-xs text-gray-400 mt-2">
                                You can attach supporting documents to this invoice.
                            </p>
                        </div>

                    </div>


                </div>



                {/* Right Column */}
                <div className="lg:col-span-1">

                    {/* Invoice Summary */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">

                        <h2 className="text-lg font-semibold text-gray-800 mb-6">
                            Invoice Summary
                        </h2>

                        {/* Subtotal */}
                        <div className="flex justify-between mb-4">
                            <p className="text-sm text-gray-600">Subtotal</p>
                            <p className="text-sm font-medium text-gray-800">
                                R0.00
                            </p>
                        </div>

                        {/* Discount */}
                        <div className="flex justify-between mb-4">
                            <p className="text-sm text-gray-600">Discount</p>
                            <p className="text-sm font-medium text-gray-800">
                                R0.00
                            </p>
                        </div>

                        <hr className="border-gray-200 my-4" />

                        {/* Grand Total */}
                        <div className="flex justify-between items-center mb-6">
                            <p className="font-semibold text-gray-800">
                                Grand Total
                            </p>
                            <p className="text-xl font-bold text-[#163b65]">
                                R0.00
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">

                            <button
                                type="button"
                                className="w-full bg-[#163b65] text-white py-3 rounded-md font-medium hover:bg-[#102d4d]"
                            >
                                Save as Draft
                            </button>

                            <button
                                type="button"
                                className="w-full border border-gray-200 text-gray-700 py-3 rounded-md font-medium hover:bg-gray-50"
                            >
                                Preview Invoice
                            </button>

                            <button
                                type="button"
                                className="w-full bg-blue-50 text-[#163b65] py-3 rounded-md font-medium hover:bg-blue-100"
                            >
                                Create Invoice
                            </button>

                        </div>

                    </div>

                </div>

             

            </div>
        </div>
    );
}

export default Create_invoice;


