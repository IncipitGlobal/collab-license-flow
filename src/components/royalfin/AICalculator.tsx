
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
  Calculator,
  TrendingUp,
  Lightbulb,
  AlertTriangle,
  FileText,
  Sparkles,
  BarChart,
  LineChart,
  ArrowRight,
  Info,
  CircleDollarSign,
  ArrowUpRight,
} from "lucide-react";

interface CalculationResult {
  projectedRevenue: number;
  projectedRoyalties: number;
  growthRate: number;
  riskFactor: string;
  insights: string[];
}

const AICalculator = () => {
  const { toast } = useToast();
  const [calculationType, setCalculationType] = useState('forecast');
  const [calculating, setCalculating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<CalculationResult | null>(null);
  
  // Form fields - general
  const [agreementType, setAgreementType] = useState('standard');
  const [baseRoyaltyRate, setBaseRoyaltyRate] = useState(10);
  const [timeframe, setTimeframe] = useState('quarterly');
  
  // Form fields - forecast
  const [baseRevenue, setBaseRevenue] = useState(100000);
  const [historicalGrowth, setHistoricalGrowth] = useState(5);
  const [marketTrend, setMarketTrend] = useState('stable');
  const [seasonalFactors, setSeasonalFactors] = useState(true);
  
  // Form fields - co-branded
  const [partnerCount, setPartnerCount] = useState(2);
  const [revenueSplit, setRevenueSplit] = useState('equal');
  const [primaryContribution, setPrimaryContribution] = useState(60);
  
  // Form fields - performance analysis
  const [targetRoyalties, setTargetRoyalties] = useState(250000);
  const [actualRoyalties, setActualRoyalties] = useState(225000);
  const [expectedGrowth, setExpectedGrowth] = useState(12);
  const [actualGrowth, setActualGrowth] = useState(8);
  
  const handleCalculate = () => {
    setCalculating(true);
    
    // Simulate calculation time
    setTimeout(() => {
      // Generate different results based on calculation type
      let calculationResults: CalculationResult;
      
      if (calculationType === 'forecast') {
        const growthMultiplier = seasonalFactors ? 1.2 : 1;
        const marketMultiplier = 
          marketTrend === 'growing' ? 1.3 : 
          marketTrend === 'declining' ? 0.85 : 1;
        
        const projectedRevenue = baseRevenue * (1 + (historicalGrowth/100 * growthMultiplier * marketMultiplier));
        const projectedRoyalties = projectedRevenue * (baseRoyaltyRate/100);
        const growthRate = historicalGrowth * growthMultiplier * marketMultiplier;
        
        let riskFactor = "Low";
        if (historicalGrowth > 20 || (marketTrend === 'declining' && historicalGrowth > 10)) {
          riskFactor = "High";
        } else if (historicalGrowth > 10 || marketTrend === 'declining') {
          riskFactor = "Medium";
        }
        
        const insights = [
          `Based on a ${historicalGrowth}% historical growth rate, your revenue is projected to reach $${projectedRevenue.toFixed(2)}.`,
          `Your market is ${marketTrend}, adjusting projections by ${marketTrend === 'growing' ? '+30%' : marketTrend === 'declining' ? '-15%' : '0%'}.`,
          seasonalFactors ? "Seasonal factors are contributing a 20% boost to your growth projections." : "No seasonal factors are included in this forecast."
        ];
        
        calculationResults = {
          projectedRevenue,
          projectedRoyalties,
          growthRate,
          riskFactor,
          insights
        };
      } 
      else if (calculationType === 'cobranded') {
        // Calculations for co-branded IP scenarios
        const baseProjectedRevenue = baseRevenue * (1 + (historicalGrowth/100));
        let projectedRevenue = baseProjectedRevenue;
        
        // Co-branding typically increases revenue potential
        const cobrandingMultiplier = 1 + (partnerCount * 0.15);
        projectedRevenue = baseProjectedRevenue * cobrandingMultiplier;
        
        // Royalty calculations based on partnership structure
        const effectiveRoyaltyRate = baseRoyaltyRate * (revenueSplit === 'equal' ? 0.9 : 0.95);
        const projectedRoyalties = projectedRevenue * (effectiveRoyaltyRate/100);
        
        // Growth rate is affected by partnership structure
        const growthRate = historicalGrowth * (revenueSplit === 'equal' ? 1.1 : 1 + (primaryContribution/100));
        
        // Risk assessment
        let riskFactor = "Medium"; // Default for co-branded deals
        if (partnerCount > 3) {
          riskFactor = "High";
        } else if (revenueSplit === 'custom' && primaryContribution > 70) {
          riskFactor = "Low";
        }
        
        const insights = [
          `Co-branding with ${partnerCount} partners creates a revenue multiplier of ${cobrandingMultiplier.toFixed(2)}x.`,
          `Your ${revenueSplit} revenue split structure results in an effective royalty rate of ${effectiveRoyaltyRate.toFixed(1)}%.`,
          `Partner management complexity is ${partnerCount <= 2 ? 'low' : partnerCount <= 4 ? 'medium' : 'high'}.`,
          `${revenueSplit === 'custom' ? `Your primary contribution of ${primaryContribution}% affects the partnership dynamics and risk profile.` : ''}`
        ];
        
        calculationResults = {
          projectedRevenue,
          projectedRoyalties,
          growthRate,
          riskFactor,
          insights: insights.filter(i => i !== '')
        };
      }
      else {
        // Performance analysis
        const performanceDelta = ((actualRoyalties / targetRoyalties) * 100) - 100;
        const growthDelta = actualGrowth - expectedGrowth;
        
        const projectedRoyalties = actualRoyalties * (1 + (actualGrowth / 100));
        const projectedRevenue = projectedRoyalties / (baseRoyaltyRate / 100);
        
        let riskFactor = "Medium";
        if (performanceDelta < -15 || growthDelta < -10) {
          riskFactor = "High";
        } else if (performanceDelta > 10 && growthDelta > 0) {
          riskFactor = "Low";
        }
        
        const performanceRating = 
          performanceDelta >= 5 ? "exceeding expectations" :
          performanceDelta >= -5 ? "meeting expectations" : "below expectations";
        
        const growthRating = 
          growthDelta >= 2 ? "exceeding targets" :
          growthDelta >= -2 ? "on target" : "below targets";
        
        const insights = [
          `Overall performance is ${performanceRating} with royalties at ${performanceDelta > 0 ? '+' : ''}${performanceDelta.toFixed(1)}% vs target.`,
          `Growth rate is ${growthRating} (${growthDelta > 0 ? '+' : ''}${growthDelta.toFixed(1)}% deviation).`,
          `Based on current trends, next period royalties are projected at $${projectedRoyalties.toFixed(2)}.`,
          actualRoyalties < targetRoyalties ? "Consider reviewing agreement terms or implementing performance improvement strategies." : "Current performance suggests potential for expanded licensing opportunities."
        ];
        
        calculationResults = {
          projectedRevenue,
          projectedRoyalties,
          growthRate: actualGrowth,
          riskFactor,
          insights
        };
      }
      
      setResults(calculationResults);
      setCalculating(false);
      setShowResults(true);
      
      toast({
        title: "Calculation Complete",
        description: "AI has analyzed your inputs and generated results"
      });
    }, 2000); // Simulate 2 second calculation
  };
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Calculator className="h-5 w-5 text-brand-purple" />
          <CardTitle>RoyalFin AI Calculator</CardTitle>
        </div>
        <CardDescription>
          Forecast royalty performance, analyze co-branded IP scenarios, and evaluate agreement health
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue={calculationType} onValueChange={(value) => {
          setCalculationType(value);
          setShowResults(false);
        }}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="forecast" className="flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Revenue Forecast
            </TabsTrigger>
            <TabsTrigger value="cobranded" className="flex items-center">
              <Sparkles className="h-4 w-4 mr-2" />
              Co-Branded IP
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center">
              <BarChart className="h-4 w-4 mr-2" />
              Performance Analysis
            </TabsTrigger>
          </TabsList>
          
          <div className="mt-6">
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-2">General Configuration</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="agreement-type">Agreement Type</Label>
                  <Select value={agreementType} onValueChange={setAgreementType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select agreement type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Agreement Types</SelectLabel>
                        <SelectItem value="standard">Standard Licensing</SelectItem>
                        <SelectItem value="minimum-guarantee">Minimum Guarantee</SelectItem>
                        <SelectItem value="tiered">Tiered Royalty</SelectItem>
                        <SelectItem value="revenue-share">Revenue Share</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="royalty-rate">Base Royalty Rate (%)</Label>
                    <span className="text-sm text-foreground">{baseRoyaltyRate}%</span>
                  </div>
                  <Slider 
                    id="royalty-rate"
                    defaultValue={[baseRoyaltyRate]} 
                    max={30} 
                    step={0.5}
                    onValueChange={(value) => setBaseRoyaltyRate(value[0])}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="timeframe">Calculation Timeframe</Label>
                  <Select value={timeframe} onValueChange={setTimeframe}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                      <SelectItem value="multi-year">Multi-Year (3yr)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            <TabsContent value="forecast">
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="base-revenue">Base Revenue ($)</Label>
                  <Input 
                    id="base-revenue"
                    type="number" 
                    value={baseRevenue}
                    onChange={(e) => setBaseRevenue(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="growth-rate">Historical Growth Rate (%)</Label>
                    <span className="text-sm text-foreground">{historicalGrowth}%</span>
                  </div>
                  <Slider 
                    id="growth-rate"
                    defaultValue={[historicalGrowth]} 
                    max={30} 
                    step={0.5}
                    onValueChange={(value) => setHistoricalGrowth(value[0])}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="market-trend">Market Trend</Label>
                    <Select value={marketTrend} onValueChange={setMarketTrend}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select market trend" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="growing">Growing</SelectItem>
                        <SelectItem value="stable">Stable</SelectItem>
                        <SelectItem value="declining">Declining</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center space-x-2 pt-8">
                    <Switch 
                      id="seasonal-factors" 
                      checked={seasonalFactors}
                      onCheckedChange={setSeasonalFactors}
                    />
                    <Label htmlFor="seasonal-factors">Include Seasonal Factors</Label>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="cobranded">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="base-revenue-co">Base Revenue ($)</Label>
                    <Input 
                      id="base-revenue-co"
                      type="number" 
                      value={baseRevenue}
                      onChange={(e) => setBaseRevenue(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="partner-count">Number of Partners</Label>
                    <Select 
                      value={partnerCount.toString()} 
                      onValueChange={(value) => setPartnerCount(Number(value))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select number of partners" />
                      </SelectTrigger>
                      <SelectContent>
                        {[2, 3, 4, 5, 6].map((num) => (
                          <SelectItem key={num} value={num.toString()}>{num} Partners</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="historical-growth">Historical Growth Rate (%)</Label>
                    <span className="text-sm text-foreground">{historicalGrowth}%</span>
                  </div>
                  <Slider 
                    id="historical-growth"
                    defaultValue={[historicalGrowth]} 
                    max={30}
                    step={0.5}
                    onValueChange={(value) => setHistoricalGrowth(value[0])}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="revenue-split">Revenue Split Structure</Label>
                  <Select value={revenueSplit} onValueChange={setRevenueSplit}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select revenue split structure" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="equal">Equal Split</SelectItem>
                      <SelectItem value="custom">Custom Split</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {revenueSplit === 'custom' && (
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="primary-contribution">Primary Partner Contribution (%)</Label>
                      <span className="text-sm text-foreground">{primaryContribution}%</span>
                    </div>
                    <Slider 
                      id="primary-contribution"
                      defaultValue={[primaryContribution]} 
                      max={90}
                      min={30} 
                      step={1}
                      onValueChange={(value) => setPrimaryContribution(value[0])}
                    />
                    <p className="text-xs text-foreground">
                      Remaining {100 - primaryContribution}% split among {partnerCount - 1} secondary partners
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="performance">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="target-royalties">Target Royalties ($)</Label>
                    <Input 
                      id="target-royalties"
                      type="number" 
                      value={targetRoyalties}
                      onChange={(e) => setTargetRoyalties(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="actual-royalties">Actual Royalties ($)</Label>
                    <Input 
                      id="actual-royalties"
                      type="number" 
                      value={actualRoyalties}
                      onChange={(e) => setActualRoyalties(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="expected-growth">Expected Growth (%)</Label>
                      <span className="text-sm text-foreground">{expectedGrowth}%</span>
                    </div>
                    <Slider 
                      id="expected-growth"
                      defaultValue={[expectedGrowth]} 
                      max={30}
                      step={0.5}
                      onValueChange={(value) => setExpectedGrowth(value[0])}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="actual-growth">Actual Growth (%)</Label>
                      <span className="text-sm text-foreground">{actualGrowth}%</span>
                    </div>
                    <Slider 
                      id="actual-growth"
                      defaultValue={[actualGrowth]} 
                      max={30}
                      step={0.5}
                      onValueChange={(value) => setActualGrowth(value[0])}
                    />
                  </div>
                </div>
                
                <div className="bg-warning/10 rounded-md p-3 flex">
                  <Info className="h-4 w-4 text-warning mr-2 mt-0.5" />
                  <p className="text-sm text-warning">
                    Performance analysis helps identify discrepancies between expected and actual results,
                    enabling targeted optimizations and early risk detection.
                  </p>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
        
        {showResults && results && (
          <div className="mt-8 space-y-6">
            <div className="bg-muted/40 rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center">
                <Sparkles className="h-5 w-5 text-brand-purple mr-2" />
                AI Calculation Results
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-md p-3 border shadow-sm">
                  <p className="text-sm text-foreground">Projected Revenue</p>
                  <p className="text-xl font-bold">{formatCurrency(results.projectedRevenue)}</p>
                  <div className="text-xs text-success flex items-center mt-1">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    <span>{results.growthRate.toFixed(1)}% growth</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-md p-3 border shadow-sm">
                  <p className="text-sm text-foreground">Projected Royalties</p>
                  <p className="text-xl font-bold">{formatCurrency(results.projectedRoyalties)}</p>
                  <div className="text-xs text-foreground mt-1">
                    <span>Effective Rate: {(results.projectedRoyalties / results.projectedRevenue * 100).toFixed(1)}%</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-md p-3 border shadow-sm">
                  <p className="text-sm text-foreground">Risk Assessment</p>
                  <p className={`text-xl font-bold ${
                    results.riskFactor === 'Low' ? 'text-success' :
                    results.riskFactor === 'Medium' ? 'text-warning' : 'text-destructive'
                  }`}>
                    {results.riskFactor} Risk
                  </p>
                  <div className="text-xs text-foreground mt-1">
                    <span>Based on model confidence</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-md p-3 border shadow-sm">
                  <p className="text-sm text-foreground">
                    {calculationType === 'forecast' ? 'Forecast Period' :
                     calculationType === 'cobranded' ? 'Partnership Structure' :
                     'Performance Gap'}
                  </p>
                  <p className="text-xl font-bold">
                    {calculationType === 'forecast' ? timeframe.charAt(0).toUpperCase() + timeframe.slice(1) :
                     calculationType === 'cobranded' ? `${partnerCount} Partners` :
                     `${((actualRoyalties / targetRoyalties) * 100 - 100).toFixed(1)}%`}
                  </p>
                  <div className="text-xs text-foreground mt-1">
                    {calculationType === 'forecast' ? 'Projected timeframe' : 
                     calculationType === 'cobranded' ? 'Collaboration model' :
                     'vs. target royalties'}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-sm font-medium mb-2 flex items-center">
                  <Lightbulb className="h-4 w-4 text-warning mr-2" />
                  AI Insights
                </h4>
                <div className="space-y-2">
                  {results.insights.map((insight, index) => (
                    <div key={index} className="flex items-start">
                      <ArrowRight className="h-4 w-4 text-brand-purple mr-2 mt-0.5" />
                      <p className="text-sm">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 flex flex-col sm:flex-row sm:justify-end gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Save Results
                </Button>
                <Button variant="outline" size="sm">
                  <LineChart className="h-4 w-4 mr-2" />
                  Run Comparison
                </Button>
                <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex justify-end border-t pt-4">
        {!showResults ? (
          <Button 
            onClick={handleCalculate}
            disabled={calculating}
            className="bg-brand-purple hover:bg-brand-dark-purple"
          >
            {calculating ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                Calculating...
              </>
            ) : (
              <>
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Projections
              </>
            )}
          </Button>
        ) : (
          <Button 
            variant="outline" 
            onClick={() => setShowResults(false)}
          >
            Modify Parameters
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default AICalculator;
