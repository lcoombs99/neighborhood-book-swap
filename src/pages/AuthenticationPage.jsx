import { Form, Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';

function AuthenticationPage() {
  const isSubmitting = navigation.state === 'submitting';
  const [searchParams] = useSearchParams();
  const isLoggedIn = searchParams.get('mode') !== 'signup';
  const [password, setPassword] = useState('');

// TODO:  Form only. no actions or authentication

  return (
    <section className="auth-section">
      <div className="auth-header">
        <h1>{isLoggedIn ? 'Welcome Back!' : 'Join Our Community'}</h1>
        <p>
          {isLoggedIn
            ? 'Log in to discover and share great books.'
            : 'Create an account and help keep great stories in circulation.'}
        </p>
      </div>

      <Form method="POST" className="auth-form">
        <div className="form-control">
          <label htmlFor="email">Email Address</label>
          <input id="email" type="email" name="email" required/>
        </div>

        <div className="form-control">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-action">
          <button
            type="submit"
            disabled={isSubmitting || (!isLoggedIn && password.length < 6)}
          >
            {isSubmitting ? 'Submitting...' : isLoggedIn ? 'Log In' : 'Sign Up'}
          </button>

          <Link to={`?mode=${isLoggedIn ? 'signup' : 'login'}`}>
            {isLoggedIn
              ? 'Need an account? Sign up.'
              : 'Already have an account? Log in.'}
          </Link>
        </div>
      </Form>
    </section>
  );
}

export default AuthenticationPage;