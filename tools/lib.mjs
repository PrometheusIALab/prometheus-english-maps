import { createHash } from 'node:crypto';

/** SHA-1 de blob Git: el mismo valor que `git hash-object <archivo>`. */
export const blobSha = (buf) =>
  createHash('sha1').update(`blob ${buf.length}\0`).update(buf).digest('hex');
