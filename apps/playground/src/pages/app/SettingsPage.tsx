import {
  Button,
  Checkbox,
  CheckboxGroup,
  Field,
  Form,
  Heading,
  Notice,
  TextInput,
} from '@tiwind/pixel';
import { useState } from 'react';

export function SettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="pg-screen">
      <Heading>Settings</Heading>
      <Form
        width={400}
        label="Settings"
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        actions={
          <>
            <Button type="reset" onClick={() => setSaved(false)}>
              Reset
            </Button>
            <Button variant="primary" type="submit">
              Save settings
            </Button>
          </>
        }
      >
        {saved ? <Notice kind="success">Settings saved.</Notice> : null}
        <Field label="Organisation name">
          <TextInput defaultValue="Northwind" />
        </Field>
        <Field label="Support address" hint="Where people write when something breaks.">
          <TextInput type="email" defaultValue="support@example.com" />
        </Field>
        <CheckboxGroup label="Email me when">
          <Checkbox label="A key is about to expire" defaultChecked />
          <Checkbox label="An account is disabled" defaultChecked />
          <Checkbox label="Storage is almost full" />
        </CheckboxGroup>
      </Form>
    </div>
  );
}
