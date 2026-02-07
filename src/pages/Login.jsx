import React from 'react';
import { Box, Lock, Mail } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import './Login.css';

const Login = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic
        window.location.href = '/';
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <div className="brand-logo">
                        <Box size={32} />
                    </div>
                    <h1 className="login-title">Welcome Back</h1>
                    <p className="login-subtitle">Sign in to your account to continue</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="name@company.com"
                        icon={Mail}
                        fullWidth
                        required
                    />

                    <div className="password-group">
                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            icon={Lock}
                            fullWidth
                            required
                        />
                        <a href="#" className="forgot-password">Forgot password?</a>
                    </div>

                    <Button type="submit" fullWidth size="lg">Sign In</Button>
                </form>

                <div className="login-footer">
                    <p>Don't have an account? <a href="#">Create an account</a></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
