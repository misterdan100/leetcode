import { test, expect, it, describe } from 'vitest';
import { findMaxConsecutiveOnes } from './MaxConsecutiveOnes.ts';

describe('findMaxConsecutiveOnes', () => {
  it('should return 3 for [1,1,0,1,1,1]', () => {
      expect(findMaxConsecutiveOnes([1,1,0,1,1,1])).toBe(3);
  });

  it('should return 2 for [1,0,1,1,0,1]', () => {
      expect(findMaxConsecutiveOnes([1,0,1,1,0,1])).toBe(2);
  });

  it('should return 0 for array with no ones', () => {
      expect(findMaxConsecutiveOnes([0,0,0])).toBe(0);
  });

  it('should return 1 for single one', () => {
      expect(findMaxConsecutiveOnes([0,1,0])).toBe(1);
  });

  it('should return array.length for all ones', () => {
      expect(findMaxConsecutiveOnes([1,1,1,1])).toBe(4);
  });
});
