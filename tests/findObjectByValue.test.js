import { test, describe } from 'node:test';
import assert from 'node:assert';
import { findObjectByValue } from '../Exe-functions.js';

describe('findObjectByValue', () => {
    const data = [{ name: "alice" }, { name: "bob" }, { age: 30 }];

    // בדיקה למקרה רגיל
    test('should find and return the correct object', () => {
        const found = findObjectByValue(data, "alice");
        assert.deepStrictEqual(found, { name: "alice" });
    });

    // בדיקה למקרה שבו הערך לא נמצא
    test('should return "not found" when the value is not in the array', () => {
        assert.strictEqual(findObjectByValue(data, "charlie"), "not found");
    });

    // בדיקה למקרה קצה: מערך ריק
    test('should return "not found" for an empty array', () => {
        assert.strictEqual(findObjectByValue([], "alice"), "not found");
    });
});