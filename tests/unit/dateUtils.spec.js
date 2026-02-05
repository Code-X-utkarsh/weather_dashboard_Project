import { describe, it, expect } from 'vitest';
import { formatDate } from '../../src/utils/dateUtils';

describe('dateUtils', () => {
    it('formats a standard date string correctly', () => {
        // Input: 2026-02-03 (Tuesday)
        const input = '2026-02-03';
        const result = formatDate(input);

        // Expect "Tue, Feb 3"
        // (Note: This might vary slightly based on your PC's timezone,
        // but usually standardizes to the local date format)
        expect(result).toContain('Feb');
        expect(result).toContain('3');
    });

    it('returns empty string for null input', () => {
        expect(formatDate(null)).toBe('');
    });
});