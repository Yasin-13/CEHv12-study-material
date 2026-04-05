'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { AlertTriangle, Activity, Wifi, RefreshCcw, BarChart2 } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useSpring, animated } from 'react-spring'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { GiShieldReflect } from "react-icons/gi";


const AnimatedNumber = ({ n }) => {
  const { number } = useSpring({
    from: { number: 0 },
    number: n,
    delay: 200,
    config: { mass: 1, tension: 20, friction: 10 },
  })
  return <animated.div>{number.to((n) => n.toFixed(0))}</animated.div>
}
  7
export function DashboardWithChart() {
  const [packets, setPackets] = useState([])
  const [networkInterface, setNetworkInterface] = useState('Intel(R) Wi-Fi 6E AX211 160MHz')
  const [filter, setFilter] = useState('')
  const [selectedPacket, setSelectedPacket] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const fetchPackets = async () => {
    setIsLoading(true)
    try {
      const response = await axios.get('http://localhost:5000/get_packets')
      setPackets(response.data)
    } catch (error) {
      console.error('Failed to fetch packets:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchPackets()
    const interval = setInterval(fetchPackets, 1000) // Fetch packets every 3 seconds
    return () => clearInterval(interval)
  }, [])

  const filteredPackets = packets.filter(packet =>
    packet.summary.toLowerCase().includes(filter.toLowerCase()) ||
    packet.prediction.toLowerCase().includes(filter.toLowerCase())
  )

  const threatCount = packets.filter(packet => packet.prediction !== 'Normal').length

  const packetTypes = packets.reduce((acc, packet) => {
    acc[packet.prediction] = (acc[packet.prediction] || 0) + 1
    return acc
  }, {})

  const chartData = Object.entries(packetTypes).map(([name, value]) => ({ name, value }))

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">

          <h1 className="text-5xl flex gap-8 font-bold text-transparent text-white">
          <GiShieldReflect size={60} />

            Network Intrusion Detection System
          </h1>
          <Button
            onClick={fetchPackets}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <RefreshCcw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gray-800 border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Packets</CardTitle>
              <Activity className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">
                <AnimatedNumber n={packets.length} />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Potential Threats</CardTitle>
              <AlertTriangle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">
                <AnimatedNumber n={threatCount} />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Network Interface</CardTitle>
              <Wifi className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <Select value={networkInterface} onValueChange={setNetworkInterface}>
                <SelectTrigger className="w-full bg-gray-700 text-white border-gray-600">
                  <SelectValue placeholder="Select interface" />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 text-white border-gray-600">
                  <SelectItem value="Intel(R) Wi-Fi 6E AX211 160MHz">Intel(R) Wi-Fi 6E AX211 160MHz</SelectItem>
                  <SelectItem value="Ethernet">Ethernet</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gray-800 border-gray-700 shadow-lg col-span-1 md:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-2xl text-white">Packet Type Distribution</CardTitle>
                  <CardDescription>Bar chart of packet types and their frequencies</CardDescription>
                </div>
                <BarChart2 className="h-5 w-5 text-blue-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    
                    <Bar dataKey="value" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700 shadow-lg col-span-1 md:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-2xl text-white">Captured Packets</CardTitle>
                  <CardDescription>Real-time network traffic analysis</CardDescription>
                </div>
                <Input
                  className="max-w-sm bg-gray-700 text-white border-gray-600"
                  placeholder="Filter packets..."
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-gray-700">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="w-[50%] text-white">Summary</TableHead>
                      <TableHead className="w-[30%] text-white">Prediction</TableHead>
                      <TableHead className="w-[20%] text-white">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPackets.map((packet, index) => (
                      <TableRow key={index} className="border-gray-700">
                        <TableCell className="font-medium text-gray-300">{packet.summary}</TableCell>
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
                            <DialogContent className="bg-gray-800 text-white">
                              <DialogHeader>
                                <DialogTitle>Packet Details</DialogTitle>
                                <DialogDescription className="text-gray-400">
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
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}