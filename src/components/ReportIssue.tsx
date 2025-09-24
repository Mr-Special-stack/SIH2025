import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Camera, MapPin, Upload, Mic, MicOff, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
// import { dbHelpers, fileHelpers, authHelpers } from '../lib/supabase'; // Commented out for demo mode
import { demoDbHelpers as dbHelpers, demoFileHelpers as fileHelpers, authHelpers } from '../lib/demo-data-helpers';

interface ReportIssueProps {
  onReportSubmitted: () => void;
  quickCaptureData?: {
    imageData: string;
    location?: { lat: number; lng: number };
  } | null;
  onQuickCaptureUsed?: () => void;
}

export function ReportIssue({ onReportSubmitted, quickCaptureData, onQuickCaptureUsed }: ReportIssueProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    urgency: '',
    location: '',
    photo: null as File | null
  });
  const [isRecording, setIsRecording] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [quickCaptureImage, setQuickCaptureImage] = useState<string | null>(null);

  // Handle quick capture data from camera
  useEffect(() => {
    if (quickCaptureData) {
      setQuickCaptureImage(quickCaptureData.imageData);
      
      if (quickCaptureData.location) {
        const { lat, lng } = quickCaptureData.location;
        setFormData(prev => ({
          ...prev,
          location: `${lat.toFixed(6)}, ${lng.toFixed(6)}`
        }));
      }
      
      toast.success('Quick capture data loaded!');
      
      // Clear the quick capture data
      if (onQuickCaptureUsed) {
        onQuickCaptureUsed();
      }
    }
  }, [quickCaptureData, onQuickCaptureUsed]);

  const categories = [
    'Road & Traffic',
    'Street Lighting',
    'Waste Management',
    'Water & Drainage',
    'Public Safety',
    'Parks & Recreation',
    'Building & Construction',
    'Other'
  ];

  const urgencyLevels = [
    { value: 'low', label: 'Low Priority', color: 'bg-green-500' },
    { value: 'medium', label: 'Medium Priority', color: 'bg-yellow-500' },
    { value: 'high', label: 'High Priority', color: 'bg-red-500' }
  ];

  const handlePhotoCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      toast.success('Photo captured successfully');
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setFormData({ 
            ...formData, 
            location: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` 
          });
          toast.success('Location detected');
        },
        () => {
          toast.error('Unable to detect location');
        }
      );
    } else {
      toast.error('Geolocation not supported');
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast.success('Voice recording started');
      // Simulate recording
      setTimeout(() => {
        setIsRecording(false);
        setFormData({ 
          ...formData, 
          description: formData.description + (formData.description ? ' ' : '') + '[Voice note recorded]' 
        });
        toast.success('Voice note added');
      }, 3000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.urgency) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Get current user
      const { user } = await authHelpers.getCurrentUser();
      if (!user) {
        toast.error('You must be logged in to report issues');
        setIsSubmitting(false);
        return;
      }

      // Upload photo if provided
      let photoUrl = '';
      if (quickCaptureImage) {
        // Convert base64 to blob and upload
        try {
          const response = await fetch(quickCaptureImage);
          const blob = await response.blob();
          const file = new File([blob], 'quick-capture.jpg', { type: 'image/jpeg' });
          
          const { url, error } = await fileHelpers.uploadImage(file);
          if (error) {
            toast.error('Failed to upload quick capture photo');
            console.error('Upload error:', error);
          } else {
            photoUrl = url || '';
          }
        } catch (error) {
          console.error('Error processing quick capture image:', error);
          toast.error('Failed to process quick capture photo');
        }
      } else if (formData.photo) {
        const { url, error } = await fileHelpers.uploadImage(formData.photo);
        if (error) {
          toast.error('Failed to upload photo');
          setIsSubmitting(false);
          return;
        }
        photoUrl = url || '';
      }

      // Parse location coordinates
      let lat = 0;
      let lng = 0;
      if (formData.location) {
        const coords = formData.location.split(',').map(coord => parseFloat(coord.trim()));
        if (coords.length === 2 && !isNaN(coords[0]) && !isNaN(coords[1])) {
          lat = coords[0];
          lng = coords[1];
        }
      }

      // Create issue in database
      const issueData = {
        title: formData.title,
        description: formData.description || '',
        category: formData.category,
        priority: formData.urgency as 'low' | 'medium' | 'high',
        status: 'reported' as const,
        location_lat: lat,
        location_lng: lng,
        address: formData.location || 'Location not provided',
        photo_url: photoUrl,
        reported_by: user.id,
        department: getCategoryDepartment(formData.category)
      };

      const { data, error } = await dbHelpers.createIssue(issueData);
      
      if (error) {
        toast.error('Failed to submit report');
        console.error('Error creating issue:', error);
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setSubmitted(true);
      toast.success('Issue reported successfully!');
      
      setTimeout(() => {
        onReportSubmitted();
      }, 2000);
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('Failed to submit report');
      setIsSubmitting(false);
    }
  };

  // Helper function to map categories to departments
  const getCategoryDepartment = (category: string): string => {
    const departmentMap: { [key: string]: string } = {
      'Road & Traffic': 'Transportation',
      'Street Lighting': 'Public Works',
      'Waste Management': 'Sanitation',
      'Water & Drainage': 'Water Authority',
      'Public Safety': 'Police',
      'Parks & Recreation': 'Parks Department',
      'Building & Construction': 'Building Permits',
      'Other': 'General Services'
    };
    return departmentMap[category] || 'General Services';
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto p-4">
        <Card>
          <CardContent className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Report Submitted!</h2>
            <p className="text-muted-foreground mb-4">
              Your issue has been reported and assigned ID: <strong>#CR-{Math.floor(Math.random() * 10000)}</strong>
            </p>
            <p className="text-sm text-muted-foreground">
              You'll receive updates about the progress via notifications.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 pb-20 md:pb-4">
      <Card>
        <CardHeader>
          <CardTitle>Report a Civic Issue</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Issue Title *</Label>
              <Input
                id="title"
                placeholder="Brief description of the issue"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select issue category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Urgency */}
            <div className="space-y-2">
              <Label htmlFor="urgency">Urgency Level *</Label>
              <Select value={formData.urgency} onValueChange={(value) => setFormData({ ...formData, urgency: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency level" />
                </SelectTrigger>
                <SelectContent>
                  {urgencyLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${level.color}`} />
                        {level.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Provide detailed information about the issue"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={toggleRecording}
                className={isRecording ? 'bg-red-50 border-red-200' : ''}
              >
                {isRecording ? <MicOff className="w-4 h-4 mr-2" /> : <Mic className="w-4 h-4 mr-2" />}
                {isRecording ? 'Stop Recording' : 'Add Voice Note'}
              </Button>
            </div>

            {/* Photo Upload */}
            <div className="space-y-2">
              <Label>Photo Evidence</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                {quickCaptureImage || formData.photo ? (
                  <div className="space-y-2">
                    {quickCaptureImage && (
                      <div className="mb-4">
                        <img 
                          src={quickCaptureImage} 
                          alt="Quick capture" 
                          className="w-full max-w-xs mx-auto rounded-lg"
                        />
                        <Badge variant="default" className="mt-2">
                          Quick Capture
                        </Badge>
                      </div>
                    )}
                    {formData.photo && (
                      <div className="space-y-2">
                        <CheckCircle className="w-8 h-8 text-green-500 mx-auto" />
                        <p className="text-sm">{formData.photo.name}</p>
                        <Badge variant="secondary">Additional Photo</Badge>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Camera className="w-8 h-8 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">Capture or upload a photo</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoCapture}
                  className="hidden"
                  id="photo-input"
                />
                <div className="flex gap-2 justify-center mt-4">
                  <Button type="button" variant="outline" size="sm" asChild>
                    <label htmlFor="photo-input" className="cursor-pointer">
                      <Camera className="w-4 h-4 mr-2" />
                      {quickCaptureImage ? 'Add Another' : 'Capture'}
                    </label>
                  </Button>
                  <Button type="button" variant="outline" size="sm" asChild>
                    <label htmlFor="photo-input" className="cursor-pointer">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </label>
                  </Button>
                  {quickCaptureImage && (
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => setQuickCaptureImage(null)}
                    >
                      Remove Quick Photo
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  placeholder="Location will be auto-detected"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  readOnly
                />
                <Button type="button" variant="outline" onClick={getCurrentLocation}>
                  <MapPin className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Report'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}