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
    $hamburger.attr("aria-expanded", "true");
    $hamburger.attr("aria-label", "メニューを閉じる");
    $header.addClass("is-drawer-open");
    // $drawer.addClass("is-active");
    $drawer.fadeIn(500);
    $drawer.attr("aria-hidden", "false");
    $body.css("overflow", "hidden");
    isDrawerOpen = true;
  }

  // Drawerを閉じる
  function closeDrawer() {
    $hamburger.removeClass("is-active");
    $hamburger.attr("aria-expanded", "false");
    $hamburger.attr("aria-label", "メニューを開く");
    $header.removeClass("is-drawer-open");
    // $drawer.removeClass("is-active");
    $drawer.fadeOut(500);
    $drawer.attr("aria-hidden", "true");
    $body.css("overflow", "");
    isDrawerOpen = false;
  }

  // ハンバーガーメニューのクリックイベント
  $hamburger.on("click", function (e) {
    e.stopPropagation();

    // クリックされたハンバーガーメニューが js-header--white 内にあるかチェック
    const $clickedHeader = $(this).closest(".js-header");
    const isWhiteHeader = $clickedHeader.hasClass("js-header--white");

    if (!isDrawerOpen) {
      openDrawer();
      // js-header--white 内のハンバーガーをクリックした場合、ロゴを白色に切り替え
      if (isWhiteHeader) {
        const $logo = $clickedHeader.find(".js-header__logo-img");
        $logo.attr("src", "/sonozaki/img/common/logo-white.svg");
      }
    } else {
      closeDrawer();
      // Drawerを閉じるときに js-header--white のロゴを黒色に戻す
      if (isWhiteHeader) {
        const $logo = $clickedHeader.find(".js-header__logo-img");
        $logo.attr("src", "/sonozaki/img/common/logo-black.svg");
      }
    }
  });

  // Drawerの外側をクリックしたら閉じる
  $(document).on("click", function (e) {
    if (
      isDrawerOpen &&
      !$(e.target).closest(".js-drawer").length &&
      !$(e.target).closest(".js-header__hamburger").length
    ) {
      closeDrawer();
      // js-header--white のロゴを黒色に戻す
      const $whiteHeaderLogo = $(".js-header--white .js-header__logo-img");
      if ($whiteHeaderLogo.length) {
        $whiteHeaderLogo.attr("src", "/sonozaki/img/common/logo-black.svg");
      }
    }
  });

  // Drawer内のリンクをクリックしたら閉じてスクロール
  $(".js-drawer__link").on("click", function (e) {
    e.preventDefault();
    const targetId = $(this).attr("href");

    if (targetId && targetId.startsWith("#")) {
      closeDrawer();
      // js-header--white のロゴを黒色に戻す
      const $whiteHeaderLogo = $(".js-header--white .js-header__logo-img");
      if ($whiteHeaderLogo.length) {
        $whiteHeaderLogo.attr("src", "/sonozaki/img/common/logo-black.svg");
      }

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
  $(".js-header__nav-link, .js-footer__nav-link").on("click", function (e) {
    e.preventDefault();
    const targetId = $(this).attr("href");
    setTimeout(function () {
      const $target = $(targetId);
      if ($target.length) {
        const headerHeight = $(".js-header").outerHeight();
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

// headerがmvを超えた時のheader--whiteの表示
$(function () {
  const $window = $(window);
  const $headerWhite = $(".js-header--white");
  const mvHeight = $(".js-mv").outerHeight();

  $window.on("scroll", function () {
    const scrollTop = $window.scrollTop();
    const isActive = scrollTop > mvHeight;

    $headerWhite.toggleClass("is-active", isActive);
  });
});

window.addEventListener("DOMContentLoaded", function () {
  let stylesheets = [
    "/sonozaki/css/common/reset.min.css",
    "/sonozaki/css/common/style.min.css",
    "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css",
    "/sonozaki/css/top/style.min.css",
  ];
  let loadedCount = 0;
  function checkAllStylesLoaded() { loadedCount++; if (loadedCount === stylesheets.length) {}; }
  stylesheets.forEach(function (href) { var link = document.createElement("link"); link.rel = "stylesheet"; link.href = href; link.onload = checkAllStylesLoaded; link.onerror = () => console.warn(`Failed to load stylesheet: ${href}`); document.head.appendChild(link); });
});

