import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ProgressIndicator } from './ProgressIndicator';
import { Step1Identity } from './signup-steps/Step1Identity';
import { Step2Employment } from './signup-steps/Step2Employment';
import { Step3Demographics } from './signup-steps/Step3Demographics';
import { Step4Professional } from './signup-steps/Step4Professional';
import { Step5Narratives } from './signup-steps/Step5Narratives';
import { Step6WorkPreferences } from './signup-steps/Step6WorkPreferences';
import { Step7Demographics } from './signup-steps/Step7Demographics';
import { Step8Interview } from './signup-steps/Step8Interview';
import { ManageProfile } from './ManageProfile';
import { Card } from './ui/card';
import { CheckCircle, User } from 'lucide-react';
import { Step0Login } from './signup-steps/Step0Login';
import { Dashboard } from './dashboard/Dashboard';

const stepTitles = [
  'Identity Verification',
  'Employment Verification',
  'Education & Experience',
  'Professional Connections',
  'Personal Narratives',
  'Work Preferences',
  'Demographics',
  'Interview Status'
];

export function SignupFlow({ setShowTitle }: { setShowTitle: (showTitle: boolean) => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [showManageProfile, setShowManageProfile] = useState(false);
  const [returnToProfile, setReturnToProfile] = useState(false);
  const [jumpStep,setJumpState]=useState(0);
  const [clickedOutSide,setClickedOutSide]=useState(false)
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const updateFormData = (data: any) => {
    setFormData(data);
  };

  // Initialize step based on query param `step`
  useEffect(() => {
    const stepParam = params.get('step');
    if (!stepParam) return;
    const parsed = Number(stepParam);
    if (!Number.isFinite(parsed)) return;
    // In this flow: 0 = Step0Login, 1 = Step1Identity, ... 8 = Step8Interview
    const clamped = Math.min(Math.max(parsed, 0), 8);
    setCurrentStep(clamped);
  }, [params]);
  // Helper methods to manage Manage Profile navigation
  const openManageProfile = () => {
    setShowManageProfile(true);
    setShowTitle(false);
  };

  const closeManageProfile = () => {
    setShowManageProfile(false);
    setShowTitle(true);
  };

  const jumpFromProfileToStep = (step: number) => {
    setReturnToProfile(true);
    closeManageProfile();
    setJumpState(step);
    if(isCompleted){
    setIsCompleted(false)
    }
  };


  const nextStep = () => {
    if (currentStep < 10) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const completeSignup = () => {
    setIsCompleted(true);
  };

  const showProfileManager = () => {
    openManageProfile();
  };

  const backToSignup = () => {
    if (clickedOutSide) {
      setIsCompleted(true);
      setClickedOutSide(false);
    }
    closeManageProfile();
  };

  const renderStep = () => {
    const stepProps = {
      data: formData,
      updateData: updateFormData,
      onNext: () => {
        if (returnToProfile) {
          setShowManageProfile(true);
          setShowTitle(false);
          setReturnToProfile(false);
          setIsCompleted(clickedOutSide);
          setClickedOutSide(false);
          setClickedOutSide(false)
          return;
        }
        nextStep();
      },
      onBack: prevStep,
      returnToProfile:returnToProfile
    };
    if (returnToProfile) {
      switch (jumpStep) {
        case 0:
          return <Step0Login {...stepProps} />;
        case 1:
          return <Step1Identity {...stepProps} />;
        case 2:
          return <Step2Employment {...stepProps} />;
        case 3:
          return <Step3Demographics {...stepProps} />;
        case 4:
          return <Step4Professional {...stepProps} />;
        case 5:
          return <Step5Narratives {...stepProps} />;
        case 6:
          return <Step6WorkPreferences {...stepProps} />;
        case 7:
          return <Step7Demographics {...stepProps} />;
        case 8:
          return <Step8Interview {...stepProps} onComplete={completeSignup} onViewProfile={showProfileManager} />;
        case 9:
          return <Dashboard />;
        default:
          return <Step1Identity {...stepProps} />;
      }
    }
    switch (currentStep) {
      case 0:
        return <Step0Login {...stepProps} />;
      case 1:
        return <Step1Identity {...stepProps} />;
      case 2:
        return <Step2Employment {...stepProps} />;
      case 3:
        return <Step3Demographics {...stepProps} />;
      case 4:
        return <Step4Professional {...stepProps} />;
      case 5:
        return <Step5Narratives {...stepProps} />;
      case 6:
        return <Step6WorkPreferences {...stepProps} />;
      case 7:
        return <Step7Demographics {...stepProps} />;
      case 8:
        return <Step8Interview {...stepProps} onComplete={completeSignup} onViewProfile={showProfileManager} />;
      case 9:
        return <Dashboard />;
      default:
        return <Step1Identity {...stepProps} />;
    }
  };

  if (showManageProfile) {
    return (
      <ManageProfile
        data={formData}
        updateData={updateFormData}
        onBack={backToSignup}
        setJumpState={(step: number) => jumpFromProfileToStep(step)}
      />
    );
  }

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <Card className="p-8">
          <div className="mb-6">
            <div className="relative mx-auto mb-4 w-16 h-16">
              <CheckCircle className="w-16 h-16 text-[#FF7900] mx-auto" />
              <div className="absolute inset-0 w-16 h-16 bg-gradient-to-r from-[#FF7900] to-[#07A3D1] rounded-full opacity-20 animate-pulse"></div>
            </div>
            <h2 className="text-2xl mb-4">Profile Setup Complete!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for completing your professional profile. Your information has been
              securely saved and you can now start exploring opportunities that match your
              skills and preferences.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-left">
              <h3 className="font-medium text-blue-900 mb-2">What's Next?</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Your profile will be reviewed for completeness</li>
                <li>• Employers matching your criteria will be able to discover you</li>
                <li>• You'll receive notifications about relevant opportunities</li>
                <li>• You can update your profile anytime from your dashboard</li>
              </ul>
            </div>

            <div className="flex space-x-4">
              <button className="flex-1 bg-gradient-to-r from-[#FF7900] to-[#07A3D1] text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all" onClick={() => navigate('/dashboard')}>
                Go to Dashboard
              </button>
              <button className="flex-1 border border-[#07A3D1] text-[#07A3D1] px-6 py-2 rounded-lg hover:bg-[#07A3D1]/10 transition-colors">
                Browse Opportunities
              </button>
            </div>

            <div className="mt-4">
              <button
                onClick={()=>{setClickedOutSide(true);showProfileManager()}}
                className="w-full border border-border px-6 py-2 rounded-lg hover:bg-accent transition-colors flex items-center justify-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>View/Edit Profile</span>
              </button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (

    <div className="max-w-4xl mx-auto">
      {currentStep > 0 &&

        <ProgressIndicator
          currentStep={currentStep}
          totalSteps={8}
          stepTitles={stepTitles}
        />
      }
      <Card className="p-6">
        {renderStep()}
      </Card>

    </div>
  );
}
