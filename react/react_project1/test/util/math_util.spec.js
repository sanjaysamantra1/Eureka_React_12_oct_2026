import { describe, it, expect } from "vitest";
import { add, isEven, sumOfDigits } from "../../src/util/math_util";

describe('This is test suite for math util', () => { // 1 Test Suite
    it('should verify add function', () => {     // 1 Test case
        expect(add(10, 20)).toBe(30);
        expect(add(10, -20)).toBe(-10);
        expect(add(-10, -20)).toBe(-30);
    })
    it('should verify isEven function', () => {     // 1 Test case
        expect(isEven(4)).toBe('even')
        expect(isEven(5)).toBe('odd')
    })
    it('should verify sumOfDigits function', () => {     // 1 Test case
        expect(sumOfDigits(125)).toBe(8)
    })
})