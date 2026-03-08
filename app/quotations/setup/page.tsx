"use client"

import { useState, useEffect } from "react"
import { Save, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function QuotationSetupPage() {
  const [quotationPrefix, setQuotationPrefix] = useState("MXA")
  const [currentNumber, setCurrentNumber] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    // Load from localStorage
    const stored = localStorage.getItem("quotation-prefixes")
    if (stored) {
      const data = JSON.parse(stored)
      setQuotationPrefix(data.prefix)
      setCurrentNumber(data.currentNumber)
    }
    setIsLoading(false)
  }, [])

  const handleSavePrefix = () => {
    const data = {
      prefix: quotationPrefix.toUpperCase(),
      currentNumber: currentNumber,
      year: new Date().getFullYear(),
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem("quotation-prefixes", JSON.stringify(data))
    toast({
      title: "Settings Saved",
      description: `Quotation prefix has been set to ${quotationPrefix.toUpperCase()}-${(currentNumber + 1).toString().padStart(4, "0")}`,
    })
  }

  const handleResetCounter = () => {
    setCurrentNumber(0)
    const data = {
      prefix: quotationPrefix.toUpperCase(),
      currentNumber: 0,
      year: new Date().getFullYear(),
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem("quotation-prefixes", JSON.stringify(data))
    toast({
      title: "Counter Reset",
      description: "The quotation counter has been reset to 0. Next quotation will be 0001.",
    })
  }

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Quotation Settings</h1>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Quotation Numbering</CardTitle>
          <CardDescription>Configure your quotation number format and counter</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="prefix">Quotation Prefix</Label>
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <Input
                    id="prefix"
                    value={quotationPrefix}
                    onChange={(e) => setQuotationPrefix(e.target.value.toUpperCase())}
                    placeholder="e.g., MXA"
                    maxLength={5}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Use 2-5 characters. Example: MXA-0001, ABC-0001</p>
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="counter">Current Counter</Label>
              <Input
                id="counter"
                type="number"
                value={currentNumber}
                onChange={(e) => setCurrentNumber(Math.max(0, Number(e.target.value)))}
                min="0"
              />
              <p className="text-xs text-muted-foreground">
                Next quotation will be:{" "}
                <strong>
                  {quotationPrefix}-{(currentNumber + 1).toString().padStart(4, "0")}
                </strong>
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded p-3">
              <p className="text-sm">
                <strong>Preview:</strong> {quotationPrefix}-{(currentNumber + 1).toString().padStart(4, "0")}
              </p>
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={handleResetCounter}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset Counter
            </Button>
            <Button onClick={handleSavePrefix}>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
