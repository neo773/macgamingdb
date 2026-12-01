import { beforeEach, describe, expect, it, vi } from 'vitest';
import { hasMailServer } from '../has-mail-server.util';

const resolveMx = vi.fn();

vi.mock('node:dns/promises', () => ({
  Resolver: class {
    resolveMx = resolveMx;
  },
}));

const createDnsError = (code: string) =>
  Object.assign(new Error(code), { code });

describe('hasMailServer', () => {
  beforeEach(() => {
    resolveMx.mockReset();
  });

  it('should return true when the domain has a mail exchange', async () => {
    resolveMx.mockResolvedValue([{ exchange: 'mx.example.com', priority: 10 }]);

    expect(await hasMailServer('example.com')).toBe(true);
  });

  it('should return false when the domain does not exist', async () => {
    resolveMx.mockRejectedValue(createDnsError('ENOTFOUND'));

    expect(await hasMailServer('hmail.con')).toBe(false);
  });

  it('should return false when the domain has no mail exchange', async () => {
    resolveMx.mockRejectedValue(createDnsError('ENODATA'));

    expect(await hasMailServer('parked.example')).toBe(false);
  });

  it('should return false when the domain publishes a null mail exchange', async () => {
    resolveMx.mockResolvedValue([{ exchange: '', priority: 0 }]);

    expect(await hasMailServer('no-mail.example')).toBe(false);
  });

  it('should return true when the lookup times out', async () => {
    resolveMx.mockRejectedValue(createDnsError('ETIMEOUT'));

    expect(await hasMailServer('slow.example')).toBe(true);
  });
});
