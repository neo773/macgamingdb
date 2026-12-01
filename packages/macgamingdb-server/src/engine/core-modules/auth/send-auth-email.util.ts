import { APIError } from 'better-auth/api';
import { Resend, type CreateEmailOptions } from 'resend';
import { hasMailServer } from './has-mail-server.util';

const SENDER = 'MacGamingDB <hello@macgamingdb.app>';
const REPLY_TO = 'support@macgamingdb.app';

type SendAuthEmailParams = {
  to: string;
  subject: string;
  text: string;
  react?: CreateEmailOptions['react'];
};

export const sendAuthEmailOrThrow = async ({
  to,
  subject,
  text,
  react,
}: SendAuthEmailParams) => {
  const domain = to.slice(to.lastIndexOf('@') + 1);

  if (!(await hasMailServer(domain))) {
    throw new APIError('BAD_REQUEST', {
      message:
        "We can't send email to that address. Check it for typos and try again.",
    });
  }

  if (process.env.NODE_ENV !== 'production') {
    console.log(`[auth email] to ${to}: ${text}`);
    return;
  }

  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: SENDER,
    replyTo: REPLY_TO,
    to,
    subject,
    text,
    react,
  });

  if (error) {
    throw new APIError('INTERNAL_SERVER_ERROR', {
      message: "We couldn't send the email. Please try again.",
    });
  }
};
