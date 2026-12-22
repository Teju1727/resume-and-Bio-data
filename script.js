(function ($) {
  'use strict';
  function updateYear() {
    var year = new Date().getFullYear();
    $('.year').text(year);
  }
  function bindPrintButtons() {
    $('#print-resume, #print-biodata').on('click', function () {
      window.print();
    });
  }
  $(function () {
    updateYear();
    bindPrintButtons();
  });
})(jQuery);
