import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import PageHeader from '@/components/shared/PageHeader';
import { FileText } from 'lucide-react';
import RoyaltyStatementGenerator from '@/pages/RoyaltyStatementGenerator';

const RoyalFinStatements = () => {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <PageHeader
        title="Royalty Statements"
        description="Generate and review royalty statements"
        icon={<FileText />}
        onBack={() => navigate('/royalfin')}
        backLabel="Back to RoyalFin"
      />
      <RoyaltyStatementGenerator />
    </MainLayout>
  );
};

export default RoyalFinStatements;
