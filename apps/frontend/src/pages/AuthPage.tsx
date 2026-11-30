import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAuthError, login, register } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export function AuthPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.auth);

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const action = isSignUp ? register : login;
    const result = await dispatch(action({ email, password }));

    if (login.fulfilled.match(result) || register.fulfilled.match(result)) {
      navigate('/');
    }
  };

  const handleToggleMode = () => {
    dispatch(clearAuthError());
    setIsSignUp((prev) => !prev);
  };

  return (
    <div className="auth-container">
      <div className="panel auth-card">
        <h1>{isSignUp ? 'Create Account' : 'Sign In to Kronos'}</h1>
        <p className="muted">
          {isSignUp
            ? 'Set up your Kronos Home Keeper account.'
            : 'Welcome back. Sign in to manage your home.'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              minLength={8}
              required
            />
          </label>

          {error && (
            <p className="error-text" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={status === 'loading'}
          >
            {status === 'loading'
              ? 'Please wait...'
              : isSignUp
                ? 'Create Account'
                : 'Sign In'}
          </button>
        </form>

        <div className="auth-switch">
          <span className="muted">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          </span>
          <button
            type="button"
            className="link-btn"
            onClick={handleToggleMode}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}
