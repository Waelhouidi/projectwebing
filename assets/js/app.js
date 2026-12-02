(function (global) {
  "use strict";

  // Entry point: reads body[data-page] and starts only that page's controller.
  global.GreenMobility.Controller.init(document.body.dataset.page);
}(window));
