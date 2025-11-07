// Drawer menu functionality
$(function () {
  const $hamburger = $(".js-header__hamburger");
  const $drawer = $(".js-drawer");
  const $header = $(".js-header");
  const $body = $("body");
  let isDrawerOpen = false;

  // Drawerを開く
  function openDrawer() {
    $hamburger.addClass("is-active");
    $header.addClass("is-drawer-open");
    $drawer.addClass("is-active")
    $body.css("overflow", "hidden");
    isDrawerOpen = true;
  }

  // Drawerを閉じる
  function closeDrawer() {
    $hamburger.removeClass("is-active");
    $header.removeClass("is-drawer-open");
    $drawer.removeClass("is-active");
    $body.css("overflow", "");
    isDrawerOpen = false;
  }

  // ハンバーガーメニューのクリックイベント
  $hamburger.on("click", function (e) {
    e.stopPropagation();
    isDrawerOpen ? closeDrawer() : openDrawer();
  });

  // Drawerの外側をクリックしたら閉じる
  $(document).on("click", function (e) {
    if (
      isDrawerOpen &&
      !$(e.target).closest(".js-drawer").length &&
      !$(e.target).closest(".js-header__hamburger").length
    ) {
      closeDrawer();
    }
  });

  // Drawer内のリンクをクリックしたら閉じてスクロール
  $(".js-drawer__link").on("click", function (e) {
    e.preventDefault();
    const targetId = $(this).attr("href");
    if (targetId && targetId.startsWith("#")) {
      closeDrawer();
      setTimeout(function () {
        const $target = $(targetId);
        if ($target.length) {
          const headerHeight = $(".js-header").outerHeight() + 50;
          const targetPosition = $target.offset().top - headerHeight;
          $("html, body").animate(
            {
              scrollTop: targetPosition,
            },
            600
          );
        } else if (targetId === "#top") {
          $("html, body").animate(
            {
              scrollTop: 0,
            },
            600
          );
        }
      }, 100);
    }
  });

  // pcのナビゲーションリンクをクリックしたらスクロール
  $(".js-header__nav-link").on("click", function (e) {
    e.preventDefault();
    const targetId = $(this).attr("href");
    setTimeout(function () {
      const $target = $(targetId);
      if ($target.length) {
        const headerHeight = $(".js-header").outerHeight() + 70;
        const targetPosition = $target.offset().top - headerHeight;
        $("html, body").animate(
          {
            scrollTop: targetPosition,
          },
          600
        );
      } else if (targetId === "#top") {
        $("html, body").animate(
          {
            scrollTop: 0,
          },
          600
        );
      }
    }, 100);
  });
});

// loader
// ローディング画面のフェードアウト
$(window).on("load", function () {
  // ページの全てのリソース読み込み完了でフェードアウト
  $("#loadingOverlay").fadeOut(600);
});
