// Node 26 removed the long-deprecated `buffer.SlowBuffer`. The unmaintained
// `buffer-equal-constant-time` package (pulled in by jsonwebtoken -> jws -> jwa)
// still reads `SlowBuffer.prototype` when it is required, which crashes on
// startup. Restore a compatible value before anything loads jsonwebtoken.
import buffer from 'node:buffer';

if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = buffer.Buffer;
}
