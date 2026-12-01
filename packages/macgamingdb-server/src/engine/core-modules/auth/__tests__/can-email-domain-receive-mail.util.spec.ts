import { beforeEach, describe, expect, it, vi } from 'vitest';
import { canEmailDomainReceiveMail } from '../can-email-domain-receive-mail.util';

const resolveMx = vi.fn();
const resolve4 = vi.fn();
const resolve6 = vi.fn();

vi.mock('node:dns/promises', () => ({
  Resolver: class {
    resolveMx = resolveMx;
    resolve4 = resolve4;
    resolve6 = resolve6;
  },
}));

const createDnsError = (code: string) =>
  Object.assign(new Error(code), { code });

describe('canEmailDomainReceiveMail', () => {
  beforeEach(() => {
    resolveMx.mockReset();
    resolve4.mockReset();
    resolve6.mockReset();
  });

  it('should accept the domain when it has a mail exchange', async () => {
    resolveMx.mockResolvedValue([{ exchange: 'mx.example.com', priority: 10 }]);

    const canReceive = await canEmailDomainReceiveMail('example.com');

    expect(canReceive).toBe(true);
  });

  it('should reject the domain when it does not exist', async () => {
    resolveMx.mockRejectedValue(createDnsError('ENOTFOUND'));

    const canReceive = await canEmailDomainReceiveMail('gmial.con');

    expect(canReceive).toBe(false);
  });

  it('should reject the domain when it publishes a null mail exchange', async () => {
    resolveMx.mockResolvedValue([{ exchange: '', priority: 0 }]);

    const canReceive = await canEmailDomainReceiveMail('no-mail.example');

    expect(canReceive).toBe(false);
  });

  it('should accept the domain when it has no mail exchange but has an address record', async () => {
    resolveMx.mockRejectedValue(createDnsError('ENODATA'));
    resolve4.mockResolvedValue(['192.0.2.1']);
    resolve6.mockRejectedValue(createDnsError('ENODATA'));

    const canReceive = await canEmailDomainReceiveMail('implicit.example');

    expect(canReceive).toBe(true);
  });

  it('should reject the domain when it has neither a mail exchange nor an address record', async () => {
    resolveMx.mockRejectedValue(createDnsError('ENODATA'));
    resolve4.mockRejectedValue(createDnsError('ENODATA'));
    resolve6.mockRejectedValue(createDnsError('ENODATA'));

    const canReceive = await canEmailDomainReceiveMail('parked.example');

    expect(canReceive).toBe(false);
  });

  it('should accept the domain when the lookup times out', async () => {
    resolveMx.mockRejectedValue(createDnsError('ETIMEOUT'));

    const canReceive = await canEmailDomainReceiveMail('slow.example');

    expect(canReceive).toBe(true);
  });
});
