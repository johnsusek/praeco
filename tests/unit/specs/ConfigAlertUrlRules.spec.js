import { expect } from 'vitest';
import ConfigAlert from '@/components/config/alert/ConfigAlert.vue';

function validate(prop, value) {
  const [rule] = ConfigAlert.data().rules[prop];
  let error;
  rule.validator(rule, value, e => { error = e; });
  return error;
}

describe('ConfigAlert discordEmbedIconUrl rule', () => {
  it.each(['', 'https://example.com/icon.png'])('accepts "%s"', value => {
    expect(validate('discordEmbedIconUrl', value)).toBeUndefined();
  });

  it.each(['icon.png', 'not a url', 'ftp://example.com/icon.png'])('rejects "%s"', value => {
    expect(validate('discordEmbedIconUrl', value).message).to.equal('Invalid URL');
  });
});
