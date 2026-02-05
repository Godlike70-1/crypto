const crypto = require('crypto');
const { publicKey } = require('./rsaKeyGen');

function rsaEncrypt(text) {
  const encrypted = crypto.publicEncrypt({
    key: publicKey,
    padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
    oaepHash: 'sha256'
  }, Buffer.from(text));
  return encrypted.toString('base64');
}

module.exports = rsaEncrypt;