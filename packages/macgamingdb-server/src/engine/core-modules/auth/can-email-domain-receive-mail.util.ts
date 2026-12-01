import { Resolver } from 'node:dns/promises';

const DNS_TIMEOUT_MILLISECONDS = 2000;
const DNS_TRIES = 2;
const DOMAIN_NOT_FOUND_CODE = 'ENOTFOUND';
const NO_RECORDS_CODE = 'ENODATA';
const NULL_MAIL_EXCHANGES = new Set(['', '.']);

const readDnsErrorCode = (error: unknown) =>
  error instanceof Error && 'code' in error ? String(error.code) : undefined;

const hasAddressRecord = async ({
  resolver,
  domain,
}: {
  resolver: Resolver;
  domain: string;
}) => {
  const lookups = await Promise.allSettled([
    resolver.resolve4(domain),
    resolver.resolve6(domain),
  ]);
  return lookups.some(
    (lookup) => lookup.status === 'fulfilled' && lookup.value.length > 0,
  );
};

export const canEmailDomainReceiveMail = async (domain: string) => {
  const resolver = new Resolver({
    timeout: DNS_TIMEOUT_MILLISECONDS,
    tries: DNS_TRIES,
  });

  try {
    const mailExchanges = await resolver.resolveMx(domain);
    if (mailExchanges.length === 0) {
      return hasAddressRecord({ resolver, domain });
    }
    return mailExchanges.some(
      (mailExchange) => !NULL_MAIL_EXCHANGES.has(mailExchange.exchange),
    );
  } catch (error) {
    const errorCode = readDnsErrorCode(error);
    if (errorCode === DOMAIN_NOT_FOUND_CODE) return false;
    if (errorCode === NO_RECORDS_CODE) {
      return hasAddressRecord({ resolver, domain });
    }
    return true;
  }
};
