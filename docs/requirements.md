# Book_flow – Software Requirements

## 1. Introduction

This document outlines the software requirements for Book_flow, a bookkeeping and financial record management system being developed for a small gardening services business.

It defines the functional and non-functional requirements of the application, identifies its intended users and describes the business rules that will guide its development.

The purpose of this document is to establish a clear understanding of what the system should achieve and provide a reference throughout the software development process.

## 2. Purpose and Scope

### 2.1 Purpose

The purpose of Book_flow is to provide a centralised system for managing customer information, invoices and customer payments for a gardening services business.

The application aims to simplify the business's invoicing and payment processes by allowing users to create invoices, maintain customer records, record payments and monitor outstanding invoice balances.

### 2.2 Scope

The first release of Book_flow (Version 1) will include the following modules:

- Customer Management
- Invoice Management
- Payment Management

The system will focus on helping the business manage its customers, invoices and payments.

The first release will not include expense management, financial tracking and reporting, supporting document management or accountant access.

These features may be considered for future releases.

## 3. Intended Users

The first release is intended for the business owner and authorised users responsible for managing customer information, invoices and payments.

### 3.1 Business Owner

The business owner should be able to:

- View and manage customer records.
- Create and manage invoices.
- Record customer payments.
- Monitor invoice payment statuses and outstanding balances.

### 3.2 Administrator

An authorised administrator should be able to:

- Capture and maintain customer information.
- Create and manage invoices.
- Record customer payments.
- View invoice and payment information.

## 4. Functional Requirements

### 4.1 Customer Management

The system must:

- FR-CUS-01: Allow users to register new customers.
- FR-CUS-02: Capture relevant customer information.
- FR-CUS-03: Allow users to view customer records.
- FR-CUS-04: Allow users to search for customers.
- FR-CUS-05: Allow users to update existing customer information.
- FR-CUS-06: Allow users to view invoices associated with a customer.

### 4.2 Invoice Management

The system must:

- FR-INV-01: Allow users to create new invoices within Book_flow.
- FR-INV-02: Allow users to select an existing customer or capture a new customer's information when creating an invoice.
- FR-INV-03: Allow users to add multiple gardening services or items to an invoice.
- FR-INV-04: Support both fixed service prices and individually quoted prices.
- FR-INV-05: Automatically calculate invoice totals based on the services, quantities and prices entered.
- FR-INV-06: Allow users to view and search for invoices using the invoice number or customer name.
- FR-INV-07: Allow users to update invoice information where permitted.
- FR-INV-08: Track invoice payment statuses, including Paid, Unpaid and Partially Paid.
- FR-INV-09: Allow users to generate downloadable PDF invoices.

### 4.3 Payment Management

The system must allow users to record and manage customer payments against invoices.

The system must:

- FR-PAY-01: Allow users to record customer payments.
- FR-PAY-02: Support cash and electronic payment methods.
- FR-PAY-03: Link payments to their relevant invoices.
- FR-PAY-04: Record the payment amount, payment date and payment method.
- FR-PAY-05: Allow multiple payments to be recorded against one invoice.
- FR-PAY-06: Maintain a payment history for each invoice.
- FR-PAY-07: Automatically calculate the remaining outstanding balance after each payment.
- FR-PAY-08: Automatically update invoice status to Unpaid, Partially Paid or Paid.
- FR-PAY-09: Prevent payments from being recorded in a way that makes the total paid exceed the invoice amount, unless an authorised adjustment process is provided.

## 5. Non-Functional Requirements

The first release should meet the following requirements:

- NFR-01: The application should be easy to use and navigate.
- NFR-02: The system should protect customer and financial information from unauthorised access.
- NFR-03: The system should store invoice, customer and payment information accurately.
- NFR-04: The system should maintain data consistency when invoices and payments are created or updated.
- NFR-05: The application should provide reliable access to stored information.
- NFR-06: The system should support regular database backups to reduce the risk of data loss.

## 6. Business Rules

- BR-01: Every invoice must be associated with a customer.
- BR-02: An invoice must contain at least one service or item.
- BR-03: Invoice totals must be calculated using the quantities and prices entered.
- BR-04: An invoice can have multiple payments.
- BR-05: The total payments recorded against an invoice must not exceed its outstanding balance.
- BR-06: An invoice is Unpaid when no payments have been recorded.
- BR-07: An invoice is Partially Paid when some, but not all, of its amount has been paid.
- BR-08: An invoice is Paid when its full amount has been paid.

## 7. Future Requirements

The following features are outside the scope of the first release and may be introduced in future versions:

- Expense Management
- Financial Tracking and Reporting
- Supporting Document Management
- Accountant Access and Financial Record Exports