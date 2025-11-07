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

// recruitセクションのタイトルボタンをホバーしたら画像を拡大
$(function() {
  $('.js-recruit__item-title').hover(
    function() {
      $(this).parent().find('.js-recruit__item-img-wrapper').css('transform', 'scale(1.05)');
    },
    function() {
      $(this).parent().find('.js-recruit__item-img-wrapper').css('transform', 'scale(1)');
    }
  );
});