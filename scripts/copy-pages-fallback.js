const { copyFileSync } = require('node:fs');
const { join } = require('node:path');

const outputDirectory = join(__dirname, '..', 'www');
copyFileSync(join(outputDirectory, 'index.html'), join(outputDirectory, '404.html'));