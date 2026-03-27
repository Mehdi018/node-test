const http = require('http');

const server = http.createServer((req, res) => {
  if(req.url === '/'){
    return res.end('Welcome to our home page');
  }
  if(req.url === '/about'){
    return res.end('Here is our short history')
  }
  res.end(`
    <h1>Ooops!</h1>
    <p>We can't seem to find the page you are looking for</p>
    <a href="/">backhome</a>
    `) 
  //res.write('Welcome to our home page');
  //res.end();
})

server.listen(5001);