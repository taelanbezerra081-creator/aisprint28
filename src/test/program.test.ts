import { describe, expect, it } from 'vitest';
import { completeLesson, completionDate, getTrack, isUnlocked, toggleTool } from '@/lib/program';
describe('Personalized track priority', () => {
  it('selects Work for a job goal', () => expect(getTrack({ q1: 'Get better at my job' })).toBe('AI for Work'));
  it('selects Work for spreadsheets, before a business goal', () => expect(getTrack({ q1: 'Grow my business', q3: 'Spreadsheets and reports' })).toBe('AI for Work'));
  it('selects Business for the business goal', () => expect(getTrack({ q1: 'Grow my business', q7: 'An image' })).toBe('AI for Business'));
  it('selects Business for customer messages', () => expect(getTrack({ q3: 'Customer messages' })).toBe('AI for Business'));
  it('selects Creator for the content goal', () => expect(getTrack({ q1: 'Create content' })).toBe('AI Creator'));
  it('selects Creator for an image', () => expect(getTrack({ q7: 'An image' })).toBe('AI Creator'));
  it('selects Creator for a video', () => expect(getTrack({ q7: 'A short video' })).toBe('AI Creator'));
  it('uses Foundations otherwise', () => expect(getTrack({ q1: 'Use it in my personal life', q7: 'An organized plan' })).toBe('AI Foundations'));
});
describe('Lesson progress', () => {
  it('always opens lesson 1', () => expect(isUnlocked(1, [])).toBe(true));
  it('does not open a lesson without the previous completion', () => expect(isUnlocked(3, [1])).toBe(false));
  it('opens the next lesson after the previous is complete', () => expect(isUnlocked(2, [1])).toBe(true));
  it('does not complete a locked lesson', () => expect(completeLesson(3, [])).toEqual([]));
  it('saves an unlocked completion once', () => expect(completeLesson(2, [1, 2])).toEqual([1, 2]));
  it('saves the next completion', () => expect(completeLesson(2, [1])).toEqual([1, 2]));
});
describe('Quiz and dates', () => {
  it('allows multiple known tools', () => expect(toggleTool(['ChatGPT'], 'Gemini')).toEqual(['ChatGPT', 'Gemini']));
  it('makes None exclusive', () => expect(toggleTool(['ChatGPT'], 'None of them')).toEqual(['None of them']));
  it('removes None when selecting a known tool', () => expect(toggleTool(['None of them'], 'Canva AI')).toEqual(['Canva AI']));
  it('allows deselection', () => expect(toggleTool(['ChatGPT', 'Gemini'], 'ChatGPT')).toEqual(['Gemini']));
  it('sets completion today plus 28 calendar days', () => expect(completionDate(new Date(2026, 11, 23)).getTime()).toBe(new Date(2027, 0, 20).getTime()));
});
