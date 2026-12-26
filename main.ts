import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input').shift().replace(/in$/, 'out'), readFileSync('/input/' + readdirSync('/input').shift(), 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
