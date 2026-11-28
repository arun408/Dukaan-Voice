
import { useState } from 'react'
import { supabase } from './supabase'

function Auth({ onAuthSuccess }) {
    const [isLogin, setIsLogin] = useState(true)
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [selectedLanguage, setSelectedLanguage] = useState('')
    const [shopName, setShopName] = useState('')
    const [onboardingStep, setOnboardingStep] = useState('auth')

    const handleAuth = async (e) => {
        e.preventDefault()
        setMessage('')
        setLoading(true)

        try {
            if (isLogin) {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                })

                if (error) throw error

                onAuthSuccess(data.user)
            } else {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                        },
                    },
                })

                if (error) throw error

                if (data.user) {
                    setOnboardingStep('language')
                }
            }
        } catch (error) {
            setMessage(error.message)
        } finally {
            setLoading(false)
        }
    }


    if (onboardingStep === 'language') {
        return (
            <div className="auth-container">
                <div className="auth-card">
                    <h2>Choose Your Language</h2>
                    <p>Select your preferred language for Dukaan Voice.</p>

                    <div className="language-options">
                        {[
                            'Hindi',
                            'English',
                            'Hinglish',
                            'Bengali',
                            'Tamil',
                            'Telugu',
                            'Marathi',
                            'Gujarati',
                            'Punjabi',
                            'Kannada',
                            'Malayalam',
                        ].map((language) => (
                            <button
                                type="button"
                                key={language}
                                aria-pressed={selectedLanguage === language}
                                className={
                                    selectedLanguage === language
                                        ? 'language-option selected'
                                        : 'language-option'
                                }
                                onClick={() => setSelectedLanguage(language)}
                            >
                                {language}
                                {selectedLanguage === language && ' ✓'}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="language-continue-btn"
                        disabled={!selectedLanguage}
                        onClick={() => setOnboardingStep('shop')}
                    >
                        Continue
                    </button>
                </div>
            </div>
        )
    }

    if (onboardingStep === 'shop') {
        return (
            <div className="auth-container">
                <div className="auth-card">
                    <h2>Set Up Your Shop</h2>
                    <p>Enter your shop name to personalize Dukaan Voice.</p>

                    <input
                        type="text"
                        placeholder="Enter your shop name"
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        required
                    />

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}

                    <button
                        type="button"
                        disabled={!shopName.trim() || loading}
                        onClick={async () => {
                            setMessage('')
                            setLoading(true)

                            try {
                                const { data, error } = await supabase.auth.updateUser({
                                    data: {
                                        full_name: fullName,
                                        ui_language: selectedLanguage,
                                        shop_name: shopName.trim(),
                                    },
                                })

                                if (error) throw error

                                onAuthSuccess(data.user)
                            } catch (error) {
                                setMessage(error.message)
                            } finally {
                                setLoading(false)
                            }
                        }}
                    >
                        {loading ? 'Saving...' : 'Continue to Dashboard'}
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleAuth}>
                <h2>{isLogin ? 'Welcome Back' : 'Create Your Account'}</h2>
                <p>
                    {isLogin
                        ? 'Login to your Dukaan Voice account'
                        : 'Start managing your dukaan with Dukaan Voice'}
                </p>

                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                )}

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password (minimum 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                />

                {message && <p className="auth-message">{message}</p>}

                <button type="submit" disabled={loading}>
                    {loading
                        ? 'Please wait...'
                        : isLogin
                            ? 'Login'
                            : 'Create Account'}
                </button>

                <p>
                    {isLogin ? "Don't have an account?" : 'Already have an account?'}
                    {' '}
                    <span
                        className="auth-toggle"
                        onClick={() => {
                            setIsLogin(!isLogin)
                            setMessage('')
                        }}
                    >
                        {isLogin ? 'Sign Up' : 'Login'}
                    </span>
                </p>
            </form>
        </div>
    )
}

export default Auth
