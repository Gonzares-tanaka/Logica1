const sample = document.querySelector('#sample');
const steps = [...document.querySelectorAll('.steps details')];
const buttons = [...document.querySelectorAll('.examples button')];
const examples = [
  ['field','01　自由捜査','展示室と捜査コマンド'],
  ['lesson1','02　練習 1 / 3　人物と手口','左上のミオと磁石に○'],
  ['lesson2','02　練習 2 / 3　人物と隠し場所','左下のミオと箱にも○'],
  ['lesson3','02　練習 3 / 3　手口と隠し場所','右上の磁石と箱にも○'],
  ['lesson3','03　宣言できる組み合わせの例','ミオ、磁石、箱を結ぶ3つの○'],
  ['quiz','04　追及のイメージ（練習用の表示例）','ミオが鍵を拾った方法を3択から選ぶ例']
];
function showExample(i) {
  const [name,label,alt] = examples[i];
  sample.src = 'assets/' + name + '.png';
  sample.alt = alt;
  document.querySelector('#sample-label').textContent = label;
  buttons.forEach((button,j) => button.setAttribute('aria-pressed',i===j+1));
}
steps.forEach((step,i) => {
  step.querySelector('summary').addEventListener('click', event => {
    event.preventDefault();
    steps.forEach(s => s.open = s === step);
    showExample([0,1,4,5][i]);
  });
});
buttons.forEach((button,i) => button.addEventListener('click',() => showExample(i+1)));

const player = document.querySelector('#player');
const stage = document.querySelector('#stage');
const full = document.querySelector('#full');
full.hidden = !document.fullscreenEnabled;
document.querySelectorAll('[data-play]').forEach(link => {
  link.addEventListener('click',e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !player.showModal) return;
    e.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = 'LogicA! 未踏現象監査官';
    frame.allow = 'autoplay; fullscreen';
    frame.src = link.href;
    stage.replaceChildren(frame);
    player.showModal();
    frame.focus();
  });
});
full.addEventListener('click', async () => {
  try { await stage.firstElementChild.requestFullscreen(); }
  catch { full.hidden = true; }
});
document.querySelector('#close').addEventListener('click', () => player.close());
player.addEventListener('close', () => stage.replaceChildren());
