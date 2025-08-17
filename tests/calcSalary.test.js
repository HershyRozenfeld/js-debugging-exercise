import {test, describe} from 'node:test';
import assert from 'node:assert';
import { calc } from '../Exe-functions.js';

describe('calcSalary', () => {
    // בדיקה למקרה רגיל
    test('should correctly calculate tax for a list of salaries', () => {
        assert.deepStrictEqual(calc.calcSalary([100, 200]), [20, 40]);
    });

    // בדיקה למקרה קצה: קלט 0
    test('should return [0] for a salary of 0', () => {
        assert.deepStrictEqual(calc.calcSalary([0]), [0]);
    });
});