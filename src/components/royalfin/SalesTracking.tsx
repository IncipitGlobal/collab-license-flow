
import React, { useState } from 'react';
import { ImportSalesDataModal } from './FinancialModals';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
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
  BarChart,
  PieChart,
  Upload,
  ArrowUpRight,
  ArrowDownRight,
  Globe,
  ShoppingBag,
  Store,
} from "lucide-react";
import { useToast } from '@/hooks/use-toast';

// Mock data for channel performance
const channelPerformance = [
  {
    channel: "Online Retail",
    revenue: "$425,780",
    units: "18,450",
    growth: 12.5,
    trend: "up"
  },
  {
    channel: "Brick & Mortar",
    revenue: "$312,450",
    units: "12,780",
    growth: -4.2,
    trend: "down"
  },
  {
    channel: "Direct Sales",
    revenue: "$189,320",
    units: "7,240",
    growth: 8.7,
    trend: "up"
  },
  {
    channel: "Marketplaces",
    revenue: "$267,840",
    units: "11,350",
    growth: 15.3,
    trend: "up"
  },
];

// Mock data for geographic performance
const geoPerformance = [
  {
    region: "North America",
    revenue: "$520,450",
    percentage: "42%",
    growth: 8.4,
    trend: "up"
  },
  {
    region: "Europe",
    revenue: "$320,780",
    percentage: "26%",
    growth: 12.7,
    trend: "up"
  },
  {
    region: "Asia Pacific",
    revenue: "$254,320",
    percentage: "21%",
    growth: 18.3,
    trend: "up"
  },
  {
    region: "Latin America",
    revenue: "$76,540",
    percentage: "6%",
    growth: 5.2,
    trend: "up"
  },
  {
    region: "Middle East & Africa",
    revenue: "$61,230",
    percentage: "5%",
    growth: -2.3,
    trend: "down"
  },
];

// Mock data for product categories
const productCategories = [
  {
    category: "Apparel",
    revenue: "$342,780",
    units: "15,420",
    growth: 7.8,
    royaltyGenerated: "$27,422"
  },
  {
    category: "Digital Content",
    revenue: "$289,450",
    units: "24,780",
    growth: 15.3,
    royaltyGenerated: "$43,417"
  },
  {
    category: "Toys & Games",
    revenue: "$178,320",
    units: "8,940",
    growth: 4.2,
    royaltyGenerated: "$12,482"
  },
  {
    category: "Home Goods",
    revenue: "$124,580",
    units: "5,280",
    growth: -2.1,
    royaltyGenerated: "$9,966"
  },
];

const SalesTracking = () => {
  const { toast } = useToast();
  const [showImportModal, setShowImportModal] = useState(false);
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,245,780</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">8.7%</span>
              <span className="ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Total Units
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">54,420</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">5.2%</span>
              <span className="ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Average Order Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$78.25</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">3.1%</span>
              <span className="ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Royalty Generated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$93,287</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">7.4%</span>
              <span className="ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowImportModal(true)}>
          <Upload className="mr-2 h-4 w-4" />
          Import Sales Data
        </Button>
      </div>

      <ImportSalesDataModal open={showImportModal} onOpenChange={setShowImportModal} />

      <Tabs defaultValue="channels">
        <TabsList>
          <TabsTrigger value="channels">Sales Channels</TabsTrigger>
          <TabsTrigger value="geography">Geography</TabsTrigger>
          <TabsTrigger value="products">Product Categories</TabsTrigger>
        </TabsList>
        
        <TabsContent value="channels" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Channel Performance</CardTitle>
              <CardDescription>
                Revenue breakdown by sales channel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <PieChart className="mx-auto h-16 w-16 text-gray-300" />
                    <p className="mt-2 text-gray-500">Channel Distribution Chart</p>
                  </div>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Channel</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Units</TableHead>
                      <TableHead>Growth</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {channelPerformance.map((channel) => (
                      <TableRow key={channel.channel}>
                        <TableCell className="font-medium">
                          {channel.channel === "Online Retail" && <Store className="inline mr-2 h-4 w-4" />}
                          {channel.channel === "Brick & Mortar" && <ShoppingBag className="inline mr-2 h-4 w-4" />}
                          {channel.channel}
                        </TableCell>
                        <TableCell>{channel.revenue}</TableCell>
                        <TableCell>{channel.units}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {channel.trend === "up" ? (
                              <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
                            ) : (
                              <ArrowDownRight className="mr-1 h-4 w-4 text-red-500" />
                            )}
                            <span
                              className={
                                channel.trend === "up"
                                  ? "text-green-500 font-medium"
                                  : "text-red-500 font-medium"
                              }
                            >
                              {Math.abs(channel.growth)}%
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="geography" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Geographic Performance</CardTitle>
              <CardDescription>
                Revenue breakdown by region
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <Globe className="mx-auto h-16 w-16 text-gray-300" />
                    <p className="mt-2 text-gray-500">World Map Visualization</p>
                  </div>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Region</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>% of Total</TableHead>
                      <TableHead>Growth</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {geoPerformance.map((region) => (
                      <TableRow key={region.region}>
                        <TableCell className="font-medium">{region.region}</TableCell>
                        <TableCell>{region.revenue}</TableCell>
                        <TableCell>{region.percentage}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {region.trend === "up" ? (
                              <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
                            ) : (
                              <ArrowDownRight className="mr-1 h-4 w-4 text-red-500" />
                            )}
                            <span
                              className={
                                region.trend === "up"
                                  ? "text-green-500 font-medium"
                                  : "text-red-500 font-medium"
                              }
                            >
                              {Math.abs(region.growth)}%
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="products" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Product Category Performance</CardTitle>
              <CardDescription>
                Revenue breakdown by product category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <BarChart className="mx-auto h-16 w-16 text-gray-300" />
                    <p className="mt-2 text-gray-500">Category Performance Chart</p>
                  </div>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Units</TableHead>
                      <TableHead>Royalty Generated</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productCategories.map((category) => (
                      <TableRow key={category.category}>
                        <TableCell className="font-medium">{category.category}</TableCell>
                        <TableCell>{category.revenue}</TableCell>
                        <TableCell>{category.units}</TableCell>
                        <TableCell>{category.royaltyGenerated}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4">
              <Button variant="outline" className="ml-auto">
                <PieChart className="mr-2 h-4 w-4" />
                Detailed Analysis
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SalesTracking;
