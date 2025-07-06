
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Share, 
  Settings, 
  Mail, 
  Link, 
  Copy, 
  FileText,
  Users,
  Bell,
  Lock,
  Palette,
  Database,
  Shield,
  Globe,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';

interface PANDORAActionsProps {
  action: 'export' | 'share' | 'settings' | null;
  onClose: () => void;
  pandoraData: any;
}

export const PANDORAActions: React.FC<PANDORAActionsProps> = ({ action, onClose, pandoraData }) => {
  const [exportSettings, setExportSettings] = useState({
    format: 'pdf',
    sections: ['all'],
    includeAttachments: true,
    includeAnalytics: true
  });

  const [shareSettings, setShareSettings] = useState({
    method: 'link',
    permissions: 'view',
    expiry: '7days',
    password: '',
    recipients: [] as string[]
  });

  const [appSettings, setAppSettings] = useState({
    autoSave: true,
    notifications: true,
    darkMode: false,
    aiAssistance: true,
    dataRetention: '365',
    securityLevel: 'standard'
  });

  const handleExport = async () => {
    toast.loading('Preparing export...');
    
    // Mock export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success('Agreement exported successfully!');
    onClose();
  };

  const handleShare = async () => {
    if (shareSettings.method === 'email' && shareSettings.recipients.length === 0) {
      toast.error('Please add at least one recipient');
      return;
    }

    toast.loading('Creating share link...');
    
    // Mock share process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (shareSettings.method === 'link') {
      navigator.clipboard.writeText('https://pandora.example.com/shared/agreement-xyz123');
      toast.success('Share link copied to clipboard!');
    } else {
      toast.success('Agreement shared successfully!');
    }
    
    onClose();
  };

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully!');
    onClose();
  };

  if (!action) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {action === 'export' && <><Download className="w-5 h-5" />Export Agreement</>}
            {action === 'share' && <><Share className="w-5 h-5" />Share Agreement</>}
            {action === 'settings' && <><Settings className="w-5 h-5" />PANDORA Settings</>}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {action === 'export' && (
            <div className="space-y-6">
              <div>
                <Label>Export Format</Label>
                <Select value={exportSettings.format} onValueChange={(value) => setExportSettings(prev => ({ ...prev, format: value }))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">📄 PDF Document</SelectItem>
                    <SelectItem value="docx">📝 Word Document</SelectItem>
                    <SelectItem value="html">🌐 HTML Page</SelectItem>
                    <SelectItem value="json">💾 JSON Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Include Sections</Label>
                <div className="mt-2 space-y-2">
                  {[
                    { id: 'all', label: 'Complete Agreement' },
                    { id: 'terms', label: 'Terms & Conditions Only' },
                    { id: 'financial', label: 'Financial Terms Only' },
                    { id: 'analytics', label: 'Analytics & Reports' }
                  ].map((section) => (
                    <div key={section.id} className="flex items-center space-x-2">
                      <input 
                        type="radio" 
                        id={section.id}
                        name="sections"
                        checked={exportSettings.sections.includes(section.id)}
                        onChange={() => setExportSettings(prev => ({ ...prev, sections: [section.id] }))}
                      />
                      <Label htmlFor={section.id}>{section.label}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label>Include Attachments</Label>
                <Switch 
                  checked={exportSettings.includeAttachments}
                  onCheckedChange={(checked) => setExportSettings(prev => ({ ...prev, includeAttachments: checked }))}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Include Analytics</Label>
                <Switch 
                  checked={exportSettings.includeAnalytics}
                  onCheckedChange={(checked) => setExportSettings(prev => ({ ...prev, includeAnalytics: checked }))}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
                <Button onClick={handleExport} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export Agreement
                </Button>
              </div>
            </div>
          )}

          {action === 'share' && (
            <div className="space-y-6">
              <div>
                <Label>Sharing Method</Label>
                <Select value={shareSettings.method} onValueChange={(value) => setShareSettings(prev => ({ ...prev, method: value }))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="link">🔗 Share Link</SelectItem>
                    <SelectItem value="email">📧 Email Invitation</SelectItem>
                    <SelectItem value="workspace">👥 Workspace Sharing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {shareSettings.method === 'email' && (
                <div>
                  <Label>Recipients</Label>
                  <Textarea
                    placeholder="Enter email addresses, separated by commas..."
                    className="mt-2"
                    rows={3}
                  />
                </div>
              )}

              <div>
                <Label>Permissions</Label>
                <Select value={shareSettings.permissions} onValueChange={(value) => setShareSettings(prev => ({ ...prev, permissions: value }))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="view">👁️ View Only</SelectItem>
                    <SelectItem value="comment">💬 View & Comment</SelectItem>
                    <SelectItem value="edit">✏️ View & Edit</SelectItem>
                    <SelectItem value="admin">⚡ Full Access</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Link Expiry</Label>
                <Select value={shareSettings.expiry} onValueChange={(value) => setShareSettings(prev => ({ ...prev, expiry: value }))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24hours">24 Hours</SelectItem>
                    <SelectItem value="7days">7 Days</SelectItem>
                    <SelectItem value="30days">30 Days</SelectItem>
                    <SelectItem value="never">Never Expires</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Password Protection (Optional)</Label>
                <Input
                  type="password"
                  placeholder="Enter password for additional security..."
                  className="mt-2"
                  value={shareSettings.password}
                  onChange={(e) => setShareSettings(prev => ({ ...prev, password: e.target.value }))}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
                <Button onClick={handleShare} className="flex-1 bg-green-600 hover:bg-green-700">
                  <Share className="w-4 h-4 mr-2" />
                  Share Agreement
                </Button>
              </div>
            </div>
          )}

          {action === 'settings' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Notifications & Alerts
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Auto-save notifications</Label>
                    <Switch 
                      checked={appSettings.autoSave}
                      onCheckedChange={(checked) => setAppSettings(prev => ({ ...prev, autoSave: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Email notifications</Label>
                    <Switch 
                      checked={appSettings.notifications}
                      onCheckedChange={(checked) => setAppSettings(prev => ({ ...prev, notifications: checked }))}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Appearance
                </h3>
                <div className="flex items-center justify-between">
                  <Label>Dark mode</Label>
                  <Switch 
                    checked={appSettings.darkMode}
                    onCheckedChange={(checked) => setAppSettings(prev => ({ ...prev, darkMode: checked }))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  AI & Intelligence
                </h3>
                <div className="flex items-center justify-between">
                  <Label>AI assistance</Label>
                  <Switch 
                    checked={appSettings.aiAssistance}
                    onCheckedChange={(checked) => setAppSettings(prev => ({ ...prev, aiAssistance: checked }))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Data Management
                </h3>
                <div>
                  <Label>Data retention period</Label>
                  <Select value={appSettings.dataRetention} onValueChange={(value) => setAppSettings(prev => ({ ...prev, dataRetention: value }))}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="180">6 months</SelectItem>
                      <SelectItem value="365">1 year</SelectItem>
                      <SelectItem value="unlimited">Unlimited</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Security
                </h3>
                <div>
                  <Label>Security level</Label>
                  <Select value={appSettings.securityLevel} onValueChange={(value) => setAppSettings(prev => ({ ...prev, securityLevel: value }))}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic</SelectItem>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="enhanced">Enhanced</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
                <Button onClick={handleSaveSettings} className="flex-1 bg-purple-600 hover:bg-purple-700">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
