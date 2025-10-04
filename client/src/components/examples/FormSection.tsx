import FormSection from '../FormSection';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function FormSectionExample() {
  return (
    <div className="p-6">
      <FormSection 
        title="About You" 
        description="Tell us about yourself and what you do"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your name" />
        </div>
      </FormSection>
    </div>
  );
}
