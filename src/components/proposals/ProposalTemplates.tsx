
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Users, TrendingUp, Building, Laptop, Zap, Target, BarChart } from 'lucide-react';

interface TemplatePreviewProps {
  template: 'executive' | 'modern';
  projectData: any;
}

const ProposalTemplates: React.FC<TemplatePreviewProps> = ({ template, projectData }) => {
  if (template === 'executive') {
    return (
      <div className="bg-white p-8 max-w-4xl mx-auto shadow-lg">
        {/* Executive Header */}
        <div className="border-b-2 border-gray-900 pb-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-light text-gray-900 mb-2">Executive Proposal</h1>
              <p className="text-lg text-gray-600">Strategic Partnership Opportunity</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Proposal ID: EXEC-2025-001</div>
              <div className="text-sm text-gray-500">Date: {new Date().toLocaleDateString()}</div>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Building className="mr-3 h-5 w-5" />
            Executive Summary
          </h2>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-700 leading-relaxed mb-4">
              This proposal outlines a strategic licensing opportunity that aligns with our organization's 
              growth objectives and market expansion goals. The partnership presents significant revenue 
              potential with minimal operational overhead.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">$2.5M</div>
                <div className="text-sm text-gray-600">Projected Revenue</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">18 Months</div>
                <div className="text-sm text-gray-600">ROI Timeline</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">85%</div>
                <div className="text-sm text-gray-600">Success Probability</div>
              </div>
            </div>
          </div>
        </section>

        {/* Strategic Alignment */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="mr-3 h-5 w-5" />
            Strategic Alignment
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Market Opportunity</h3>
                <p className="text-sm text-gray-600">
                  Expanding into high-growth market segments with established brand recognition
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Risk Mitigation</h3>
                <p className="text-sm text-gray-600">
                  Diversified revenue streams with proven intellectual property assets
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Financial Overview */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart className="mr-3 h-5 w-5" />
            Financial Overview
          </h2>
          <div className="bg-white border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Year
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Growth
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">2025</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$850,000</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">-</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">2026</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$1,450,000</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">+70%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">2027</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$2,100,000</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">+45%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recommended Next Steps</h2>
          <div className="space-y-3">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div className="ml-3">
                <p className="text-gray-700">Schedule executive alignment meeting within 10 business days</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div className="ml-3">
                <p className="text-gray-700">Conduct comprehensive due diligence and risk assessment</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div className="ml-3">
                <p className="text-gray-700">Finalize partnership terms and execute licensing agreement</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (template === 'modern') {
    return (
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 max-w-4xl mx-auto">
        {/* Modern Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Tech Innovation Proposal
                </h1>
                <p className="text-gray-600">Next-Generation Licensing Solution</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              High Priority
            </Badge>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
              <TrendingUp className="w-8 h-8 mb-2" />
              <div className="text-2xl font-bold">340%</div>
              <div className="text-sm opacity-90">Growth Potential</div>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
              <Users className="w-8 h-8 mb-2" />
              <div className="text-2xl font-bold">2.5M</div>
              <div className="text-sm opacity-90">Target Reach</div>
            </div>
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
              <Target className="w-8 h-8 mb-2" />
              <div className="text-2xl font-bold">Q3</div>
              <div className="text-sm opacity-90">Launch Target</div>
            </div>
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white">
              <BarChart className="w-8 h-8 mb-2" />
              <div className="text-2xl font-bold">$3.2M</div>
              <div className="text-sm opacity-90">Revenue Goal</div>
            </div>
          </div>
        </div>

        {/* Innovation Overview */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Laptop className="mr-3 h-6 w-6 text-blue-500" />
                Technology Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium">AI Integration</span>
                  <Badge className="bg-blue-500">Core</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <span className="font-medium">Blockchain</span>
                  <Badge className="bg-purple-500">Advanced</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="font-medium">Cloud Native</span>
                  <Badge className="bg-green-500">Essential</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <TrendingUp className="mr-3 h-6 w-6 text-green-500" />
                Market Dynamics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Market Penetration</span>
                    <span className="text-sm text-gray-600">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Competitive Edge</span>
                    <span className="text-sm text-gray-600">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Innovation Score</span>
                    <span className="text-sm text-gray-600">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Implementation Roadmap */}
        <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Implementation Roadmap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold z-10">
                    1
                  </div>
                  <div className="ml-6 bg-blue-50 p-4 rounded-lg flex-1">
                    <h4 className="font-semibold text-blue-900">Discovery & Planning</h4>
                    <p className="text-sm text-blue-700">Technical requirements and architecture design</p>
                    <span className="text-xs text-blue-600">Weeks 1-2</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold z-10">
                    2
                  </div>
                  <div className="ml-6 bg-purple-50 p-4 rounded-lg flex-1">
                    <h4 className="font-semibold text-purple-900">Development Sprint</h4>
                    <p className="text-sm text-purple-700">Core platform development and integration</p>
                    <span className="text-xs text-purple-600">Weeks 3-8</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold z-10">
                    3
                  </div>
                  <div className="ml-6 bg-green-50 p-4 rounded-lg flex-1">
                    <h4 className="font-semibold text-green-900">Testing & Launch</h4>
                    <p className="text-sm text-green-700">Quality assurance and market deployment</p>
                    <span className="text-xs text-green-600">Weeks 9-12</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};

export default ProposalTemplates;
