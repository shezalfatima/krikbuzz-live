// Pure rules, kept apart from the server so they can be unit tested.
const BUCKETS = ['0-5', '6-10', '11+'];
const ABUSE = /\b(f+u+c+k\w*|bitch\w*|bastard|asshole|bc|mc|bsdk|bhench\w*|behen ?chod\w*|bhen ?chod\w*|ma+dar ?chod\w*|chu+t(iy|y)a\w*|bhosd\w*|gaa?ndu|harami\w*|haramzad\w*|kamin[ae]y?|randi|lau?da|lodu)\b/i;

const isAbusive = text => ABUSE.test(text);

// 10 for the right bucket, 3 for the next one, otherwise 0.
function points(bucket, runs) {
  const diff = Math.abs(BUCKETS.indexOf(bucket) - (runs <= 5 ? 0 : runs <= 10 ? 1 : 2));
  return diff === 0 ? 10 : diff === 1 ? 3 : 0;
}

// Overs count legal balls only.
const oversText = legal => `${legal / 6 | 0}.${legal % 6}`;

// Words a question about this innings may use. Any other word (e.g. an unknown player) means refuse.
const KNOWN = new Set(('a all and are at batsman batter batting been bowler bowling boundaries by current currently did do does far fours four has have highest hit how i in innings is it leading made many match me most much now number of on our please rate run runs s score scored scorer scoring side sixes six so taken takes taking team tell the their there this tigers hawks to top total us was we what whats which who whose wicket wickets with').split(' '));
const hasUnknownWord = (question, names) => question.toLowerCase().split(/[^\p{L}\p{N}]+/u)
  .some(w => w && !KNOWN.has(w) && !names.some(n => n.toLowerCase().split(' ').includes(w)));

module.exports = { BUCKETS, isAbusive, points, oversText, hasUnknownWord };
