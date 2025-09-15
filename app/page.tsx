"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  BarChart3,
  Settings,
  MessageSquare,
  MapPin,
  Camera,
  CheckCircle,
  Clock,
  AlertCircle,
  Users,
  TrendingUp,
  Star,
  Filter,
} from "lucide-react"
import { ReportIssueScreen } from "@/components/report-issue-screen"
import { AnalyticsScreen } from "@/components/analytics-screen"
import { AdminDashboard } from "@/components/admin-dashboard"
import { FeedbackScreen } from "@/components/feedback-screen"

type Screen = "home" | "report" | "analytics" | "admin" | "feedback"

export default function CivicEngagementApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")

  const renderScreen = () => {
    switch (currentScreen) {
      case "report":
        return <ReportIssueScreen onBack={() => setCurrentScreen("home")} />
      case "analytics":
        return <AnalyticsScreen onBack={() => setCurrentScreen("home")} />
      case "admin":
        return <AdminDashboard onBack={() => setCurrentScreen("home")} />
      case "feedback":
        return <FeedbackScreen onBack={() => setCurrentScreen("home")} />
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />
    }
  }

  return <div className="min-h-screen bg-background">{renderScreen()}</div>
}

function HomeScreen({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-3">
            <Users className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">CivicConnect</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          Your voice matters. Report issues, track progress, and help build a better community together.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-foreground">1,247</div>
            <div className="text-sm text-muted-foreground">Issues Resolved</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">2.3 days</div>
            <div className="text-sm text-muted-foreground">Avg Response Time</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-chart-2" />
            </div>
            <div className="text-2xl font-bold text-foreground">94%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/20"
          onClick={() => onNavigate("report")}
        >
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl">Report an Issue</CardTitle>
                <CardDescription>Submit civic issues with photos and location</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Camera className="w-4 h-4" />
                <span>Photo Upload</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>GPS Tagging</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/20"
          onClick={() => onNavigate("analytics")}
        >
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl">Analytics & Tracking</CardTitle>
                <CardDescription>View trends and track your submissions</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <TrendingUp className="w-4 h-4" />
                <span>City Trends</span>
              </div>
              <div className="flex items-center space-x-1">
                <AlertCircle className="w-4 h-4" />
                <span>Issue Status</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/20"
          onClick={() => onNavigate("admin")}
        >
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-4 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Municipal Dashboard</CardTitle>
                <CardDescription>Admin tools for managing civic issues</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Filter className="w-4 h-4" />
                <span>Filter & Assign</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>Team Management</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/20"
          onClick={() => onNavigate("feedback")}
        >
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-2 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Community Feedback</CardTitle>
                <CardDescription>Rate services and view satisfaction metrics</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>Rate & Review</span>
              </div>
              <div className="flex items-center space-x-1">
                <BarChart3 className="w-4 h-4" />
                <span>Analytics</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-6">Recent Community Activity</h2>
        <div className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="font-medium">Pothole on Main Street</span>
                  <Badge variant="secondary">Road Maintenance</Badge>
                </div>
                <Badge className="bg-accent/10 text-accent border-accent/20">Resolved</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-medium">Broken streetlight on Oak Ave</span>
                  <Badge variant="secondary">Lighting</Badge>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/20">In Progress</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                  <span className="font-medium">Graffiti removal request</span>
                  <Badge variant="secondary">Cleaning</Badge>
                </div>
                <Badge variant="outline">New</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
