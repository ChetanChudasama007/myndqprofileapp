import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { VoiceTextInput } from '../VoiceTextInput';
import { Plus, Trash2, Wand2, Loader2 } from 'lucide-react';

interface Step3Props {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  returnToProfile: boolean
}

interface Education {
  id: string;
  organization: string;
  location: string;
  courseType: string;
  topics: string;
  yearCompleted: string;
  narrative?: string;
}

interface WorkExperience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
}

export function Step3Demographics({ data, updateData, onNext, onBack, returnToProfile }: Step3Props) {
  const [education, setEducation] = useState<Education[]>(data.education || []);
  const [workExperience, setWorkExperience] = useState<WorkExperience[]>(data.workExperience || []);
  const [generatingContent, setGeneratingContent] = useState<{[key: string]: boolean}>({});

  const generateAIContent = async (type: 'narrative' | 'summary', id: string, contextData: any) => {
    setGeneratingContent(prev => ({ ...prev, [`${type}_${id}`]: true }));
    
    // Simulate AI generation
    setTimeout(() => {
      let generatedContent = '';
      
      if (type === 'narrative' && contextData.organization) {
        generatedContent = `During my time at ${contextData.organization}, I gained comprehensive knowledge in ${contextData.topics}. This ${contextData.courseType} program provided me with both theoretical foundations and practical skills that have been instrumental in my professional development. The rigorous coursework and collaborative environment helped me develop critical thinking and problem-solving abilities.`;
      } else if (type === 'summary' && contextData.company) {
        generatedContent = `As ${contextData.title} at ${contextData.company}, I successfully managed multiple projects and initiatives that contributed to the organization's growth. I demonstrated strong leadership skills, collaborated effectively with cross-functional teams, and consistently delivered results that exceeded expectations. My role involved strategic planning, team coordination, and process optimization.`;
      }
      
      if (type === 'narrative') {
        updateEducation(id, 'narrative', generatedContent);
      } else {
        updateWorkExperience(id, 'summary', generatedContent);
      }
      
      setGeneratingContent(prev => ({ ...prev, [`${type}_${id}`]: false }));
    }, 2000);
  };

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      organization: '',
      location: '',
      courseType: '',
      topics: '',
      yearCompleted: '',
      narrative: ''
    };
    const updated = [...education, newEducation];
    setEducation(updated);
    updateData({ ...data, education: updated });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    const updated = education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    setEducation(updated);
    updateData({ ...data, education: updated });
  };

  const removeEducation = (id: string) => {
    const updated = education.filter(edu => edu.id !== id);
    setEducation(updated);
    updateData({ ...data, education: updated });
  };

  const addWorkExperience = () => {
    const newWork: WorkExperience = {
      id: Date.now().toString(),
      company: '',
      title: '',
      location: '',
      startDate: '',
      endDate: '',
      summary: ''
    };
    const updated = [...workExperience, newWork];
    setWorkExperience(updated);
    updateData({ ...data, workExperience: updated });
  };

  const updateWorkExperience = (id: string, field: keyof WorkExperience, value: string) => {
    const updated = workExperience.map(work => 
      work.id === id ? { ...work, [field]: value } : work
    );
    setWorkExperience(updated);
    updateData({ ...data, workExperience: updated });
  };

  const removeWorkExperience = (id: string) => {
    const updated = workExperience.filter(work => work.id !== id);
    setWorkExperience(updated);
    updateData({ ...data, workExperience: updated });
  };

  const canProceed = education.length > 0 && workExperience.length > 0;

  return (
    <div className="space-y-8">
      {/* Education Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3>Education</h3>
          <Button onClick={addEducation} variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Education
          </Button>
        </div>

        {education.map((edu, index) => (
          <div key={edu.id} className="p-4 border rounded-lg mb-4">
            <div className="flex items-center justify-between mb-4">
              <h4>Education {index + 1}</h4>
              <Button 
                onClick={() => removeEducation(edu.id)}
                variant="ghost"
                size="sm"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <Label>Organization*</Label>
                <Input
                  value={edu.organization}
                  onChange={(e) => updateEducation(edu.id, 'organization', e.target.value)}
                  placeholder="University or institution name"
                />
              </div>
              <div>
                <Label>Location*</Label>
                <Input
                  value={edu.location}
                  onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                  placeholder="City, State/Country"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <Label>Course Type*</Label>
                <Select 
                  value={edu.courseType} 
                  onValueChange={(value:string) => updateEducation(edu.id, 'courseType', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select degree type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high_school">High School</SelectItem>
                    <SelectItem value="associate">Associate Degree</SelectItem>
                    <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                    <SelectItem value="master">Master's Degree</SelectItem>
                    <SelectItem value="doctorate">Doctorate</SelectItem>
                    <SelectItem value="certificate">Certificate</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Year of Completion*</Label>
                <Input
                  type="number"
                  value={edu.yearCompleted}
                  onChange={(e) => updateEducation(edu.id, 'yearCompleted', e.target.value)}
                  placeholder="2020"
                  min="1950"
                  max="2030"
                />
              </div>
            </div>

            <div className="mb-4">
              <Label>Topics/Major*</Label>
              <Input
                value={edu.topics}
                onChange={(e) => updateEducation(edu.id, 'topics', e.target.value)}
                placeholder="Computer Science, Business Administration, etc."
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Narrative (Optional)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => generateAIContent('narrative', edu.id, edu)}
                  // disabled={generatingContent[`narrative_${edu.id}`] || !edu.organization || !edu.topics}
                  className="text-xs"
                >
                  {generatingContent[`narrative_${edu.id}`] ? (
                    <>
                      <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-3 h-3 mr-1" />
                      AI Generate
                    </>
                  )}
                </Button>
              </div>
              <VoiceTextInput
                value={edu.narrative || ''}
                onChange={(value) => updateEducation(edu.id, 'narrative', value)}
                placeholder="Additional details about your education experience"
                label=""
              />
            </div>
          </div>
        ))}
      </div>

      {/* Work Experience Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3>Work Experience</h3>
          <Button onClick={addWorkExperience} variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Experience
          </Button>
        </div>

        {workExperience.map((work, index) => (
          <div key={work.id} className="p-4 border rounded-lg mb-4">
            <div className="flex items-center justify-between mb-4">
              <h4>Experience {index + 1}</h4>
              <Button 
                onClick={() => removeWorkExperience(work.id)}
                variant="ghost"
                size="sm"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <Label>Company*</Label>
                <Input
                  value={work.company}
                  onChange={(e) => updateWorkExperience(work.id, 'company', e.target.value)}
                  placeholder="Company name"
                />
              </div>
              <div>
                <Label>Job Title*</Label>
                <Input
                  value={work.title}
                  onChange={(e) => updateWorkExperience(work.id, 'title', e.target.value)}
                  placeholder="Your role/position"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <Label>Location*</Label>
                <Input
                  value={work.location}
                  onChange={(e) => updateWorkExperience(work.id, 'location', e.target.value)}
                  placeholder="City, State"
                />
              </div>
              <div>
                <Label>Start Date*</Label>
                <Input
                  type="date"
                  value={work.startDate}
                  onChange={(e) => updateWorkExperience(work.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <Label>End Date*</Label>
                <Input
                  type="date"
                  value={work.endDate}
                  onChange={(e) => updateWorkExperience(work.id, 'endDate', e.target.value)}
                  placeholder="Leave blank if current"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Summary*</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => generateAIContent('summary', work.id, work)}
                  // disabled={generatingContent[`summary_${work.id}`] || !work.company || !work.title}
                  className="text-xs"
                >
                  {generatingContent[`summary_${work.id}`] ? (
                    <>
                      <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-3 h-3 mr-1" />
                      AI Generate
                    </>
                  )}
                </Button>
              </div>
              <VoiceTextInput
                value={work.summary}
                onChange={(value) => updateWorkExperience(work.id, 'summary', value)}
                placeholder="Describe your responsibilities and achievements"
                label=""
              />
            </div>
          </div>
        ))}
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
          Continue to Professional Connections
        </Button>
      </div>
    </div>
  );
}