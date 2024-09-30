'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { AlertTriangle, Shield, Activity, Wifi } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

export function Dashboard() {
  const [packets, setPackets] = useState([])
  const [networkInterface, setNetworkInterface] = useState('Intel(R) Wi-Fi 6E AX211 160MHz')
  const [filter, setFilter] = useState('')
  const [selectedPacket, setSelectedPacket] = useState(null)

  const fetchPackets = async () => {
    try {
      const response = await axios.get('http://localhost:5000/get_packets')
      setPackets(response.data)
    } catch (error) {
      console.error('Failed to fetch packets:', error)
    }
  }

  useEffect(() => {
    fetchPackets()
    const interval = setInterval(fetchPackets, 3000) // Fetch packets every 3 seconds
    return () => clearInterval(interval)
  }, [])

  const filteredPackets = packets.filter(packet =>
    packet.summary.toLowerCase().includes(filter.toLowerCase()) ||
    packet.prediction.toLowerCase().includes(filter.toLowerCase())
  )

  const threatCount = packets.filter(packet => packet.prediction !== 'Normal').length

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Network Intrusion Detection System</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Packets</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{packets.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Potential Threats</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{threatCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Network Interface</CardTitle>
              <Wifi className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Select value={networkInterface} onValueChange={setNetworkInterface}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select interface" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Intel(R) Wi-Fi 6E AX211 160MHz">Intel(R) Wi-Fi 6E AX211 160MHz</SelectItem>
                  <SelectItem value="Ethernet">Ethernet</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-between items-center mb-4">
          <Input
            className="max-w-sm"
            placeholder="Filter packets..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Captured Packets</CardTitle>
            <CardDescription>Real-time network traffic analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50%]">Summary</TableHead>
                  <TableHead className="w-[30%]">Prediction</TableHead>
                  <TableHead className="w-[20%]">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPackets.map((packet, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{packet.summary}</TableCell>
                    <TableCell>
                      <Badge variant={packet.prediction === 'Normal' ? 'secondary' : 'destructive'}>
                        {packet.prediction}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedPacket(packet)}>
                            Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <DialogTitle>Packet Details</DialogTitle>
                            <DialogDescription>
                              Detailed information about the selected packet.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <span className="font-bold">Summary:</span>
                              <span className="col-span-3">{selectedPacket?.summary}</span>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <span className="font-bold">Prediction:</span>
                              <span className="col-span-3">{selectedPacket?.prediction}</span>
                            </div>
                            {/* Add more packet details here */}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
