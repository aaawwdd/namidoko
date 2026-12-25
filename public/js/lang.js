// 3つのことば。文は T('日本語', '한국어', 'English') のように、使う場所にならべて書く。
export const LANGS = ['ja', 'ko', 'en'];
let at = Math.max(0, LANGS.indexOf(globalThis.document?.documentElement.lang));
export const use = (i) => { at = i; }; // ページを作るとき（scripts/）に切りかえる
export const T = (...words) => words[at];
export const L = (words) => words[at]; // beaches.js の [日本語, 한국어, English]
export const lang = () => LANGS[at];
export const to = (path) => (at ? `/${LANGS[at]}` : '') + path;

// 名前の長さに合わせた文字の大きさ（'' / long / xl）
export function fit(name) {
  const em = [...name].reduce((n, c) => n + (c === ' ' ? 0.3 : c < '\u0250' ? 0.58 : c >= '\uac00' && c <= '\ud7a3' ? 0.93 : 1), 0);
  return em <= 5.6 ? '' : em <= 8 ? 'long' : 'xl';
}
