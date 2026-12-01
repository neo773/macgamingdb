import { APIError, createAuthMiddleware } from 'better-auth/api';
import { z } from 'zod';
import { canEmailDomainReceiveMail } from './can-email-domain-receive-mail.util';

const EMAIL_SENDING_PATHS = new Set([
  '/sign-in/magic-link',
  '/email-otp/send-verification-otp',
]);

const emailRequestBodySchema = z.object({ email: z.string().email() });

export const rejectUndeliverableEmail = createAuthMiddleware(
  async (context) => {
    if (!EMAIL_SENDING_PATHS.has(context.path)) return;

    const parsedBody = emailRequestBodySchema.safeParse(context.body);
    if (!parsedBody.success) return;

    const domain = parsedBody.data.email.split('@').at(-1)?.toLowerCase();
    if (!domain) return;

    if (await canEmailDomainReceiveMail(domain)) return;

    throw new APIError('BAD_REQUEST', {
      message:
        "We can't send email to that address. Check it for typos and try again.",
    });
  },
);
