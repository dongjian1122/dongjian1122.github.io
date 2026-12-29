'use strict';
function measureScript(script, charsPerMinute, wordsPerMinute) {
  const han = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu;
  const chars = (script.match(han) || []).length;
  const words = (script.replace(han, ' ').match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || []).length;
  const seconds = Math.ceil(60 * (chars * wordsPerMinute + words * charsPerMinute) / (charsPerMinute * wordsPerMinute));
  return {chars, words, seconds};
}
const el = id => document.getElementById(id);
const english = document.documentElement.lang === 'en';
const scriptBox = el('script');
function recalculate() {
  const cpm = +el('cpm').value, wpm = +el('wpm').value;
  const {chars, words, seconds} = measureScript(scriptBox.value, cpm, wpm);
  const delta = seconds - Number(el('target').value);
  el('charRate').textContent = cpm;
  el('wordRate').textContent = wpm;
  el('count').textContent = english
    ? words + (words === 1 ? ' word' : ' words') + ' · ' + chars + ' CJK characters'
    : chars + ' 字 · ' + words + ' 个单词或数字组';
  el('duration').textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  el('difference').textContent = !seconds ? (english ? 'Add your script to start.' : '输入文稿后查看与目标的差距')
    : delta > 0 ? (english ? delta + ' s over target' : '比目标长 ' + delta + ' 秒')
    : delta < 0 ? (english ? -delta + ' s to spare' : '还可讲 ' + -delta + ' 秒')
    : (english ? 'Right on target' : '刚好达到目标时长');
  el('difference').classList.toggle('over', delta > 0);
  el('demo').hidden = scriptBox.value.length > 0;
  el('clear').hidden = !scriptBox.value.length;
}
el('demo').addEventListener('click', () => {
  scriptBox.value = english
    ? 'Before you hit record, read the first sentence out loud. If you run out of breath, split it in two. Now move the first line closer to the lens and try it again.'
    : '拍口播的时候，眼睛总在左右移动怎么办？试着把提词的区域调窄一点，再把正在读的那一行移到镜头附近。先录十秒，回放看看，这次是不是更像在和朋友聊天？';
  recalculate();
  scriptBox.focus();
});
el('clear').addEventListener('click', () => {
  scriptBox.value = '';
  recalculate();
  scriptBox.focus();
});
for (const id of ['script', 'cpm', 'wpm', 'target']) {
  el(id).addEventListener('input', recalculate);
  el(id).addEventListener('change', recalculate);
}
window.addEventListener('pageshow', recalculate);
recalculate();
