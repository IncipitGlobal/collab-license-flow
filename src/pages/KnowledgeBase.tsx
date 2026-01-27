
import React from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Search, FileText, Lightbulb, School, Video } from 'lucide-react';

const KnowledgeBase = () => {
  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Knowledge Base</h1>
          <p className="text-gray-500">Guides, tutorials, and resources to help you get the most out of our platform</p>
        </div>
      </div>
      
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Search the knowledge base..."
              className="pl-10 pr-4 py-6 text-lg"
            />
            <Button className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-brand-purple hover:bg-brand-dark-purple">
              Search
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="guides" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="guides">Guides</TabsTrigger>
          <TabsTrigger value="tutorials">Tutorials</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
        </TabsList>
        
        <TabsContent value="guides" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center text-white mb-3">
                  <FileText size={24} />
                </div>
                <CardTitle>Getting Started Guide</CardTitle>
                <CardDescription>Learn the basics of our platform</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">A comprehensive guide to help you understand the core features and workflows.</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center text-white mb-3">
                  <FileText size={24} />
                </div>
                <CardTitle>Licensing Management</CardTitle>
                <CardDescription>Mastering licensing workflows</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">Learn how to create, manage, and optimize licensing agreements.</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-lg bg-amber-500 flex items-center justify-center text-white mb-3">
                  <FileText size={24} />
                </div>
                <CardTitle>Financial Operations</CardTitle>
                <CardDescription>Managing royalties and payments</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">Detailed guide on financial operations, royalties, and payment processing.</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="tutorials" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Step-by-Step Tutorials</CardTitle>
              <CardDescription>Learn through comprehensive tutorials</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-gray-500">Tutorials are coming soon</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="faq" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Quick answers to common questions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-gray-500">FAQs are being compiled</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="videos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Video Tutorials</CardTitle>
              <CardDescription>Visual learning resources</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-gray-500">Video tutorials are in production</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
};

export default KnowledgeBase;
