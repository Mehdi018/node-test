/*const amount = 9;

if(amount < 10){
  console.log('small number')
}
else{
  console.log('large number')
}

console.log(`hey it's my first node app !!!`)
*/

// GLOBALS - NO WINDOWS !!!

// _dirname   - path to current directory
// _filename  - file name
// require    - function to use module (CommonJS) -- importer un fichier bibliotheque ...
// module     - info about current module (file)
// process    - info about env where the program is being executed

// npm

// npm - global commond, comes with node
// npm --version

// local dependency - use il only in this particular projet
// npm i <packageName>

// global dependency - use it in any project
// npm install -g <packageName>
// sudo npm install -g <packageName> (mac)

// package.json - manifest file (stores important info about project/package)
// manual approach (create package.json in the root, creat properties etc)
// npm init (step by step, press enter to skip)
// npm init -y (everything default)

//const _ = require('lodash');
//const { log } = require('console');

//const items = [1, [2, [3, [4]]]];

//const newItems = _.flattenDeep(items);
//console.log(newItems);
//console.log("hello world");

const { createReadStream} = require('fs');

const stream = createReadStream('./content/big.txt', {encoding: 'utf8'});

stream.on('data', (result) => {
  console.log(result);
})

stream.on('error', (err) => console.log(err));