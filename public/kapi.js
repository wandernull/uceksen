// "Kapın açık mı?" self-check on the home page. Runs only in the browser; nothing is sent anywhere.
// Without JS the form simply leads to /danismanlik.
(function () {
  var form = document.getElementById('kapiForm');
  var out = document.getElementById('kapiSonuc');
  var list = document.getElementById('kapiListe');
  if (!form || !out || !list) return;

  function pick(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = { yer: pick('yer'), yil: pick('yil'), gelir: pick('gelir'), tr: pick('tr'), cocuk: pick('cocuk') };
    var q = [];

    if (a.yer === 'ab-bagli') q.push('Oturumun işine bağlı. İşten ayrıldığın ya da Türkiye’ye döndüğün gün ne kadar süren var, ve ayrılmadan önce hangi bağımsız statüye geçmen gerekiyor?');
    if (a.yer === 'ab-bagimsiz') q.push('Bağımsız oturumun Türkiye’de geçireceğin süreyle uyumlu mu? Yurt dışında kalabileceğin süre ve yenileme şartları statüden statüye değişiyor.');
    if (a.yer === 'tr') q.push('Türkiye’de yaşarken hangi AB statüsü sana uygun? Hangi ülkede, hangi gelirle, hangi sırayla başvurulur?');

    if (a.yil === 'cok') q.push('Beş yılı geçtiysen kalıcı ya da uzun süreli oturum hakkın olabilir. Ama AB dışında uzun kalınca düşebiliyor: sende hangi süreyle düşüyor?');
    else if (a.yil === 'az') q.push('Kalıcı oturum ve vatandaşlık için saydığın yıllar dönünce duruyor mu, sıfırlanıyor mu?');

    if (a.tr === 'cok') q.push('Yılın çoğu Türkiye’deyse Türkiye seni vergi mukimi sayar ve dünya gelirini vergilendirir. Oturum ülken de “burada yaşamıyorsun” diyebilir. İkisini birlikte tutmak plan istiyor.');
    if (a.tr === 'yari') q.push('183 gün çizgisinin iki yanındasın: iki ülke birden seni vergi mukimi sayabilir. Hangisinin önce geldiğini anlaşma ve günlerin belirliyor.');

    if (a.gelir === 'sirket') q.push('Şirketin yurt dışında ama Türkiye’den yönetiliyorsa Türkiye şirketi de vergilendirebilir (iş merkezi). Şirket nerede kurulmalı, nereden yönetilmeli?');
    if (a.gelir === 'ab-isveren') q.push('İşverenin Türkiye’den çalışmana izin veriyor mu? Bordro, sigorta ve vergi hangi ülkeye düşüyor?');
    if (a.gelir === 'tr') q.push('Euro geliri nasıl kurulur? Oturum için gereken gelir eşiğini hangi yapı karşılar?');

    if (a.cocuk === 'okul') q.push('Çocuğun hangi sistemde okuyacak? Okul kararı, hangi ülkede ne kadar kalacağını da belirliyor.');
    if (a.cocuk === 'kucuk') q.push('Çocuğun ileride AB’de okuyabilmesi senin bugünkü oturum ve vatandaşlık sürelerine bağlı. Saat şimdiden işliyor.');

    list.innerHTML = '';
    q.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; list.appendChild(li); });
    out.hidden = false;
    out.focus();
    out.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
})();
