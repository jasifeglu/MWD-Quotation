"use client"

import { useState, useEffect } from "react"
import { Search, Eye, Pencil, FileDown, FileText, FileSpreadsheet } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { generatePdf, generateDoc, generateExcel, generateCsv, downloadFile } from "@/lib/pdf-generator"

// Define users
const USERS = [
  { id: 1, username: "vishnupriya", name: "Vishnupriya" },
  { id: 2, username: "fathimathrashida", name: "Fathimath Rashida" },
  { id: 3, username: "hasnaanwar", name: "Hasna Anwar" },
  { id: 4, username: "anusha", name: "Anusha" },
  { id: 5, username: "jasif", name: "Jasif" },
]

export default function MyQuotationsPage() {
  const { toast } = useToast()

  // Load quotations from localStorage
  const [quotations, setQuotations] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")
  const [selectedUser, setSelectedUser] = useState<string>("")

  // Load saved quotations when the component mounts
  useEffect(() => {
    const savedQuotations = JSON.parse(localStorage.getItem("quotations") || "[]")
    setQuotations(savedQuotations)
  }, [])

  // Filter quotations by selected user
  const userFilteredQuotations = selectedUser ? quotations.filter((q) => q.createdBy === selectedUser) : quotations

  const filteredQuotations = userFilteredQuotations.filter((quotation) => {
    // Search term filter
    const matchesSearch =
      quotation.quotationNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quotation.customer?.name.toLowerCase().includes(searchTerm.toLowerCase())

    // Status filter
    const matchesStatus = statusFilter === "all" || quotation.status?.toLowerCase() === statusFilter.toLowerCase()

    // Date filter (simplified for demo)
    let matchesDate = true
    const quotationDate = new Date(quotation.date)
    const today = new Date()
    const lastMonth = new Date()
    lastMonth.setMonth(today.getMonth() - 1)

    if (dateFilter === "thisMonth") {
      matchesDate = quotationDate.getMonth() === today.getMonth() && quotationDate.getFullYear() === today.getFullYear()
    } else if (dateFilter === "lastMonth") {
      matchesDate =
        quotationDate.getMonth() === lastMonth.getMonth() && quotationDate.getFullYear() === lastMonth.getFullYear()
    }

    return matchesSearch && matchesStatus && matchesDate
  })

  const handleDownloadPdf = (quotation: any) => {
    // Generate the PDF and trigger download
    const pdfBlob = generatePdf(quotation)
    const filename = `Quotation_${quotation.customer.name.replace(/\s+/g, "_")}_${quotation.quotationNumber}.pdf`
    downloadFile(pdfBlob, filename)

    toast({
      title: "PDF Generated",
      description: `Your quotation has been exported as ${filename} and saved to your computer.`,
    })
  }

  const handleDownloadDoc = (quotation: any) => {
    // Generate the DOC and trigger download
    const docBlob = generateDoc(quotation)
    const filename = `Quotation_${quotation.customer.name.replace(/\s+/g, "_")}_${quotation.quotationNumber}.docx`
    downloadFile(docBlob, filename)

    toast({
      title: "DOC Generated",
      description: `Your quotation has been exported as ${filename} and saved to your computer.`,
    })
  }

  const handleDownloadExcel = (quotation: any) => {
    // Generate the Excel and trigger download
    const excelBlob = generateExcel(quotation)
    const filename = `Quotation_${quotation.customer.name.replace(/\s+/g, "_")}_${quotation.quotationNumber}.xlsx`
    downloadFile(excelBlob, filename)

    toast({
      title: "Excel Generated",
      description: `Your quotation has been exported as ${filename} and saved to your computer.`,
    })
  }

  const handleDownloadCsv = (quotation: any) => {
    // Generate the CSV and trigger download
    const csvBlob = generateCsv(quotation)
    const filename = `Quotation_${quotation.customer.name.replace(/\s+/g, "_")}_${quotation.quotationNumber}.csv`
    downloadFile(csvBlob, filename)

    toast({
      title: "CSV Generated",
      description: `Your quotation has been exported as ${filename} and saved to your computer.`,
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Quotations</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by quotation number or customer..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-4">
          <Select value={selectedUser} onValueChange={setSelectedUser}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select User" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              {USERS.map((user) => (
                <SelectItem key={user.id} value={user.name}>
                  {user.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="thisMonth">This Month</SelectItem>
              <SelectItem value="lastMonth">Last Month</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Quotation #</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Created By</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="hidden md:table-cell">Discount</TableHead>
              <TableHead className="hidden md:table-cell">Commission</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredQuotations.length > 0 ? (
              filteredQuotations.map((quotation) => (
                <TableRow key={quotation.id}>
                  <TableCell className="font-medium">{quotation.quotationNumber}</TableCell>
                  <TableCell>{new Date(quotation.date).toLocaleDateString()}</TableCell>
                  <TableCell>{quotation.customer?.name}</TableCell>
                  <TableCell>{quotation.createdBy}</TableCell>
                  <TableCell className="text-right">₹{quotation.totalAmount?.toLocaleString()}</TableCell>
                  <TableCell className="hidden md:table-cell">{quotation.globalDiscount || 0}%</TableCell>
                  <TableCell className="hidden md:table-cell">{quotation.influencerCommission || 0}%</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        quotation.status === "Approved"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                          : quotation.status === "Rejected"
                            ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                      }`}
                    >
                      {quotation.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/quotations/${quotation.id}`}>
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">View</span>
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/quotations/${quotation.id}/edit`}>
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Edit</span>
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDownloadPdf(quotation)}
                        title="Download PDF"
                      >
                        <FileDown className="h-4 w-4" />
                        <span className="sr-only">Download PDF</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDownloadDoc(quotation)}
                        title="Download DOC"
                      >
                        <FileText className="h-4 w-4" />
                        <span className="sr-only">Download DOC</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDownloadExcel(quotation)}
                        title="Download Excel"
                      >
                        <FileSpreadsheet className="h-4 w-4" />
                        <span className="sr-only">Download Excel</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-4">
                  No quotations found matching your search criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
