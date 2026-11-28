'use strict';
const http = require('node:http');
const auth = require('http-auth');
const router = require('./lib/router');
const pug = require('pug');

const canceled401Html = pug.renderFile('views/401.pug');

const basic = auth.basic({
  realm: 'Enter username and password.',
  file: './users.htpasswd',
  msg401: canceled401Html,
  contentType: 'text/html; charset=utf-8'
});

const server = http.createServer(basic.check((req, res) => {
    router.route(req, res);
  }))
  .on('error', e => {
    console.error('Server Error', e);
  })
  .on('clientError', e => {
    console.error('Client Error', e);
  });

const port = process.env.PORT || 8000;
server.listen(port, () => {
  console.info(`Listening on ${port}`);
});