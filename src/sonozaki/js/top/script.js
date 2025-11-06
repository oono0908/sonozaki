$(function() {
  const swiper = new Swiper('.mv__swiper', {
    loop: true,                 // 無限ループ
    effect: 'fade',             // フェード切替
    fadeEffect: {
      crossFade: true           // 前後スライドをクロスフェード
    },
    speed: 800,                 // フェードにかける時間(ms)
    autoplay: {
      delay: 3000,              // 次スライドまでの待機(ms)
      disableOnInteraction: false
    }
  });
});