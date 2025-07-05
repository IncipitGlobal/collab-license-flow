
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Eye, 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Users, 
  Calendar, 
  Target,
  FileText,
  Send,
  Plus
} from 'lucide-react';

interface PredictiveInsightActionsProps {
  insight: any;
  onClose: () => void;
}

export const PredictiveInsightActions: React.FC<PredictiveInsightActionsProps> = ({ insight, onClose }) => {
  const [activeModal, setActiveModal] = useState<'details' | 'action' | null>('details');
  const [actionType, setActionType] = useState('');
  const [actionDetails, setActionDetails] = useState({
    title: '',
    description: '',
    assignee: '',
    priority: 'medium',
    dueDate: '',
    category: ''
  });

  const actionTypes = [
    { value: 'task', label: 'Create Task', icon: CheckCircle, description: 'Assign action item to team member' },
    { value: 'alert', label: 'Set Alert', icon: AlertTriangle, description: 'Monitor condition and notify when threshold reached' },
    { value: 'amendment', label: 'Draft Amendment', icon: FileText, description: 'Create contract amendment based on insight' },
    { value: 'meeting', label: 'Schedule Meeting', icon: Calendar, description: 'Schedule stakeholder meeting to discuss' },
    { value: 'analysis', label: 'Deep Analysis', icon: TrendingUp, description: 'Commission detailed analysis report' }
  ];

  const teamMembers = [
    { value: 'john.smith', label: 'John Smith - Legal Counsel' },
    { value: 'sarah.jones', label: 'Sarah Jones - Business Development' },
    { value: 'mike.wilson', label: 'Mike Wilson - Finance Director' },
    { value: 'emma.brown', label: 'Emma Brown - Compliance Officer' },
    { value: 'david.taylor', label: 'David Taylor - Regional Manager' }
  ];

  const handleCreateAction = () => {
    console.log('Creating action:', { type: actionType, ...actionDetails, insightId: insight.id });
    // Here you would create the actual action
    onClose();
  };

  const renderDetailsModal = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
          insight.impact === 'high' ? 'bg-red-100' : 
          insight.impact === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
        }`}>
          <TrendingUp className={`w-8 h-8 ${
            insight.impact === 'high' ? 'text-red-600' : 
            insight.impact === 'medium' ? 'text-yellow-600' : 'text-green-600'
          }`} />
        </div>
        <h3 className="text-xl font-semibold mb-2">{insight.title}</h3>
        <div className="flex items-center justify-center gap-2 mb-4">
          <Badge variant="outline">{insight.confidence}% confidence</Badge>
          <Badge variant={
            insight.impact === 'high' ? 'destructive' : 
            insight.impact === 'medium' ? 'secondary' : 'default'
          }>
            {insight.impact} impact
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-4">
            <h4 className="font-semibold text-blue-900 mb-2">Prediction</h4>
            <p className="text-blue-800">{insight.prediction}</p>
          </CardContent>
        </Card>

        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="pt-4">
            <h4 className="font-semibold text-gray-900 mb-2">Key Insights</h4>
            <p className="text-gray-800">{insight.insight}</p>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-4">
            <h4 className="font-semibold text-green-900 mb-2">Recommended Action</h4>
            <p className="text-green-800">{insight.recommendation}</p>
          </CardContent>
        </Card>

        {/* Additional Analysis */}
        <Card>
          <CardContent className="pt-4">
            <h4 className="font-semibold mb-3">Detailed Analysis</h4>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-medium text-gray-600">Data Sources:</span>
                  <p>Revenue data, market trends, competitor analysis</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Time Horizon:</span>
                  <p>Next 6 months</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Risk Factors:</span>
                  <p>Market volatility, regulatory changes</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Success Probability:</span>
                  <p>{insight.confidence}% based on historical patterns</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Historical Context */}
        <Card>
          <CardContent className="pt-4">
            <h4 className="font-semibold mb-3">Historical Context</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Similar pattern observed in Q2 2023 - resulted in 18% growth</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Market conditions align with successful expansion in EMEA</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                <span>Regulatory environment more complex than previous instances</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderActionModal = () => (
    <div className="space-y-6">
      <div className="text-center">
        <Activity className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Create Action from Insight</h3>
        <p className="text-muted-foreground">Turn this predictive insight into actionable tasks</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Action Type</label>
          <div className="grid grid-cols-1 gap-2">
            {actionTypes.map((type) => (
              <Card 
                key={type.value}
                className={`cursor-pointer transition-all ${
                  actionType === type.value 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'hover:border-gray-300'
                }`}
                onClick={() => setActionType(type.value)}
              >
                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <type.icon className="w-5 h-5 text-blue-600" />
                    <div>
                      <h4 className="font-medium">{type.label}</h4>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {actionType && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="text-sm font-medium mb-1 block">Action Title</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-md"
                placeholder={`${actionTypes.find(t => t.value === actionType)?.label} for ${insight.title}`}
                value={actionDetails.title}
                onChange={(e) => setActionDetails(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1 block">Description</label>
              <Textarea
                placeholder="Describe what needs to be done..."
                value={actionDetails.description}
                onChange={(e) => setActionDetails(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Assign To</label>
                <Select 
                  value={actionDetails.assignee} 
                  onValueChange={(value) => setActionDetails(prev => ({ ...prev, assignee: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    {teamMembers.map((member) => (
                      <SelectItem key={member.value} value={member.value}>
                        {member.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Priority</label>
                <Select 
                  value={actionDetails.priority} 
                  onValueChange={(value) => setActionDetails(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-1 block">Due Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border rounded-md"
                value={actionDetails.dueDate}
                onChange={(e) => setActionDetails(prev => ({ ...prev, dueDate: e.target.value }))}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            {activeModal === 'details' ? (
              <>
                <Eye className="w-5 h-5 text-blue-600" />
                Insight Details
              </>
            ) : (
              <>
                <Activity className="w-5 h-5 text-green-600" />
                Create Action
              </>
            )}
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>✕</Button>
        </CardHeader>
        <CardContent>
          {activeModal === 'details' ? renderDetailsModal() : renderActionModal()}
          
          <div className="flex justify-between mt-8 pt-6 border-t">
            {activeModal === 'details' ? (
              <>
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
                <Button onClick={() => setActiveModal('action')} className="bg-green-600 hover:bg-green-700">
                  <Activity className="w-4 h-4 mr-2" />
                  Create Action
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => setActiveModal('details')}>
                  Back to Details
                </Button>
                <Button 
                  onClick={handleCreateAction}
                  disabled={!actionType || !actionDetails.title}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Action
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
