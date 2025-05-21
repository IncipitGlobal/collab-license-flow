
import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, ShoppingBag, Zap } from 'lucide-react';

const IPYieldHubMarketplace = () => {
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">IP Yield Hub - Marketplace</h1>
          <p className="text-gray-500">Browse and trade intellectual property assets</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center text-white mb-3">
              <Globe size={24} />
            </div>
            <CardTitle>Global Marketplace</CardTitle>
            <CardDescription>Access a worldwide network of IP assets and opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Connect with partners and discover new intellectual property opportunities from around the world.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center text-white mb-3">
              <ShoppingBag size={24} />
            </div>
            <CardTitle>Asset Trading</CardTitle>
            <CardDescription>Buy, sell, and license IP assets securely</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Our secure platform enables seamless transactions for all your intellectual property needs.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center text-white mb-3">
              <Zap size={24} />
            </div>
            <CardTitle>Quick Opportunities</CardTitle>
            <CardDescription>Find trending and high-potential IP assets</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Discover the latest trends and high-growth potential assets in the IP marketplace.</p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Featured Assets</CardTitle>
          <CardDescription>Trending intellectual property available for licensing or purchase</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center py-12 text-gray-500">Connect to the marketplace to view featured assets</p>
        </CardContent>
      </Card>
    </Layout>
  );
};

export default IPYieldHubMarketplace;
