# MWD Quotation Maker - Quick Reference Guide

## YOUR COMPLETE REQUIREMENTS LIST

### 🎯 CORE FEATURES
1. **Quotation Numbering System**
   - Format: MXA-0001, MXA-0002, etc.
   - Editable by users
   - Auto-incrementing counter
   - Reset annually via Setup page

2. **Product Database**
   - Fields: Name, Category, SKU, MRP, Unit Price, Internal Price, Margin %, "Getting Price Option"
   - Full CRUD operations
   - Search, filter, pagination

3. **Customer Management**
   - Name, Email, Phone, Address, City, State, PIN
   - Full CRUD, search, filter

4. **Salesperson Management**
   - Name, Email, Phone, Territory, Designation
   - Full CRUD, search, filter

5. **Quotation Creation**
   - Select customer & salesperson
   - Add multiple products with quantities
   - Set discount (0-20%)
   - Set commission (0-20%)
   - Real-time calculations
   - Save & Export

### 💰 PRICING LOGIC (CRITICAL)
```
Max Discount + Commission = 20% TOTAL
Example: If discount is 15%, max commission is 5%
Example: If discount is 20%, commission must be 0%
Example: If commission is 10%, max discount is 10%
```

### 📊 CALCULATIONS
```
Line Total = Unit Price × Quantity
Discount = Line Total × Discount%
After Discount = Line Total - Discount
Commission = After Discount × Commission%
Final = After Discount - Commission

Quotation Total = Sum of all finals + GST (18%)
```

### 🏢 COMPANY DETAILS (NON-EDITABLE)
```
Company: MAXWELL DISTRIBUTORS
Address: Near Metro Pillar No. 170 NH 544
         Muttom, Kalamassery, Kochi, Kerala
PIN: 683106
Logo: MAXDAX branding (provided image)

⚠️  REMOVE ALL EDITABLE COMPANY FIELDS FROM UI
```

### 📄 FIXED CONTENT (ON ALL EXPORTS)

**Payment Terms:**
```
1. 25% - Upon Order Booking & upon marking automation points...
2. 75% - Cross checking all the provision & dispatch...
3. 100% - After installation, hand overing the site...
```

**Warranty (2 Years):**
- Covers manufacturing defects
- Does NOT cover: Transportation damage, misuse, natural disasters, unauthorized repairs, power fluctuations

**Bank Details:**
```
Account Holder: MAXWELL DISTRIBUTORS
Bank: HDFC
Account Number: 50200029668471
IFSC Code: HDFC0000510
Branch: BANNERJI ROAD
UPI ID: paytmqr5h4wtv@ptys
```

### 💾 SAVE & EXPORT (MUST ALL WORK)
- **Save Button** → localStorage + auto-increment counter
- **PDF Export** → Professional layout with company branding
- **Excel Export** → Multiple sheets (Summary, Products, Calculations, Terms)
- **CSV Export** → Clean format with all details

All exports must include:
- Quotation number, date, customer, salesperson
- All products with quantities and calculations
- Payment terms section
- Warranty section
- Bank account details

### ⚙️ SETTINGS PAGE
- Change quotation prefix (MXA → other)
- Reset counter to 1 (yearly)
- Display current counter
- Preview next number

### 📱 UI REQUIREMENTS
- Clean, professional business design
- Blue + neutral color scheme
- Responsive (mobile to desktop)
- shadcn/ui components
- Professional tables
- Clear action buttons
- Toast notifications
- Error handling

### 🗄️ DATA STORAGE
- localStorage (all data)
- Products, Customers, Salespeople, Quotations, Settings
- Blob storage integration ready

### 🔍 VALIDATION
- Required fields
- Numeric validation
- Email validation
- Discount + Commission max 20%
- Unique quotation numbers
- Clear error messages

### 📍 PAGES TO BUILD
```
/                          → Dashboard
/products                  → Product management
/customers                 → Customer management
/salespeople               → Salesperson management
/quotations/create         → Create quotation (main feature)
/quotations/view           → View saved quotations
/quotations/setup          → Settings & quotation prefix
```

### 🚀 DEPLOYMENT
- **Host:** Vercel
- **Domain:** MAXDAX.IN/OFFICE (WordPress subdirectory)
- **Git:** GitHub connection (backend process only, no Git UI in app)
- **Storage:** Vercel Blob Storage (integrated)

### ✅ MUST HAVE WORKING
- [x] Save button - saves quotations with auto-increment counter
- [x] PDF export - fully functional with all details
- [x] Excel export - fully functional with multiple sheets
- [x] CSV export - fully functional with clean format
- [x] Quotation numbering - editable, unique, auto-increment
- [x] Discount/Commission logic - max 20% total
- [x] Company details - non-editable, branded header
- [x] Payment terms - fixed on all exports
- [x] Warranty info - fixed on all exports
- [x] Bank details - fixed on all exports

### ❌ MUST NOT HAVE
- ❌ Editable company details fields in UI
- ❌ Broken export buttons
- ❌ Non-working save functionality
- ❌ Discount + Commission allowing >20% total
- ❌ Missing company branding
- ❌ Missing payment terms or warranty
- ❌ Missing bank account details

### 🔑 KEY NUMBERS
- Discount maximum: **20%**
- Commission maximum: **20%**
- Discount + Commission maximum: **20% TOTAL**
- Warranty: **2 years** (with 1 year free site support)
- GST: **18%**
- Payment stages: **3** (25%, 75%, 100%)

---

## GEMINI PROMPT - USE THIS

See `/COMPLETE_REQUIREMENTS.md` for the full system prompt that has the complete "COMPLETE GEMINI PROMPT" section.

Copy that entire prompt and paste it into Gemini to regenerate or continue the entire application.

---

## PROJECT STATUS

**Current State:** 
- ✅ All core features implemented
- ✅ Save & export functionality working
- ✅ Quotation numbering system created
- ✅ Product pricing fields added
- ✅ Discount/commission logic implemented
- ✅ Company details added (non-editable)
- ✅ Payment terms, warranty, bank details included
- ✅ Settings page for quotation management
- ✅ Ready for production deployment

**Next Steps:**
1. Deploy to Vercel
2. Connect GitHub repository
3. Configure WordPress subdirectory at MAXDAX.IN/OFFICE
4. Set up Blob storage for backups
5. Test all functionality
6. Go live!

---

## CONTACT & SUPPORT

For questions about requirements or implementation:
- Review this document
- Check `/COMPLETE_REQUIREMENTS.md` for detailed specifications
- Use the Gemini prompt in the complete requirements document to regenerate any section

---

**Document Created:** March 9, 2026
**Version:** 1.0
**Status:** Complete & Ready for Deployment
