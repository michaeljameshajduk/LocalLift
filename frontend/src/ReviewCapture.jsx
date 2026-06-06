import React, { useState } from 'react';
import { Star, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

const ReviewCapture = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState('rating'); // rating, feedback, thank-you

  const handleRatingClick = (selectedRating) => {
    setRating(selectedRating);
    if (selectedRating >= 4) {
      // For high ratings, we could redirect immediately or show a "Post to Google" button
      setStep('google-redirect');
    } else {
      setStep('feedback');
    }
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    // Here we would send feedback to the backend
    console.log('Feedback submitted:', { rating, feedback });
    setSubmitted(true);
    setStep('thank-you');
  };

  const renderRating = () => (
    <div className="flex flex-col items-center justify-center p-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">How was your experience?</h1>
      <p className="text-gray-600 mb-8">Your feedback helps us improve and serve you better.</p>
      
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => handleRatingClick(star)}
            className="transition-transform active:scale-90 focus:outline-none"
          >
            <Star
              size={48}
              className={`${
                (hoveredRating || rating) >= star
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              } transition-colors duration-200`}
            />
          </button>
        ))}
      </div>
      
      <div className="text-sm text-gray-400 italic">
        Tap a star to rate
      </div>
    </div>
  );

  const renderFeedbackForm = () => (
    <div className="flex flex-col p-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold text-gray-900 mb-2">We're sorry to hear that</h2>
      <p className="text-gray-600 mb-6">How can we make it right? Your comments will be sent privately to the owner.</p>
      
      <form onSubmit={handleSubmitFeedback}>
        <textarea
          className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-trust-blue focus:border-transparent outline-none transition-all resize-none mb-4"
          placeholder="Tell us more about your experience..."
          rows={5}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-trust-blue text-white font-semibold py-4 rounded-xl shadow-lg shadow-blue-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          Send Feedback <ArrowRight size={20} />
        </button>
      </form>
    </div>
  );

  const renderGoogleRedirect = () => (
    <div className="flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-500">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
        <Star size={40} className="fill-current" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Awesome!</h2>
      <p className="text-gray-600 mb-8">
        We're glad you had a great experience. Would you mind sharing your review on Google? It really helps us out!
      </p>
      
      <a
        href="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-white border-2 border-trust-blue text-trust-blue font-bold py-4 rounded-xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all mb-4"
      >
        <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
        Post on Google
      </a>
      
      <button 
        onClick={() => setStep('thank-you')}
        className="text-gray-400 text-sm font-medium hover:text-gray-600 transition-colors"
      >
        Maybe later
      </button>
    </div>
  );

  const renderThankYou = () => (
    <div className="flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-500">
      <CheckCircle2 size={64} className="text-green-500 mb-6" />
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
      <p className="text-gray-600">
        Your feedback has been received. We appreciate your time!
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header/Logo */}
        <div className="p-6 pb-0 flex justify-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-trust-blue rounded-lg flex items-center justify-center">
              <Star size={18} className="text-white fill-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">LocalLift</span>
          </div>
        </div>

        {step === 'rating' && renderRating()}
        {step === 'feedback' && renderFeedbackForm()}
        {step === 'google-redirect' && renderGoogleRedirect()}
        {step === 'thank-you' && renderThankYou()}

        {/* Footer info */}
        <div className="p-6 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            Powered by <strong>LocalLift</strong> autopilot reputation suite.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCapture;
