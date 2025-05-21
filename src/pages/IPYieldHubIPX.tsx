
import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Network, Globe, Zap } from 'lucide-react';

const IPYieldHubIPX = () => {
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">IP Yield Hub - IPX</h1>
          <p className="text-gray-500">IP Exchange platform for modern digital assets</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-rose-500 flex items-center justify-center text-white mb-3">
              <Network size={24} />
            </div>
            <CardTitle>IP Exchange</CardTitle>
            <CardDescription>Seamless trading of digital intellectual property</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Our secure exchange platform enables efficient trading of digital intellectual property assets.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-emerald-500 flex items-center justify-center text-white mb-3">
              <Globe size={24} />
            </div>
            <CardTitle>Global Network</CardTitle>
            <CardDescription>Connect with partners worldwide</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Access our extensive network of global partners and opportunities in the IP market.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center text-white mb-3">
              <Zap size={24} />
            </div>
            <CardTitle>Fast Transactions</CardTitle>
            <CardDescription>Efficient and secure IP exchanges</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Execute IP transactions quickly and securely with our optimized platform.</p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Current Opportunities</CardTitle>
          <CardDescription>Available exchange opportunities in the IPX marketplace</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center py-12 text-gray-500">Connect to view current exchange opportunities</p>
        </CardContent>
      </Card>
    </Layout>
  );
};

export default IPYieldHubIPX;
