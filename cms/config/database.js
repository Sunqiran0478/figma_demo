'use strict';

const { createPublicKey } = require('node:crypto');

function mysqlAuthKey(value) {
  const pem = value.trim().replace(/\\n/g, '\n').trim();

  if (!/^-----BEGIN PUBLIC KEY-----\s+[A-Za-z0-9+/=\s]+-----END PUBLIC KEY-----$/.test(pem)) {
    throw new Error(
      'MYSQL_SERVER_PUBLIC_KEY must contain the MySQL authentication public key (PEM).'
    );
  }

  const key = createPublicKey(pem);

  if (key.asymmetricKeyType !== 'rsa') {
    throw new Error('Expected an RSA public key.');
  }

  return key.export({ type: 'spki', format: 'pem' });
}

module.exports = ({ env }) => {
  const pem = env('MYSQL_SERVER_PUBLIC_KEY', '');

  return {
    connection: {
      client: 'mysql',
      connection: {
        host: env('MYSQLHOST'),
        port: env.int('MYSQLPORT', 3306),
        database: env('MYSQLDATABASE'),
        user: env('MYSQLUSER'),
        password: env('MYSQLPASSWORD'),
        charset: 'utf8mb4',
        allowPublicKeyRetrieval: false,
        ...(pem ? {
          serverPublicKey: mysqlAuthKey(pem)
        } : {}),
      },
      pool: {
        min: 0,
        max: 6
      },
      acquireConnectionTimeout: 60000,
    },
  };
};
