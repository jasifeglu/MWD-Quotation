export interface QuotationPrefix {
  prefix: string
  currentNumber: number
  year: number
  createdAt: string
}

export interface QuotationMetadata {
  quotationNumber: string
  customerName: string
  totalAmount: number
  createdAt: string
  createdBy: string
}

const BLOB_STORAGE_KEY = "quotation-prefixes"
const METADATA_KEY = "quotation-metadata"

export async function getQuotationPrefix(): Promise<QuotationPrefix> {
  try {
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN
    if (!blobToken) {
      console.warn("Blob token not configured, using localStorage fallback")
      return getQuotationPrefixLocal()
    }

    // Try to fetch from blob storage
    try {
      const response = await fetch(`https://blob.vercelusercontent.com/${BLOB_STORAGE_KEY}`, {
        headers: { Authorization: `Bearer ${blobToken}` },
      })
      if (response.ok) {
        return await response.json()
      }
    } catch {
      // Fall back to localStorage if blob is not accessible
      return getQuotationPrefixLocal()
    }
  } catch {
    return getQuotationPrefixLocal()
  }
}

function getQuotationPrefixLocal(): QuotationPrefix {
  const stored = localStorage.getItem(BLOB_STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }

  const currentYear = new Date().getFullYear()
  return {
    prefix: "MXA",
    currentNumber: 0,
    year: currentYear,
    createdAt: new Date().toISOString(),
  }
}

export async function generateQuotationNumber(): Promise<string> {
  const prefix = await getQuotationPrefix()
  const currentYear = new Date().getFullYear()

  // Reset counter if year changed
  if (prefix.year !== currentYear) {
    prefix.currentNumber = 0
    prefix.year = currentYear
  }

  prefix.currentNumber += 1

  // Save updated prefix
  const nextNumber = prefix.currentNumber.toString().padStart(4, "0")
  const newPrefix = { ...prefix, year: currentYear }

  try {
    localStorage.setItem(BLOB_STORAGE_KEY, JSON.stringify(newPrefix))
  } catch {
    console.warn("Could not save quotation prefix")
  }

  return `${prefix.prefix}-${nextNumber}`
}

export async function setQuotationPrefix(prefix: string, resetNumber = false): Promise<void> {
  const current = await getQuotationPrefix()
  const updated: QuotationPrefix = {
    ...current,
    prefix,
    currentNumber: resetNumber ? 0 : current.currentNumber,
    year: new Date().getFullYear(),
  }

  try {
    localStorage.setItem(BLOB_STORAGE_KEY, JSON.stringify(updated))
  } catch {
    console.warn("Could not save quotation prefix")
  }
}

import { COMPANY_CONFIG } from "@/lib/company-config"

export function generateHtmlForExport(quotationData: any): string {
  const {
    quotationNumber,
    date,
    customer,
    salesperson,
    rooms,
    companyDetails,
    termsAndConditions,
    totalAmount,
    globalDiscount,
    influencerCommission,
    installationCharge,
    showTotalInstallation,
  } = quotationData

  const roomsHtml = rooms
    .map(
      (room: any) => `
    <div style="margin-bottom: 30px;">
      <h3 style="background-color: #f3f4f6; padding: 10px; margin-bottom: 10px; font-size: 16px; font-weight: bold;">${room.name}</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr style="background-color: #f9fafb; border-bottom: 2px solid #e5e7eb;">
          <th style="border: 1px solid #ddd; padding: 10px; text-align: left;">Sr No</th>
          <th style="border: 1px solid #ddd; padding: 10px; text-align: left;">Product</th>
          <th style="border: 1px solid #ddd; padding: 10px; text-align: left;">Brand</th>
          <th style="border: 1px solid #ddd; padding: 10px; text-align: left;">Specification</th>
          <th style="border: 1px solid #ddd; padding: 10px; text-align: right;">MRP</th>
          <th style="border: 1px solid #ddd; padding: 10px; text-align: right;">Qty</th>
          <th style="border: 1px solid #ddd; padding: 10px; text-align: right;">Unit Price</th>
          <th style="border: 1px solid #ddd; padding: 10px; text-align: right;">Total</th>
        </tr>
        ${room.products
          .map(
            (p: any, idx: number) => `
          <tr style="border-bottom: 1px solid #e5e7eb;">
            <td style="border: 1px solid #ddd; padding: 10px;">${idx + 1}</td>
            <td style="border: 1px solid #ddd; padding: 10px;">${p.name}</td>
            <td style="border: 1px solid #ddd; padding: 10px;">${p.brand || "-"}</td>
            <td style="border: 1px solid #ddd; padding: 10px; font-size: 12px;">${p.specifications || "-"}</td>
            <td style="border: 1px solid #ddd; padding: 10px; text-align: right;">₹${p.mrp?.toLocaleString() || "-"}</td>
            <td style="border: 1px solid #ddd; padding: 10px; text-align: right;">${p.quantity}</td>
            <td style="border: 1px solid #ddd; padding: 10px; text-align: right;">₹${p.unitPrice.toLocaleString()}</td>
            <td style="border: 1px solid #ddd; padding: 10px; text-align: right; font-weight: bold;">₹${p.totalPrice.toLocaleString()}</td>
          </tr>
        `,
          )
          .join("")}
      </table>
    </div>
  `,
    )
    .join("")

  const paymentTermsHtml = COMPANY_CONFIG.paymentTerms
    .map((term, idx) => `<p style="margin: 8px 0; font-size: 13px;">✓ ${term}</p>`)
    .join("")

  const warrantyExclusionsHtml = COMPANY_CONFIG.warranty.exclusions
    .map((exclusion) => `<li style="margin: 6px 0; font-size: 12px;">${exclusion}</li>`)
    .join("")

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f9fafb; }
        .container { max-width: 900px; margin: 0 auto; background-color: white; padding: 30px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        .header { display: flex; align-items: center; border-bottom: 3px solid #1f2937; padding-bottom: 20px; margin-bottom: 30px; }
        .header-logo { margin-right: 30px; }
        .header-logo img { height: 80px; object-fit: contain; }
        .header-info h1 { margin: 0 0 5px 0; font-size: 24px; color: #1f2937; }
        .header-info p { margin: 0; font-size: 12px; color: #6b7280; }
        .quotation-meta { display: flex; justify-content: space-between; margin-bottom: 30px; }
        .meta-section { flex: 1; }
        .meta-section h3 { margin: 0 0 8px 0; font-size: 13px; font-weight: bold; color: #1f2937; }
        .meta-section p { margin: 3px 0; font-size: 12px; color: #374151; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { background-color: #f3f4f6; border: 1px solid #d1d5db; padding: 10px; text-align: left; font-size: 12px; font-weight: bold; }
        td { border: 1px solid #d1d5db; padding: 10px; font-size: 12px; }
        .totals { text-align: right; margin: 20px 0; padding: 15px; background-color: #f9fafb; border: 1px solid #e5e7eb; }
        .totals-row { display: flex; justify-content: flex-end; margin: 5px 0; }
        .totals-label { font-weight: bold; margin-right: 20px; }
        .grand-total { font-size: 16px; font-weight: bold; color: #1f2937; border-top: 2px solid #d1d5db; padding-top: 10px; margin-top: 10px; }
        .section-title { font-size: 14px; font-weight: bold; margin-top: 25px; margin-bottom: 10px; background-color: #f3f4f6; padding: 10px; }
        .bank-details { font-size: 11px; margin-top: 10px; }
        .bank-row { display: flex; margin: 5px 0; }
        .bank-label { font-weight: bold; width: 150px; }
        ul { margin: 10px 0; padding-left: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <!-- Header -->
        <div class="header">
          <div class="header-logo">
            <img src="${companyDetails.logo || "/placeholder.svg"}" alt="Company Logo" />
          </div>
          <div class="header-info">
            <h1>${COMPANY_CONFIG.name}</h1>
            <p>${COMPANY_CONFIG.address}</p>
            <p>Pin: ${COMPANY_CONFIG.pin}</p>
          </div>
        </div>

        <!-- Quotation Meta Info -->
        <div class="quotation-meta">
          <div class="meta-section">
            <h3>QUOTATION DETAILS</h3>
            <p><strong>Quotation #:</strong> ${quotationNumber}</p>
            <p><strong>Date:</strong> ${new Date(date).toLocaleDateString("en-IN")}</p>
          </div>
          <div class="meta-section">
            <h3>CUSTOMER DETAILS</h3>
            <p><strong>${customer.name}</strong></p>
            <p>${customer.address}</p>
            <p>Mobile: ${customer.mobile}</p>
            <p>GST: ${customer.gst}</p>
          </div>
          <div class="meta-section">
            <h3>SALES PERSON</h3>
            <p><strong>${salesperson.name}</strong></p>
            <p>Region: ${salesperson.place}</p>
            <p>Mobile: ${salesperson.mobile}</p>
          </div>
        </div>

        <!-- Products Table -->
        ${roomsHtml}

        <!-- Totals -->
        <div class="totals">
          <div class="totals-row">
            <span class="totals-label">Subtotal:</span>
            <span>₹${rooms.reduce((sum: number, room: any) => sum + room.products.reduce((s: number, p: any) => s + p.totalPrice, 0), 0).toLocaleString()}</span>
          </div>
          ${
            showTotalInstallation
              ? `
            <div class="totals-row">
              <span class="totals-label">Installation Charge:</span>
              <span>₹${installationCharge.toLocaleString()}</span>
            </div>
          `
              : ""
          }
          <div class="totals-row grand-total">
            <span class="totals-label">GRAND TOTAL:</span>
            <span>₹${totalAmount.toLocaleString()}</span>
          </div>
        </div>

        <!-- Payment Terms -->
        <div class="section-title">PAYMENT TERMS</div>
        ${paymentTermsHtml}

        <!-- Warranty -->
        <div class="section-title">WARRANTY & SUPPORT</div>
        <p><strong>${COMPANY_CONFIG.warranty.period}</strong></p>
        <p><strong>${COMPANY_CONFIG.warranty.support}</strong></p>
        <p style="font-size: 12px; font-weight: bold; margin-top: 10px;">NOT COVERED UNDER WARRANTY:</p>
        <ul>${warrantyExclusionsHtml}</ul>

        <!-- Bank Details -->
        <div class="section-title">BANK ACCOUNT DETAILS</div>
        <div class="bank-details">
          <div class="bank-row">
            <span class="bank-label">Account Holder:</span>
            <span>${COMPANY_CONFIG.bankDetails.accountHolder}</span>
          </div>
          <div class="bank-row">
            <span class="bank-label">Bank:</span>
            <span>${COMPANY_CONFIG.bankDetails.bank}</span>
          </div>
          <div class="bank-row">
            <span class="bank-label">Account Number:</span>
            <span>${COMPANY_CONFIG.bankDetails.accountNumber}</span>
          </div>
          <div class="bank-row">
            <span class="bank-label">IFSC Code:</span>
            <span>${COMPANY_CONFIG.bankDetails.ifscCode}</span>
          </div>
          <div class="bank-row">
            <span class="bank-label">Branch:</span>
            <span>${COMPANY_CONFIG.bankDetails.branch}</span>
          </div>
          <div class="bank-row">
            <span class="bank-label">UPI ID:</span>
            <span>${COMPANY_CONFIG.bankDetails.upiId}</span>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}

export function generateCsvForExport(quotationData: any): string {
  const { quotationNumber, date, customer, salesperson, rooms, totalAmount } = quotationData

  let csv = `Quotation Number,${quotationNumber}\n`
  csv += `Date,${new Date(date).toLocaleDateString()}\n`
  csv += `Customer,${customer.name}\n`
  csv += `Mobile,${customer.mobile}\n`
  csv += `Sales Person,${salesperson.name}\n\n`

  csv += `Room,Product,Brand,Quantity,Unit Price,Total\n`

  rooms.forEach((room: any) => {
    room.products.forEach((product: any) => {
      csv += `${room.name},${product.name},${product.brand},${product.quantity},${product.unitPrice},${product.totalPrice}\n`
    })
  })

  csv += `\nTotal Amount,₹${totalAmount}\n`

  return csv
}
