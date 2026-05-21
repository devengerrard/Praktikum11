// 2572004 - Deven Gerrard Kartamihardja
$(document).ready(function () {
  $(".faq-question").click(function () {
    const $item = $(this).closest(".faq-item");
    const $answer = $item.find(".faq-answer");
    const isOpen = $item.hasClass("open");

    $(".faq-item").removeClass("open");
    $(".faq-answer").slideUp(250);

    if (!isOpen) {
      $item.addClass("open");
      $answer.slideDown(250);
    }
  });

  $(".filter-btn").click(function () {
    const filterValue = $(this).data("filter");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    $(".faq-item").removeClass("open");
    $(".faq-answer").hide();

    if (filterValue === "all") {
      $(".faq-item").hide().fadeIn(300);
    } else {
      $(".faq-item").hide();
      $(`.faq-item[data-category='${filterValue}']`).fadeIn(300);
    }
  });
});
