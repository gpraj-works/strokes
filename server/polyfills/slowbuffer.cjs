// Node.js 25+ removed buffer.SlowBuffer, which older dependencies like
// buffer-equal-constant-time (via jsonwebtoken -> jwa) still read at load time.
const buffer = require('buffer');

if (!buffer.SlowBuffer) {
	buffer.SlowBuffer = buffer.Buffer;
}
