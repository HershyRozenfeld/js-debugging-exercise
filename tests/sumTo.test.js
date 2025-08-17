import {test, describe} from 'node:test';
import assert from 'node:assert';
import { sumTo } from '../Exe-functions.js';

describe('sumTo', () => {
    // בדיקה למקרה רגיל
    test('should return the sum of numbers from 1 to n', () => {
        assert.strictEqual(sumTo(4), 10);
    });

    // בדיקה למקרה קצה: קלט 0
    test('should return 0 when n is 0', () => {
        assert.strictEqual(sumTo(0), 0);
    });

    // בדיקה למקרה קצה: קלט שלילי
    test('should return 0 when n is a negative number', () => {
        assert.strictEqual(sumTo(-1), 0);
    });
});