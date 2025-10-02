import React, { useState } from 'react';
import { VoiceTextInput } from '../VoiceTextInput';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Plus, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface Step5Props {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  returnToProfile: boolean
}

export function Step5Narratives({ data, updateData, onNext, onBack, returnToProfile }: Step5Props) {
  const [additionalStories, setAdditionalStories] = useState(data.additionalStories || []);
  const [selectedWorkId, setSelectedWorkId] = useState<string>(data.workExperience?.[0]?.id || '');
  const [selectedEduId, setSelectedEduId] = useState<string>(data.education?.[0]?.id || '');

  const updateNarrative = (field: string, value: string) => {
    const narratives = { ...data.narratives };
    narratives[field] = value;
    updateData({ ...data, narratives });
  };

  const addStory = () => {
    const newStory = {
      id: Date.now().toString(),
      title: '',
      content: ''
    };
    const updated = [...additionalStories, newStory];
    setAdditionalStories(updated);
    updateData({ ...data, additionalStories: updated });
  };

  const updateEducationNarrative = (id: string, value: string) => {
    const updatedEducation = (data.education || []).map((edu: any) =>
      edu.id === id ? { ...edu, narrative: value } : edu
    );
    updateData({ ...data, education: updatedEducation });
  };

  
  const updateWorkNarrative = (id: string, value: string) => {
    const updatedworkExperience = (data.workExperience || []).map((work: any) =>
      work.id == id ? { ...work, summary: value } : work
    );
    updateData({ ...data, workExperience: updatedworkExperience });
  };

  const updateStory = (id: string, field: 'title' | 'content', value: string) => {
    const updated = additionalStories.map((story:{id:string}) => 
      story.id === id ? { ...story, [field]: value } : story
    );
    setAdditionalStories(updated);
    updateData({ ...data, additionalStories: updated });
  };

  const removeStory = (id: string) => {
    const updated = additionalStories.filter((story:{id:string}) => story.id !== id);
    setAdditionalStories(updated);
    updateData({ ...data, additionalStories: updated });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-6">
        <h3 className="mb-2">Tell Your Professional Story</h3>
        <p className="text-muted-foreground">
          Share your experiences in your own words using text or voice input. 
          These narratives help employers understand your unique value.
        </p>
      </div>

      {/* Work Experience Narratives */}
      <div>
        <h4 className="mb-4">Work Experience Stories</h4>
        {data.workExperience && data.workExperience.length > 0 ? (
          <div className="mb-6 p-4 border rounded-lg">
            <div className="mb-3">
              <Label>Select Experience</Label>
              <Select value={selectedWorkId} onValueChange={(v) => setSelectedWorkId(v)}>
                <SelectTrigger className="mt-1 w-full">
                  <SelectValue placeholder="Choose a role" />
                </SelectTrigger>
                <SelectContent>
                  {data.workExperience.map((w: any) => (
                    <SelectItem key={w.id} value={w.id}>
                      {w.company} • {w.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {(() => {
              const work = (data.workExperience || []).find((w: any) => w.id === selectedWorkId) || data.workExperience[0];
              return (
                <VoiceTextInput
                  value={work?.summary || ''}
                  onChange={(value) => updateWorkNarrative(work.id, value)}
                  placeholder={`Tell us about your experience as ${work?.title || ''}. What were your key responsibilities, achievements, and learnings?`}
                  label="Experience Narrative"
                />
              );
            })()}
          </div>
        ) : (
          <p className="text-muted-foreground">No work experience added yet.</p>
        )}
      </div>

      {/* Education Narratives */}
      <div>
        <h4 className="mb-4">Education Stories</h4>
        {data.education && data.education.length > 0 ? (
          <div className="mb-6 p-4 border rounded-lg">
            <div className="mb-3">
              <Label>Select Education</Label>
              <Select value={selectedEduId} onValueChange={(v) => setSelectedEduId(v)}>
                <SelectTrigger className="mt-1 w-full">
                  <SelectValue placeholder="Choose an education" />
                </SelectTrigger>
                <SelectContent>
                  {data.education.map((e: any) => (
                    <SelectItem key={e.id} value={e.id}>
                      {e.organization} • {e.courseType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {(() => {
              const edu = (data.education || []).find((e: any) => e.id === selectedEduId) || data.education[0];
              return (
                <VoiceTextInput
                  value={edu?.narrative || ''}
                  onChange={(value) => updateEducationNarrative(edu.id, value)}
                  placeholder={`Share highlights from your education at ${edu?.organization || ''}. What projects, research, or experiences stood out?`}
                  label="Education Narrative"
                />
              );
            })()}
          </div>
        ) : (
          <p className="text-muted-foreground">No education added yet.</p>
        )}
      </div>

      {/* Accomplishments and Honors */}
      <div>
        <VoiceTextInput
          value={data.narratives?.accomplishments || ''}
          onChange={(value) => updateNarrative('accomplishments', value)}
          placeholder="Share your professional accomplishments, awards, recognitions, certifications, or notable achievements that showcase your expertise and dedication."
          label="Accomplishments & Honors"
        />
      </div>

      {/* Personal Interests */}
      <div>
        <VoiceTextInput
          value={data.narratives?.personalInterests || ''}
          onChange={(value) => updateNarrative('personalInterests', value)}
          placeholder="Tell us about your interests, hobbies, volunteer work, or activities outside of work. What drives your passion and creativity?"
          label="Things Outside of Work & Hobbies"
        />
      </div>

      {/* Professional Philosophy */}
      <div>
        <VoiceTextInput
          value={data.narratives?.professionalPhilosophy || ''}
          onChange={(value) => updateNarrative('professionalPhilosophy', value)}
          placeholder="What motivates you professionally? What are your core values, work philosophy, or what makes you unique as a professional?"
          label="Professional Philosophy (Optional)"
        />
      </div>

      {/* Additional Stories */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4>Additional Professional Stories</h4>
          <Button onClick={addStory} variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Story
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Share other significant experiences, projects, challenges, or moments that shaped your professional journey.
        </p>
        
        {additionalStories.map((story:any, index:any) => (
          <div key={story.id} className="p-4 border rounded-lg mb-4">
            <div className="flex items-center justify-between mb-4">
              <h5>Story {index + 1}</h5>
              <Button 
                onClick={() => removeStory(story.id)}
                variant="ghost"
                size="sm"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label>Story Title</Label>
                <input
                  type="text"
                  value={story.title}
                  onChange={(e) => updateStory(story.id, 'title', e.target.value)}
                  placeholder="Give your story a descriptive title"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              
              <VoiceTextInput
                value={story.content}
                onChange={(value) => updateStory(story.id, 'content', value)}
                placeholder="Tell your story... What happened? What did you learn? How did it impact your career?"
                label="Story Content"
              />
            </div>
          </div>
        ))}
        
        {additionalStories.length === 0 && (
          <div className="text-center py-6 text-muted-foreground border rounded-lg">
            <p>No additional stories yet</p>
            <p className="text-sm">Add stories about projects, challenges, or key moments in your career</p>
          </div>
        )}
      </div>

      <div className="flex space-x-4">
        <Button onClick={onBack} variant="outline" className="flex-1" disabled={returnToProfile}>
          Back
        </Button>
        <Button onClick={onNext} className="flex-1">
          Continue to Work Preferences
        </Button>
      </div>
    </div>
  );
}