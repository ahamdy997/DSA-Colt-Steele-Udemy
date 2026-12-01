import { describe, test, expect } from "@jest/globals";
import findAllDuplicates from './index.js';

describe('Find all the elements that appear twice in this array.', () => {
    test('[4, 3, 2, 7, 8, 2, 3, 1]', () => {
        expect(findAllDuplicates([4, 3, 2, 7, 8, 2, 3, 1])).toStrictEqual([2,3]);
    });
    test('[4, 3, 2, 1, 0]', () => {
        expect(findAllDuplicates([4, 3, 2, 1, 0])).toStrictEqual([]);
    });
    test('[4, 3, 2, 1, 0, 1, 2, 3]', () => {
        expect(findAllDuplicates([4, 3, 2, 1, 0, 1, 2, 3])).toStrictEqual([1,2,3]);
    });
});