// CommonJS, every file is module (by default)
// Modules - Encapsulated Code (inly share minimum)
const names = require('./3-name');
const sayHi = require('./3-utils');

sayHi('susan');
sayHi(names.john);
sayHi(names.peter);