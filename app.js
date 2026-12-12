(function () {
  'use strict';

  var PLAY_WEB_URL =
    'https://play.google.com/store/apps/details?id=com.arifmeric.playerfordancers';
  var PLAY_ANDROID_INTENT =
    'intent://details?id=com.arifmeric.playerfordancers#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=' +
    encodeURIComponent(PLAY_WEB_URL) +
    ';end';

  var COPY = {
    en: {
      eyebrow: 'REHEARSAL AUDIO PLAYER',
      title: 'Master every 8-count at your own tempo.',
      subtitle:
        'Built specifically for dancers and choreographers. Loop tricky sections on the waveform, slow down by 1% without pitch distortion, and lock onto the beat with the verified Bachata Smart Metronome.',
      cta: 'Download Free on Google Play',
      freeBadge: '100% Free & Ad-Free',
      iosBadge: 'iOS App Store: Coming Soon',
      m1Lbl: 'Section Loop',
      m2Lbl: 'Pitch-Safe Tempo',
      m3Lbl: 'Bachata Beat Lock',
      secHeading: 'Engineered for the Dance Studio',
      f1Tag: '01 / WAVEFORM LOOP',
      f1Title: 'Precision A-B Section Looping',
      f1Desc:
        'Pinpoint exact choreography sections on a 2400-point waveform and save named cues like Intro, Chorus, or Solo.',
      f2Tag: '02 / TEMPO & COUNT-IN',
      f2Title: '1% Speed Control & Preparation Timer',
      f2Desc:
        'Slow complex footwork down to 50% or push speed up with live BPM readout, plus customizable acoustic count-in.',
      f3Tag: '03 / SMART METRONOME',
      f3Title: 'Verified Bachata Beat Tracking',
      f3Desc:
        '4 studio percussion tones (Woodblock, Clave, Studio Click, Soft Mallet) with 1-tap ½-beat shift alignment.',
      f4Tag: '04 / RHYTHM FOCUS EQ',
      f4Title: 'Vocal-Cut & Bass/Kick Boost',
      f4Desc:
        'Push vocals and melody into the background so you can clearly hear the bass guitar, bongo, and kick drum.',
      privacy: 'Privacy Policy',
      footerNote: 'Player for Dancers — Built for focus. Made for dancers.'
    },
    tr: {
      eyebrow: 'DANS PROVA MÜZİK ÇALARI',
      title: 'Her 8’li sayımı kendi hızınızda mükemmelleştirin.',
      subtitle:
        'Dansçılar ve koreograflar için özel olarak geliştirildi. Dalga boyu üzerinde A-B döngüsü kurun, sesi bozmadan %1 hassasiyetle yavaşlatın ve onaylı Bachata Akıllı Metronomu ile ritmi yakalayın.',
      cta: 'Google Play’den Ücretsiz İndir',
      freeBadge: '%100 Ücretsiz & Reklamsız',
      iosBadge: 'iOS App Store: Çok Yakında',
      m1Lbl: 'Bölüm Döngüsü',
      m2Lbl: 'Ton Korumalı Hız',
      m3Lbl: 'Bachata Ritim Kilidi',
      secHeading: 'Dans Stüdyosu İçin Tasarlandı',
      f1Tag: '01 / DALGA BOYU DÖNGÜSÜ',
      f1Title: 'Hassas A-B Bölüm Döngüsü',
      f1Desc:
        '2400 noktalı gerçek ses dalgası üzerinde koreografi bölümlerini işaretleyin; Giriş, Nakarat veya Solo olarak kaydedin.',
      f2Tag: '02 / HIZ & GERİ SAYIM',
      f2Title: '%1 Hassas Tempo & Hazırlık Sayımı',
      f2Desc:
        'Zor adımları canlı BPM göstergesiyle yavaşlatarak çalışın; şarkı başlamadan pozisyon almak için geri sayım açın.',
      f3Tag: '03 / AKILLI METRONOM',
      f3Title: 'Onaylı Bachata Vuruş Takibi',
      f3Desc:
        '4 akustik stüdyo tınısı (Ahşap Blok, Latin Clave, Stüdyo Klik, Yumuşak Tokmak) ve tek dokunuşla ½ vuruş hizalama.',
      f4Tag: '04 / RİTİM ODAK EQ',
      f4Title: 'Vokali Geri Çek, Bas ve Davulu Öne Çıkar',
      f4Desc:
        'Şarkıcı vokalini kısarak bas gitar ve davul vuruşlarını stüdyo provalarında net biçimde duymanızı sağlar.',
      privacy: 'Gizlilik Politikası',
      footerNote: 'Player for Dancers — Odak için tasarlandı. Dansçılar için üretildi.'
    },
    es: {
      eyebrow: 'REPRODUCTOR PARA ENSAYOS DE BAILE',
      title: 'Domina cada secuencia de 8 tiempos a tu propio ritmo.',
      subtitle:
        'Creado especialmente para bailarines y coreógrafos. Repite secciones A-B en la onda de audio, ajusta la velocidad al 1% sin alterar el tono y sigue el pulso con el Metrónomo Inteligente de Bachata.',
      cta: 'Descargar Gratis en Google Play',
      freeBadge: '100% Gratis y Sin Anuncios',
      iosBadge: 'iOS App Store: Muy Pronto',
      m1Lbl: 'Bucle A-B',
      m2Lbl: 'Velocidad al 1%',
      m3Lbl: 'Pulso Bachata',
      secHeading: 'Diseñado para el Estudio de Baile',
      f1Tag: '01 / BUCLE EN ONDA',
      f1Title: 'Bucle A-B de Alta Precisión',
      f1Desc:
        'Marca secciones exactas en la forma de onda y guarda tus fragmentos favoritos como Intro, Coro o Solo.',
      f2Tag: '02 / TEMPO Y CUENTA ATRÁS',
      f2Title: 'Control del 1% y Cuenta Regresiva',
      f2Desc:
        'Reduce la velocidad con lectura de BPM en vivo y activa la cuenta atrás para colocarte en posición antes del inicio.',
      f3Tag: '03 / METRÓNOMO INTELIGENTE',
      f3Title: 'Modo Bachata Verificado',
      f3Desc:
        '4 sonidos acústicos de estudio (Madera, Clave, Clic Estudio, Mazo Suave) y ajuste de ½ pulso en un toque.',
      f4Tag: '04 / MODO RITMO EQ',
      f4Title: 'Atenúa la Voz y Resalta el Bajo',
      f4Desc:
        'Reduce la voz principal y destaca el bombo y el bajo para escuchar la base rítmica con total claridad.',
      privacy: 'Política de Privacidad',
      footerNote: 'Player for Dancers — Diseñado para el enfoque. Hecho para bailarines.'
    },
    pt: {
      eyebrow: 'PLAYER PARA ENSAIOS DE DANÇA',
      title: 'Domine cada sequência de 8 tempos no seu ritmo.',
      subtitle:
        'Feito especialmente para dançarinos e coreógrafos. Crie loops A-B na onda sonora, ajuste a velocidade em 1% sem distorcer o tom e acompanhe a batida com o Metrônomo Inteligente de Bachata.',
      cta: 'Baixar Grátis no Google Play',
      freeBadge: '100% Grátis e Sem Anúncios',
      iosBadge: 'iOS App Store: Em Breve',
      m1Lbl: 'Loop A-B',
      m2Lbl: 'Velocidade 1%',
      m3Lbl: 'Batida Bachata',
      secHeading: 'Criado para o Estúdio de Dança',
      f1Tag: '01 / LOOP NA ONDA',
      f1Title: 'Loop A-B de Alta Precisão',
      f1Desc:
        'Marque trechos exatos na forma de onda e salve seções nomeadas como Intro, Refrão ou Solo.',
      f2Tag: '02 / VELOCIDADE E CONTAGEM',
      f2Title: 'Ajuste de 1% e Contagem Regressiva',
      f2Desc:
        'Diminua o andamento com leitura de BPM ao vivo e ative a contagem regressiva para entrar no tempo certo.',
      f3Tag: '03 / METRÔNOMO INTELIGENTE',
      f3Title: 'Modo Bachata Verificado',
      f3Desc:
        '4 timbres acústicos de estúdio (Bloco de Madeira, Clave, Clique, Baqueta Suave) e deslocamento de ½ batida.',
      f4Tag: '04 / FOCO NO RITMO EQ',
      f4Title: 'Reduza a Voz e Destaque o Grave',
      f4Desc:
        'Recua o vocal e destaca o bumbo e o contrabaixo para você sentir a marcação com clareza.',
      privacy: 'Política de Privacidade',
      footerNote: 'Player for Dancers — Feito para foco. Criado para dançarinos.'
    },
    ko: {
      eyebrow: '댄스 연습 전용 뮤직 플레이어',
      title: '모든 8카운트 안무를 나만의 템포로 완성하세요.',
      subtitle:
        '댄서와 안무가를 위해 설계되었습니다. 파형 위에서 A-B 구간 반복을 설정하고, 음정 왜곡 없이 1% 단위로 속도를 조절하며, 검증된 바차타 스마트 메트로놈으로 정확한 박자를 익혀보세요.',
      cta: 'Google Play에서 무료 다운로드',
      freeBadge: '100% 무료 & 광고 없음',
      iosBadge: 'iOS App Store: 출시 예정',
      m1Lbl: 'A-B 구간 반복',
      m2Lbl: '1% 정밀 템포',
      m3Lbl: '바차타 정박 추적',
      secHeading: '연습실에 최적화된 핵심 기능',
      f1Tag: '01 / 파형 구간 반복',
      f1Title: '정밀한 A-B 구간 반복 및 저장',
      f1Desc:
        '2400포인트 파형에서 원하는 안무 구간을 지정하고 인트로, 후렴, 솔로 등으로 저장해 즉시 불러오세요.',
      f2Tag: '02 / 템포 & 카운트인',
      f2Title: '1% 속도 조절 & 카운트인 타이머',
      f2Desc:
        '실시간 BPM 표시와 함께 속도를 세밀하게 조절하고, 음악 시작 전 준비 자세를 위한 카운트인을 설정하세요.',
      f3Tag: '03 / 스마트 메트로놈',
      f3Title: '검증된 바차타 박자 추적',
      f3Desc:
        '4가지 스튜디오 타악 음색(우드블록, 클라베, 스튜디오 클릭, 소프트 말렛)과 원탭 ½ 박자 이동 지원.',
      f4Tag: '04 / 리듬 포커스 EQ',
      f4Title: '보컬 감소 & 베이스/킥 강조',
      f4Desc:
        '보컬과 멜로디를 뒤로 물리고 킥드럼과 베이스 박자를 또렷하게 강조해 리듬을 쉽게 들을 수 있습니다.',
      privacy: '개인정보 처리방침',
      footerNote: 'Player for Dancers — 집중을 위한 설계. 댄서를 위한 플레이어.'
    }
  };

  function detectInitialLanguage() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = (params.get('lang') || '').toLowerCase().slice(0, 2);
      if (COPY[qLang]) return qLang;

      var saved = (localStorage.getItem('pfd_lang') || '').toLowerCase();
      if (COPY[saved]) return saved;
    } catch (_) {}

    var nav = (navigator.language || navigator.userLanguage || 'en')
      .toLowerCase()
      .slice(0, 2);
    return COPY[nav] ? nav : 'en';
  }

  function applyLanguage(lang) {
    var safeLang = COPY[lang] ? lang : 'en';
    var dict = COPY[safeLang];
    document.documentElement.lang = safeLang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key]) {
        nodes[i].textContent = dict[key];
      }
    }

    var img = document.getElementById('app-preview-img');
    if (img) {
      img.src = 'assets/screen-' + safeLang + '.jpg';
    }

    var sel = document.getElementById('lang-select');
    if (sel && sel.value !== safeLang) {
      sel.value = safeLang;
    }

    try {
      localStorage.setItem('pfd_lang', safeLang);
    } catch (_) {}
  }

  function openGooglePlay() {
    var ua = navigator.userAgent || '';
    var isAndroid = /Android/i.test(ua);
    if (isAndroid) {
      window.location.href = PLAY_ANDROID_INTENT;
      setTimeout(function () {
        if (!document.hidden) {
          window.location.href = PLAY_WEB_URL;
        }
      }, 900);
    } else {
      window.location.href = PLAY_WEB_URL;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var initial = detectInitialLanguage();
    applyLanguage(initial);

    var sel = document.getElementById('lang-select');
    if (sel) {
      sel.addEventListener('change', function (e) {
        applyLanguage(e.target.value);
      });
    }

    var dlBtn = document.getElementById('primary-download-btn');
    if (dlBtn) {
      dlBtn.addEventListener('click', openGooglePlay);
    }
  });
})();
