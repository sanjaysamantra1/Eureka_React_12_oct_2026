import { describe, it, expect, beforeAll, afterEach, afterAll } from "vitest";
import { add, isEven, sumOfDigits } from "../../src/util/math_util";

describe('This is test suite for math util', () => { // 1 Test Suite
    beforeAll(() => {
        console.log('Before All...')
    })
    beforeEach(() => {
        console.log('Before Each...')
    })
    afterEach(() => {
        console.log('After Each...')
    })
    afterAll(() => {
        console.log('After All...')
    })
    it('should verify add function', () => {     // 1 Test case
        console.log('It-1')
        expect(add(10, 20)).toBe(30);
        expect(add(10, -20)).toBe(-10);
        expect(add(-10, -20)).toBe(-30);
    })
    it('should verify isEven function', () => {     // 1 Test case
        console.log('It-2')
        expect(isEven(4)).toBe('even')
        expect(isEven(5)).toBe('odd')
    })
    it('should verify sumOfDigits function', () => {     // 1 Test case
        console.log('It-3')
        expect(sumOfDigits(125)).toBe(8)
    })
})