"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Filter,
  Search,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  UserCheck,
} from "lucide-react"

interface AdminDashboardProps {
  onBack: () => void
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterPriority, setFilterPriority] = useState("all")

  const issues = [
    {
      id: "#2024-0156",
      title: "Graffiti removal request",
      category: "Cleaning",
      location: "Downtown Plaza",
      priority: "Medium",
      status: "New",
      assignee: "Unassigned",
      created: "2 hours ago",
      reporter: "John D.",
    },
    {
      id: "#2024-0155",
      title: "Broken streetlight on Oak Ave",
      category: "Lighting",
      location: "Oak Avenue & 5th St",
      priority: "High",
      status: "In Progress",
      assignee: "Mike Johnson",
      created: "1 day ago",
      reporter: "Sarah M.",
    },
    {
      id: "#2024-0154",
      title: "Pothole on Main Street",
      category: "Road Maintenance",
      location: "Main St & Broadway",
      priority: "High",
      status: "Resolved",
      assignee: "Tom Wilson",
      created: "3 days ago",
      reporter: "Alex K.",
    },
    {
      id: "#2024-0153",
      title: "Overflowing trash bin",
      category: "Waste Management",
      location: "Central Park",
      priority: "Low",
      status: "Assigned",
      assignee: "Lisa Chen",
      created: "5 days ago",
      reporter: "Maria G.",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge variant="outline">{status}</Badge>
      case "Assigned":
        return <Badge className="bg-chart-4/10 text-chart-4 border-chart-4/20">{status}</Badge>
      case "In Progress":
        return <Badge className="bg-primary/10 text-primary border-primary/20">{status}</Badge>
      case "Resolved":
        return <Badge className="bg-accent/10 text-accent border-accent/20">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge variant="destructive">{priority}</Badge>
      case "Medium":
        return <Badge className="bg-chart-2/10 text-chart-2 border-chart-2/20">{priority}</Badge>
      case "Low":
        return <Badge variant="secondary">{priority}</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Municipal Dashboard</h1>
                <p className="text-muted-foreground">Manage and resolve civic issues</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-primary/10 text-primary border-primary/20">Admin Access</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Tabs defaultValue="issues" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="issues">Issue Management</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="team">Team Management</TabsTrigger>
          </TabsList>

          <TabsContent value="issues" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <AlertCircle className="w-6 h-6 text-chart-2" />
                  </div>
                  <div className="text-2xl font-bold">23</div>
                  <div className="text-sm text-muted-foreground">New Issues</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold">78</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-2xl font-bold">1,247</div>
                  <div className="text-sm text-muted-foreground">Resolved</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-chart-4/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Calendar className="w-6 h-6 text-chart-4" />
                  </div>
                  <div className="text-2xl font-bold">2.3</div>
                  <div className="text-sm text-muted-foreground">Avg Days</div>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5" />
                  <span>Filter & Search</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search issues..." className="pl-10" />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="road">Road Maintenance</SelectItem>
                      <SelectItem value="lighting">Lighting</SelectItem>
                      <SelectItem value="waste">Waste Management</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="assigned">Assigned</SelectItem>
                      <SelectItem value="progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterPriority} onValueChange={setFilterPriority}>
                    <SelectTrigger>
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priority</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <MapPin className="w-4 h-4 mr-2" />
                    Location
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Issues Table */}
            <Card>
              <CardHeader>
                <CardTitle>Issue Management</CardTitle>
                <CardDescription>Review, assign, and track civic issues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {issues.map((issue) => (
                    <div key={issue.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-sm text-muted-foreground">{issue.id}</span>
                          <h3 className="font-medium">{issue.title}</h3>
                          <Badge variant="secondary">{issue.category}</Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getPriorityBadge(issue.priority)}
                          {getStatusBadge(issue.status)}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{issue.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <UserCheck className="w-4 h-4" />
                          <span>{issue.assignee}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{issue.created}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>Reported by {issue.reporter}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                        <Select defaultValue={issue.assignee === "Unassigned" ? "" : issue.assignee}>
                          <SelectTrigger className="w-40">
                            <SelectValue placeholder="Assign to..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mike">Mike Johnson</SelectItem>
                            <SelectItem value="tom">Tom Wilson</SelectItem>
                            <SelectItem value="lisa">Lisa Chen</SelectItem>
                            <SelectItem value="sarah">Sarah Davis</SelectItem>
                          </SelectContent>
                        </Select>
                        <Select defaultValue={issue.status.toLowerCase().replace(" ", "")}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="assigned">Assigned</SelectItem>
                            <SelectItem value="inprogress">In Progress</SelectItem>
                            <SelectItem value="resolved">Resolved</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Resolution Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>This Month</span>
                      <span className="font-bold text-accent">94% resolved</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average Response Time</span>
                      <span className="font-bold">2.3 days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Citizen Satisfaction</span>
                      <span className="font-bold text-primary">4.7/5.0</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Department Workload</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Public Works</span>
                      <Badge className="bg-chart-2/10 text-chart-2 border-chart-2/20">45 active</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Utilities</span>
                      <Badge className="bg-primary/10 text-primary border-primary/20">23 active</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Parks & Recreation</span>
                      <Badge variant="secondary">12 active</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Performance</CardTitle>
                <CardDescription>Monitor team member productivity and assignments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Mike Johnson</p>
                      <p className="text-sm text-muted-foreground">Senior Technician</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Active Issues</p>
                      <p className="font-medium">12</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Resolved This Month</p>
                      <p className="font-medium">47</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Resolution Time</p>
                      <p className="font-medium">1.8 days</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Lisa Chen</p>
                      <p className="text-sm text-muted-foreground">Maintenance Coordinator</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Active Issues</p>
                      <p className="font-medium">8</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Resolved This Month</p>
                      <p className="font-medium">52</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Resolution Time</p>
                      <p className="font-medium">2.1 days</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Tom Wilson</p>
                      <p className="text-sm text-muted-foreground">Field Supervisor</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Active Issues</p>
                      <p className="font-medium">15</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Resolved This Month</p>
                      <p className="font-medium">38</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Resolution Time</p>
                      <p className="font-medium">2.5 days</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
