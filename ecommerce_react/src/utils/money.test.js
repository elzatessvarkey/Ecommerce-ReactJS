import {it, expect, describe} from 'vitest';
import {formatMoney} from './money';

describe('formatMoney', () => {
    it('formats cents to dollars with two decimal places', () => {
        expect(formatMoney(12345)).toBe('$123.45');
        expect(formatMoney(0)).toBe('$0.00');
        expect(formatMoney(99)).toBe('$0.99');
        expect(formatMoney(100)).toBe('$1.00');
    });

    it('handles negative amounts correctly', () => {
        expect(formatMoney(-12345)).toBe('-$123.45');
        expect(formatMoney(-99)).toBe('-$0.99');
    });

    it('formats 0 cents to $0.00', () => {
        expect(formatMoney(0)).toBe('$0.00');
    });


  it('works with the number 0', () => {
    expect(formatMoney(0)).toBe('$0.00');
  });


  it('works with negative numbers', () => {
    expect(formatMoney(-999)).toBe('-$9.99');
    expect(formatMoney(-100)).toBe('-$1.00');
  });

});