// make-manifest.js — quét thư mục data/ trong repo, tính sha256, sinh manifest.json
// Cách dùng: đặt file này vào thư mục gốc repo (cạnh thư mục data/), mở terminal ở đó rồi chạy:  node make-manifest.js
// Mỗi file có ngày "updated" riêng: file không đổi giữ ngày cũ, file mới/đổi hash nhận ngày hôm nay.
//
// ĐỔI TÊN ZIP: để người dùng cũ (đã cài zip tên cũ) vẫn nhận được bản mới, tạo file renames.json cạnh file này:
//   { "data/đường/dẫn/cũ.zip": "data/đường/dẫn/mới.zip", ... }
// Script sẽ ghi trường "replaces" vào mục của zip mới. Trường này được GIỮ LẠI qua các lần chạy sau
// (để người dùng bỏ qua vài bản vẫn cập nhật được), nên không cần xóa renames.json ngay.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = process.cwd();
// Lấy đúng chữ HOA/thường của tên thư mục thật (Windows không phân biệt hoa/thường nhưng GitHub thì có)
const want = process.argv[2] || 'data';
const real = fs.existsSync(ROOT) ? fs.readdirSync(ROOT).find((n) => n.toLowerCase() === want.toLowerCase()) : null;
const DIR = path.join(ROOT, real || want);
const OK = /\.zip$/i;
const customOut = process.argv[3] || '';
const OUT = customOut ? path.resolve(ROOT, customOut) : path.join(ROOT, 'manifest.json');
const REL_BASE = path.dirname(OUT);
const RENAMES = path.join(ROOT, 'renames.json');

const walk = (d) => fs.readdirSync(d, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

if (!fs.existsSync(DIR)) { console.error('Không thấy thư mục: ' + DIR); process.exit(1); }

// Đọc manifest cũ để biết file nào đã có / đổi, và giữ ngày của file không đổi
let old = null;
try { old = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch {}
const oldMap = new Map(((old && old.files) || []).map((f) => [f.path, f]));
const now = new Date().toISOString();

// renames.json: cũ -> mới  ==>  mới -> [cũ, ...]
const replacesOf = new Map();
if (!customOut && fs.existsSync(RENAMES)) {
  let r;
  try { r = JSON.parse(fs.readFileSync(RENAMES, 'utf8')); }
  catch (e) { console.error('renames.json bị lỗi: ' + e.message); process.exit(1); }
  for (const [from, to] of Object.entries(r)) {
    if (typeof to !== 'string') continue;
    if (!replacesOf.has(to)) replacesOf.set(to, new Set());
    replacesOf.get(to).add(from);
  }
}

const files = walk(DIR).filter((f) => OK.test(f)).sort().map((f) => {
  const buf = fs.readFileSync(f);
  if (buf.length > 95 * 1024 * 1024) console.warn('! File gần/quá 100MB (GitHub từ chối): ' + path.basename(f));
  const rel = path.relative(REL_BASE, f).split(path.sep).join('/');
  if (rel !== rel.normalize('NFC')) console.warn('! Tên không ở dạng NFC (có thể 404 khi tải): ' + rel);
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  const prev = oldMap.get(rel);
  const changed = !prev || prev.sha256 !== sha256;
  if (!prev) console.log('+ mới:  ' + rel);
  else if (changed) console.log('~ đổi:  ' + rel);

  // replaces = cái đã có trong manifest cũ + cái mới khai trong renames.json (bỏ trùng, bỏ chính nó)
  const rep = new Set([...((prev && prev.replaces) || []), ...(replacesOf.get(rel) || [])]);
  rep.delete(rel);
  const entry = {
    path: rel,
    size: buf.length,
    sha256,
    updated: changed ? now : (prev.updated || (old && old.version) || now)
  };
  if (rep.size) entry.replaces = [...rep].sort();
  return entry;
});

const fileSet = new Set(files.map((f) => f.path));
const removed = [...oldMap.keys()].filter((p) => !fileSet.has(p));
for (const p of removed) console.log('- xoá:  ' + p);

// Kiểm tra renames.json có khớp thực tế không
const covered = new Set(files.flatMap((f) => f.replaces || []));
for (const [to, froms] of replacesOf) {
  if (!fileSet.has(to)) console.warn('! renames.json: đích không tồn tại: ' + to);
  for (const from of froms) if (fileSet.has(from)) console.warn('! renames.json: đường dẫn cũ vẫn còn trong data/: ' + from);
}
const orphan = removed.filter((p) => !covered.has(p));
if (orphan.length) {
  console.warn('\n! ' + orphan.length + ' file bị xoá nhưng chưa khai trong renames.json (người dùng cũ sẽ không được chuyển sang tên mới):');
  orphan.forEach((p) => console.warn('    ' + p));
}

if (old && JSON.stringify(old.files) === JSON.stringify(files)) {
  console.log('Không có thay đổi, giữ nguyên ' + path.relative(ROOT, OUT) + ' (' + files.length + ' file).');
} else {
  fs.writeFileSync(OUT, JSON.stringify({ version: now, files }, null, 2));
  console.log('Đã ghi ' + path.relative(ROOT, OUT) + ' với ' + files.length + ' file.');
}
