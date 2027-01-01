// 右下角微信二维码浮层：宽屏默认展开，窄屏默认收起；用户的选择会被记住。
(() => {
  const en = document.documentElement.lang.startsWith('en');
  const text = en ? 'Chat with us on WeChat' : '欢迎微信交流';
  const alt = en ? 'WeChat QR code: scan to add us' : '微信二维码，扫码添加好友';
  const KEY = 'wechat-open';
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}

  const style = document.createElement('style');
  style.textContent = `
.wx{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:20;background:var(--panel);color:var(--ink);border:1px solid var(--line);box-shadow:4px 4px 0 var(--acc);font-size:14px;line-height:1.4}
.wx summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;padding:8px 12px;font-weight:700;cursor:pointer;list-style:none}
.wx summary::-webkit-details-marker{display:none}
.wx summary::after{content:"+";color:var(--acc);font-size:20px;line-height:1}
.wx[open] summary::after{content:"×"}
.wx summary:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.wx[open]{width:172px}
.wx img{display:block;width:146px;height:146px;margin:0 12px 12px;background:#fff}
@media print{.wx{display:none}}`;
  document.head.append(style);

  const box = document.createElement('details');
  box.className = 'wx';
  box.open = saved === null ? matchMedia('(min-width:900px)').matches : saved === '1';
  const label = document.createElement('summary');
  label.textContent = text;
  const img = document.createElement('img');
  img.src = '/assets/wechat-qr.png';
  img.alt = alt;
  img.width = img.height = 146;
  box.append(label, img);
  label.addEventListener('click', () => {
    // click 先于 open 切换触发，所以存的是切换后的状态
    try { localStorage.setItem(KEY, box.open ? '0' : '1'); } catch {}
  });
  document.body.append(box);
})();
