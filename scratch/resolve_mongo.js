const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const hostname = '_mongodb._tcp.cluster0.6chxape.mongodb.net';

dns.resolveSrv(hostname, (err, addresses) => {
  if (err) {
    console.error('SRV Error:', err);
  } else {
    console.log('SRV Records:', addresses);
  }
  
  dns.resolveTxt('cluster0.6chxape.mongodb.net', (err2, txt) => {
    if (err2) {
      console.error('TXT Error:', err2);
    } else {
      console.log('TXT Records:', txt);
    }
  });
});
