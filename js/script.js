$(function () {

  // ---- Update copyright year automatically ----
  $('#year').text(new Date().getFullYear());

  // ---- Mobile nav toggle ----
  $('#navToggle').on('click', function () {
    $(this).toggleClass('open');
    $('#mainNav').toggleClass('open');
    var expanded = $(this).hasClass('open');
    $(this).attr('aria-expanded', expanded);
  });

  // Close mobile nav after tapping a link
  $('.main-nav a').on('click', function () {
    $('#navToggle').removeClass('open').attr('aria-expanded', false);
    $('#mainNav').removeClass('open');
  });

  // ---- Sticky header shadow on scroll ----
  $(window).on('scroll', function () {
    $('.site-header').toggleClass('scrolled', $(window).scrollTop() > 10);
  });

 
 // ---- Cart: stored as an array of {name, price, qty} in localStorage ----
  var CART_KEY = 'amanStudioCart';
  var WHATSAPP_NUMBER = '919527018536'; // <-- put your real number here, country code, no + or spaces

  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
  function renderCartBar() {
    var cart = getCart();
    var count = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    $('#cartCount').text(count);
    $('#cartBar').toggleClass('show', count > 0);
  }

  $('.add-to-cart').on('click', function () {
    var $card = $(this).closest('.product-card');
    var name = $card.find('h3').text();
    var price = parseInt($card.find('.price').text().replace(/[^\d]/g, ''), 10);

    var cart = getCart();
    var existing = cart.find(function (i) { return i.name === name; });
    if (existing) { existing.qty++; } else { cart.push({ name: name, price: price, qty: 1 }); }
    saveCart(cart);
    renderCartBar();

    $('#cartToast').text(name + ' added to cart').addClass('show');
    clearTimeout(window._cartToastTimer);
    window._cartToastTimer = setTimeout(function () {
      $('#cartToast').removeClass('show');
    }, 1800);
  });

  $('#checkoutBtn').on('click', function () {
    var cart = getCart();
    if (!cart.length) return;
    var lines = cart.map(function (i) {
      return '- ' + i.name + ' x' + i.qty + ' (₹' + (i.price * i.qty) + ')';
    });
    var total = cart.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
    var message = 'Hi Aman, \nI would like to order:\n' + lines.join('\n') + '\n\nTotal: ₹' + total;
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank');
  });

  $('#clearCart').on('click', function () {
    localStorage.removeItem(CART_KEY);
    renderCartBar();
  });

  renderCartBar(); // run once on page load, in case items are already stored

});