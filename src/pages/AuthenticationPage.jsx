import { Form, Link, useSearchParams, useNavigation, useActionData } from 'react-router-dom';
import { useState } from 'react';
import styles from './AuthenticationPage.module.css';

function AuthenticationPage() {
  const navigation = useNavigation();
  const actionData = useActionData();

  const isSubmitting = navigation.state === 'submitting';
  const [searchParams] = useSearchParams();
  const isLoggedIn = searchParams.get('mode') !== 'signup';
  const [password, setPassword] = useState('');

// TODO:  Form only. no actions or authentication
// Authentication Added! ;)

  return (
    <section className={styles.authSection}>
      <div className={styles.authHeader}>
        <h1>{isLoggedIn ? 'Welcome Back!' : 'Join Our Community'}</h1>
        <p>
          {isLoggedIn
            ? 'Log in to discover and share great books.'
            : 'Create an account and help keep great stories in circulation.'}
        </p>
      </div>

      <Form method="POST" className={styles.authForm}>
        <div className={styles.formControl}>
          <label htmlFor="email">Email Address</label>
          <input id="email" type="email" name="email" required />
        </div>

        <div className={styles.formControl}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {actionData?.message && (
          <p role="alert">{actionData.message}</p>
        )}

        <div className={styles.formAction}>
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