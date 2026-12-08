'use strict';
/*
 * Form okuma: içe aktarılan / eski oturumdan gelen bozuk durum istisna atmamalı,
 * alan hatası olarak gösterilmeli ve hesap yapılmamalı (ekranda eski sonuç kalmamalı).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { LE } = require('./helpers');
require(path.join(__dirname, '..', 'js', 'ui', 'form.js'));
const F = LE.form;

test('varsayılan form geçerli ve hesaplanabilir', () => {
  F.setState(F.defaultState());
  const r = F.read();
  assert.equal(r.ok, true);
  assert.equal(LE.analysis.analyze(r.inp).ok, true);
});

test('bilinmeyen birim: istisna yok, alan hatası, hesap yapılmaz', () => {
  F.setState({ v: { wl: '1064', P: '50' }, u: { wl: 'xyz' } });
  let r;
  assert.doesNotThrow(() => { r = F.read(); });
  assert.equal(r.ok, false);
  assert.match(r.errs.wl, /birim/i);
  // listede olmayan ama tabloda bulunan birim de kabul edilmez (seçim kutusunda görünmez)
  F.setState({ v: { mode: 'cw', T_auto: false, T: '5' }, u: { T: 'µs' } });
  r = F.read();
  assert.equal(r.ok, false);
  assert.match(r.errs.T, /birim/i);
});

test('geçersiz seçim değeri sessizce yorumlanmaz', () => {
  for (const [id, bad] of [['spec', '1/e3'], ['profile', 'kare'], ['model', 'x'], ['limits', 'abc'], ['mode', 'pulse']]) {
    F.setState({ v: { [id]: bad } });
    let r;
    assert.doesNotThrow(() => { r = F.read(); }, id);
    assert.equal(r.ok, false, id + ' geçersizken hesap yapılmamalı');
    assert.ok(r.errs[id], id + ' için hata mesajı');
  }
});

test('onay kutusu değerleri boolean\'a çevrilir ("false" metni açık sayılmaz)', () => {
  F.setState({ v: { T_auto: 'false', T: '2', mode: 'cw' } });
  assert.equal(F.get('T_auto'), false);
  const r = F.read();
  assert.equal(r.ok, true);
  assert.equal(r.inp.T, 2);
  F.setState(F.defaultState());
});

test('açılışta bütün giriş bölümleri kapalı (sade ekran); başlıktaki özet görünür', () => {
  assert.deepEqual(LE.form.SECTIONS.filter((s) => s.open).map((s) => s.id), []);
});

test('çap–ıraksama tutarlılığı hesaba girmez; mercek M²\'si ayrı girilir (boşsa motor M² = 1 alır)', () => {
  const s = F.defaultState();
  Object.assign(s.v, { wl: '1064', spec: '1/e', dx: '10', phix: '1', lens_on: true, lens_f: '100', lens_b: '10', lens_m2: '' });
  F.setState(s);
  let r = F.read();
  assert.equal(r.ok, true);
  assert.equal(r.inp.m2, undefined, 'türetilen oran motora gönderilmez');
  assert.equal(r.inp.lens.m2, undefined);
  assert.match(r.echo.lens_m2, /M² = 1/);
  const o1 = LE.analysis.analyze(r.inp);
  assert.equal(o1.lens.m2, 1);
  assert.equal(o1.lens.m2Given, false);
  s.v.lens_m2 = '1,3';
  F.setState(s);
  r = F.read();
  assert.equal(r.inp.lens.m2, 1.3);
  F.setState(F.defaultState());
});

test('fiber ucuna optik aletle bakış: seçenekler motor girişine aktarılır', () => {
  const s = F.defaultState();
  Object.assign(s.v, { wl: '1550', fiber: 'single', fiber_MFD: '10.4', fiber_aid: 'micro', aid_NA: '0,3', aid_tau: '' });
  F.setState(s);
  let r = F.read();
  assert.equal(r.ok, true);
  assert.deepEqual(r.inp.fiber.aid, { type: 'micro', NA: 0.3 });
  Object.assign(s.v, { fiber_aid: 'loupe', aid_f: '14', aid_D: '20', aid_tau: '100' });
  F.setState(s);
  r = F.read();
  assert.equal(r.ok, true);
  assert.equal(r.inp.fiber.aid.type, 'loupe');
  assert.ok(Math.abs(r.inp.fiber.aid.f - 0.014) < 1e-12 && Math.abs(r.inp.fiber.aid.D - 0.02) < 1e-12);
  assert.equal(r.inp.fiber.aid.tau, 1);
  assert.match(r.echo.aid_f, /büyütme ≈ 17,9×/);
  // fiber yoksa alet seçimi yok sayılır
  Object.assign(s.v, { fiber: 'none' });
  F.setState(s);
  r = F.read();
  assert.equal(r.inp.fiber, undefined);
  F.setState(F.defaultState());
});

test('alan açıklamaları: ıraksama için "1 mrad muhafazakâr" ifadesi yok, NOHD\'nin ıraksamayla ters orantısı belirtilir', () => {
  const phi = LE.form.FIELDS.phix.help;
  assert.doesNotMatch(phi, /1 mrad muhafazakâr/);
  assert.match(phi, /ters orantılı/);
  assert.equal(LE.form.FIELDS.m2.label, 'Çap–ıraksama tutarlılığı');
  for (const s of LE.form.SECTIONS) for (const f of s.fields) {
    if (f.help) assert.ok(/[.!]$/.test(f.help.trim()), f.id + ': açıklama tam cümleyle bitmeli');
  }
});
