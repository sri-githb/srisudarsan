/* Generates temporary layout placeholders. Not product screenshots. */
var fs = require('fs');
var path = require('path');

var jobs = [
  ['leapmile-dashboard', 'Leapmile Dashboard', ['dashboard', 'dashboard', 'mobile']],
  ['qikpod', 'Qikpod Smart Lockers', ['mobile', 'mobile', 'mobile']],
  ['nanostore', 'Nanostore', ['dashboard', 'mobile', 'mobile']],
  ['warehouse-management', 'Warehouse Management', ['warehouse', 'mobile', 'warehouse']],
  ['ams', 'AMS Showcase', ['showcase', 'showcase', 'mobile']],
  ['leapmile-website', 'Leapmile Website', ['website', 'website', 'mobile']],
  ['documentation-builder', 'Documentation Builder', ['docs', 'docs', 'docs']],
  ['dental-clinic', 'Dental Clinic', ['website', 'website', 'mobile']],
  ['ca-academy', 'CA Academy', ['website', 'website', 'mobile']],
  ['plan-my-wedding', 'Plan My Wedding', ['mobile', 'mobile', 'mobile']],
  ['ai-jewellery', 'AI Jewellery', ['poster', 'mobile', 'poster']],
  ['brand-and-logo', 'Brand & Logo', ['brand', 'brand', 'brand']]
];

var names = ['01-overview.svg', '02-screens.svg', '03-detail.svg'];
var mobileNames = {qikpod: ['01-overview.svg', '02-screens.svg', '03-detail.svg']};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function wrap(w, h, title, body) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">\n' +
    '<title>' + esc(title) + ' — placeholder layout, not a product screenshot</title>\n' +
    '<rect width="' + w + '" height="' + h + '" fill="#e4ddd0"/>\n' +
    body +
    '<text x="40" y="' + (h - 28) + '" fill="#6f685c" font-family="ui-monospace,Menlo,monospace" font-size="20">PLACEHOLDER · not a product screenshot</text>\n' +
    '</svg>\n';
}

function win(x, y, w, h, inner) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#14120f"/>' +
    '<rect x="' + (x + 16) + '" y="' + (y + 16) + '" width="10" height="10" rx="5" fill="#9ccbb6"/>' +
    '<rect x="' + (x + 34) + '" y="' + (y + 16) + '" width="10" height="10" rx="5" fill="#c4b8a4"/>' +
    '<rect x="' + (x + 52) + '" y="' + (y + 16) + '" width="10" height="10" rx="5" fill="#8d8374"/>' +
    inner;
}

function dashboard(title, n) {
  var w = 1600, h = 1000, x = 70, y = 48, W = 1460, H = 860;
  var shift = n * 36;
  var inner =
    '<rect x="' + (x + 18) + '" y="' + (y + 44) + '" width="250" height="' + (H - 62) + '" fill="#1d1a16"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 68) + '" width="160" height="18" fill="#f2ede3"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 110) + '" width="190" height="12" fill="#9ccbb6"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 140) + '" width="150" height="12" fill="#3a342c"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 166) + '" width="170" height="12" fill="#3a342c"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 192) + '" width="130" height="12" fill="#3a342c"/>' +
    '<text x="' + (x + 292) + '" y="' + (y + 86) + '" fill="#f2ede3" font-family="Georgia,serif" font-size="32">' + esc(title) + '</text>' +
    '<rect x="' + (x + 292) + '" y="' + (y + 110) + '" width="' + (220 + shift) + '" height="86" fill="#221e1a"/>' +
    '<rect x="' + (x + 530 + (n % 2) * 10) + '" y="' + (y + 110) + '" width="220" height="86" fill="#221e1a"/>' +
    '<rect x="' + (x + 768) + '" y="' + (y + 110) + '" width="220" height="86" fill="#24312c"/>' +
    '<rect x="' + (x + 292) + '" y="' + (y + 220) + '" width="' + (520 - n * 20) + '" height="280" fill="#221e1a"/>' +
    '<rect x="' + (x + 330) + '" y="' + (y + 430) + '" width="' + (80 + n * 30) + '" height="12" fill="#9ccbb6"/>' +
    '<rect x="' + (x + 430) + '" y="' + (y + 400) + '" width="70" height="42" fill="#9ccbb6" opacity="0.85"/>' +
    '<rect x="' + (x + 520) + '" y="' + (y + 360) + '" width="70" height="82" fill="#c4b8a4"/>' +
    '<rect x="' + (x + 610) + '" y="' + (y + 330) + '" width="70" height="112" fill="#f2ede3"/>' +
    '<rect x="' + (x + 840) + '" y="' + (y + 220) + '" width="560" height="280" fill="#221e1a"/>' +
    '<rect x="' + (x + 292) + '" y="' + (y + 520) + '" width="1108" height="250" fill="#1d1a16"/>';
  return wrap(w, h, title, win(x, y, W, H, inner));
}

function website(title, n) {
  var w = 1600, h = 1000, x = 70, y = 48, W = 1460, H = 860;
  var inner =
    '<rect x="' + (x + 18) + '" y="' + (y + 44) + '" width="' + (W - 36) + '" height="' + (H - 62) + '" fill="#f4efe6"/>' +
    '<rect x="' + (x + 48) + '" y="' + (y + 70) + '" width="180" height="16" fill="#14120f"/>' +
    '<rect x="' + (x + 980) + '" y="' + (y + 70) + '" width="70" height="12" fill="#8d8374"/>' +
    '<rect x="' + (x + 1070) + '" y="' + (y + 70) + '" width="70" height="12" fill="#8d8374"/>' +
    '<rect x="' + (x + 1160) + '" y="' + (y + 70) + '" width="70" height="12" fill="#8d8374"/>' +
    '<rect x="' + (x + 1260) + '" y="' + (y + 62) + '" width="140" height="32" fill="#14120f"/>' +
    '<text x="' + (x + 48) + '" y="' + (y + 220 + n * 8) + '" fill="#14120f" font-family="Georgia,serif" font-size="64">' + esc(title) + '</text>' +
    '<rect x="' + (x + 48) + '" y="' + (y + 250) + '" width="460" height="14" fill="#c4b8a4"/>' +
    '<rect x="' + (x + 48) + '" y="' + (y + 276) + '" width="320" height="14" fill="#c4b8a4"/>' +
    '<rect x="' + (x + 48) + '" y="' + (y + 320) + '" width="160" height="40" fill="#9ccbb6"/>' +
    '<rect x="' + (x + 48) + '" y="' + (y + 420) + '" width="420" height="220" fill="#14120f"/>' +
    '<rect x="' + (x + 492) + '" y="' + (y + 420) + '" width="420" height="220" fill="#24312c"/>' +
    '<rect x="' + (x + 936) + '" y="' + (y + 420) + '" width="450" height="220" fill="#d9d1c3"/>' +
    '<rect x="' + (x + 70) + '" y="' + (y + 460) + '" width="' + (180 + n * 40) + '" height="12" fill="#9ccbb6"/>';
  return wrap(w, h, title, win(x, y, W, H, inner));
}

function docs(title, n) {
  var w = 1600, h = 1000, x = 70, y = 48, W = 1460, H = 860;
  var inner =
    '<rect x="' + (x + 18) + '" y="' + (y + 44) + '" width="280" height="' + (H - 62) + '" fill="#f4efe6"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 72) + '" width="180" height="16" fill="#14120f"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 120) + '" width="200" height="12" fill="#9ccbb6"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 148) + '" width="170" height="12" fill="#c4b8a4"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 176) + '" width="190" height="12" fill="#c4b8a4"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 204) + '" width="150" height="12" fill="#c4b8a4"/>' +
    '<text x="' + (x + 340) + '" y="' + (y + 110) + '" fill="#14120f" font-family="Georgia,serif" font-size="40">' + esc(title) + '</text>' +
    '<rect x="' + (x + 340) + '" y="' + (y + 140) + '" width="' + (640 - n * 30) + '" height="14" fill="#d9d1c3"/>' +
    '<rect x="' + (x + 340) + '" y="' + (y + 168) + '" width="520" height="14" fill="#d9d1c3"/>' +
    '<rect x="' + (x + 340) + '" y="' + (y + 220) + '" width="980" height="180" fill="#14120f"/>' +
    '<rect x="' + (x + 368) + '" y="' + (y + 250) + '" width="280" height="12" fill="#9ccbb6"/>' +
    '<rect x="' + (x + 368) + '" y="' + (y + 280) + '" width="420" height="12" fill="#3a342c"/>' +
    '<rect x="' + (x + 340) + '" y="' + (y + 430) + '" width="700" height="14" fill="#d9d1c3"/>' +
    '<rect x="' + (x + 340) + '" y="' + (y + 458) + '" width="640" height="14" fill="#d9d1c3"/>' +
    '<rect x="' + (x + 1080) + '" y="' + (y + 430) + '" width="240" height="200" fill="#24312c"/>';
  return wrap(w, h, title, win(x, y, W, H, inner));
}

function warehouse(title, n) {
  var w = 1600, h = 1000, x = 70, y = 48, W = 1460, H = 860;
  var racks = '';
  for (var r = 0; r < 4; r++) {
    for (var c = 0; c < 8; c++) {
      var on = ((r + c + n) % 3) === 0;
      racks += '<rect x="' + (x + 320 + c * 78) + '" y="' + (y + 200 + r * 110) + '" width="64" height="86" fill="' + (on ? '#9ccbb6' : '#2a241e') + '"/>';
    }
  }
  var inner =
    '<rect x="' + (x + 18) + '" y="' + (y + 44) + '" width="' + (W - 36) + '" height="' + (H - 62) + '" fill="#12100e"/>' +
    '<text x="' + (x + 40) + '" y="' + (y + 100) + '" fill="#f2ede3" font-family="Georgia,serif" font-size="32">' + esc(title) + '</text>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 130) + '" width="180" height="70" fill="#24312c"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 214) + '" width="180" height="70" fill="#221e1a"/>' +
    '<rect x="' + (x + 40) + '" y="' + (y + 298) + '" width="180" height="70" fill="#221e1a"/>' +
    racks;
  return wrap(w, h, title, win(x, y, W, H, inner));
}

function showcase(title, n) {
  var w = 1600, h = 1000, x = 70, y = 48, W = 1460, H = 860;
  var inner =
    '<rect x="' + (x + 18) + '" y="' + (y + 44) + '" width="' + (W - 36) + '" height="' + (H - 62) + '" fill="#171512"/>' +
    '<text x="' + (x + 48) + '" y="' + (y + 100) + '" fill="#f2ede3" font-family="Georgia,serif" font-size="32">' + esc(title) + '</text>' +
    '<rect x="' + (x + 48) + '" y="' + (y + 140) + '" width="' + (420 + n * 20) + '" height="560" fill="#f2ede3"/>' +
    '<rect x="' + (x + 80) + '" y="' + (y + 180) + '" width="280" height="16" fill="#14120f"/>' +
    '<rect x="' + (x + 80) + '" y="' + (y + 220) + '" width="180" height="12" fill="#9ccbb6"/>' +
    '<rect x="' + (x + 520) + '" y="' + (y + 140) + '" width="400" height="260" fill="#24312c"/>' +
    '<rect x="' + (x + 944) + '" y="' + (y + 140) + '" width="430" height="260" fill="#2a241e"/>' +
    '<rect x="' + (x + 520) + '" y="' + (y + 424) + '" width="854" height="276" fill="#1d1a16"/>';
  return wrap(w, h, title, win(x, y, W, H, inner));
}

function phone(title, n, tone) {
  var w = 900, h = 1400;
  var x = 250, y = 70, pw = 400, ph = 1180;
  var rows = '';
  for (var i = 0; i < 5; i++) {
    rows += '<rect x="' + (x + 36) + '" y="' + (y + 250 + i * 120) + '" width="328" height="100" rx="6" fill="' + (i === n % 5 ? '#24312c' : '#221e1a') + '"/>' +
      '<rect x="' + (x + 56) + '" y="' + (y + 274 + i * 120) + '" width="' + (140 + (i % 3) * 24) + '" height="12" fill="#f2ede3"/>' +
      '<rect x="' + (x + 56) + '" y="' + (y + 300 + i * 120) + '" width="90" height="10" fill="#9ccbb6"/>';
  }
  var accent = tone === 'wedding' ? '#d7c4b0' : '#9ccbb6';
  var body =
    '<rect x="' + x + '" y="' + y + '" width="' + pw + '" height="' + ph + '" rx="36" fill="#14120f"/>' +
    '<rect x="' + (x + 150) + '" y="' + (y + 18) + '" width="100" height="16" rx="8" fill="#0c0b09"/>' +
    '<text x="' + (x + 36) + '" y="' + (y + 110) + '" fill="#f2ede3" font-family="Georgia,serif" font-size="32">' + esc(title) + '</text>' +
    '<rect x="' + (x + 36) + '" y="' + (y + 132) + '" width="180" height="12" fill="' + accent + '"/>' +
    '<rect x="' + (x + 36) + '" y="' + (y + 168) + '" width="328" height="56" rx="6" fill="#1d1a16"/>' +
    rows +
    '<rect x="' + (x + 24) + '" y="' + (y + ph - 88) + '" width="352" height="64" rx="8" fill="#1d1a16"/>' +
    '<rect x="' + (x + 56) + '" y="' + (y + ph - 62) + '" width="36" height="8" fill="' + accent + '"/>' +
    '<rect x="' + (x + 150) + '" y="' + (y + ph - 62) + '" width="36" height="8" fill="#3a342c"/>' +
    '<rect x="' + (x + 244) + '" y="' + (y + ph - 62) + '" width="36" height="8" fill="#3a342c"/>';
  return wrap(w, h, title, body);
}

function poster(title, n) {
  var w = 1200, h = 1500;
  var body =
    '<rect x="120" y="80" width="960" height="1280" fill="#14120f"/>' +
    '<circle cx="' + (480 + n * 40) + '" cy="560" r="180" fill="none" stroke="#9ccbb6" stroke-width="18"/>' +
    '<circle cx="' + (620 - n * 20) + '" cy="560" r="70" fill="#f2ede3"/>' +
    '<text x="180" y="980" fill="#f2ede3" font-family="Georgia,serif" font-size="54">' + esc(title) + '</text>' +
    '<rect x="180" y="1020" width="280" height="14" fill="#9ccbb6"/>' +
    '<rect x="180" y="1060" width="420" height="12" fill="#3a342c"/>' +
    '<text x="180" y="1240" fill="#c4b8a4" font-family="ui-monospace,Menlo,monospace" font-size="22">STATUS CREATIVE</text>';
  return wrap(w, h, title, body);
}

function brand(title, n) {
  var w = 1600, h = 1000;
  var marks = '';
  for (var i = 0; i < 3; i++) {
    var bx = 120 + i * 480;
    marks += '<rect x="' + bx + '" y="160" width="400" height="560" fill="' + (i === 1 ? '#14120f' : '#f4efe6') + '"/>' +
      '<circle cx="' + (bx + 200) + '" cy="360" r="' + (70 + n * 6) + '" fill="' + (i === 1 ? '#9ccbb6' : '#14120f') + '"/>' +
      '<rect x="' + (bx + 110) + '" y="500" width="180" height="16" fill="' + (i === 1 ? '#f2ede3' : '#14120f') + '"/>' +
      '<rect x="' + (bx + 140) + '" y="532" width="120" height="10" fill="' + (i === 1 ? '#9ccbb6' : '#c4b8a4') + '"/>';
  }
  var body = '<text x="120" y="100" fill="#14120f" font-family="Georgia,serif" font-size="36">' + esc(title) + '</text>' + marks;
  return wrap(w, h, title, body);
}

jobs.forEach(function (job) {
  var id = job[0], title = job[1], kinds = job[2];
  var dir = path.join(__dirname, 'projects', id);
  fs.mkdirSync(dir, {recursive: true});
  kinds.forEach(function (kind, n) {
    var file = names[n];
    if (id === 'qikpod' || id === 'plan-my-wedding') file = ['01-overview.svg', '02-screens.svg', '03-detail.svg'][n];
    if (id === 'nanostore' && n === 2) file = '03-detail.svg';
    if (id === 'ai-jewellery' && n === 1) file = '02-screens.svg';
    if (id === 'ai-jewellery' && n === 2) file = '03-detail.svg';
    var svg;
    if (kind === 'dashboard') svg = dashboard(title, n);
    else if (kind === 'website') svg = website(title, n);
    else if (kind === 'docs') svg = docs(title, n);
    else if (kind === 'warehouse') svg = warehouse(title, n);
    else if (kind === 'showcase') svg = showcase(title, n);
    else if (kind === 'mobile') svg = phone(title, n, id === 'plan-my-wedding' ? 'wedding' : '');
    else if (kind === 'poster') svg = poster(title, n);
    else svg = brand(title, n);
    fs.writeFileSync(path.join(dir, file), svg);
  });
});

console.log('placeholders written');
