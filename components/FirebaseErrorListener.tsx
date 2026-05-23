'use client';
import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      // In production, we'd log this. In Studio, we show a detailed toast.
      toast({
        variant: 'destructive',
        title: 'Firestore Permission Denied',
        description: `Operation: ${error.context.operation} on ${error.context.path}`,
      });
      
      // We throw a standard error to trigger the Next.js error boundary if desired,
      // but the Studio listener architecture usually handles this for agentive loops.
      console.error('Firestore Permission Error:', error.context);
    };

    errorEmitter.on('permission-error', handlePermissionError);
    return () => {
      errorEmitter.off('permission-error', handlePermissionError);
    };
  }, [toast]);

  return null;
}
