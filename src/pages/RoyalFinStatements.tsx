import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import RoyaltyStatementGenerator from '@/pages/RoyaltyStatementGenerator';

const RoyalFinStatements = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/royalfin')}
          className="mb-4"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to RoyalFin
        </Button>
      </div>
      <RoyaltyStatementGenerator />
    </Layout>
  );
};

export default RoyalFinStatements;
