import { phraseToAcronym } from './phrase-to-acronym';

describe('phraseToAcronym', () => {
  it('returns a string', () => {
    expect(typeof phraseToAcronym('hello')).toBe('string');
  });
});
