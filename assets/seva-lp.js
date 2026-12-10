(function(){
  if (window.__sevaLp) return; window.__sevaLp = true;
  function syncForm(form){
    var checked = form.querySelector('input[name="id"]:checked');
    if (!checked) return;
    form.querySelectorAll('[data-slp-price]').forEach(function(el){ el.textContent = checked.dataset.price; });
    document.querySelectorAll('[data-slp-sticky][data-form="' + form.id + '"]').forEach(function(bar){
      var p = bar.querySelector('[data-slp-price]'); if (p) p.textContent = checked.dataset.price;
      var t = bar.querySelector('[data-slp-title]'); if (t && checked.dataset.title) t.textContent = checked.dataset.title;
    });
  }
  function init(){
    var forms = Array.prototype.slice.call(document.querySelectorAll('form[data-slp-buy]'));
    forms.forEach(function(form){
      form.addEventListener('change', function(){ syncForm(form); });
      form.addEventListener('submit', function(){
        var b = form.querySelector('.slp-buy__btn'); if (b) { b.setAttribute('aria-busy','true'); }
      });
      syncForm(form);
    });
    var bars = document.querySelectorAll('[data-slp-sticky]');
    if (bars.length && 'IntersectionObserver' in window) {
      var watch = forms.concat(Array.prototype.slice.call(document.querySelectorAll('[data-slp-hide-sticky]')));
      var visible = new Set();
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(e){ if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
        bars.forEach(function(bar){ bar.classList.toggle('is-visible', visible.size === 0); bar.setAttribute('aria-hidden', visible.size === 0 ? 'false' : 'true'); });
      }, { threshold: 0 });
      watch.forEach(function(el){ io.observe(el); });
    }
    document.querySelectorAll('[data-slp-copy]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var code = btn.getAttribute('data-slp-copy');
        var done = function(){ var o = btn.textContent; btn.textContent = btn.dataset.copied || 'Copied'; setTimeout(function(){ btn.textContent = o; }, 2000); };
        if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, done); else done();
      });
    });
    document.addEventListener('click', function(e){
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute('href').slice(1); if (!id) return;
      var target = document.getElementById(id); if (!target || !target.closest('.slp, [id^="shopify-section"]')) return;
      e.preventDefault();
      var sel = a.getAttribute('data-slp-select');
      if (sel) { var r = target.querySelector('input[name="id"][data-key="' + sel + '"]'); if (r && !r.disabled) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } }
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
