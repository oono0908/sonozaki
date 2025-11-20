$(function () {
  const swiper = new Swiper(".mv__swiper", {
    loop: true, // 無限ループ
    effect: "fade", // フェード切替
    preloadImages: true,
    lazy: false,
    fadeEffect: {
      crossFade: true, // 前後スライドをクロスフェード
    },
    speed: 800, // フェードにかける時間(ms)
    autoplay: {
      delay: 3000, // 次スライドまでの待機(ms)
      disableOnInteraction: false,
    },
  });
});

// recruitセクションのタイトルボタンをホバーしたら画像を拡大
$(function () {
  $(".js-recruit__item-title").hover(
    function () {
      $(this)
        .parent()
        .find(".js-recruit__item-img-wrapper")
        .css("transform", "scale(1.05)");
    },
    function () {
      $(this)
        .parent()
        .find(".js-recruit__item-img-wrapper")
        .css("transform", "scale(1)");
    }
  );
});

// 各セクションをスクロール時に表示

$(function () {
    ScrollReveal().reveal(".scrollReveal", {
      duration: 2000,   // アニメーション時間
      viewFactor: 0.1,  // 要素がどれくらい見えたら実行されるか (0〜1)
      reset: false,     // アニメーションを繰り返すか
      distance: "30%",  // 移動距離
      scale: 1,         // 表示前のサイズ
      delay: 50,       // 実行までの遅延
      interval: 100,    // 各アニメーション間隔
      opacity: 0,       // 表示前の不透明度
      origin: "bottom", // 下から出現
      mobile: true      // スマホでも有効
    });
});




