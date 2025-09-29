
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  DollarSign, 
  ArrowUp, 
  ArrowDown, 
  FileText, 
  BarChart3, 
  Calendar,
  Eye
} from "lucide-react";
import { CalendarModal } from './CalendarModal';
import { NewAgreementModal, StatementViewModal } from './RoyalFinModals';

// Mock data for royalty agreements
const royaltyAgreements = [
  {
    id: "RA-001",
    name: "Sports Apparel Licensing",
    type: "Percentage",
    rate: "8%",
    status: "Active",
    lastStatement: "May 1, 2025",
    ytdEarnings: "$125,450",
    trend: "up"
  },
  {
    id: "RA-002",
    name: "Digital Content Distribution",
    type: "Tiered",
    rate: "5-12%",
    status: "Active",
    lastStatement: "May 1, 2025",
    ytdEarnings: "$87,320",
    trend: "up"
  },
  {
    id: "RA-003",
    name: "Character Merchandise",
    type: "Minimum Guarantee",
    rate: "$50K + 7%",
    status: "Active",
    lastStatement: "May 1, 2025",
    ytdEarnings: "$62,780",
    trend: "down"
  },
  {
    id: "RA-004",
    name: "Mobile Game Integration",
    type: "Revenue Share",
    rate: "15%",
    status: "Pending",
    lastStatement: "N/A",
    ytdEarnings: "$0",
    trend: "neutral"
  }
];

// Mock data for payment schedule
const paymentSchedule = [
  {
    id: "PAY-001",
    agreement: "Sports Apparel Licensing",
    dueDate: "Jun 30, 2025",
    amount: "$42,120",
    status: "Scheduled"
  },
  {
    id: "PAY-002",
    agreement: "Digital Content Distribution",
    dueDate: "Jun 30, 2025",
    amount: "$29,400",
    status: "Scheduled"
  },
  {
    id: "PAY-003",
    agreement: "Character Merchandise",
    dueDate: "Jun 15, 2025",
    amount: "$18,950",
    status: "Processing"
  }
];

const RoyaltyDashboard = () => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [showNewAgreement, setShowNewAgreement] = useState(false);
  const [showStatementView, setShowStatementView] = useState(false);
  const [selectedStatement, setSelectedStatement] = useState('');

  const handleViewStatement = (statementName: string) => {
    setSelectedStatement(statementName);
    setShowStatementView(true);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Total YTD Royalties
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$275,550</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUp className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">12.5%</span>
              <span className="ml-1">from previous year</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Active Agreements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUp className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">3</span>
              <span className="ml-1">new this quarter</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Payments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$90,470</div>
            <div className="text-xs text-muted-foreground mt-1">
              Due in next 30 days
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Statement Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.8%</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUp className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">0.3%</span>
              <span className="ml-1">from previous quarter</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="agreements">
        <TabsList>
          <TabsTrigger value="agreements">Royalty Agreements</TabsTrigger>
          <TabsTrigger value="payments">Payment Schedule</TabsTrigger>
          <TabsTrigger value="statements">Recent Statements</TabsTrigger>
        </TabsList>
        <TabsContent value="agreements" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between">
                <CardTitle>Active Royalty Agreements</CardTitle>
                <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowNewAgreement(true)}>
                  <FileText className="mr-2 h-4 w-4" />
                  New Agreement
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Agreement</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Statement</TableHead>
                    <TableHead>YTD Earnings</TableHead>
                    <TableHead>Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {royaltyAgreements.map((agreement) => (
                    <TableRow key={agreement.id}>
                      <TableCell>{agreement.id}</TableCell>
                      <TableCell className="font-medium">{agreement.name}</TableCell>
                      <TableCell>{agreement.type}</TableCell>
                      <TableCell>{agreement.rate}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-xs ${
                          agreement.status === "Active" 
                            ? "bg-green-100 text-green-800" 
                            : "bg-yellow-100 text-yellow-800"
                        }`}>
                          {agreement.status}
                        </span>
                      </TableCell>
                      <TableCell>{agreement.lastStatement}</TableCell>
                      <TableCell className="font-medium">{agreement.ytdEarnings}</TableCell>
                      <TableCell>
                        {agreement.trend === "up" && <ArrowUp className="text-green-500 h-4 w-4" />}
                        {agreement.trend === "down" && <ArrowDown className="text-red-500 h-4 w-4" />}
                        {agreement.trend === "neutral" && <span className="text-gray-500">—</span>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="payments" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between">
                <CardTitle>Upcoming Payments</CardTitle>
                <Button size="sm" variant="outline" onClick={() => setShowCalendar(true)}>
                  <Calendar className="mr-2 h-4 w-4" />
                  Payment Calendar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Agreement</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentSchedule.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.id}</TableCell>
                      <TableCell className="font-medium">{payment.agreement}</TableCell>
                      <TableCell>{payment.dueDate}</TableCell>
                      <TableCell className="font-medium">{payment.amount}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-xs ${
                          payment.status === "Processing" 
                            ? "bg-blue-100 text-blue-800" 
                            : "bg-gray-100 text-gray-800"
                        }`}>
                          {payment.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Process</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="statements" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Statements</CardTitle>
              <CardDescription>
                Generated statements for the current quarter
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium">Q2 2025 Sports Apparel</div>
                    <div className="text-sm text-gray-500">Generated May 1, 2025</div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleViewStatement("Q2 2025 Sports Apparel")}>
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium">Q2 2025 Digital Content</div>
                    <div className="text-sm text-gray-500">Generated May 1, 2025</div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleViewStatement("Q2 2025 Digital Content")}>
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium">Q2 2025 Character Merchandise</div>
                    <div className="text-sm text-gray-500">Generated May 1, 2025</div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleViewStatement("Q2 2025 Character Merchandise")}>
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Modals */}
      <CalendarModal open={showCalendar} onOpenChange={setShowCalendar} />
      <NewAgreementModal open={showNewAgreement} onOpenChange={setShowNewAgreement} />
      <StatementViewModal 
        open={showStatementView} 
        onOpenChange={setShowStatementView} 
        statementName={selectedStatement}
      />
    </div>
  );
};

export default RoyaltyDashboard;
