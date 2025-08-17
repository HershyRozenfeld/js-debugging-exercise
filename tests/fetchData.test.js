import {test, describe} from 'node:test';
import assert from 'node:assert';
import { fetchData } from '../Exe-functions.js';

describe('fetchData', () => {
    // בדיקה לערך הצפוי לאחר עיבוד
    test('should return the updated count value', async () => {
        const result = await fetchData()
            .then(d => {
                d.count += 1;
                return d;
            })
            .then(d => d.count);
            
        assert.strictEqual(result, 3);
    });
});