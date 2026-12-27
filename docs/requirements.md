# Book_flow – Software Requirements

## 1. Introduction

This document outlines the software requirements for Book_flow, a bookkeeping and financial record management system being developed for a small gardening services business.

It defines the functional and non-functional requirements of the application, identifies its intended users and describes the business rules that will guide its development.

The purpose of this document is to establish a clear understanding of what the system should achieve and provide a reference throughout the software development process.

## 2. Purpose and Scope

### 2.1 Purpose

The purpose of Book_flow is to provide a centralised system for managing and organising the financial records of a gardening services business.

The application aims to simplify bookkeeping processes by allowing the business to record income and expenses, manage invoices, maintain customer information and organise supporting financial documents.

It will also help prepare accurate and organised financial records for the accountant, reducing the additional administrative work and costs associated with sorting financial documents before accounting work can begin.

### 2.2 Scope

The system will include the following modules:

- Invoice Management
- Customer Management
- Income Management
- Expense Management
- Financial Tracking and Reporting
- Document Management
- User and Access Management

The system will support the business owner, administrator and accountant in managing and accessing relevant financial information.

The accountant will be able to access authorised financial records through the application or receive exported financial reports and documents.

Book_flow will focus on bookkeeping and financial record organisation. It is not intended to replace the accountant's professional accounting responsibilities.

## 4. Functional Requirements

### 4.1 Invoice Management

The system must:

- FR-INV-01: Allow users to create new invoices within Book_flow.
- FR-INV-02: Allow users to capture and manage customer information when creating invoices.
- FR-INV-03: Allow users to add multiple gardening services or items to an invoice.
- FR-INV-04: Support both fixed service prices and individually quoted prices.
- FR-INV-05: Automatically calculate invoice totals based on the services, quantities and prices entered.
- FR-INV-06: Allow users to record existing invoices that were created outside Book_flow.
- FR-INV-07: Allow users to view and search for invoices using the invoice number or customer name.
- FR-INV-08: Allow users to update invoice information where permitted.
- FR-INV-09: Track invoice payment statuses, including paid, unpaid and partially paid.
- FR-INV-10: Allow users to generate downloadable PDF invoices.

### 4.2 Payment Management

The system must allow users to record and manage customer payments against invoices.

### Functional Requirements

- **FR-PAY-01:** Allow users to record customer payments.
- **FR-PAY-02:** Support cash and electronic payment methods.
- **FR-PAY-03:** Link payments to their relevant invoices.
- **FR-PAY-04:** Record the payment amount, payment date and payment method.
- **FR-PAY-05:** Allow multiple payments to be recorded against one invoice.
- **FR-PAY-06:** Maintain a payment history for each invoice.
- **FR-PAY-07:** Automatically calculate the remaining outstanding balance after each payment.
- **FR-PAY-08:** Automatically update invoice status to Unpaid, Partially Paid or Paid.
- **FR-PAY-09:** Prevent payments from being recorded in a way that makes the total paid exceed the invoice amount, unless an authorised adjustment process is provided.

### 4.3 Expense Management

The system must:

- FR-EXP-01: Allow users to record business expenses.
- FR-EXP-02: Allow users to categorise expenses.
- FR-EXP-03: Capture the expense description, supplier, date and amount.
- FR-EXP-04: Allow users to record the payment method used.
- FR-EXP-05: Allow users to upload supporting documents, such as receipts and supplier invoices.
- FR-EXP-06: Associate supporting documents with their corresponding expense records.
- FR-EXP-07: Indicate whether an expense has supporting documentation attached.
- FR-EXP-08: Allow authorised users to view and download supporting documents.
- FR-EXP-09: Identify expenses with missing supporting documents for follow-up.