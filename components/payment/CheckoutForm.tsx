'use client';

import { useState } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';

interface CheckoutFormProps {
  amount: number;
  courseName: string;
  courseId: string;
  onSuccess: () => void;
}

export default function CheckoutForm({ amount, courseName, courseId, onSuccess }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        setError(submitError.message || 'Payment failed');
        setIsProcessing(false);
        return;
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: 'if_required',
      });

      if (confirmError) {
        setError(confirmError.message || 'Payment failed');
        setIsProcessing(false);
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Payment succeeded - create enrollment manually (temporary until webhook is set up)
        try {
          await api.post('/payment/manual-enroll', { course_id: courseId });
        } catch (err) {
          console.error('Enrollment error:', err);
        }
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'Payment failed');
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
        <p className="text-sm text-gray-600">Course</p>
        <p className="font-semibold text-gray-900">{courseName}</p>
        <p className="text-2xl font-bold text-green-600 mt-2">${amount.toFixed(2)}</p>
      </div>

      <PaymentElement />

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
      >
        {isProcessing ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
      </Button>

      <p className="text-xs text-gray-500 text-center">
        Test Card: 4242 4242 4242 4242 | Any future date | Any 3 digits
      </p>
    </form>
  );
}
