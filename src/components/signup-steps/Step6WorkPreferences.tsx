import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';

interface Step6Props {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  returnToProfile: boolean
}

export function Step6WorkPreferences({ data, updateData, onNext, onBack,returnToProfile }: Step6Props) {
  const updateWorkTypes = (type: string, checked: boolean) => {
    const workTypes = { ...data.workTypes };
    workTypes[type] = checked;
    updateData({ ...data, workTypes });
  };

  const updateTravelPreferences = (type: string, checked: boolean) => {
    const travelPreferences = { ...data.travelPreferences };
    travelPreferences[type] = checked;
    updateData({ ...data, travelPreferences });
  };

  const updateWorkEnvironments = (type: string, checked: boolean) => {
    const workEnvironments = { ...data.workEnvironments };
    workEnvironments[type] = checked;
    updateData({ ...data, workEnvironments });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-6">
        <h3 className="mb-2">Work Preferences</h3>
        <p className="text-muted-foreground">
          Help us understand your career goals and work preferences to match you with the right opportunities.
        </p>
      </div>

      {/* Roles Interested In */}
      <div>
        <Label htmlFor="rolesInterested">Roles You're Interested In</Label>
        <Textarea
          id="rolesInterested"
          value={data.rolesInterested || ''}
          onChange={(e) => updateData({ ...data, rolesInterested: e.target.value })}
          placeholder="Describe the types of roles, positions, or career paths you're interested in pursuing. Be as specific or broad as you'd like."
          rows={4}
        />
      </div>

      {/* Expected Compensation */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="minSalary">Minimum Annual Compensation</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="minSalary"
              type="number"
              value={data.minSalary || ''}
              onChange={(e) => updateData({ ...data, minSalary: e.target.value })}
              placeholder="75000"
              className="pl-8"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="maxSalary">Preferred Annual Compensation</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="maxSalary"
              type="number"
              value={data.maxSalary || ''}
              onChange={(e) => updateData({ ...data, maxSalary: e.target.value })}
              placeholder="100000"
              className="pl-8"
            />
          </div>
        </div>
      </div>

      {/* Work Engagement Types */}
      <div>
        <Label className="mb-3 block">Types of Work Engagement</Label>
        <div className="space-y-3">
          {[
            { key: 'fullTime', label: 'Full-time Employment' },
            { key: 'partTime', label: 'Part-time Employment' },
            { key: 'contract', label: 'Contract Work' },
            { key: 'freelance', label: 'Freelance/Consulting' },
            { key: 'remote', label: 'Remote Work' },
            { key: 'hybrid', label: 'Hybrid Work' },
            { key: 'onsite', label: 'On-site Work' },
            { key: 'internship', label: 'Internship' }
          ].map((type) => (
            <div key={type.key} className="flex items-center space-x-2">
              <Checkbox
                id={type.key}
                checked={data.workTypes?.[type.key] || false}
                onCheckedChange={(checked:boolean) => updateWorkTypes(type.key, checked as boolean)}
              />
              <Label htmlFor={type.key}>{type.label}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Travel and Mobility Preferences */}
      <div>
        <Label className="mb-3 block">Travel & Mobility Preferences</Label>
        <div className="space-y-3">
          {[
            { key: 'noTravel', label: 'No travel required' },
            { key: 'localTravel', label: 'Local travel (same city/region)' },
            { key: 'domesticTravel', label: 'Domestic travel (within country)' },
            { key: 'internationalTravel', label: 'International travel' },
            { key: 'frequentTravel', label: 'Frequent travel (25%+ of time)' },
            { key: 'relocation', label: 'Open to relocation' },
            { key: 'temporaryAssignments', label: 'Temporary assignments/projects' }
          ].map((type) => (
            <div key={type.key} className="flex items-center space-x-2">
              <Checkbox
                id={type.key}
                checked={data.travelPreferences?.[type.key] || false}
                onCheckedChange={(checked:boolean) => updateTravelPreferences(type.key, checked as boolean)}
              />
              <Label htmlFor={type.key}>{type.label}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Preferred Work Environment */}
      <div>
        <Label className="mb-3 block">Preferred Work Environment (Select All That Apply)</Label>
        <div className="space-y-3">
          {[
            { key: 'startup', label: 'Startup (fast-paced, innovative)' },
            { key: 'corporate', label: 'Large Corporation (structured, stable)' },
            { key: 'midsize', label: 'Mid-size Company' },
            { key: 'nonprofit', label: 'Non-profit Organization' },
            { key: 'government', label: 'Government/Public Sector' },
            { key: 'consulting', label: 'Consulting Firm' },
            { key: 'agency', label: 'Agency (Marketing, Creative, etc.)' },
            { key: 'academic', label: 'Academic/Research Institution' },
            { key: 'healthcare', label: 'Healthcare Organization' },
            { key: 'financial', label: 'Financial Services' },
            { key: 'tech', label: 'Technology Company' },
            { key: 'manufacturing', label: 'Manufacturing/Industrial' }
          ].map((env) => (
            <div key={env.key} className="flex items-center space-x-2">
              <Checkbox
                id={env.key}
                checked={data.workEnvironments?.[env.key] || false}
                onCheckedChange={(checked:boolean) => updateWorkEnvironments(env.key, checked as boolean)}
              />
              <Label htmlFor={env.key}>{env.label}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Industry Preferences */}
      <div>
        <Label htmlFor="industryPreferences">Industry Preferences (Optional)</Label>
        <Textarea
          id="industryPreferences"
          value={data.industryPreferences || ''}
          onChange={(e) => updateData({ ...data, industryPreferences: e.target.value })}
          placeholder="List specific industries you're interested in or want to avoid (e.g., technology, healthcare, finance, education, etc.)"
          rows={3}
        />
      </div>

      <div className="flex space-x-4">
        <Button onClick={onBack} variant="outline" className="flex-1" disabled={returnToProfile}>
          Back
        </Button>
        <Button onClick={onNext} className="flex-1">
          Continue to Demographics
        </Button>
      </div>
    </div>
  );
}