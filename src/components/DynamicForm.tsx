
"use client";

import React, { useState, useEffect } from 'react';
import { aiFormContentGeneration, type AiFormContentGenerationOutput } from '@/ai/flows/ai-form-content-generation';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Sparkles, Send, Loader2, User, Mail, Lock, KeyRound, Chrome } from 'lucide-react';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface DynamicFormProps {
  isVisible: boolean;
}

export const DynamicForm: React.FC<DynamicFormProps> = ({ isVisible }) => {
  const { auth } = useAuth();
  const { firestore } = useFirestore();
  const { user } = useUser();
  
  const [aiContent, setAiContent] = useState<AiFormContentGenerationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(true);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isVisible && !aiContent) {
      generateContent();
    }
  }, [isVisible]);

  const generateContent = async () => {
    setIsLoading(true);
    try {
      const result = await aiFormContentGeneration({
        visualAesthetic: "Soft-tech 'cute' interface. Rounded corners, electric baby blue accents on deep charcoal. High-quality typography (Outfit). Friendly but professional."
      });
      setAiContent(result);
    } catch (error) {
      // Error handled centrally
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      // Auth errors handled by UI or listener
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !firestore) return;
    setIsLoading(true);

    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newUser = userCredential.user;
        
        await updateProfile(newUser, { displayName: name });
        
        const userProfileRef = doc(firestore, 'users', newUser.uid);
        const profileData = {
          displayName: name,
          email: email,
          photoURL: newUser.photoURL || '',
          createdAt: serverTimestamp(),
        };

        setDoc(userProfileRef, profileData, { merge: true })
          .catch(async (error) => {
            const permissionError = new FirestorePermissionError({
              path: userProfileRef.path,
              operation: 'create',
              requestResourceData: profileData,
            });
            errorEmitter.emit('permission-error', permissionError);
          });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error: any) {
      // Auth errors handled centrally
    } finally {
      setIsLoading(false);
    }
  };

  if (user) {
    return (
      <div className={cn(
        "max-w-md w-full transition-all duration-1000",
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
      )}>
        <Card className="bg-card/40 border-primary/20 backdrop-blur-3xl shadow-[0_0_50px_rgba(135,206,250,0.1)] relative overflow-hidden rounded-[2.5rem] border-2 p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 glow-blue">
              <User className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome, {user.displayName || 'Operator'}</h2>
          <p className="text-muted-foreground mb-8">Access Granted. System core initialized.</p>
          <Button 
            onClick={() => auth?.signOut()}
            variant="outline" 
            className="rounded-2xl border-white/5 bg-white/5 hover:bg-white/10"
          >
            Disconnect Terminal
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className={cn(
      "max-w-md w-full transition-all duration-1000",
      isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95 pointer-events-none"
    )}>
      <Card className="bg-card/40 border-primary/20 backdrop-blur-3xl shadow-[0_0_50px_rgba(135,206,250,0.1)] relative overflow-hidden rounded-[2.5rem] border-2">
        {isVisible && <div className="scanline-overlay" />}
        
        <CardHeader className="relative pb-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 glow-blue">
              <KeyRound className="w-6 h-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-4xl font-bold tracking-tight text-white glow-blue">
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : (
              aiContent?.formTheme || (isSignUp ? "Initialize Access" : "Return to Portal")
            )}
          </CardTitle>
          <CardDescription className="text-muted-foreground text-base mt-2 px-4">
            {isLoading ? "Synchronizing interfaces..." : "Enter your coordinates to access the portal."}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 pt-2">
          <div className="grid grid-cols-1 gap-4 mb-2">
            <Button 
              onClick={handleGoogleSignIn}
              variant="outline" 
              className="w-full h-12 rounded-2xl border-white/5 bg-white/5 hover:bg-white/10 text-white transition-all gap-3"
            >
              <Chrome className="w-5 h-5 text-primary" />
              <span className="font-semibold">Connect with Google</span>
            </Button>
          </div>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card/40 px-3 text-muted-foreground font-medium tracking-widest">or use email</span>
            </div>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold text-primary/80 ml-1">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="name" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name" 
                    className="bg-black/40 border-white/5 focus:border-primary/50 focus:ring-primary/10 h-12 pl-12 rounded-2xl transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-primary/80 ml-1">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="email" 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@cloud.com" 
                  className="bg-black/40 border-white/5 focus:border-primary/50 focus:ring-primary/10 h-12 pl-12 rounded-2xl transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <Label htmlFor="password" className="text-sm font-semibold text-primary/80">Security Token</Label>
                {!isSignUp && (
                  <button type="button" className="text-[11px] font-bold text-secondary hover:text-primary transition-colors uppercase tracking-wider">
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="password" 
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="bg-black/40 border-white/5 focus:border-primary/50 focus:ring-primary/10 h-12 pl-12 rounded-2xl transition-all"
                />
              </div>
            </div>

            <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold text-base transition-all h-14 rounded-2xl shadow-lg shadow-primary/20 group">
              <span className="flex items-center gap-2">
                {isSignUp ? "Initialize Access" : "Connect Terminal"}
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </form>

          <div className="text-center pt-2 flex flex-col gap-4">
             <button 
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-xs font-bold text-secondary hover:text-primary transition-colors tracking-wide"
              >
                {isSignUp ? "ALREADY REGISTERED? LOG IN" : "NEW OPERATOR? INITIALIZE HERE"}
              </button>
             <button 
                type="button"
                onClick={generateContent}
                className="text-[10px] uppercase tracking-[0.3em] text-primary/30 hover:text-primary/60 transition-colors flex items-center justify-center gap-2 w-full"
              >
                <Sparkles className="w-3 h-3" /> Refresh Visual Data
              </button>
          </div>
        </CardContent>
      </Card>

      <p className="mt-8 text-center text-sm text-muted-foreground/40 font-medium">
        Azure v2.0 // Neural Interface Protocol
      </p>
    </div>
  );
};
