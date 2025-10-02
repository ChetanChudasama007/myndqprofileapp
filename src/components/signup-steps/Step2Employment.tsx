import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { Shield } from 'lucide-react';

interface Step2Props {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  returnToProfile:boolean
}

export function Step2Employment({ data, updateData, onNext, onBack, returnToProfile }: Step2Props) {
  const handleI9Verification = async () => {
    // Simulate I-9 API call
    updateData({
      ...data,
      i9Verified: true,
      i9Status: 'verified'
    });
  };

  const canProceed = data.ssnMasked && data.documentNumber && data.workAuthStatus && 
                    data.consentBackgroundCheck && data.i9Verified;

  return (
    <div className="space-y-6">
      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          All employment verification is processed through secure, encrypted channels. 
          Your sensitive information is protected and only used for verification purposes.
        </AlertDescription>
      </Alert>

      {/* I-9 Employment Verification */}
      <div className="p-4 border rounded-lg">
        <h3 className="mb-3">I-9 Employment Verification</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Real-time API verification of employment eligibility.
        </p>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="ssnMasked">Social Security Number*</Label>
            <Input
              id="ssnMasked"
              value={data.ssnMasked || ''}
              onChange={(e) => {
                // Mask SSN input (show only last 4 digits)
                const value = e.target.value.replace(/\D/g, '');
                const masked = value.length > 4 ? 
                  `***-**-${value.slice(-4)}` : 
                  value;
                updateData({ ...data, ssnMasked: masked });
              }}
              placeholder="***-**-1234"
              maxLength={11}
            />
          </div>

          <Button 
            onClick={handleI9Verification}
            variant="outline"
            disabled={data.i9Verified || !data.ssnMasked}
          >
            {data.i9Verified ? '✓ I-9 Verified' : 'Verify I-9 Status'}
          </Button>
        </div>
      </div>

      {/* Document Information */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="documentType">Document Type*</Label>
          <Select 
            value={data.documentType || ''} 
            onValueChange={(value:string) => updateData({ ...data, documentType: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select document type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="drivers_license">Driver's License</SelectItem>
              <SelectItem value="passport">Passport</SelectItem>
              <SelectItem value="state_id">State ID</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="documentNumber">Document Number*</Label>
          <Input
            id="documentNumber"
            value={data.documentNumber || ''}
            onChange={(e) => updateData({ ...data, documentNumber: e.target.value })}
            placeholder="Enter document number"
          />
        </div>
      </div>

      {/* Work Authorization */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="workAuthStatus">Work Authorization Status*</Label>
          <Select 
            value={data.workAuthStatus || ''} 
            onValueChange={(value:string) => updateData({ ...data, workAuthStatus: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select work authorization status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us_citizen">U.S. Citizen</SelectItem>
              <SelectItem value="permanent_resident">Permanent Resident</SelectItem>
              <SelectItem value="work_visa">Work Visa</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {(data.workAuthStatus === 'work_visa' || data.workAuthStatus === 'other') && (
          <div>
            <Label htmlFor="authExpiryDate">Authorization Expiry/Renewal Date</Label>
            <Input
              id="authExpiryDate"
              type="date"
              value={data.authExpiryDate || ''}
              onChange={(e) => updateData({ ...data, authExpiryDate: e.target.value })}
            />
          </div>
        )}
      </div>

      {/* Security Clearance */}
      <div>
        <Label htmlFor="securityClearance">Security Clearance Status</Label>
        <Select 
          value={data.securityClearance || ''} 
          onValueChange={(value:string) => updateData({ ...data, securityClearance: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select clearance level (if applicable)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No Clearance</SelectItem>
            <SelectItem value="confidential">Confidential</SelectItem>
            <SelectItem value="secret">Secret</SelectItem>
            <SelectItem value="top_secret">Top Secret</SelectItem>
            <SelectItem value="ts_sci">TS/SCI</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Consent Checkbox */}
      <div className="flex items-start space-x-2">
        <Checkbox
          id="consentBackgroundCheck"
          checked={data.consentBackgroundCheck || false}
          onCheckedChange={(checked:boolean | "indeterminate") => 
            updateData({ ...data, consentBackgroundCheck: checked })
          }
        />
        <Label htmlFor="consentBackgroundCheck" className="text-sm leading-relaxed">
          I consent to background and employment verification checks. I understand that this 
          information will be used to verify my identity and employment eligibility.*
        </Label>
      </div>

      <div className="flex space-x-4">
        <Button onClick={onBack} variant="outline" className="flex-1" disabled={returnToProfile}>
          Back
        </Button>
        <Button 
          onClick={onNext} 
          className="flex-1"
          disabled={!canProceed}
        >
          Continue to Demographics
        </Button>
      </div>
    </div>
  );
}