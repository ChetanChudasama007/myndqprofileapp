import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ExternalLink, Linkedin, Instagram, Youtube, FolderOpen, Github, Plus, Trash2, Upload, QrCode, Link2, FileText } from 'lucide-react';

interface Step4Props {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  returnToProfile: boolean
}

export function Step4Professional({ data, updateData, onNext, onBack, returnToProfile }: Step4Props) {
  const [customUrls, setCustomUrls] = useState(data.customUrls || []);
  const [uploadedDocuments, setUploadedDocuments] = useState(data.uploadedDocuments || []);

  const connectPlatform = (platform: string) => {
    // Simulate OAuth connection
    const connections = { ...data.connections };
    connections[platform] = {
      connected: true,
      connectedAt: new Date().toISOString(),
      username: `user_${platform}`
    };
    updateData({ ...data, connections });
  };

  const addCustomUrl = () => {
    const newUrl = {
      id: Date.now().toString(),
      label: '',
      url: ''
    };
    const updated = [...customUrls, newUrl];
    setCustomUrls(updated);
    updateData({ ...data, customUrls: updated });
  };

  const updateCustomUrl = (id: string, field: 'label' | 'url', value: string) => {
    const updated = customUrls.map((item:{ id: string;
  label: string;
  url: string}) => 
      item.id === id ? { ...item, [field]: value } : item
    );
    setCustomUrls(updated);
    updateData({ ...data, customUrls: updated });
  };

  const removeCustomUrl = (id: string) => {
    const updated = customUrls.filter((item:{id:string}) => item.id !== id);
    setCustomUrls(updated);
    updateData({ ...data, customUrls: updated });
  };

  const handleDocumentUpload = (method: 'local' | 'qr' | 'link', file?: File) => {
    const newDoc = {
      id: Date.now().toString(),
      name: file ? file.name : `Document uploaded via ${method}`,
      method,
      uploadedAt: new Date().toISOString(),
      type: file ? file.type : 'application/pdf'
    };
    const updated = [...uploadedDocuments, newDoc];
    setUploadedDocuments(updated);
    updateData({ ...data, uploadedDocuments: updated });
  };

  const removeDocument = (id: string) => {
    const updated = uploadedDocuments.filter((doc:{id:string}) => doc.id !== id);
    setUploadedDocuments(updated);
    updateData({ ...data, uploadedDocuments: updated });
  };

  const platforms = [
    { key: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600' },
    { key: 'instagram', name: 'Instagram', icon: Instagram, color: 'bg-pink-500' },
    { key: 'youtube', name: 'YouTube', icon: Youtube, color: 'bg-red-600' },
    { key: 'github', name: 'GitHub', icon: Github, color: 'bg-gray-800' },
  ];

  const cloudPlatforms = [
    { key: 'google_drive', name: 'Google Drive', icon: FolderOpen },
    { key: 'onedrive', name: 'OneDrive', icon: FolderOpen },
    { key: 'sharepoint', name: 'SharePoint', icon: FolderOpen },
  ];

  return (
    <div className="space-y-8">
      {/* Social/Professional Platforms */}
      <div>
        <h3 className="mb-4">Professional & Social Platforms</h3>
        <div className="space-y-4">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isConnected = data.connections?.[platform.key]?.connected;
            
            return (
              <div key={platform.key} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${platform.color} text-white`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium">{platform.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Connect your {platform.name} profile
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {isConnected && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Connected
                    </Badge>
                  )}
                  <Button
                    onClick={() => connectPlatform(platform.key)}
                    variant={isConnected ? "outline" : "default"}
                    size="sm"
                    disabled={isConnected}
                  >
                    {isConnected ? 'Connected' : 'Connect'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cloud Storage Platforms */}
      <div>
        <h3 className="mb-4">Cloud Storage Access</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Connect your cloud storage to showcase portfolios, documents, and work samples.
        </p>
        <div className="space-y-4">
          {cloudPlatforms.map((platform) => {
            const Icon = platform.icon;
            const isConnected = data.connections?.[platform.key]?.connected;
            
            return (
              <div key={platform.key} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium">{platform.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Access your {platform.name} files
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {isConnected && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Connected
                    </Badge>
                  )}
                  <Button
                    onClick={() => connectPlatform(platform.key)}
                    variant={isConnected ? "outline" : "default"}
                    size="sm"
                    disabled={isConnected}
                  >
                    {isConnected ? 'Connected' : 'Connect'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* URLs and Documents */}
      <div>
        <h3 className="mb-4">Professional Resources</h3>
        <Tabs defaultValue="urls" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="urls">URLs</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>
          
          <TabsContent value="urls" className="space-y-4 mt-6">
            <div className="flex items-center justify-between">
              <Label>Professional URLs</Label>
              <Button onClick={addCustomUrl} variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add URL
              </Button>
            </div>
            
            <div className="space-y-4">
              {customUrls.map((item:{id:string,label:string,url:string}) => (
                <div key={item.id} className="flex space-x-2">
                  <div className="flex-1">
                    <Input
                      value={item.label}
                      onChange={(e) => updateCustomUrl(item.id, 'label', e.target.value)}
                      placeholder="Label (e.g., Portfolio, Blog, etc.)"
                    />
                  </div>
                  <div className="flex-2">
                    <Input
                      type="url"
                      value={item.url}
                      onChange={(e) => updateCustomUrl(item.id, 'url', e.target.value)}
                      placeholder="https://example.com"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => removeCustomUrl(item.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              
              {customUrls.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Link2 className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                  <p>No URLs added yet</p>
                  <p className="text-sm">Add your portfolio, blog, or other professional links</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="documents" className="space-y-4 mt-6">
            <div>
              <Label className="mb-4 block">Upload Documents</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* Local Upload */}
                <div className="p-4 border rounded-lg text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <h4 className="mb-2">Local Device</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Upload files from your computer
                  </p>
                  <Button
                    size="sm"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.multiple = true;
                      input.accept = '.pdf,.doc,.docx,.txt';
                      input.onchange = (e) => {
                        const files = (e.target as HTMLInputElement).files;
                        if (files) {
                          Array.from(files).forEach(file => 
                            handleDocumentUpload('local', file)
                          );
                        }
                      };
                      input.click();
                    }}
                  >
                    Choose Files
                  </Button>
                </div>

                {/* QR Code Upload */}
                <div className="p-4 border rounded-lg text-center">
                  <QrCode className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <h4 className="mb-2">QR Code</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Scan QR code to upload from mobile
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDocumentUpload('qr')}
                  >
                    Generate QR
                  </Button>
                </div>

                {/* Link Code Upload */}
                <div className="p-4 border rounded-lg text-center">
                  <Link2 className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <h4 className="mb-2">Link Code</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Upload via shareable link
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDocumentUpload('link')}
                  >
                    Get Link
                  </Button>
                </div>
              </div>
              
              {/* Uploaded Documents List */}
              <div className="space-y-2">
                <Label>Uploaded Documents</Label>
                {uploadedDocuments.length > 0 ? (
                  <div className="space-y-2">
                    {uploadedDocuments.map((doc:any) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Uploaded via {doc.method} • {new Date(doc.uploadedAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeDocument(doc.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-muted-foreground">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                    <p>No documents uploaded yet</p>
                    <p className="text-sm">Upload your resume, portfolio, or certificates</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="flex space-x-4">
        <Button onClick={onBack} variant="outline" className="flex-1" disabled={returnToProfile}>
          Back
        </Button>
        <Button onClick={onNext} className="flex-1">
          Continue to Narratives
        </Button>
      </div>
    </div>
  );
}