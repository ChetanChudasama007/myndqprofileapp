import React, { useEffect, useRef, useState } from 'react';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Mic, MicOff, Type } from 'lucide-react';
import { Badge } from './ui/badge';

interface VoiceTextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}

export function VoiceTextInput({ value, onChange, placeholder, label }: VoiceTextInputProps) {
  const [inputMode, setInputMode] = useState<'text' | 'voice'>('text');
  const [isRecording, setIsRecording] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any | null>(null);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true; // ✅ keep listening until user stops it
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognitionRef.current = recognition;
  }, []);

  const startRecording = () => {
    if (!recognitionRef.current) return;
  
    const recognition = recognitionRef.current;
  
    try {
      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = value; // always start from current value
  
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += ' ' + transcript.trim();
          } else {
            interimTranscript += transcript;
          }
        }
  
        // show interim live, but keep final text safe
        if (interimTranscript) {
          onChange(finalTranscript + ' ' + interimTranscript);
        } else {
          onChange(finalTranscript);
        }
      };
  
      recognition.onerror = () => {
        setIsRecording(false);
      };
  
      recognition.onend = () => {
        setIsRecording(false);
      };
  
      recognition.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Speech recognition error:', err);
      setIsSupported(false);
    }
  };
  

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsRecording(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm">{label}</label>
        <div className="flex items-center space-x-2">
          <Button
            type="button"
            variant={inputMode === 'text' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setInputMode('text')}
          >
            <Type className="w-4 h-4 mr-1" />
            Text
          </Button>
          <Button
            type="button"
            variant={inputMode === 'voice' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setInputMode('voice')}
          >
            <Mic className="w-4 h-4 mr-1" />
            Voice
          </Button>
        </div>
      </div>

      {inputMode === 'text' ? (
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <div className="space-y-3">
          <div className="min-h-[100px] p-4 border rounded-lg bg-muted/30">
            {value ? (
              <p className="text-sm">{value}</p>
            ) : (
              <p className="text-sm text-muted-foreground">{placeholder}</p>
            )}
          </div>

          <div className="flex items-center justify-center space-x-4">
            {!isRecording ? (
              <Button
                type="button"
                onClick={startRecording}
                className="bg-red-500 hover:bg-red-600"
                disabled={!isSupported}
              >
                <Mic className="w-4 h-4 mr-2" />
                Start Recording
              </Button>
            ) : (
              <div className="flex items-center space-x-3">
                <Badge variant="destructive" className="animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full mr-2" />
                  Recording...
                </Badge>
                <Button type="button" onClick={stopRecording} variant="outline">
                  <MicOff className="w-4 h-4 mr-2" />
                  Stop
                </Button>
              </div>
            )}
          </div>

          {!isSupported && (
            <p className="text-xs text-muted-foreground text-center">
              Speech recognition is not supported in this browser.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
