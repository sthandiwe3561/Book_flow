 import { useState } from "react";
 
 function Create_invoice() {
    // Stores the selected customer type (existing or new).
    // setCustomerType updates the state when the user switches options.
    const [customerType, setCustomerType] = useState("existing");

    // Switch to the existing customer section
    function showExistingCustomer() {
        setCustomerType("existing");
    }

    // Switch to the new customer section
    function showNewCustomer() {
        setCustomerType("new");
    }

    // Stores the new customer's information
    const [customerName, setCustomerName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [emailAddress, setEmailAddress] = useState("");
    const [customerAddress, setCustomerAddress] = useState("");

    // Stores the invoice details
    const [invoiceNumber, setInvoiceNumber] = useState("");
    const [paymentTerms, setPaymentTerms] = useState("Due on Receipt");
    const [currency, setCurrency] = useState("ZAR");
    const [invoiceDate, setInvoiceDate] = useState("");
    const [dueDate, setDueDate] = useState("");


    //warnings
    const [showItemWarning, setShowItemWarning] = useState(false)

    // Stores all the items added to the invoice
    const [invoiceItems, setInvoiceItems] = useState([
        {
            description: "",
            quantity: 1,
            unitPrice: 0
        }
    ]);

    //notes 
    const [notes, setNotes] = useState("");

    //subtotal  varaible
    const subtotal = invoiceItems.reduce((total, item) => {
    return total + (Number(item.unitPrice) * Number(item.quantity));
    }, 0);

    //Updating the items already added
    function updateItem(index, field, value) {
         setInvoiceItems((previousItems) => {
            const updatedItems = [...previousItems];
            updatedItems[index] = {
                ...updatedItems[index],
                [field]: value
            };
            
            return updatedItems
          });

    }

    //Adding the new item input 
    function addItem() {
          const hasIncompleteItem = invoiceItems.some((item) => {
                return (
                    item.description.trim() === "" ||
                    Number(item.quantity) <= 0 ||
                    item.unitPrice === "" ||
                    Number(item.unitPrice) < 0
                );
            });

        if (hasIncompleteItem) {
                setShowItemWarning(true);
        } else {
                setShowItemWarning(false);
        }
        setInvoiceItems((previousItems) => [
            ...previousItems,
            {
                description: "",
                quantity: 1,
                unitPrice: 0
            }
        ]);
    }

    //delete a item
    function deleteItem(index) {
        setInvoiceItems((previousItems) =>
            previousItems.filter((item, itemIndex) => itemIndex !== index)
        );
    }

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

                        {/* Customer Type Buttons */}
                        <div className="flex gap-3 mb-6">

                            <button
                                type="button"
                                onClick={showExistingCustomer}
                                className={`px-4 py-2 rounded-md ${
                                    customerType === "existing"
                                        ? "bg-[#163b65] text-white"
                                        : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                                }`}
                            >
                                Existing Customer
                            </button>

                             <button
                                type="button"
                                onClick={showNewCustomer}
                                className={`px-4 py-2 rounded-md ${
                                    customerType === "new"
                                        ? "bg-[#163b65] text-white"
                                        : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                                }`}
                            >
                                New Customer
                            </button>
                        </div>

                        {/* Existing Customer Fields */}
                        {customerType === "existing" && (
                            <div>

                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Select Customer
                                </label>

                                <select className="w-full border border-gray-200 rounded-md p-2.5 bg-white">
                                    <option value="">Choose a customer</option>
                                    <option value="customer1">Customer 1</option>
                                    <option value="customer2">Customer 2</option>
                                </select>

                            </div>
                        )}

                          {/* New Customer Fields */}
                        {customerType === "new" && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Customer Name
                                    </label>

                                    <input
                                            type="text"
                                            value={customerName}
                                            onChange={(event) => setCustomerName(event.target.value)}
                                            placeholder="Enter customer name"
                                            className="w-full border border-gray-200 rounded-md p-2.5"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        value ={phoneNumber}
                                        onChange={(event) => setPhoneNumber(event.target.value)}
                                        placeholder="Enter phone number"
                                        className="w-full border border-gray-200 rounded-md p-2.5"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        value={emailAddress}
                                        onChange={(event) => setEmailAddress(event.target.value)}
                                        placeholder="Enter email address"
                                        className="w-full border border-gray-200 rounded-md p-2.5"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Address
                                    </label>

                                    <input
                                        type="text"
                                        value={customerAddress}
                                        onChange={(event) => setCustomerAddress(event.target.value)}
                                        placeholder="Enter customer address"
                                        className="w-full border border-gray-200 rounded-md p-2.5"
                                    />
                                </div>

                            </div>
                        )}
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
                                    value={invoiceNumber}
                                    onChange={(event) => setInvoiceNumber(event.target.value)}
                                    placeholder="Invoice number"
                                    className="w-full border border-gray-200 rounded-md p-2.5"
                                />
                            </div>

                            {/* <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Payment Terms
                                </label>
                                <select 
                                 value={paymentTerms}
                                 onChange={(event) => setPaymentTerms(event.target.value)}
                                className="w-full border border-gray-200 rounded-md p-2.5 bg-white"
                                >
                                    <option>Due on Receipt</option>
                                    <option>7 Days</option>
                                    <option>14 Days</option>
                                    <option>30 Days</option>
                                </select>
                            </div> */}

                            {/* <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Currency
                                </label>
                                <select 
                                value={currency}
                                onChange={(event) => setCurrency(event.target.value)}
                                className="w-full border border-gray-200 rounded-md p-2.5 bg-white">
                                    <option>ZAR (South African Rand)</option>
                                </select>
                            </div> */}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Invoice Date
                                </label>
                                <input
                                    type="date"
                                    value={invoiceDate}
                                    onChange={(event) => setInvoiceDate(event.target.value)}
                                    className="w-full border border-gray-200 rounded-md p-2.5"
                                />
                            </div>

                            {/* <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Due Date
                                </label>
                                <input
                                    type="date"
                                    value={dueDate}
                                    onChange={(event) => setDueDate(event.target.value)}
                                    className="w-full border border-gray-200 rounded-md p-2.5"
                                />
                            </div> */}

                        </div>
                    </div>

                    {/* Items */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Items
                        </h2>
                        
                        {/*  warning if the is empty input */}
                        {showItemWarning && (
                            <div className="bg-red-50 border border-red-200 text-red-700 rounded-md p-3 mb-4 text-sm">
                                <i className="fa-solid fa-circle-exclamation mr-2"></i>
                                Please complete the previous invoice item before continuing.
                            </div>
                        )}
                        <div className="grid grid-cols-12 gap-3 mb-2">
                            <p className="col-span-4 text-sm font-medium text-gray-700">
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
                            <div className="col-span-1"></div>
                        </div>


                        {invoiceItems.map((item, index) => (
                        <div key={index} className="grid grid-cols-12 gap-3 items-center">

                            {/* Description input */}
                              <input
                                type="text"
                                value={item.description}
                                onChange={(event) => updateItem(index, "description", event.target.value)}
                                placeholder="Describe the service"
                                className="col-span-4 min-w-0 border border-gray-200 rounded-md p-2"
                            />

                            {/* Quantity input */}
                              <input
                                type="number"
                                value={item.quantity}
                                onChange={(event) => updateItem(index,"quantity",event.target.value)}
                                placeholder="1"
                                className="col-span-2 min-w-0 border border-gray-200 rounded-md p-2"
                            />

                            {/* Unit Price input */}
                             <input
                                type="number"
                                value={item.unitPrice}
                                onChange={(event) => updateItem(index,"unitPrice",event.target.value)}
                                placeholder="0.00"
                                className="col-span-2 min-w-0 border border-gray-200 rounded-md p-2"
                            />

                            {/* Amount */}

                            {/* Amount */}
                            <div className="col-span-3 border border-gray-200 rounded-md p-2 text-gray-500">
                                R{(Number(item.unitPrice) * Number(item.quantity)).toFixed(2)}
                            </div>
                          
                            {/* <div className="col-span-3 border border-gray-200 rounded-md p-2 text-gray-500">
                                R0.00
                            </div> */}

                            <button
                                type="button"
                                onClick={() => deleteItem(index)}
                                className="col-span-1 text-red-500 hover:text-red-700"
                                title="Remove item"
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>

                        </div>
                    ))}
                          
                        <button
                            type="button"
                            onClick={addItem}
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
                                value={notes}
                                onChange={(event) => setNotes(event.target.value)}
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
                                R{subtotal.toFixed(2)}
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


