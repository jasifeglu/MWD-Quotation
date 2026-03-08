// Update the PDF generator to handle errors gracefully

export function generatePdf(quotationData: any): Blob {
  try {
    // In a real implementation, this would generate a PDF file
    // For now, we'll create a simple text representation

    const content = `
      QUOTATION
      
      Quotation #: ${quotationData.quotationNumber}
      Date: ${new Date(quotationData.date).toLocaleDateString()}
      
      COMPANY INFORMATION
      ${quotationData.companyDetails.name}
      ${quotationData.companyDetails.address}
      Phone: ${quotationData.companyDetails.phone}
      Email: ${quotationData.companyDetails.email}
      
      CUSTOMER INFORMATION
      Name: ${quotationData.customer.name}
      Address: ${quotationData.customer.address}
      GST: ${quotationData.customer.gst}
      
      ROOMS AND PRODUCTS
      ${quotationData.rooms
        .map(
          (room: any) => `
        ${room.name}
        ${room.products
          .map(
            (product: any, index: number) => `
          ${index + 1}. ${product.name}
          Qty: ${product.quantity} × ₹${product.unitPrice} = ₹${product.totalPrice}
        `,
          )
          .join("")}
        
        Subtotal: ₹${calculateRoomSubtotal(room)}
        Discount (${room.discount}%): ₹${calculateRoomDiscountAmount(room)}
        ${room.showInstallation ? `Installation: ₹${room.installationCharge}` : ""}
        Tax (${room.tax}%): ₹${calculateRoomTaxAmount(room)}
        Total: ₹${calculateRoomTotal(room)}
      `,
        )
        .join("\n")}
      
      ${quotationData.showTotalInstallation ? `INSTALLATION CHARGES\n₹${quotationData.installationCharge}` : ""}
      
      GRAND TOTAL: ₹${calculateGrandTotal(quotationData)}
      
      TERMS AND CONDITIONS
      ${quotationData.termsAndConditions}
      
      Sales Person: ${quotationData.salesperson.name}
      Contact: ${quotationData.salesperson.mobile}
      Created By: ${quotationData.createdBy || ""}
    `

    // Create a Blob with the content
    return new Blob([content], { type: "application/pdf" })
  } catch (error) {
    console.error("Error generating PDF:", error)
    // Return an empty PDF with error message
    return new Blob(["Error generating PDF. Please try again."], { type: "application/pdf" })
  }
}

export function generateDoc(quotationData: any): Blob {
  try {
    // In a real implementation, this would generate a DOCX file
    // For now, we'll create the same text representation as the PDF
    return generatePdf(quotationData) // Reuse the same content for demo purposes
  } catch (error) {
    console.error("Error generating DOC:", error)
    return new Blob(["Error generating DOC. Please try again."], { type: "application/msword" })
  }
}

export function generateExcel(quotationData: any): Blob {
  try {
    // In a real implementation, this would generate an Excel file
    // For now, we'll create a simple CSV-like representation

    let content = "Quotation Number,Date,Customer,Salesperson,Total Amount\n"
    content += `${quotationData.quotationNumber},${new Date(quotationData.date).toLocaleDateString()},${quotationData.customer.name},${quotationData.salesperson.name},₹${quotationData.totalAmount}\n\n`

    content += "Room,Product,Quantity,Unit Price,Total\n"

    quotationData.rooms.forEach((room: any) => {
      room.products.forEach((product: any) => {
        content += `${room.name},${product.name},${product.quantity},₹${product.unitPrice},₹${product.totalPrice}\n`
      })
    })

    // Create a Blob with the content
    return new Blob([content], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })
  } catch (error) {
    console.error("Error generating Excel:", error)
    return new Blob(["Error generating Excel file. Please try again."], { type: "application/vnd.ms-excel" })
  }
}

export function generateCsv(quotationData: any): Blob {
  try {
    // Generate a CSV file
    let content = "Quotation Number,Date,Customer,Salesperson,Total Amount\n"
    content += `${quotationData.quotationNumber},${new Date(quotationData.date).toLocaleDateString()},${quotationData.customer.name},${quotationData.salesperson.name},₹${quotationData.totalAmount}\n\n`

    content += "Room,Product,Quantity,Unit Price,Total\n"

    quotationData.rooms.forEach((room: any) => {
      room.products.forEach((product: any) => {
        content += `${room.name},${product.name},${product.quantity},₹${product.unitPrice},₹${product.totalPrice}\n`
      })
    })

    // Create a Blob with the content
    return new Blob([content], { type: "text/csv" })
  } catch (error) {
    console.error("Error generating CSV:", error)
    return new Blob(["Error generating CSV file. Please try again."], { type: "text/csv" })
  }
}

// Helper functions to calculate totals
function calculateRoomSubtotal(room: any) {
  return room.products.reduce((total: number, product: any) => total + product.totalPrice, 0)
}

function calculateRoomDiscountAmount(room: any) {
  const subtotal = calculateRoomSubtotal(room)
  return (subtotal * room.discount) / 100
}

function calculateRoomTaxAmount(room: any) {
  const subtotal = calculateRoomSubtotal(room)
  const discountAmount = calculateRoomDiscountAmount(room)
  const installationAmount = room.showInstallation ? room.installationCharge : 0
  return ((subtotal - discountAmount + installationAmount) * room.tax) / 100
}

function calculateRoomTotal(room: any) {
  const subtotal = calculateRoomSubtotal(room)
  const discountAmount = calculateRoomDiscountAmount(room)
  const installationAmount = room.showInstallation ? room.installationCharge : 0
  const taxAmount = calculateRoomTaxAmount(room)
  return subtotal - discountAmount + installationAmount + taxAmount
}

function calculateGrandTotal(quotationData: any) {
  const roomsTotal = quotationData.rooms.reduce((total: number, room: any) => total + calculateRoomTotal(room), 0)
  const installationCharge = quotationData.showTotalInstallation ? quotationData.installationCharge : 0
  return roomsTotal + installationCharge
}

// Helper function to trigger download
export function downloadFile(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
