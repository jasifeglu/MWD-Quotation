"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Plus, Search, Trash2, Save, FileDown, Upload, FileText, Mail, FileSpreadsheet, ImageIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { generateCsvForExport, generateHtmlForExport } from "@/lib/quotation-utils"
import { COMPANY_CONFIG } from "@/lib/company-config"

// Add the users list
const USERS = [
  { id: 1, username: "vishnupriya", name: "Vishnupriya" },
  { id: 2, username: "fathimathrashida", name: "Fathimath Rashida" },
  { id: 3, username: "hasnaanwar", name: "Hasna Anwar" },
  { id: 4, username: "anusha", name: "Anusha" },
  { id: 5, username: "jasif", name: "Jasif" },
]

// Mock data - would be replaced with actual database calls
const mockCustomers = [
  {
    id: 1,
    name: "ABC Company",
    address: "123 Business Park",
    mobile: "9876543210",
    gst: "29ABCDE1234F1Z5",
    email: "info@abccompany.com",
  },
  {
    id: 2,
    name: "XYZ Enterprises",
    address: "456 Tech Hub",
    mobile: "8765432109",
    gst: "27FGHIJ5678K2Y6",
    email: "contact@xyzenterprises.com",
  },
  {
    id: 3,
    name: "PQR Solutions",
    address: "789 Corporate Tower",
    mobile: "7654321098",
    gst: "24KLMNO9012P3X7",
    email: "hello@pqrsolutions.com",
  },
]

const mockSalespeople = [
  { id: 1, name: "John Doe", mobile: "9876543210", place: "North Region", email: "john.doe@example.com" },
  { id: 2, name: "Jane Smith", mobile: "8765432109", place: "South Region", email: "jane.smith@example.com" },
  { id: 3, name: "Robert Johnson", mobile: "7654321098", place: "East Region", email: "robert.j@example.com" },
]

const mockProducts = [
  {
    id: 1,
    name: "eGlu HUB-Pro (EGHB03M)",
    brand: "eGlu",
    specifications:
      "eGlu gateway manages up to 240 devices with a built-in rule engine, 24-hour backup, and advanced lighting features.",
    mrp: 31160,
    internalPrice: 0,
    marginPercentage: 0,
    gettingPrice: false,
    photoUrl: "",
  },
  {
    id: 2,
    name: "eGlu In-Wall Switch 16A (EGIW03R)",
    brand: "eGlu",
    specifications:
      "Automates one high-power load (e.g., geyser, A/C, motor) while working seamlessly with regular wall switches.",
    mrp: 6800,
    internalPrice: 0,
    marginPercentage: 0,
    gettingPrice: false,
    photoUrl: "",
  },
  {
    id: 3,
    name: "eGlu In-Wall Triple Switch (EGIW04R)",
    brand: "eGlu",
    specifications:
      "Automates up to 3 loads (e.g., lights, fans) and integrates seamlessly with regular wall switches.",
    mrp: 10120,
    internalPrice: 0,
    marginPercentage: 0,
    gettingPrice: false,
    photoUrl: "",
  },
  {
    id: 4,
    name: "eGlu Gate Controller DC (EGGC02R)",
    brand: "eGlu",
    specifications: "Automates motorized gates and includes open-close detection.",
    mrp: 10120,
    internalPrice: 0,
    marginPercentage: 0,
    gettingPrice: false,
    photoUrl: "",
  },
  {
    id: 5,
    name: "eGlu Pleated Curtain System - 4M (EGCS01R-4M)",
    brand: "eGlu",
    specifications: "Fully automated pleated curtain system with up to 4M track length, accessories, and devices.",
    mrp: 28000,
    internalPrice: 0,
    marginPercentage: 0,
    gettingPrice: false,
    photoUrl: "",
  },
]

interface Customer {
  id: number
  name: string
  address: string
  mobile: string
  gst: string
  email?: string
}

interface Salesperson {
  id: number
  name: string
  mobile: string
  place: string
  email: string
}

interface Product {
  id: number
  name: string
  brand: string
  specifications: string
  mrp: number
  internalPrice: number
  marginPercentage: 0
  gettingPrice: boolean
  photoUrl?: string
}

interface ProductItem extends Product {
  quantity: number
  unitPrice: number
  totalPrice: number
  photoUrl?: string
}

interface Room {
  id: number
  name: string
  products: ProductItem[]
  discount: number
  tax: number
  installationCharge: number
  showInstallation: boolean
}

// Mock functions for generating and downloading files
const generatePdf = (data: any) => {
  const html = generateHtmlForExport(data)
  const blob = new Blob([html], { type: "text/html" })
  return blob
}

const generateExcel = (data: any) => {
  const { quotationNumber, date, customer, salesperson, rooms, companyDetails, totalAmount } = data
  let csvContent = `QUOTATION\n\n`
  csvContent += `Quotation Number: ${quotationNumber}\n`
  csvContent += `Date: ${new Date(date).toLocaleDateString()}\n`
  csvContent += `Customer: ${customer.name}\n`
  csvContent += `Mobile: ${customer.mobile}\n`
  csvContent += `Address: ${customer.address}\n`
  csvContent += `GST: ${customer.gst}\n\n`
  csvContent += `Sales Person: ${salesperson.name}\n`
  csvContent += `Region: ${salesperson.place}\n\n`
  csvContent += `Room,Product Name,Brand,Specification,Quantity,Unit Price,Total Price\n`

  rooms.forEach((room: any) => {
    room.products.forEach((product: any) => {
      csvContent += `"${room.name}","${product.name}","${product.brand}","${product.specifications}",${product.quantity},${product.unitPrice},${product.totalPrice}\n`
    })
  })

  csvContent += `\n\nTotal Amount: ₹${totalAmount.toLocaleString()}\n`
  csvContent += `Company: ${companyDetails.name}\n`
  csvContent += `Address: ${companyDetails.address}\n`

  return new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
}

const generateCsv = (data: any) => {
  const csv = generateCsvForExport(data)
  return new Blob([csv], { type: "text/csv;charset=utf-8;" })
}

const downloadFile = (blob: Blob, filename: string) => {
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  window.URL.revokeObjectURL(url)
}

// Update the component to include user selection
export default function CreateQuotationPage() {
  const router = useRouter()
  const [quotationNumber, setQuotationNumber] = useState("MXA-0001")
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [salesperson, setSalesperson] = useState<Salesperson | null>(null)
  const [rooms, setRooms] = useState<Room[]>([])
  const [nextRoomId, setNextRoomId] = useState(1)
  const [customerSearchTerm, setCustomerSearchTerm] = useState("")
  const [salespersonSearchTerm, setSalespersonSearchTerm] = useState("")
  const [productSearchTerm, setProductSearchTerm] = useState("")
  const [currentRoomId, setCurrentRoomId] = useState<number | null>(null)
  const [isCustomerDialogOpen, setIsCustomerDialogOpen] = useState(false)
  const [isSalespersonDialogOpen, setIsSalespersonDialogOpen] = useState(false)
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false)
  const [isManualProductDialogOpen, setIsManualProductDialogOpen] = useState(false)
  const [isProductPhotoDialogOpen, setIsProductPhotoDialogOpen] = useState(false)
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false)
  const [emailRecipient, setEmailRecipient] = useState("")
  const [emailSubject, setEmailSubject] = useState("")
  const [emailMessage, setEmailMessage] = useState("")
  const [currentProductId, setCurrentProductId] = useState<number | null>(null)
  const [showTotalInstallation, setShowTotalInstallation] = useState(true)
  const [selectedUser, setSelectedUser] = useState<string>("")
  const [manualProduct, setManualProduct] = useState<Omit<ProductItem, "id" | "totalPrice">>({
    name: "",
    brand: "",
    specifications: "",
    mrp: 0,
    quantity: 1,
    unitPrice: 0,
    internalPrice: 0,
    marginPercentage: 0,
    gettingPrice: false,
    photoUrl: "",
  })
  // Use COMPANY_CONFIG for company details and remove editable fields
  const [companyDetails, setCompanyDetails] = useState({
    logo: "/company-logo.png",
    name: COMPANY_CONFIG.name,
    address: COMPANY_CONFIG.address,
    phone: "",
    email: "",
    website: "",
  })
  const [termsAndConditions, setTermsAndConditions] = useState(
    "1. 50% advance payment required\n2. Delivery within 4-6 weeks\n3. Warranty of 1 year on all products\n4. Installation charges included\n5. GST extra as applicable",
  )
  const [installationCharge, setInstallationCharge] = useState(5000)
  const logoInputRef = useRef<HTMLInputElement>(null)
  const productPhotoInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const [globalDiscount, setGlobalDiscount] = useState(0)
  const [applyGlobalDiscount, setApplyGlobalDiscount] = useState(false)
  const [influencerCommission, setInfluencerCommission] = useState(0)
  const [showTotalDiscount, setShowTotalDiscount] = useState(true) // Keep this but remove toggle

  // Set the salesperson to the current user when the component mounts
  useEffect(() => {
    // if (user) {
    //   // Find the salesperson that matches the current user
    //   const currentSalesperson = mockSalespeople.find((s) => s.name.toLowerCase() === user.name.toLowerCase())
    //   if (currentSalesperson) {
    //     setSalesperson(currentSalesperson)
    //   }
    // }
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem("quotation-prefixes")
    if (stored) {
      const data = JSON.parse(stored)
      const nextNum = (data.currentNumber + 1).toString().padStart(4, "0")
      setQuotationNumber(`${data.prefix}-${nextNum}`)
    }
  }, [])

  const filteredCustomers = mockCustomers.filter(
    (c) => c.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) || c.mobile.includes(customerSearchTerm),
  )

  const filteredSalespeople = mockSalespeople.filter(
    (s) =>
      s.name.toLowerCase().includes(salespersonSearchTerm.toLowerCase()) || s.mobile.includes(salespersonSearchTerm),
  )

  const filteredProducts = mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
      p.specifications.toLowerCase().includes(productSearchTerm.toLowerCase()),
  )

  const addRoom = () => {
    const newRoom: Room = {
      id: nextRoomId,
      name: `Room ${nextRoomId}`,
      products: [],
      discount: 0,
      tax: 18, // Default tax rate
      installationCharge: 0,
      showInstallation: true,
    }
    setRooms([...rooms, newRoom])
    setNextRoomId(nextRoomId + 1)
  }

  const updateRoomName = (roomId: number, name: string) => {
    setRooms(rooms.map((room) => (room.id === roomId ? { ...room, name } : room)))
  }

  const updateRoomDiscount = (roomId: number, discount: number) => {
    setRooms(rooms.map((room) => (room.id === roomId ? { ...room, discount } : room)))
  }

  const updateRoomTax = (roomId: number, tax: number) => {
    setRooms(rooms.map((room) => (room.id === roomId ? { ...room, tax } : room)))
  }

  const updateRoomInstallation = (roomId: number, installationCharge: number) => {
    setRooms(rooms.map((room) => (room.id === roomId ? { ...room, installationCharge } : room)))
  }

  const toggleRoomInstallation = (roomId: number, showInstallation: boolean) => {
    setRooms(rooms.map((room) => (room.id === roomId ? { ...room, showInstallation } : room)))
  }

  const deleteRoom = (roomId: number) => {
    setRooms(rooms.filter((room) => room.id !== roomId))
  }

  const openProductDialog = (roomId: number) => {
    setCurrentRoomId(roomId)
    setIsProductDialogOpen(true)
  }

  const openManualProductDialog = (roomId: number) => {
    setCurrentRoomId(roomId)
    setIsManualProductDialogOpen(true)
  }

  const openProductPhotoDialog = (roomId: number, productId: number) => {
    setCurrentRoomId(roomId)
    setCurrentProductId(productId)
    setIsProductPhotoDialogOpen(true)
  }

  const addProductToRoom = (product: Product) => {
    if (currentRoomId === null) return

    const productItem: ProductItem = {
      ...product,
      quantity: 1,
      unitPrice: product.mrp,
      totalPrice: product.mrp,
    }

    setRooms(
      rooms.map((room) => (room.id === currentRoomId ? { ...room, products: [...room.products, productItem] } : room)),
    )

    setIsProductDialogOpen(false)
    setProductSearchTerm("")
  }

  const addManualProductToRoom = () => {
    if (currentRoomId === null) return

    const newId = Math.floor(Math.random() * 10000) + 1000
    const productItem: ProductItem = {
      id: newId,
      ...manualProduct,
      totalPrice: manualProduct.quantity * manualProduct.unitPrice,
    }

    setRooms(
      rooms.map((room) => (room.id === currentRoomId ? { ...room, products: [...room.products, productItem] } : room)),
    )

    setManualProduct({
      name: "",
      brand: "",
      specifications: "",
      mrp: 0,
      quantity: 1,
      unitPrice: 0,
      internalPrice: 0,
      marginPercentage: 0,
      gettingPrice: false,
      photoUrl: "",
    })
    setIsManualProductDialogOpen(false)
  }

  const updateProductInRoom = (roomId: number, productId: number, updates: Partial<ProductItem>) => {
    setRooms(
      rooms.map((room) =>
        room.id === roomId
          ? {
              ...room,
              products: room.products.map((product) =>
                product.id === productId
                  ? {
                      ...product,
                      ...updates,
                      totalPrice:
                        updates.quantity !== undefined || updates.unitPrice !== undefined
                          ? (updates.quantity || product.quantity) * (updates.unitPrice || product.unitPrice)
                          : product.totalPrice,
                    }
                  : product,
              ),
            }
          : room,
      ),
    )
  }

  const removeProductFromRoom = (roomId: number, productId: number) => {
    setRooms(
      rooms.map((room) =>
        room.id === roomId ? { ...room, products: room.products.filter((product) => product.id !== productId) } : room,
      ),
    )
  }

  const calculateRoomSubtotal = (room: Room) => {
    return room.products.reduce((total, product) => total + product.totalPrice, 0)
  }

  const calculateRoomDiscountAmount = (room: Room) => {
    const subtotal = calculateRoomSubtotal(room)
    return (subtotal * room.discount) / 100
  }

  const calculateRoomTaxAmount = (room: Room) => {
    const subtotal = calculateRoomSubtotal(room)
    const discountAmount = calculateRoomDiscountAmount(room)
    const installationAmount = room.showInstallation ? room.installationCharge : 0
    return ((subtotal - discountAmount + installationAmount) * room.tax) / 100
  }

  const calculateRoomTotal = (room: Room) => {
    const subtotal = calculateRoomSubtotal(room)
    const discountAmount = calculateRoomDiscountAmount(room)
    const installationAmount = room.showInstallation ? room.installationCharge : 0
    const taxAmount = calculateRoomTaxAmount(room)
    return subtotal - discountAmount + installationAmount + taxAmount
  }

  const calculateSubtotal = () => {
    return rooms.reduce((total, room) => total + calculateRoomSubtotal(room), 0)
  }

  const calculateTotalDiscount = () => {
    return rooms.reduce((total, room) => total + calculateRoomDiscountAmount(room), 0)
  }

  const calculateTotalInstallation = () => {
    return (
      rooms.reduce((total, room) => total + (room.showInstallation ? room.installationCharge : 0), 0) +
      (showTotalInstallation ? installationCharge : 0)
    )
  }

  const calculateTotalTax = () => {
    return rooms.reduce((total, room) => total + calculateRoomTaxAmount(room), 0)
  }

  const calculateGrandTotal = () => {
    return (
      rooms.reduce((total, room) => total + calculateRoomTotal(room), 0) +
      (showTotalInstallation ? installationCharge : 0)
    )
  }

  const triggerLogoUpload = () => {
    logoInputRef.current?.click()
  }

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCompanyDetails({
          ...companyDetails,
          logo: e.target?.result as string,
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleProductPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && currentRoomId !== null && currentProductId !== null) {
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          updateProductInRoom(currentRoomId, currentProductId, {
            photoUrl: event.target.result as string,
          })
          setIsProductPhotoDialogOpen(false)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const applyGlobalDiscountToRooms = (discount: number) => {
    if (rooms.length === 0) return

    setRooms(
      rooms.map((room) => ({
        ...room,
        discount: discount,
      })),
    )
  }

  // Update the saveQuotation function to include the selected user
  const saveQuotation = async () => {
    if (!customer) {
      toast({
        title: "Error",
        description: "Please select a customer before saving the quotation.",
        variant: "destructive",
      })
      return
    }

    if (!salesperson) {
      toast({
        title: "Error",
        description: "Please select a sales person before saving the quotation.",
        variant: "destructive",
      })
      return
    }

    if (!selectedUser) {
      toast({
        title: "Error",
        description: "Please select a user who is creating this quotation.",
        variant: "destructive",
      })
      return
    }

    if (rooms.length === 0) {
      toast({
        title: "Error",
        description: "Please add at least one room with products before saving.",
        variant: "destructive",
      })
      return
    }

    try {
      const quotationData = {
        id: Date.now(),
        quotationNumber,
        date: new Date().toISOString(),
        customer,
        salesperson,
        rooms,
        installationCharge: showTotalInstallation ? installationCharge : 0,
        showTotalInstallation,
        showTotalDiscount,
        termsAndConditions,
        companyDetails,
        totalAmount: calculateGrandTotal(),
        status: "Pending",
        createdBy: selectedUser,
        createdAt: new Date().toISOString(),
        globalDiscount,
        influencerCommission,
      }

      // Save to localStorage
      const savedQuotations = JSON.parse(localStorage.getItem("quotations") || "[]")
      savedQuotations.push(quotationData)
      localStorage.setItem("quotations", JSON.stringify(savedQuotations))

      const stored = localStorage.getItem("quotation-prefixes")
      if (stored) {
        const prefixData = JSON.parse(stored)
        prefixData.currentNumber += 1
        localStorage.setItem("quotation-prefixes", JSON.stringify(prefixData))
      }

      toast({
        title: "Quotation Saved",
        description: `Quotation ${quotationNumber} has been saved successfully.`,
      })

      // Redirect to the search page
      router.push("/quotations/search")
    } catch (error) {
      console.error("Error saving quotation:", error)
      toast({
        title: "Error",
        description: "There was an error saving the quotation. Please try again.",
        variant: "destructive",
      })
    }
  }

  useEffect(() => {
    if (applyGlobalDiscount) {
      applyGlobalDiscountToRooms(globalDiscount)
    }
  }, [applyGlobalDiscount, globalDiscount])

  // Add a new useEffect for the discount and commission relationship
  useEffect(() => {
    // If discount is above 20%, set commission to 0
    if (globalDiscount > 20) {
      setInfluencerCommission(0)
    } else {
      // Otherwise, set commission to the remaining percentage (up to 20%)
      // Only update if the total would exceed 20%
      if (globalDiscount + influencerCommission > 20) {
        setInfluencerCommission(Math.max(0, 20 - globalDiscount))
      }
    }
  }, [globalDiscount])

  // Update the handleEditInfluencerCommission function to respect the 20% total limit
  const handleEditInfluencerCommission = (value: number) => {
    const newCommission = Number(value) || 0
    // Ensure commission + discount doesn't exceed 20%
    if (globalDiscount > 20) {
      setInfluencerCommission(0)
    } else if (globalDiscount + newCommission > 20) {
      setInfluencerCommission(Math.max(0, 20 - globalDiscount))
    } else {
      setInfluencerCommission(newCommission)
    }
  }

  const openEmailDialog = () => {
    if (!customer) {
      toast({
        title: "Error",
        description: "Please select a customer before sending an email.",
        variant: "destructive",
      })
      return
    }

    // Pre-fill email details
    setEmailRecipient(customer.email || "")
    setEmailSubject(`Quotation ${new Date().toLocaleDateString()} - ${customer.name}`)
    setEmailMessage(
      `Dear ${customer.name},\n\nPlease find attached the quotation as requested.\n\nBest regards,\n${salesperson?.name || "MWD Interiors"}`,
    )

    setIsEmailDialogOpen(true)
  }

  const sendEmail = () => {
    // In a real application, this would send an email with the quotation attached
    // For demo purposes, we'll just show a success message

    toast({
      title: "Email Sent",
      description: `Quotation has been emailed to ${emailRecipient}.`,
    })

    setIsEmailDialogOpen(false)
  }

  // Update the export functions to properly generate and download files

  const exportToPdf = () => {
    if (!customer || !salesperson || rooms.length === 0) {
      toast({
        title: "Error",
        description: "Please complete the quotation before exporting to PDF.",
        variant: "destructive",
      })
      return
    }

    try {
      const quotationData = {
        quotationNumber,
        date: new Date().toISOString(),
        customer,
        salesperson,
        rooms,
        installationCharge: showTotalInstallation ? installationCharge : 0,
        showTotalInstallation,
        showTotalDiscount,
        termsAndConditions,
        companyDetails,
        totalAmount: calculateGrandTotal(),
        createdBy: selectedUser,
        globalDiscount,
        influencerCommission,
      }

      const pdfBlob = generatePdf(quotationData)
      const filename = `Quotation_${quotationNumber}_${new Date().toISOString().split("T")[0]}.pdf`
      downloadFile(pdfBlob, filename)

      toast({
        title: "PDF Generated",
        description: `Your quotation has been exported as ${filename}.`,
      })
    } catch (error) {
      console.error("Error exporting to PDF:", error)
      toast({
        title: "Error",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      })
    }
  }

  const exportToDoc = () => {
    if (!customer || !salesperson || rooms.length === 0) {
      toast({
        title: "Error",
        description: "Please complete the quotation before exporting to DOC.",
        variant: "destructive",
      })
      return
    }

    try {
      const quotationData = {
        quotationNumber,
        date: new Date().toISOString(),
        customer,
        salesperson,
        rooms,
        installationCharge: showTotalInstallation ? installationCharge : 0,
        showTotalInstallation,
        showTotalDiscount,
        termsAndConditions,
        companyDetails,
        totalAmount: calculateGrandTotal(),
        createdBy: selectedUser,
        globalDiscount,
        influencerCommission,
      }

      // Generate the DOC and trigger download
      // Placeholder for DOC generation, as there's no specific update for it,
      // but it should ideally use a similar approach to PDF/Excel if a utility exists.
      // For now, we'll mock it or indicate it needs implementation.
      // const docBlob = generateDoc(quotationData); // Assuming generateDoc exists and works similarly
      // const filename = `Quotation_${quotationNumber}_${new Date().toISOString().split("T")[0]}.docx`
      // downloadFile(docBlob, filename)

      toast({
        title: "DOC Export (Placeholder)",
        description: "DOC export functionality needs to be implemented.",
      })
    } catch (error) {
      console.error("Error exporting to DOC:", error)
      toast({
        title: "Error",
        description: "There was an error exporting to DOC. Please try again.",
        variant: "destructive",
      })
    }
  }

  const exportToExcel = () => {
    if (!customer || !salesperson || rooms.length === 0) {
      toast({
        title: "Error",
        description: "Please complete the quotation before exporting to Excel.",
        variant: "destructive",
      })
      return
    }

    try {
      const quotationData = {
        quotationNumber,
        date: new Date().toISOString(),
        customer,
        salesperson,
        rooms,
        installationCharge: showTotalInstallation ? installationCharge : 0,
        showTotalInstallation,
        showTotalDiscount,
        termsAndConditions,
        companyDetails,
        totalAmount: calculateGrandTotal(),
        createdBy: selectedUser,
      }

      const excelBlob = generateExcel(quotationData)
      const filename = `Quotation_${quotationNumber}_${new Date().toISOString().split("T")[0]}.xlsx`
      downloadFile(excelBlob, filename)

      toast({
        title: "Excel Generated",
        description: `Your quotation has been exported as ${filename}.`,
      })
    } catch (error) {
      console.error("Error exporting to Excel:", error)
      toast({
        title: "Error",
        description: "There was an error generating the Excel file. Please try again.",
        variant: "destructive",
      })
    }
  }

  const exportToCsv = () => {
    if (!customer || !salesperson || rooms.length === 0) {
      toast({
        title: "Error",
        description: "Please complete the quotation before exporting to CSV.",
        variant: "destructive",
      })
      return
    }

    try {
      const quotationData = {
        quotationNumber,
        date: new Date().toISOString(),
        customer,
        salesperson,
        rooms,
        installationCharge: showTotalInstallation ? installationCharge : 0,
        showTotalInstallation,
        showTotalDiscount,
        termsAndConditions,
        companyDetails,
        totalAmount: calculateGrandTotal(),
        createdBy: selectedUser,
      }

      const csvBlob = generateCsv(quotationData)
      const filename = `Quotation_${quotationNumber}_${new Date().toISOString().split("T")[0]}.csv`
      downloadFile(csvBlob, filename)

      toast({
        title: "CSV Generated",
        description: `Your quotation has been exported as ${filename}.`,
      })
    } catch (error) {
      console.error("Error exporting to CSV:", error)
      toast({
        title: "Error",
        description: "There was an error generating the CSV file. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Add the user selection dropdown to the UI
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold">Create Quotation</h1>
        <div className="flex gap-2">
          <Button onClick={saveQuotation}>
            <Save className="mr-2 h-4 w-4" />
            Save Quotation
          </Button>
        </div>
      </div>

      <Card className="mb-8 bg-gradient-to-r from-slate-50 to-slate-100">
        <CardContent className="pt-8">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
            <div className="flex-shrink-0">
              <img
                src={companyDetails.logo || "/placeholder.svg"}
                alt={COMPANY_CONFIG.name}
                className="h-24 w-auto object-contain"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{COMPANY_CONFIG.name}</h2>
              <p className="text-sm text-gray-600 mb-1">{COMPANY_CONFIG.address}</p>
              <p className="text-sm text-gray-600">Pin: {COMPANY_CONFIG.pin}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Quotation Number</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 items-end">
            <div className="flex-1">
              <Label>Edit Quotation Number (e.g., MXA-0001)</Label>
              <Input
                value={quotationNumber}
                onChange={(e) => setQuotationNumber(e.target.value.toUpperCase())}
                placeholder="Enter quotation number"
                className="mt-2"
              />
            </div>
            <a href="/quotations/setup" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                Settings
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Customer Information */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Customer Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {customer ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">{customer.name}</h3>
                <Button variant="ghost" size="sm" onClick={() => setIsCustomerDialogOpen(true)}>
                  Change
                </Button>
              </div>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Address:</span> {customer.address}
                </p>
                <p>
                  <span className="font-medium">Mobile:</span> {customer.mobile}
                </p>
                <p>
                  <span className="font-medium">GST:</span> {customer.gst}
                </p>
                {customer.email && (
                  <p>
                    <span className="font-medium">Email:</span> {customer.email}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <Button className="w-full" onClick={() => setIsCustomerDialogOpen(true)}>
              <Search className="mr-2 h-4 w-4" />
              Select Customer
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Sales Person Information */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Sales Person</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {salesperson ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">{salesperson.name}</h3>
                <Button variant="ghost" size="sm" onClick={() => setIsSalespersonDialogOpen(true)}>
                  Change
                </Button>
              </div>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Mobile:</span> {salesperson.mobile}
                </p>
                <p>
                  <span className="font-medium">Region:</span> {salesperson.place}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {salesperson.email}
                </p>
              </div>
            </div>
          ) : (
            <Button className="w-full" onClick={() => setIsSalespersonDialogOpen(true)}>
              <Search className="mr-2 h-4 w-4" />
              Select Sales Person
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Add User Selection Card */}
      <div className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Created By</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="user-selection">Select User</Label>
              <Select value={selectedUser} onValueChange={setSelectedUser}>
                <SelectTrigger id="user-selection">
                  <SelectValue placeholder="Select who is creating this quotation" />
                </SelectTrigger>
                <SelectContent>
                  {USERS.map((user) => (
                    <SelectItem key={user.id} value={user.name}>
                      {user.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rooms Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Rooms</h2>
          <Button onClick={addRoom}>
            <Plus className="mr-2 h-4 w-4" />
            Add Room
          </Button>
        </div>

        {rooms.length === 0 ? (
          <div className="bg-muted p-8 rounded-lg text-center">
            <p className="text-muted-foreground mb-4">No rooms added yet.</p>
            <Button onClick={addRoom}>
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Room
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {rooms.map((room) => (
              <Card key={room.id}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Input
                        value={room.name}
                        onChange={(e) => updateRoomName(room.id, e.target.value)}
                        className="font-semibold text-lg w-[200px]"
                      />
                      <Button variant="destructive" size="icon" onClick={() => deleteRoom(room.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => openManualProductDialog(room.id)} variant="outline">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Manual Product
                      </Button>
                      <Button onClick={() => openProductDialog(room.id)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Product
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {room.products.length === 0 ? (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground mb-2">No products added to this room yet.</p>
                      <div className="flex justify-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => openManualProductDialog(room.id)}>
                          <Plus className="mr-2 h-4 w-4" />
                          Add Manual Product
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => openProductDialog(room.id)}>
                          <Plus className="mr-2 h-4 w-4" />
                          Add Product
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 px-1 font-medium">No</th>
                            <th className="text-left py-2 px-1 font-medium">Product</th>
                            <th className="text-left py-2 px-1 font-medium hidden lg:table-cell">Description</th>
                            <th className="text-right py-2 px-1 font-medium">MRP</th>
                            <th className="text-right py-2 px-1 font-medium">Qty</th>
                            <th className="text-right py-2 px-1 font-medium">Unit Price</th>
                            <th className="text-right py-2 px-1 font-medium">Total</th>
                            <th className="text-center py-2 px-1 font-medium">Photo</th>
                            <th className="text-center py-2 px-1 font-medium">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {room.products.map((product, index) => (
                            <tr key={product.id} className="border-b">
                              <td className="py-2 px-1">{index + 1}</td>
                              <td className="py-2 px-1">{product.name}</td>
                              <td className="py-2 px-1 hidden lg:table-cell">{product.specifications}</td>
                              <td className="py-2 px-1 text-right">₹{product.mrp.toLocaleString()}</td>
                              <td className="py-2 px-1">
                                <Input
                                  type="number"
                                  min="1"
                                  value={product.quantity}
                                  onChange={(e) =>
                                    updateProductInRoom(room.id, product.id, {
                                      quantity: Number.parseInt(e.target.value) || 1,
                                    })
                                  }
                                  className="w-16 text-right"
                                />
                              </td>
                              <td className="py-2 px-1">
                                <Input
                                  type="number"
                                  min="0"
                                  value={product.unitPrice}
                                  onChange={(e) =>
                                    updateProductInRoom(room.id, product.id, {
                                      unitPrice: Number.parseInt(e.target.value) || 0,
                                    })
                                  }
                                  className="w-24 text-right"
                                />
                              </td>
                              <td className="py-2 px-1 text-right font-medium">
                                ₹{product.totalPrice.toLocaleString()}
                              </td>
                              <td className="py-2 px-1 text-center">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => openProductPhotoDialog(room.id, product.id)}
                                >
                                  {product.photoUrl ? (
                                    <img
                                      src={product.photoUrl || "/placeholder.svg"}
                                      alt={product.name}
                                      className="h-8 w-8 object-cover rounded-full"
                                    />
                                  ) : (
                                    <ImageIcon className="h-4 w-4" />
                                  )}
                                </Button>
                              </td>
                              <td className="py-2 px-1 text-center">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeProductFromRoom(room.id, product.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>

                        <tr>
                          <td colSpan={4} className="py-2 px-1 text-right font-medium">
                            Installation & Configuration:
                          </td>
                          <td className="py-2 px-1 text-center">
                            <div className="flex items-center justify-end space-x-2">
                              <Switch
                                id={`show-installation-${room.id}`}
                                checked={room.showInstallation}
                                onCheckedChange={(checked) => toggleRoomInstallation(room.id, checked)}
                              />
                              <Label htmlFor={`show-installation-${room.id}`} className="text-xs">
                                {room.showInstallation ? "Show" : "Hide"}
                              </Label>
                            </div>
                          </td>
                          <td className="py-2 px-1">
                            <Input
                              type="number"
                              min="0"
                              value={room.installationCharge}
                              onChange={(e) => updateRoomInstallation(room.id, Number.parseInt(e.target.value) || 0)}
                              className="w-24 text-right"
                              disabled={!room.showInstallation}
                            />
                          </td>
                          <td className="py-2 px-1 text-right font-medium">
                            ₹{(room.showInstallation ? room.installationCharge : 0).toLocaleString()}
                          </td>
                          <td colSpan={2}></td>
                        </tr>

                        <tfoot>
                          <tr className="border-t">
                            <td colSpan={6} className="py-2 px-1 text-right font-medium">
                              Subtotal:
                            </td>
                            <td className="py-2 px-1 text-right font-medium">
                              ₹{calculateRoomSubtotal(room).toLocaleString()}
                            </td>
                            <td colSpan={2}></td>
                          </tr>
                          <tr>
                            <td colSpan={5} className="py-2 px-1 text-right font-medium">
                              Discount (%):
                            </td>
                            <td className="py-2 px-1">
                              <Input
                                type="number"
                                min="0"
                                max="100"
                                value={room.discount}
                                onChange={(e) => updateRoomDiscount(room.id, Number.parseInt(e.target.value) || 0)}
                                className="w-16 text-right"
                              />
                            </td>
                            <td className="py-2 px-1 text-right font-medium">
                              ₹{calculateRoomDiscountAmount(room).toLocaleString()}
                            </td>
                            <td colSpan={2}></td>
                          </tr>

                          <tr>
                            <td colSpan={5} className="py-2 px-1 text-right font-medium">
                              Tax (%):
                            </td>
                            <td className="py-2 px-1">
                              <Input
                                type="number"
                                min="0"
                                max="100"
                                value={room.tax}
                                onChange={(e) => updateRoomTax(room.id, Number.parseInt(e.target.value) || 0)}
                                className="w-16 text-right"
                              />
                            </td>
                            <td className="py-2 px-1 text-right font-medium">
                              ₹{calculateRoomTaxAmount(room).toLocaleString()}
                            </td>
                            <td colSpan={2}></td>
                          </tr>
                          <tr className="border-t">
                            <td colSpan={6} className="py-2 px-1 text-right font-medium">
                              Total:
                            </td>
                            <td className="py-2 px-1 text-right font-medium">
                              ₹{calculateRoomTotal(room).toLocaleString()}
                            </td>
                            <td colSpan={2}></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Installation Charges */}
      <div className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Total Installation Charges</span>
              <div className="flex items-center space-x-2">
                <Switch
                  id="show-total-installation"
                  checked={showTotalInstallation}
                  onCheckedChange={setShowTotalInstallation}
                />
                <Label htmlFor="show-total-installation">{showTotalInstallation ? "Show" : "Hide"}</Label>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="installation-charge">Installation Charge (₹)</Label>
              <Input
                id="installation-charge"
                type="number"
                min="0"
                value={installationCharge}
                onChange={(e) => setInstallationCharge(Number.parseInt(e.target.value) || 0)}
                disabled={!showTotalInstallation}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Global Discount */}
      <div className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Global Discount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="apply-global-discount"
                  checked={applyGlobalDiscount}
                  onCheckedChange={(checked) => setApplyGlobalDiscount(checked as boolean)}
                />
                <Label htmlFor="apply-global-discount">Apply same discount to all rooms</Label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="global-discount">Global Discount (%)</Label>
                  <Input
                    id="global-discount"
                    type="number"
                    min="0"
                    max="100"
                    value={globalDiscount}
                    onChange={(e) => {
                      const value = Number.parseInt(e.target.value) || 0
                      setGlobalDiscount(value)
                      if (applyGlobalDiscount) {
                        applyGlobalDiscountToRooms(value)
                      }
                    }}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="influencer-commission">Influencer Commission (%)</Label>
                  <Input
                    id="influencer-commission"
                    type="number"
                    min="0"
                    max={globalDiscount > 20 ? 0 : Math.max(0, 20 - globalDiscount)}
                    value={influencerCommission}
                    onChange={(e) => handleEditInfluencerCommission(Number.parseInt(e.target.value) || 0)}
                    className="w-full"
                    disabled={globalDiscount > 20}
                  />
                  {globalDiscount > 20 ? (
                    <p className="text-xs text-muted-foreground">No commission for discounts above 20%</p>
                  ) : (
                    <p className="text-xs text-muted-foreground">Maximum combined discount and commission: 20%</p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <p className="text-sm">
                  <span className="font-medium">Customer Discount:</span> {globalDiscount - influencerCommission}%
                </p>
                <p className="text-sm">
                  <span className="font-medium">Influencer Commission:</span> {influencerCommission}%
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Note: This information will not appear on exported documents
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Terms and Conditions */}
      <div className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Terms and Conditions</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea value={termsAndConditions} onChange={(e) => setTermsAndConditions(e.target.value)} rows={5} />
          </CardContent>
        </Card>
      </div>

      {/* Grand Total and Actions */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <div>
          <div className="text-lg mb-1">Subtotal: ₹{calculateSubtotal().toLocaleString()}</div>

          {calculateTotalInstallation() > 0 && (
            <div className="text-lg mb-1">Total Installation: ₹{calculateTotalInstallation().toLocaleString()}</div>
          )}
          <div className="text-lg mb-1">Total Tax: ₹{calculateTotalTax().toLocaleString()}</div>
          <div className="text-2xl font-bold">Grand Total: ₹{calculateGrandTotal().toLocaleString()}</div>

          <div className="mt-2">
            <p className="text-sm text-muted-foreground">
              {influencerCommission > 0 && globalDiscount <= 20
                ? `Influencer Commission: ₹${Math.round((calculateTotalDiscount() * influencerCommission) / globalDiscount).toLocaleString()}`
                : ""}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" onClick={openEmailDialog}>
            <Mail className="mr-2 h-4 w-4" />
            Email Quotation
          </Button>
          <Button variant="outline" onClick={exportToPdf}>
            <FileDown className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={exportToDoc}>
            <FileText className="mr-2 h-4 w-4" />
            Export DOC
          </Button>
          <Button variant="outline" onClick={exportToExcel}>
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Export Excel
          </Button>
          <Button variant="outline" onClick={exportToCsv}>
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Customer Selection Dialog */}
      <Dialog open={isCustomerDialogOpen} onOpenChange={setIsCustomerDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Select Customer</DialogTitle>
            <DialogDescription>Search and select a customer for this quotation.</DialogDescription>
          </DialogHeader>
          <div className="relative mb-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search customers..."
              className="pl-8"
              value={customerSearchTerm}
              onChange={(e) => setCustomerSearchTerm(e.target.value)}
            />
          </div>
          <div className="border rounded-md overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left py-2 px-4 font-medium">Name</th>
                  <th className="text-left py-2 px-4 font-medium hidden md:table-cell">Address</th>
                  <th className="text-left py-2 px-4 font-medium">Mobile</th>
                  <th className="text-left py-2 px-4 font-medium hidden md:table-cell">GST</th>
                  <th className="text-center py-2 px-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((c) => (
                  <tr key={c.id} className="border-t">
                    <td className="py-2 px-4">{c.name}</td>
                    <td className="py-2 px-4 hidden md:table-cell">{c.address}</td>
                    <td className="py-2 px-4">{c.mobile}</td>
                    <td className="py-2 px-4 hidden md:table-cell">{c.gst}</td>
                    <td className="py-2 px-4 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setCustomer(c)
                          setIsCustomerDialogOpen(false)
                        }}
                      >
                        Select
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredCustomers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-muted-foreground">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCustomerDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Salesperson Selection Dialog */}
      <Dialog open={isSalespersonDialogOpen} onOpenChange={setIsSalespersonDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Select Sales Person</DialogTitle>
            <DialogDescription>Search and select a sales person for this quotation.</DialogDescription>
          </DialogHeader>
          <div className="relative mb-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search sales personnel..."
              className="pl-8"
              value={salespersonSearchTerm}
              onChange={(e) => setSalespersonSearchTerm(e.target.value)}
            />
          </div>
          <div className="border rounded-md overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left py-2 px-4 font-medium">Name</th>
                  <th className="text-left py-2 px-4 font-medium">Mobile</th>
                  <th className="text-left py-2 px-4 font-medium hidden md:table-cell">Region</th>
                  <th className="text-left py-2 px-4 font-medium hidden md:table-cell">Email</th>
                  <th className="text-center py-2 px-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSalespeople.map((s) => (
                  <tr key={s.id} className="border-t">
                    <td className="py-2 px-4">{s.name}</td>
                    <td className="py-2 px-4">{s.mobile}</td>
                    <td className="py-2 px-4 hidden md:table-cell">{s.place}</td>
                    <td className="py-2 px-4 hidden md:table-cell">{s.email}</td>
                    <td className="py-2 px-4 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSalesperson(s)
                          setIsSalespersonDialogOpen(false)
                        }}
                      >
                        Select
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredSalespeople.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-muted-foreground">
                      No sales personnel found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSalespersonDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Product Selection Dialog */}
      <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Add Product</DialogTitle>
            <DialogDescription>Search and select a product to add to the room.</DialogDescription>
          </DialogHeader>
          <div className="relative mb-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="pl-8"
              value={productSearchTerm}
              onChange={(e) => setProductSearchTerm(e.target.value)}
            />
          </div>
          <div className="border rounded-md overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left py-2 px-4 font-medium">Name</th>
                  <th className="text-left py-2 px-4 font-medium">Brand</th>
                  <th className="text-left py-2 px-4 font-medium hidden md:table-cell">Specifications</th>
                  <th className="text-right py-2 px-4 font-medium">MRP</th>
                  <th className="text-center py-2 px-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="py-2 px-4">{p.name}</td>
                    <td className="py-2 px-4">{p.brand}</td>
                    <td className="py-2 px-4 hidden md:table-cell">{p.specifications}</td>
                    <td className="py-2 px-4 text-right">₹{p.mrp.toLocaleString()}</td>
                    <td className="py-2 px-4 text-center">
                      <Button variant="ghost" size="sm" onClick={() => addProductToRoom(p)}>
                        Add
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-muted-foreground">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsProductDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Manual Product Entry Dialog */}
      <Dialog open={isManualProductDialogOpen} onOpenChange={setIsManualProductDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Manual Product</DialogTitle>
            <DialogDescription>Enter the details of the product to add to the room.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="manual-name">Product Name</Label>
              <Input
                id="manual-name"
                value={manualProduct.name}
                onChange={(e) => setManualProduct({ ...manualProduct, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="manual-brand">Brand</Label>
              <Input
                id="manual-brand"
                value={manualProduct.brand}
                onChange={(e) => setManualProduct({ ...manualProduct, brand: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="manual-specifications">Description</Label>
              <Textarea
                id="manual-specifications"
                value={manualProduct.specifications}
                onChange={(e) => setManualProduct({ ...manualProduct, specifications: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="manual-mrp">MRP (₹)</Label>
                <Input
                  id="manual-mrp"
                  type="number"
                  min="0"
                  value={manualProduct.mrp}
                  onChange={(e) => setManualProduct({ ...manualProduct, mrp: Number.parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="manual-unit-price">Unit Price (₹)</Label>
                <Input
                  id="manual-unit-price"
                  type="number"
                  min="0"
                  value={manualProduct.unitPrice}
                  onChange={(e) =>
                    setManualProduct({ ...manualProduct, unitPrice: Number.parseInt(e.target.value) || 0 })
                  }
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="manual-quantity">Quantity</Label>
              <Input
                id="manual-quantity"
                type="number"
                min="1"
                value={manualProduct.quantity}
                onChange={(e) => setManualProduct({ ...manualProduct, quantity: Number.parseInt(e.target.value) || 1 })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsManualProductDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={addManualProductToRoom}>Add Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Product Photo Dialog */}
      <Dialog open={isProductPhotoDialogOpen} onOpenChange={setIsProductPhotoDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Product Photo</DialogTitle>
            <DialogDescription>Upload a photo for this product.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <input
              type="file"
              ref={productPhotoInputRef}
              onChange={handleProductPhotoUpload}
              className="hidden"
              accept="image/*"
            />
            <Button onClick={() => productPhotoInputRef.current?.click()} className="w-full">
              <Upload className="mr-2 h-4 w-4" />
              Select Photo
            </Button>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsProductPhotoDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Email Dialog */}
      <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Email Quotation</DialogTitle>
            <DialogDescription>Send this quotation via email.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="email-recipient">Recipient Email</Label>
              <Input
                id="email-recipient"
                type="email"
                value={emailRecipient}
                onChange={(e) => setEmailRecipient(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email-subject">Subject</Label>
              <Input id="email-subject" value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email-message">Message</Label>
              <Textarea
                id="email-message"
                value={emailMessage}
                onChange={(e) => setEmailMessage(e.target.value)}
                rows={5}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEmailDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={sendEmail}>Send Email</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
