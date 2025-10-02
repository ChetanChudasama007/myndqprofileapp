import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { OTPVerification } from '../OTPVerification';
import React, { useState } from 'react';

interface Step1Props {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  returnToProfile: boolean
}

export function Step1Identity({ data, updateData, onNext, onBack, returnToProfile }: Step1Props) {
  const [showloginPage, setShowLoginPage] = useState(false)
  const handleIdMeSignup = () => {
    updateData({
      ...data,
      idMeVerified: true,
      legalFirstName: 'John',
      legalMiddleName: 'Michael',
      legalLastName: 'Doe',
    });
  };

  const handleOTPVerify = async (code: string, type: 'email' | 'phone') => {
    // Simulate OTP verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    updateData({
      ...data,
      [`${type}Verified`]: true,
    });
    return true;
  };

  const canProceed = data.legalFirstName && data.legalLastName &&
    data.preferredName && data.username && data.address &&
    data.cellNumber && data.email &&
    data.emailVerified && data.phoneVerified;

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div className="p-4 bg-gradient-to-r from-[#FF7900]/10 to-[#07A3D1]/10 border border-[#FF7900]/20 rounded-lg">
        <h3 className="text-foreground mb-2">Welcome to Your Professional Profile!</h3>
        <p className="text-muted-foreground text-sm">
          Let's start by verifying your identity and gathering your basic information.
          This helps us create a trusted, comprehensive profile that showcases your professional background.
        </p>
      </div>

      {/* ID.me Integration */}
      <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
        <h3 className="mb-3">Identity Verification with ID.me</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Verify your identity securely using ID.me for trusted authentication.
        </p>
        <Button
          onClick={handleIdMeSignup}
          className="bg-blue-600 hover:bg-blue-700"
          disabled={data.idMeVerified}
        >
          {data.idMeVerified ? '✓ Verified with ID.me' : 'Sign up with ID.me'}
        </Button>
      </div>

      {/* Legal Name Fields */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="legalFirstName">Legal First Name*</Label>
          <Input
            id="legalFirstName"
            value={data.legalFirstName || data.firstName || ''}
            onChange={(e) => updateData({ ...data, legalFirstName: e.target.value })}
            placeholder="John"
          />
        </div>
        <div>
          <Label htmlFor="legalMiddleName">Legal Middle Name</Label>
          <Input
            id="legalMiddleName"
            value={data.legalMiddleName || ''}
            onChange={(e) => updateData({ ...data, legalMiddleName: e.target.value })}
            placeholder="Michael"
          />
        </div>
        <div>
          <Label htmlFor="legalLastName">Legal Last Name*</Label>
          <Input
            id="legalLastName"
            value={data.legalLastName || ''}
            onChange={(e) => updateData({ ...data, legalLastName: e.target.value })}
            placeholder="Doe"
          />
        </div>
      </div>

      {/* Preferred Name */}
      <div>
        <Label htmlFor="preferredName">Preferred Name*</Label>
        <Input
          id="preferredName"
          value={data.preferredName || ''}
          onChange={(e) => updateData({ ...data, preferredName: e.target.value })}
          placeholder="How would you like to be addressed?"
        />
      </div>

      {/* Previously Used Names */}
      <div>
        <Label htmlFor="previousNames">Previously Used Names</Label>
        <Input
          id="previousNames"
          value={data.previousNames || ''}
          onChange={(e) => updateData({ ...data, previousNames: e.target.value })}
          placeholder="Any previous names or aliases"
        />
      </div>

      {/* Username */}
      <div>
        <Label htmlFor="username">Username* (Permanent)</Label>
        <Input
          id="username"
          value={data.username || ''}
          onChange={(e) => updateData({ ...data, username: e.target.value })}
          placeholder="Choose a unique username"
        />
        <p className="text-xs text-muted-foreground mt-1">
          This username will be permanently attached to your profile and cannot be changed.
        </p>
      </div>

      {/* Address */}
      <div>
        <Label htmlFor="address">Address*</Label>
        <Input
          id="address"
          value={data.address || ''}
          onChange={(e) => updateData({ ...data, address: e.target.value })}
          placeholder="Full address"
        />
      </div>

      {/* Phone Number with OTP */}
      <div>
        <Label htmlFor="cellNumber">Cell Phone Number*</Label>
        <Input
          id="cellNumber"
          value={data.cellNumber || ''}
          onChange={(e) => updateData({ ...data, cellNumber: e.target.value })}
          placeholder="+1 (555) 123-4567"
          type="tel"
          maxLength={13}
        />
        {data.cellNumber && (
          <div className="mt-3">
            <OTPVerification
              type="phone"
              value={data.cellNumber}
              onVerify={(code) => handleOTPVerify(code, 'phone')}
              verified={data.phoneVerified}
            />
          </div>
        )}
      </div>

      {/* Email with OTP */}
      <div>
        <Label htmlFor="email">Email Address*</Label>
        <Input
          id="email"
          value={data.email || ''}
          onChange={(e) => updateData({ ...data, email: e.target.value })}
          placeholder="your.email@example.com"
          type="email"
        />
        {data.email && (
          <div className="mt-3">
            <OTPVerification
              type="email"
              value={data.email}
              onVerify={(code) => handleOTPVerify(code, 'email')}
              verified={data.emailVerified}
            />
          </div>
        )}
      </div>

      <div className="flex space-x-4">
        <Button
          onClick={() => setShowLoginPage(true)}
          variant="outline"
          className="flex-1"
          disabled={returnToProfile}
        >
          ← Back to Account
        </Button>
        <Button
          onClick={onNext}
          className="flex-1"
          disabled={!canProceed}
        >
          Continue to Employment Verification
        </Button>
      </div>

      {showloginPage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Sign Out</h3>
              <button
                onClick={() => setShowLoginPage(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <p className="text-gray-600 mb-4">
              Are you sure you want to sign out? You’ll need to log in again to access your account.
            </p>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowLoginPage(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={onBack}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg disabled:opacity-50"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}