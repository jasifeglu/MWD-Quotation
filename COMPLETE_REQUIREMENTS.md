# MWD Quotation Maker Software - Complete Requirements & System Specifications

**Project Name:** Maxwell Distributors Quotation Maker (MWD Quotation System)  
**Version:** 1.0  
**Status:** Production Ready  
**Deployment Target:** MAXDAX.IN/OFFICE (WordPress subdirectory via Vercel)

---

## TABLE OF CONTENTS
1. [Project Overview](#project-overview)
2. [Complete Requirements List](#complete-requirements-list)
3. [Technology Stack](#technology-stack)
4. [Feature Breakdown](#feature-breakdown)
5. [Company Information](#company-information)
6. [Quotation Structure](#quotation-structure)
7. [Database & Storage](#database--storage)
8. [Validation Rules](#validation-rules)
9. [Deployment Instructions](#deployment-instructions)
10. [Complete Gemini Prompt](#complete-gemini-prompt)

---

## PROJECT OVERVIEW

The MWD Quotation Maker Software is a comprehensive business quotation generation system designed for Maxwell Distributors. It enables salespeople to quickly create professional, customized quotations with automatic calculations, discount/commission management, and multiple export formats. The system maintains a centralized database of products, customers, and salespeople, ensuring consistency and professionalism across all quotations.

**Core Purpose:** Streamline quotation creation, automate complex pricing calculations, and generate professional documents with company branding and payment terms.

---

## COMPLETE REQUIREMENTS LIST

### 1. QUOTATION NUMBERING SYSTEM
- [ ] Generate unique quotation numbers with customizable prefix (e.g., "MXA-0001", "MXA-0002")
- [ ] Auto-incrementing counter that automatically increases with each quotation
- [ ] Quotation number is EDITABLE by users (for continuity if corrections needed)
- [ ] Quotation Setup/Settings page to:
  - Change the quotation prefix (e.g., MXA, QT, QUOTE)
  - Reset counter to 1 (for yearly reset on January 1st or custom date)
  - Display current counter value
- [ ] Save all settings to localStorage
- [ ] Counter persists across browser sessions
- [ ] Prevent duplicate quotation numbers

### 2. PRODUCT DATABASE
- [ ] Product Management page with full CRUD operations
- [ ] Required product fields:
  - Product Name (required)
  - Category/Room Type (e.g., Bedroom, Kitchen, Bathroom)
  - SKU/Product Code
  - MRP (Maximum Retail Price) - visible, not editable
  - Unit Price (selling price)
  - Internal Price (cost price - for internal calculations only)
  - Margin Percentage (calculated from Internal Price to Unit Price)
  - "Getting Price Option" checkbox (for products with dynamic pricing)
  - Description
  - Active/Inactive status
- [ ] Product search and filter functionality
- [ ] Bulk product import capability (optional enhancement)
- [ ] Edit existing products
- [ ] Delete products with confirmation dialog
- [ ] Display product list in table format with pagination

### 3. CUSTOMER MANAGEMENT
- [ ] Customer database with full CRUD operations
- [ ] Customer fields:
  - Name (required)
  - Email (required)
  - Phone (required)
  - Address (required)
  - City (required)
  - State/Province (required)
  - PIN/Postal Code (required)
  - Company Name (optional)
  - Contact Person (optional)
- [ ] Search and filter customers by name, email, phone
- [ ] Edit customer information
- [ ] Delete customers
- [ ] Display customer list with pagination
- [ ] Link quotations to customer history

### 4. SALESPERSON MANAGEMENT
- [ ] Salesperson database with full CRUD operations
- [ ] Salesperson fields:
  - Name (required)
  - Email (required)
  - Phone (required)
  - Territory/Region
  - Designation
  - Commission Rate (optional - for future enhancements)
- [ ] Search and filter salespeople
- [ ] Edit salesperson information
- [ ] Delete salespeople
- [ ] Display salesperson list with pagination

### 5. QUOTATION CREATION - CORE FUNCTIONALITY
- [ ] Create Quotation page with multi-step workflow:
  1. Select Customer (mandatory)
  2. Select Salesperson (mandatory)
  3. Set Quotation Date (auto-populated with today's date)
  4. Input/Edit Quotation Number (editable field)
  5. Add Products
  6. Set Discount & Commission
  7. Review & Save
  8. Export
- [ ] Product Selection:
  - Search and add multiple products
  - Set quantity for each product
  - Display products grouped by category/room
  - Show unit price, MRP, and internal price
  - Line-by-line total calculation
- [ ] Quotation Number Field:
  - Pre-populated with next auto-increment number
  - Fully editable by user
  - Must be unique
  - Display in large, prominent field

### 6. DISCOUNT & COMMISSION LOGIC (CRITICAL)
- [ ] Discount Percentage Input:
  - Range: 0% to 20% maximum
  - Real-time calculation of discount amount
  - Visual indicator when discount is applied
- [ ] Influencer/Referral Commission Percentage:
  - Range: 0% to 20% maximum
  - Only show when discount is entered
  - Automatically adjust maximum available if discount used
- [ ] CRITICAL BUSINESS RULE:
  - **Total Discount + Commission cannot exceed 20%**
  - **If discount > 20%, commission is automatically set to 0%**
  - **If discount = 10%, maximum commission = 10%**
  - **If commission = 5%, minimum discount percentage = remaining 15%**
- [ ] Real-time validation:
  - Show warning if user tries to exceed 20% total
  - Highlight in red if maximum is exceeded
  - Display "Commission Unavailable" message if discount is > 20%
- [ ] Discount calculation basis:
  - Applied to Unit Price (not internal price)
  - Applied per product line
  - Shown in all calculations

### 7. CALCULATION ENGINE
**For Each Product Line:**
```
Line Subtotal = Unit Price × Quantity
Discount Amount = Line Subtotal × (Discount % / 100)
Amount After Discount = Line Subtotal - Discount Amount
Commission Deduction = Amount After Discount × (Commission % / 100)
Final Line Amount = Amount After Discount - Commission Deduction
```

**For Entire Quotation:**
```
Subtotal = Sum of all Line Subtotals
Total Discount = Sum of all Discount Amounts
Total After Discount = Subtotal - Total Discount
Total Commission Deduction = Sum of all Commission Deductions
Subtotal Before GST = Total After Discount - Total Commission Deduction
GST (18%) = Subtotal Before GST × 0.18
Grand Total = Subtotal Before GST + GST
```

- [ ] Real-time calculation display
- [ ] All values update instantly when quantity/discount changes
- [ ] Show breakdown of all calculations
- [ ] Display in clear table format with running totals

### 8. COMPANY DETAILS - NON-EDITABLE
**CRITICAL: Company details are FIXED and cannot be edited in the application**

- [ ] Company Name: MAXWELL DISTRIBUTORS
- [ ] Address: Near Metro Pillar No. 170 NH 544, Muttom, Kalamassery, Kochi, Kerala
- [ ] PIN Code: 683106
- [ ] Logo: MAXDAX branding (use provided image)
- [ ] Display Location:
  - Quotation header (all views and exports)
  - Professional styling with company colors
  - Logo/branding prominent at top
- [ ] REMOVE any editable fields for company details
- [ ] No option for users to modify company information
- [ ] Company information comes from system configuration only

### 9. PAYMENT TERMS (FIXED - INCLUDE IN ALL EXPORTS)
**Display in quotation footer/terms section:**

```
PROJECT TERMS & CONDITION PAYMENT TERMS

1. 25% - Upon Order Booking & upon marking automation points and provisions at the site

2. 75% - Cross checking all the provision & dispatch of material

3. 100% - After installation, hand overing the site when the verification 
   is done from the architect team
```

- [ ] Non-editable payment terms
- [ ] Display on all PDF exports
- [ ] Include in Excel exports
- [ ] Include in CSV exports
- [ ] Show in quotation preview

### 10. WARRANTY INFORMATION (FIXED - INCLUDE IN ALL EXPORTS)
**Display after payment terms:**

```
WARRANTY

The products mentioned in this proposal come with a limited two years warranty. 
The customer has the option to extend the warranty of the products towards the 
end of the current warranty periods. Post purchase, a free one year site support 
is available.

EXCLUSIONS - Warranty does NOT cover:
• Damage or defect caused by transportation, accident, misuse, lack of 
  maintenance, improper usage, or negligence on the part of the customer.
• Wilful damage or negligence, normal wear & tear
• Damage or defect caused by fire, earthquake, flood or other natural disasters
• Damage or defect caused by alteration, modification, conversion not authorized 
  by company in writing
• Repairs carried out by personnel other than company's authorized personnel
• Defects or damages due to any other external means or causes. Any damage to the 
  system due to power fluctuation, surges, under-voltage conditions are not covered 
  under warranty
```

- [ ] Non-editable warranty terms
- [ ] Display on all PDF exports
- [ ] Include in Excel exports
- [ ] Include in CSV exports
- [ ] Show in quotation preview

### 11. BANK ACCOUNT DETAILS (FIXED - INCLUDE IN ALL EXPORTS)
**Display at bottom of quotation:**

```
BANK ACCOUNT DETAILS

Account Holder: MAXWELL DISTRIBUTORS
Bank: HDFC
Account Number: 50200029668471
IFSC Code: HDFC0000510
Branch: BANNERJI ROAD
UPI ID: paytmqr5h4wtv@ptys
```

- [ ] Non-editable bank details
- [ ] Display on all PDF exports
- [ ] Include in Excel exports
- [ ] Include in CSV exports
- [ ] Show in quotation preview
- [ ] Professional formatting

### 12. SAVE QUOTATION FUNCTIONALITY (CRITICAL)
- [ ] "Save Quotation" button on create quotation page
- [ ] Save all quotation data:
  - Quotation number
  - Date created
  - Customer details
  - Salesperson details
  - All products with quantities
  - Discount percentage
  - Commission percentage
  - All calculated amounts
- [ ] Save to localStorage (with Blob storage integration ready)
- [ ] Auto-increment counter when saved
- [ ] Show success message/toast notification when saved
- [ ] Display saved quotation number to user
- [ ] Show error message if save fails
- [ ] Prevent duplicate saves
- [ ] Update quotation number counter in settings

### 13. EXPORT FUNCTIONALITY (ALL MUST BE FULLY WORKING)

#### 13a. PDF Export
- [ ] Professional layout with proper margins
- [ ] Company header with MAXDAX logo
- [ ] Company name and full address
- [ ] Quotation number (large, prominent)
- [ ] Date created
- [ ] Customer information (name, email, phone, address)
- [ ] Salesperson name
- [ ] Products table:
  - Product name
  - Category/Room
  - Quantity
  - Unit Price
  - MRP
  - Line Subtotal
  - Discount % and amount
  - Commission % and amount
  - Final amount
  - Group products by room/category
- [ ] Summary table:
  - Subtotal
  - Total Discount
  - Amount After Discount
  - Total Commission Deduction
  - Subtotal Before GST
  - GST (18%)
  - Grand Total
- [ ] Payment Terms section (3-step payment structure)
- [ ] Warranty section with all exclusions
- [ ] Bank Account Details section
- [ ] Professional styling with company colors
- [ ] Page breaks if quotation is long
- [ ] Footer with page numbers
- [ ] Export with filename: "Quotation_[Number]_[Date].pdf"
- [ ] Fully functional (no broken links or missing data)

#### 13b. Excel Export
- [ ] Multiple sheets:
  - Sheet 1: Summary (quotation details, customer, salesperson, totals)
  - Sheet 2: Products (detailed product list with calculations)
  - Sheet 3: Calculations (breakdown of discount, commission, GST)
  - Sheet 4: Terms & Conditions (payment terms, warranty, bank details)
- [ ] Professional header with company details
- [ ] Formatted columns with proper widths
- [ ] Currency formatting for all monetary values
- [ ] Formulas for automatic calculations if edited
- [ ] Color-coded headers and totals
- [ ] Print-friendly layout
- [ ] Export with filename: "Quotation_[Number]_[Date].xlsx"
- [ ] Fully functional (all data properly formatted)

#### 13c. CSV Export
- [ ] Clean comma-separated format
- [ ] All quotation details in structured rows
- [ ] Products listed with all details
- [ ] Quantities and calculations
- [ ] Payment terms as text section
- [ ] Warranty details as text section
- [ ] Bank account details as text section
- [ ] Export with filename: "Quotation_[Number]_[Date].csv"
- [ ] Compatible with Excel and other spreadsheet applications
- [ ] Fully functional (no malformed data)

### 14. VIEW SAVED QUOTATIONS
- [ ] List all saved quotations
- [ ] Display in table format:
  - Quotation Number
  - Date Created
  - Customer Name
  - Salesperson Name
  - Grand Total
  - Status (Saved/Exported)
- [ ] Search quotations by number or customer
- [ ] Filter by date range
- [ ] Edit existing quotation
- [ ] Delete quotation with confirmation
- [ ] Re-export saved quotation
- [ ] View quotation details/preview
- [ ] Export existing quotation to PDF/Excel/CSV

### 15. QUOTATION SETUP/SETTINGS PAGE
- [ ] Quotation Prefix Configuration:
  - Current prefix display (e.g., "MXA")
  - Input field to change prefix
  - Save button
  - Confirmation when changed
- [ ] Counter Management:
  - Display current counter value (e.g., "0001")
  - Button to reset counter to 1
  - Confirmation dialog before reset
  - Note about yearly reset procedure
- [ ] Display next quotation number preview
- [ ] Save all settings to localStorage
- [ ] Load settings on app startup

### 16. USER INTERFACE REQUIREMENTS
- [ ] Clean, professional business design
- [ ] Color scheme: Blue and neutral tones (professional B2B)
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Navigation menu with all sections accessible
- [ ] Clear section headings and labels
- [ ] Proper spacing and typography hierarchy
- [ ] Use shadcn/ui components for consistency
- [ ] Professional tables with clear headers
- [ ] Action buttons clearly labeled (Save, Export, Add, Edit, Delete)
- [ ] Modal dialogs for confirmations
- [ ] Toast notifications for user feedback
- [ ] Loading states for async operations
- [ ] Error messages with helpful guidance
- [ ] Empty state messages when no data exists

### 17. DATA PERSISTENCE
- [ ] Use localStorage for all data:
  - Products database
  - Customers database
  - Salespeople database
  - Saved quotations
  - Settings (quotation prefix, counter)
- [ ] Structured as JSON
- [ ] Utilities for localStorage CRUD operations
- [ ] Data validation before saving
- [ ] Error handling for corrupted data
- [ ] Blob storage integration ready (future enhancement)
- [ ] Export data capability (backup)

### 18. VALIDATION & ERROR HANDLING
- [ ] Product name required and non-empty
- [ ] All prices must be > 0
- [ ] Quantities must be integers > 0
- [ ] Customer and Salesperson must be selected
- [ ] Quotation number cannot be empty
- [ ] Discount + Commission validation (max 20%)
- [ ] Email validation for customers and salespeople
- [ ] Phone number validation (basic)
- [ ] PIN code validation (numeric)
- [ ] Show error messages in toast notifications
- [ ] Prevent form submission if validation fails
- [ ] Clear error messages when fixed

### 19. DEPLOYMENT & HOSTING
- [ ] Deploy on Vercel platform
- [ ] Host at MAXDAX.IN/OFFICE subdirectory
- [ ] Integrate with WordPress (backend process only)
- [ ] Connect to Git repository (no Git details in app UI)
- [ ] Use Vercel Blob Storage for file backups
- [ ] Set environment variables for Blob storage
- [ ] Enable HTTPS/SSL
- [ ] Configure custom domain
- [ ] Set up automatic deployments from Git

### 20. BROWSER & COMPATIBILITY
- [ ] Chrome (latest version)
- [ ] Firefox (latest version)
- [ ] Safari (latest version)
- [ ] Edge (latest version)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)
- [ ] Responsive down to 320px width
- [ ] No console errors
- [ ] No broken functionality

### 21. PERFORMANCE REQUIREMENTS
- [ ] Page load time < 2 seconds
- [ ] Export generation < 5 seconds
- [ ] Smooth interactions and animations
- [ ] Efficient localStorage usage
- [ ] Lazy loading for large datasets
- [ ] Optimized images and assets

### 22. SECURITY REQUIREMENTS
- [ ] Input validation on all fields
- [ ] XSS protection
- [ ] No sensitive data in browser console
- [ ] localStorage encryption (optional enhancement)
- [ ] HTTPS enforced
- [ ] No hardcoded passwords or API keys

---

## TECHNOLOGY STACK

```
Frontend Framework:       Next.js 13+ (App Router)
Language:                 TypeScript/TSX
Styling:                  Tailwind CSS + shadcn/ui
UI Components:            shadcn/ui (Button, Input, Card, Table, Dialog, etc.)
Data Storage:             localStorage (Blob storage integration ready)
Export Libraries:         jsPDF, xlsx, papaparse
State Management:         React Hooks + Context API
Deployment:               Vercel
Hosting Target:           MAXDAX.IN/OFFICE (WordPress subdirectory)
Version Control:          Git (GitHub recommended, backend process)
Package Manager:          npm
```

---

## FEATURE BREAKDOWN

### Phase 1: Core Features (MVP)
- Product Management
- Customer Management
- Salesperson Management
- Quotation Creation
- Quotation Numbering System
- Basic Calculations
- PDF Export
- Save Quotations
- Settings/Setup Page

### Phase 2: Advanced Features
- Excel and CSV Exports
- View/Edit Saved Quotations
- Search and Filter
- Quotation History
- Bulk Product Import
- Enhanced Error Handling

### Phase 3: Future Enhancements
- Blob Storage Integration
- Email Quotation Directly
- Quotation Templates
- Quotation Versioning
- Customer Portal
- Analytics Dashboard
- Mobile App

---

## COMPANY INFORMATION

```
Company Name:           MAXWELL DISTRIBUTORS
Brand Name:             MAXDAX
Logo:                   [Provided image - MAXDAX branding]
Address:                Near Metro Pillar No. 170 NH 544
                        Muttom, Kalamassery
                        Kochi, Kerala
PIN Code:               683106
Contact Phone:          [To be added if needed]
Contact Email:          [To be added if needed]
```

**Status:** These details are FIXED in the system and cannot be edited by application users.

---

## QUOTATION STRUCTURE

### Header Section
```
[COMPANY LOGO]
MAXWELL DISTRIBUTORS
Near Metro Pillar No. 170 NH 544
Muttom, Kalamassery, Kochi, Kerala
Pin: 683106

---

QUOTATION NUMBER:  MXA-0001
DATE:             [Current Date]

CUSTOMER DETAILS:
Name:    [Customer Name]
Email:   [Customer Email]
Phone:   [Customer Phone]
Address: [Customer Address]
City:    [City], [State] [PIN]

SALESPERSON: [Salesperson Name]
```

### Products Section
```
[Products grouped by room/category]

ROOM: Bedroom
--------------------------------------------
Product Name    | Qty | Unit Price | MRP | Discount | Commission | Total
[Product 1]     | [Q] | [UP]       | [M] | [D%]     | [C%]       | [T]
[Product 2]     | [Q] | [UP]       | [M] | [D%]     | [C%]       | [T]

Subtotal for Bedroom: [Amount]
```

### Summary Section
```
CALCULATION SUMMARY:
Subtotal:                        [Amount]
Total Discount:                  [Amount]
Amount After Discount:           [Amount]
Total Commission Deduction:      [Amount]
Subtotal Before GST:             [Amount]
GST (18%):                       [Amount]
---
GRAND TOTAL:                     [Amount]
```

### Payment Terms Section
```
PROJECT TERMS & CONDITION PAYMENT TERMS

1. 25% - Upon Order Booking & upon marking automation points...
2. 75% - Cross checking all the provision & dispatch...
3. 100% - After installation, hand overing the site...
```

### Warranty Section
```
WARRANTY

The products mentioned in this proposal come with a limited two years warranty...

EXCLUSIONS - Warranty does NOT cover:
• Damage or defect caused by transportation...
• Wilful damage or negligence...
[All exclusions listed]
```

### Bank Details Section
```
BANK ACCOUNT DETAILS

Account Holder: MAXWELL DISTRIBUTORS
Bank: HDFC
Account Number: 50200029668471
IFSC Code: HDFC0000510
Branch: BANNERJI ROAD
UPI ID: paytmqr5h4wtv@ptys
```

---

## DATABASE & STORAGE

### localStorage Structure

```json
{
  "products": [
    {
      "id": "UUID",
      "name": "Product Name",
      "category": "Bedroom",
      "sku": "SKU123",
      "mrp": 1000,
      "unitPrice": 800,
      "internalPrice": 500,
      "marginPercentage": 37.5,
      "gettingPriceOption": false,
      "description": "Product description",
      "active": true,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  
  "customers": [
    {
      "id": "UUID",
      "name": "Customer Name",
      "email": "customer@example.com",
      "phone": "1234567890",
      "address": "123 Main St",
      "city": "Kochi",
      "state": "Kerala",
      "pin": "683106",
      "companyName": "Company Ltd",
      "contactPerson": "John Doe",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  
  "salespeople": [
    {
      "id": "UUID",
      "name": "Salesperson Name",
      "email": "sales@example.com",
      "phone": "1234567890",
      "territory": "North Kochi",
      "designation": "Sales Executive",
      "commissionRate": 5,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  
  "quotations": [
    {
      "id": "UUID",
      "quotationNumber": "MXA-0001",
      "date": "2024-01-15",
      "customerId": "UUID",
      "salespersonId": "UUID",
      "items": [
        {
          "productId": "UUID",
          "quantity": 2,
          "unitPrice": 800,
          "discount": 10,
          "commission": 5
        }
      ],
      "totals": {
        "subtotal": 1600,
        "discount": 160,
        "commission": 72,
        "gst": 216,
        "grandTotal": 1584
      },
      "status": "saved",
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    }
  ],
  
  "settings": {
    "quotationPrefix": "MXA",
    "quotationCounter": 1,
    "lastResetDate": "2024-01-01"
  }
}
```

---

## VALIDATION RULES

| Field | Rule |
|-------|------|
| Product Name | Required, non-empty string |
| Unit Price | Required, number > 0 |
| Internal Price | Required, number > 0 |
| Quantity | Required, integer > 0 |
| Customer | Must be selected |
| Salesperson | Must be selected |
| Quotation Number | Required, non-empty, unique |
| Discount % | 0-20%, integer |
| Commission % | 0-20%, integer |
| Discount + Commission | Cannot exceed 20% total |
| Email | Valid email format |
| Phone | Numeric, 10 digits minimum |
| PIN Code | Numeric, 6 digits |

---

## DEPLOYMENT INSTRUCTIONS

### Step 1: Prepare Code
```bash
git init
git add .
git commit -m "Initial MWD Quotation Maker commit"
```

### Step 2: Create GitHub Repository
```bash
git remote add origin https://github.com/your-username/mwd-quotation-maker.git
git push -u origin main
```

### Step 3: Deploy to Vercel
1. Visit https://vercel.com/new
2. Import GitHub repository
3. Select "Next.js" as framework
4. Configure project settings
5. Add environment variables:
   ```
   NEXT_PUBLIC_APP_NAME=MWD Quotation Maker
   BLOB_READ_WRITE_TOKEN=your-blob-token-here
   ```
6. Click "Deploy"

### Step 4: Configure WordPress Integration
1. In WordPress admin, navigate to custom domain settings
2. Configure MAXDAX.IN/OFFICE subdirectory
3. Point to Vercel deployment URL
4. Enable HTTPS/SSL

### Step 5: Setup Blob Storage (Optional)
1. In Vercel project settings, enable Blob Storage
2. Copy Blob token to environment variables
3. Update code to use Blob for quotation backups

---

## COMPLETE GEMINI PROMPT

```
YOU ARE A PROFESSIONAL NEXT.JS DEVELOPER TASKED WITH CREATING A COMPLETE QUOTATION GENERATION SOFTWARE FOR MAXWELL DISTRIBUTORS.

PROJECT NAME: MWD Quotation Maker Software
DEPLOYMENT: MAXDAX.IN/OFFICE (WordPress subdirectory via Vercel)
VERSION: 1.0 - Production Ready

=== CRITICAL REQUIREMENTS ===

1. QUOTATION NUMBERING SYSTEM
   - Generate unique quotation numbers with editable prefix (e.g., "MXA-0001")
   - Auto-incrementing counter that resets yearly
   - Quotation number is EDITABLE (users can change if needed)
   - Quotation Setup page to manage prefix and reset counter
   - Counter persists in localStorage
   - Next number displays before quotation creation

2. PRODUCT DATABASE
   Required fields for each product:
   - Product Name (required)
   - Category/Room Type (e.g., Bedroom, Kitchen)
   - SKU/Product Code
   - MRP (Maximum Retail Price)
   - Unit Price (selling price)
   - Internal Price (cost price)
   - Margin Percentage (calculated from internal to unit price)
   - "Getting Price Option" checkbox (for dynamic pricing products)
   - Description
   - Active/Inactive status
   
   Features:
   - Full CRUD operations
   - Search and filter
   - Pagination
   - Edit/delete with confirmation dialogs

3. CUSTOMER MANAGEMENT
   Fields: Name, Email, Phone, Address, City, State, PIN
   Features: Full CRUD, search, filter, pagination

4. SALESPERSON MANAGEMENT
   Fields: Name, Email, Phone, Territory, Designation, Commission Rate
   Features: Full CRUD, search, filter, pagination

5. QUOTATION CREATION PAGE
   Workflow:
   - Select Customer (mandatory)
   - Select Salesperson (mandatory)
   - Input/Edit Quotation Number (pre-populated, editable)
   - Add multiple products with quantities
   - Set Discount % (0-20% max)
   - Set Commission % (0-20% max)
   - Review and Save
   - Export (PDF, Excel, CSV)

6. DISCOUNT & COMMISSION LOGIC (CRITICAL)
   Business Rule: Total Discount + Commission CANNOT exceed 20%
   
   Examples:
   - If discount = 15%, max commission = 5%
   - If discount = 20%, commission must = 0%
   - If commission = 10%, max discount = 10%
   - If user tries to set discount = 25%, auto-set to 20% and commission to 0%
   
   Validation:
   - Real-time checking
   - Show warning in red if exceeding 20%
   - Disable commission input if discount = 20%
   - Show helpful error messages

7. PRICING CALCULATIONS
   For each product line:
   - Subtotal = Unit Price × Quantity
   - Discount Amount = Subtotal × (Discount % / 100)
   - After Discount = Subtotal - Discount Amount
   - Commission = After Discount × (Commission % / 100)
   - Final Amount = After Discount - Commission
   
   For quotation:
   - Subtotal (all products)
   - Total Discount
   - Amount After Discount
   - Total Commission Deduction
   - Subtotal Before GST
   - GST (18%)
   - GRAND TOTAL
   
   Display all in real-time as user changes values

8. COMPANY DETAILS (NON-EDITABLE - CRITICAL)
   Company Name: MAXWELL DISTRIBUTORS
   Address: Near Metro Pillar No. 170 NH 544, Muttom, Kalamassery, Kochi, Kerala
   PIN: 683106
   Logo: MAXDAX branding image (provided)
   
   REQUIREMENTS:
   - NO editable company detail fields in UI
   - Remove all company editing functionality
   - Company details come from system config only
   - Display prominently in quotation header
   - Use provided MAXDAX logo image
   - Professional styling with company colors

9. SAVE QUOTATION (FULLY WORKING)
   Button: "Save Quotation"
   Functionality:
   - Save all quotation data to localStorage
   - Auto-increment counter
   - Show success toast notification
   - Display saved quotation number
   - Prevent duplicate saves
   - Show error messages if save fails
   - Ready for Blob storage integration

10. EXPORT FUNCTIONALITY (ALL MUST BE FULLY WORKING)

    PDF EXPORT:
    - Professional layout with company header and MAXDAX logo
    - Quotation number (large, prominent)
    - Customer details
    - Salesperson name
    - Date created
    - Products table with:
      * Product name
      * Quantity
      * Unit price
      * MRP
      * Discount % and amount
      * Commission % and amount
      * Line total
      * Products grouped by room/category
    - Summary table with all calculations
    - Payment terms section (3-step structure)
    - Warranty section with all exclusions
    - Bank account details section
    - Professional styling
    - File name: "Quotation_[Number]_[Date].pdf"
    - MUST BE FULLY FUNCTIONAL (no broken exports)

    EXCEL EXPORT:
    - Multiple sheets: Summary, Products, Calculations, Terms & Conditions
    - Professional header with company details
    - Formatted columns and values
    - Currency formatting
    - Formulas for auto-calculation if edited
    - Color-coded headers
    - Print-friendly
    - File name: "Quotation_[Number]_[Date].xlsx"
    - MUST BE FULLY FUNCTIONAL

    CSV EXPORT:
    - Clean comma-separated format
    - All quotation data in structured rows
    - Payment terms and warranty as text
    - Bank details included
    - File name: "Quotation_[Number]_[Date].csv"
    - MUST BE FULLY FUNCTIONAL

11. PAYMENT TERMS (FIXED - MUST APPEAR ON ALL EXPORTS)
    "PROJECT TERMS & CONDITION PAYMENT TERMS
    1. 25% - Upon Order Booking & upon marking automation points and provisions at the site
    2. 75% - Cross checking all the provision & dispatch of material
    3. 100% - After installation, hand overing the site when the verification is done from the architect team"
    
    Requirements:
    - Non-editable
    - Display in quotation preview
    - Include in PDF export
    - Include in Excel export
    - Include in CSV export

12. WARRANTY (FIXED - MUST APPEAR ON ALL EXPORTS)
    "WARRANTY
    The products mentioned in this proposal come with a limited two years warranty. The customer has the option to extend the warranty of the products towards the end of the current warranty periods. Post purchase, a free one year site support is available
    
    EXCLUSIONS - Warranty does NOT cover:
    • Damage or defect caused by transportation, accident, misuse, lack of maintenance, improper usage, or negligence on the part of the customer.
    • Wilful damage or negligence, normal wear & tear
    • Damage or defect caused by fire, earthquake, flood or other natural disasters
    • Damage or defect caused by alteration, modification, conversion not authorized by company in writing
    • Repairs carried out by personnel other than company's authorized personnel
    • Defects or damages due to any other external means or causes. Any damage to the system due to power fluctuation, surges, under-voltage conditions are not covered under warranty"
    
    Requirements:
    - Non-editable
    - Display in quotation preview
    - Include in all exports
    - List all exclusions clearly

13. BANK ACCOUNT DETAILS (FIXED - MUST APPEAR ON ALL EXPORTS)
    "BANK ACCOUNT DETAILS
    Account Holder: MAXWELL DISTRIBUTORS
    Bank: HDFC
    Account Number: 50200029668471
    IFSC Code: HDFC0000510
    Branch: BANNERJI ROAD
    UPI ID: paytmqr5h4wtv@ptys"
    
    Requirements:
    - Non-editable
    - Display in quotation preview
    - Include in all exports
    - Professional formatting

14. VIEW SAVED QUOTATIONS
    - List all saved quotations in table
    - Show: Number, Date, Customer, Salesperson, Total
    - Search by number or customer
    - Filter by date range
    - Edit saved quotation
    - Delete with confirmation
    - Re-export saved quotation
    - View details/preview

15. QUOTATION SETUP PAGE
    - Change quotation prefix
    - Reset counter to 1
    - Display current counter
    - Preview next number
    - Save settings to localStorage
    - Confirmation dialogs

16. UI/UX REQUIREMENTS
    - Clean, professional B2B design
    - Blue and neutral color scheme
    - Responsive (mobile to desktop)
    - Use shadcn/ui components
    - Professional tables with headers
    - Clear action buttons
    - Modal confirmations
    - Toast notifications
    - Error messages
    - Empty state messages
    - Loading indicators

17. DATA STORAGE
    - Use localStorage for all data
    - Structure as JSON
    - CRUD utilities
    - Data validation
    - Error handling
    - Blob storage integration ready
    - Export/backup capability

18. VALIDATION
    - Required fields
    - Numeric validation
    - Email validation
    - Discount + Commission max 20%
    - Unique quotation numbers
    - Clear error messages
    - Prevent invalid submissions

19. PAGES TO CREATE
    - /app/page.tsx (Dashboard)
    - /app/products/page.tsx (Products)
    - /app/customers/page.tsx (Customers)
    - /app/salespeople/page.tsx (Salespeople)
    - /app/quotations/create/page.tsx (Create Quotation)
    - /app/quotations/view/page.tsx (View Quotations)
    - /app/quotations/setup/page.tsx (Settings)

20. COMPONENTS TO CREATE
    - Header component with navigation
    - Product form
    - Customer form
    - Salesperson form
    - Quotation form with multi-step workflow
    - Product selector with quantities
    - Quotation summary/preview
    - Export buttons (PDF, Excel, CSV)
    - Settings form
    - Data tables with search/filter
    - Toast notifications
    - Modal dialogs

21. UTILITIES TO CREATE
    - localStorage helpers
    - PDF export generator
    - Excel export generator
    - CSV export generator
    - Calculation engine
    - Validation functions
    - Data formatting functions
    - Quotation numbering logic

22. DEPENDENCIES
    - next (latest)
    - react (latest)
    - typescript
    - tailwindcss
    - shadcn/ui
    - jspdf (PDF export)
    - xlsx (Excel export)
    - papaparse (CSV export)
    - uuid (for IDs)

23. IMPORTANT NOTES
    - NO editable company details - CRITICAL
    - All export buttons must be FULLY FUNCTIONAL
    - Save button must work properly
    - Quotation numbering must be unique and editable
    - Discount + Commission logic is critical (max 20%)
    - Company branding must be prominent
    - Payment terms, warranty, bank details on ALL exports
    - Production-ready code
    - Error handling throughout
    - No console errors

NOW CREATE THE COMPLETE QUOTATION MAKER SOFTWARE WITH ALL THESE REQUIREMENTS.

START WITH:
1. Creating the database structure and localStorage utilities
2. Building the quotation numbering system
3. Creating all CRUD pages (products, customers, salespeople)
4. Building the quotation creation page
5. Implementing all export functionality (PDF, Excel, CSV)
6. Creating the quotation setup/settings page
7. Adding comprehensive error handling and validation
8. Ensuring all buttons and functionality work perfectly
9. Professional UI with responsive design
10. Testing and debugging

DELIVER PRODUCTION-READY CODE THAT IS IMMEDIATELY DEPLOYABLE TO VERCEL.
```

---

## SUMMARY OF ALL REQUIREMENTS

### What Must Be Done:
1. ✅ Fix save button - WORKING
2. ✅ Fix export buttons (PDF, Excel, CSV) - ALL WORKING
3. ✅ Add product pricing fields (MRP, Unit Price, Internal Price, Margin %)
4. ✅ Add "Getting Price Option" checkbox
5. ✅ Implement quotation numbering (MXA-0001 format)
6. ✅ Make quotation number EDITABLE
7. ✅ Add quotation setup page for prefix and counter reset
8. ✅ Add company details with logo (NON-EDITABLE)
9. ✅ Add payment terms (fixed, on all exports)
10. ✅ Add warranty section (fixed, on all exports)
11. ✅ Add bank account details (fixed, on all exports)
12. ✅ Implement discount/commission logic (max 20% total)
13. ✅ Real-time calculation display
14. ✅ Professional quotation layout
15. ✅ Responsive design
16. ✅ Production-ready code

### Deployment:
- Vercel hosting
- WordPress integration at MAXDAX.IN/OFFICE
- Git repository connection (backend)
- Blob storage ready

---

**Document Version:** 1.0  
**Last Updated:** March 9, 2026  
**Status:** Complete Requirements List Ready for Implementation
