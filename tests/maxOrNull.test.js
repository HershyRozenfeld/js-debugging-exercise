import {test, describe} from 'node:test';
import assert from 'node:assert';
import { maxOrNull } from '../Exe-functions.js';

describe('maxOrNull', () => {
    // בדיקה למקרה רגיל
    test('should return the max number from a positive number array', () => {
        assert.strictEqual(maxOrNull([1, 2, 3]), 3);
    });

    // בדיקה למקרה קצה: מערך ריק
    test('should return null for an empty array', () => {
        assert.strictEqual(maxOrNull([]), null);
    });

    // בדיקה למקרה עם מספרים שליליים
    test('should return the max number from a negative number array', () => {
        assert.strictEqual(maxOrNull([-5, -2]), -2);
    });
    
    // בדיקה למקרה מעורב
    test('should return the max number from a mixed number array', () => {
        assert.strictEqual(maxOrNull([1, -4, 2]), 2);
    });
});