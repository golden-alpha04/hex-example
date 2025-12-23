import fs from 'fs';
import { tryout } from './lib';

const data = fs.readFileSync('./data/test.dt', 'utf8');
console.log('[Read file]', data);

const ba = tryout(data);
console.log('[BA]', ba);