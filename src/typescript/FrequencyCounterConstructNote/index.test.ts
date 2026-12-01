import { describe, test, expect} from '@jest/globals'
import constructNote from './index.js'

describe('The function should return `true` if the message can be built with the letters that you are given, or it should return `false`'
    , () => {
        test('aa, abc' , () => {
            expect(constructNote('aa', 'abc')).toBe(false);
        });
        test('abc, dcba' , () => {
            expect(constructNote('abc', 'dcba')).toBe(true);
        });
        test("aabbcc , bcabcaddff" , () => {
            expect(constructNote('aabbcc', 'bcabcaddff')).toBe(true);
        });
    }
)