'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { FaGoogle } from 'react-icons/fa';

export default function LoginPage() {
    const { googleSignIn, user } = useAuth();
    const router = useRouter();
    const [error, setError] = useState('');
    const [isSigningIn, setIsSigningIn] = useState(false);

    // If user is already logged in, redirect to home or previous page
    React.useEffect(() => {
        if (user) {
            router.push('/');
        }
    }, [user, router]); // Dependency array ensures it runs only when user or router changes

    if (user) {
        return null;
    }

    const handleGoogleSignIn = async () => {
        if (isSigningIn) return;
        setIsSigningIn(true);
        setError(''); // Clear previous errors
        try {
            await googleSignIn();
            // AuthContext will update user state, and the effect above will handle redirect
            // No need to manually push here as the useEffect handles it, preventing race conditions
        } catch (err) {
            console.error(err);
            if (err.code === 'auth/cancelled-popup-request' || err.code === 'auth/popup-closed-by-user') {
                setError('Sign-in cancelled');
            } else {
                setError('Failed to sign in with Google');
            }
        } finally {
            setIsSigningIn(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 card">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Sign in to your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Access your orders and manage your profile
                    </p>
                </div>
                {error && <div className="text-red-500 text-center">{error}</div>}
                <div className="mt-8 space-y-6">
                    <button
                        onClick={handleGoogleSignIn}
                        disabled={isSigningIn}
                        className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${isSigningIn ? 'bg-red-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
                            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500`}
                    >
                        <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                            <FaGoogle className={`h-5 w-5 ${isSigningIn ? 'text-gray-200' : 'text-red-100 group-hover:text-white'}`} />
                        </span>
                        {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                    </button>
                </div>
            </div>
        </div>
    );
}
