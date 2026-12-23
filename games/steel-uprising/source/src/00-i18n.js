/* Texts: _t('Level {0} of {1}', n, max) fills the blanks; _tn(n, 'one', 'many') chooses the singular or the plural; _tk marks a text used later. */
const LANG = 'en', LANG_PREF = 'en', LOCALE = 'en-US', PCT = '%';
function _t(s, ...a) { return a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (+i < a.length ? String(a[+i]) : m)) : s; }
function _tn(n, one, many, ...a) { return _t(n === 1 ? one : many, n, ...a); }
function _tk(s) { return s; }
function fmtNum(n, digits) { return Number(n).toLocaleString(LOCALE, digits === undefined ? undefined : { minimumFractionDigits: digits, maximumFractionDigits: digits }); }
function fmtDate(d, opts) { return d.toLocaleDateString(LOCALE, opts); }
