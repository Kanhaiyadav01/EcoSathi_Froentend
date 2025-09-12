import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, CheckCircle, User, LogIn, AlertTriangle } from 'lucide-react';
import { Link } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';

export default function ComplaintForm() {
  const { user, isAuthenticated, submitComplaint } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [complaintId, setComplaintId] = useState<string | null>(null);

  // Auto-fill user data if authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.fullName,
        email: user.email
      }));
    }
  }, [isAuthenticated, user]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!isAuthenticated) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'Full name is required';
      }
      
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Complaint description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submission triggered', formData);
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Submit complaint through auth context
      const submittedComplaint = await submitComplaint({
        title: formData.description.substring(0, 50) + (formData.description.length > 50 ? '...' : ''),
        description: formData.description,
        userInfo: isAuthenticated ? undefined : {
          fullName: formData.fullName,
          email: formData.email
        }
      });
      
      setComplaintId(submittedComplaint.id);
      setIsSubmitted(true);
      
      console.log('Complaint submitted successfully', submittedComplaint);
    } catch (error) {
      console.error('Error submitting complaint:', error);
      setError('Failed to submit complaint. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear errors when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    if (error) {
      setError('');
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl text-center">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Complaint Submitted!</h2>
            <p className="text-cyan-200 text-lg mb-6">
              Your complaint has been received and will be processed by our AI system within minutes.
            </p>
            <div className="bg-white/10 rounded-lg p-4 mb-6">
              <p className="text-white font-medium mb-2">Tracking ID: <span className="text-cyan-300">{complaintId}</span></p>
              {isAuthenticated && (
                <p className="text-cyan-200 text-sm">
                  You can view this complaint anytime in your dashboard.
                </p>
              )}
            </div>
            {isAuthenticated ? (
              <div className="space-y-4">
                <Link href="/dashboard">
                  <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                    <User className="w-4 h-4 mr-2" />
                    View Dashboard
                  </Button>
                </Link>
                <p className="text-white/80 text-sm">
                  You'll receive updates via email as your complaint is processed.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-white/80 text-sm mb-4">
                  Create an account to track your complaint's progress and submit future complaints faster.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/signup">
                    <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                      Create Account
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="outline" className="text-white border-white/30 hover:bg-white/10">
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Lightning-Fast Complaint Submission
          </h2>
          <p className="text-xl text-cyan-200">
            Submit complaints in under 60 seconds with AI assistance
          </p>
        </div>

        {/* Form container */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl relative">
          {/* Decorative elements */}
          <div className="absolute -top-3 -left-3 w-6 h-6 bg-cyan-400 rounded-full animate-pulse"></div>
          <div className="absolute -bottom-3 -right-3 w-4 h-4 bg-blue-400 rounded-full animate-pulse"></div>
          
          {/* General error message */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-6 flex items-center">
              <AlertTriangle className="w-5 h-5 text-red-400 mr-2 flex-shrink-0" />
              <span className="text-red-200 text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Authentication Banner */}
            {isAuthenticated ? (
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-cyan-500/30 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <User className="w-5 h-5 text-cyan-400 mr-3" />
                  <div>
                    <p className="text-white font-medium">Signed in as {user?.fullName}</p>
                    <p className="text-cyan-200 text-sm">{user?.email}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/5 border border-white/20 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <LogIn className="w-5 h-5 text-cyan-400 mr-3" />
                    <div>
                      <p className="text-white font-medium">Submit faster with an account</p>
                      <p className="text-cyan-200 text-sm">Track your complaints and get updates</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Link href="/login">
                      <Button variant="outline" size="sm" className="text-white border-white/30 hover:bg-white/10">
                        Sign In
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Information - only show if not authenticated */}
            {!isAuthenticated && (
              <>
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-white mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60 focus:border-cyan-400"
                    placeholder="Enter your full name"
                    data-testid="input-full-name"
                  />
                  {errors.fullName && (
                    <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60 focus:border-cyan-400"
                    placeholder="Enter your email address"
                    data-testid="input-email"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
              </>
            )}

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-white mb-2 flex items-center">
                Complaint Description *
                <Sparkles className="w-4 h-4 text-cyan-400 ml-2" />
                <span className="text-xs text-cyan-300 ml-1">AI Assisted</span>
              </label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="bg-white/10 border-white/30 text-white placeholder:text-white/60 focus:border-cyan-400 min-h-[120px]"
                placeholder="Describe your complaint in detail. Our AI will help categorize and prioritize it."
                data-testid="input-description"
              />
              {errors.description && (
                <p className="text-red-400 text-sm mt-1">{errors.description}</p>
              )}
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 text-lg font-semibold"
              data-testid="button-form-submit-complaint"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Processing...
                </div>
              ) : (
                'SUBMIT'
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}