import { Button, Field, Form, Notice, StandaloneLayout, TextInput, TextLink } from '@tiwind/pixel';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export function SignInPage() {
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  return (
    <StandaloneLayout appTitle="Console" title="Sign in">
      {error ? (
        <Notice kind="error">That email and password do not match.</Notice>
      ) : (
        <Notice title="Example app">
          Nothing is checked: any password but “wrong” signs you in.
        </Notice>
      )}
      <Form
        label="Sign in"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          if (data.get('password') === 'wrong') setError(true);
          else navigate('/example');
        }}
        actions={
          <Button variant="primary" type="submit">
            Sign in
          </Button>
        }
      >
        <Field label="Email">
          <TextInput
            name="email"
            type="email"
            autoComplete="username"
            defaultValue="ana@example.com"
          />
        </Field>
        <Field label="Password">
          <TextInput name="password" type="password" autoComplete="current-password" />
        </Field>
      </Form>
      <p className="tp-body">
        <TextLink onClick={() => navigate('/example')}>Back to the example app</TextLink>
      </p>
    </StandaloneLayout>
  );
}
