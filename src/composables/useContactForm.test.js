import { describe, it, expect, vi } from 'vitest';
import { useContactForm } from './useContactForm.js';

describe('useContactForm', () => {
  it('shows a validation message for an invalid email and does not submit', async () => {
    const handler = vi.fn();
    const form = useContactForm(handler);
    form.email.value = 'invalid';
    await form.submit();
    expect(form.status.value.type).toBe('validation');
    expect(form.hasValidationError.value).toBe(true);
    expect(handler).not.toHaveBeenCalled();
  });

  it('shows a success message and clears the field after a successful submit', async () => {
    const handler = vi.fn().mockResolvedValue(undefined);
    const form = useContactForm(handler);
    form.email.value = ' name@example.com ';
    await form.submit();
    expect(handler).toHaveBeenCalledWith({ email: 'name@example.com' });
    expect(form.status.value.type).toBe('success');
    expect(form.email.value).toBe('');
    expect(form.isSubmitting.value).toBe(false);
  });

  it('shows a friendly error message when the handler fails', async () => {
    const form = useContactForm(vi.fn().mockRejectedValue(new Error('500 internal')));
    form.email.value = 'name@example.com';
    await form.submit();
    expect(form.status.value.type).toBe('error');
    expect(form.status.value.message).not.toContain('500');
  });

  it('ignores repeated submits while a request is pending', async () => {
    let resolve;
    const handler = vi.fn(() => new Promise((r) => { resolve = r; }));
    const form = useContactForm(handler);
    form.email.value = 'name@example.com';
    const first = form.submit();
    await form.submit();
    expect(handler).toHaveBeenCalledTimes(1);
    resolve();
    await first;
  });
});
