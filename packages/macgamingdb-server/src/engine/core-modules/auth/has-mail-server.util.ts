import { Resolver } from 'node:dns/promises';

const DNS_TIMEOUT_MILLISECONDS = 2000;
const DNS_TRIES = 2;
const MISSING_DOMAIN_ERROR_CODES = new Set(['ENOTFOUND', 'ENODATA']);
const NULL_MAIL_EXCHANGE = '';

const isMissingDomainError = (error: unknown) =>
  error instanceof Error &&
  'code' in error &&
  MISSING_DOMAIN_ERROR_CODES.has(String(error.code));

export const hasMailServer = async (domain: string) => {
  const resolver = new Resolver({
    timeout: DNS_TIMEOUT_MILLISECONDS,
    tries: DNS_TRIES,
  });

  try {
    const mailExchanges = await resolver.resolveMx(domain);
    return mailExchanges.some(
      (mailExchange) => mailExchange.exchange !== NULL_MAIL_EXCHANGE,
    );
  } catch (error) {
    return !isMissingDomainError(error);
  }
};
