import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Camera, Loader2, Send } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ISSUE_CATEGORIES, VILLAGES } from '@/lib/constants';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(100, 'Title too long'),
  description: z.string().min(10, 'Please provide more details').max(1000, 'Description too long'),
  category: z.string().min(1, 'Please select a category'),
  village: z.string().min(1, 'Please select your village'),
  reporter_name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  reporter_phone: z.string().regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'),
});

type FormData = z.infer<typeof formSchema>;

export const ReportForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const { register, handleSubmit, setValue, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadPhoto = async (file: File): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from('issue-photos')
      .upload(fileName, file);

    if (error) {
      console.error('Error uploading photo:', error);
      return null;
    }

    const { data: urlData } = supabase.storage
      .from('issue-photos')
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      let photoUrl = null;
      if (photoFile) {
        photoUrl = await uploadPhoto(photoFile);
      }

      const { error } = await supabase.from('issues').insert([{
        title: data.title,
        description: data.description,
        category: data.category as "streetlight" | "road" | "water" | "garbage" | "drainage" | "other",
        village: data.village,
        reporter_name: data.reporter_name,
        reporter_phone: data.reporter_phone,
        photo_url: photoUrl,
      }]);

      if (error) throw error;

      toast({
        title: '✅ Issue Reported Successfully!',
        description: 'Your issue has been submitted. Track it in "My Issues".',
      });

      // Store phone for tracking
      localStorage.setItem('reporter_phone', data.reporter_phone);
      navigate('/my-issues');
    } catch (error) {
      console.error('Error submitting issue:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit issue. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Reporter Info Section */}
      <div className="card-elevated space-y-4">
        <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
          👤 Your Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="reporter_name">Your Name *</Label>
            <Input 
              id="reporter_name"
              placeholder="Enter your name"
              {...register('reporter_name')}
              className="h-12 text-base"
            />
            {errors.reporter_name && (
              <p className="text-destructive text-sm">{errors.reporter_name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="reporter_phone">Phone Number *</Label>
            <Input 
              id="reporter_phone"
              placeholder="10-digit mobile number"
              {...register('reporter_phone')}
              className="h-12 text-base"
            />
            {errors.reporter_phone && (
              <p className="text-destructive text-sm">{errors.reporter_phone.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Issue Details Section */}
      <div className="card-elevated space-y-4">
        <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
          📋 Issue Details
        </h3>
        
        <div className="space-y-2">
          <Label htmlFor="title">Issue Title *</Label>
          <Input 
            id="title"
            placeholder="Brief title of the issue"
            {...register('title')}
            className="h-12 text-base"
          />
          {errors.title && (
            <p className="text-destructive text-sm">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>
          <Textarea 
            id="description"
            placeholder="Describe the issue in detail..."
            rows={4}
            {...register('description')}
            className="text-base resize-none"
          />
          {errors.description && (
            <p className="text-destructive text-sm">{errors.description.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Category *</Label>
            <Select onValueChange={(value) => setValue('category', value)}>
              <SelectTrigger className="h-12 text-base">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {ISSUE_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    <span className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      <span>{cat.label}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-destructive text-sm">{errors.category.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Village / Location *</Label>
            <Select onValueChange={(value) => setValue('village', value)}>
              <SelectTrigger className="h-12 text-base">
                <SelectValue placeholder="Select village" />
              </SelectTrigger>
              <SelectContent>
                {VILLAGES.map((village) => (
                  <SelectItem key={village} value={village}>
                    {village}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.village && (
              <p className="text-destructive text-sm">{errors.village.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Photo Upload Section */}
      <div className="card-elevated space-y-4">
        <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
          📷 Photo (Optional)
        </h3>
        
        <div className="flex flex-col items-center gap-4">
          {photoPreview ? (
            <div className="relative">
              <img 
                src={photoPreview} 
                alt="Preview" 
                className="w-full max-w-xs h-48 object-cover rounded-xl border-2 border-border"
              />
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => {
                  setPhotoFile(null);
                  setPhotoPreview(null);
                }}
              >
                Remove
              </Button>
            </div>
          ) : (
            <label className="w-full max-w-xs h-32 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors">
              <Camera className="w-8 h-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Tap to add photo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <Button 
        type="submit" 
        className="w-full h-14 text-lg font-bold"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" />
            Submit Issue
          </>
        )}
      </Button>
    </form>
  );
};
