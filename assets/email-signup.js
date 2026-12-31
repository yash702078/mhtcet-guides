/* "Checklist by email" box (Yash, 31 Dec 2026): builds our own email list, so updates do not depend only on WhatsApp groups.
 * Load it on a page with <script src="/guides/assets/email-signup.js?v=1" defer></script>.
 * The box is placed just before the FAQ heading (#faq), else before the next-step box (#next-step), else at the end of <main>/<article>.
 * Sign-ups go to the same Google Apps Script as the free-call booking (action 'subscribe' → "Subscribers" tab + welcome email).
 * Every email has a one-click unsubscribe link. Tracking: dataLayer 'email_signup'. */
(function (w, d) {
  if (w.__yaES) return; w.__yaES = true;
  var SCRIPT = 'https://script.google.com/macros/s/AKfycbzQ_91oz5TUPkY1mvJNRFLdRD-mjblEvgkEtqWYT_K5HAENkwi3bZj_uup8vhbVu3lf/exec';
  function go() {
    if (d.getElementById('es-box')) return;
    var css = '.es-box{background:#f3f7ff;border:1px solid #cfdcf7;border-radius:16px;padding:1rem 1.05rem;margin:1.6rem 0}' +
      '.es-box h3{margin:0 0 .3rem;font-size:1.08rem;color:#0b2a6f}.es-box p{margin:.2rem 0 .7rem;font-size:.93rem;color:#33415c}' +
      '.es-box form{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}.es-box input[type=email],.es-box input[type=text],.es-box select{width:100%;box-sizing:border-box;padding:.62rem .65rem;border:1px solid #c5cfe3;border-radius:10px;font-size:1rem;background:#fff}' +
      '.es-box .es-full{grid-column:1/-1}.es-box label.es-c{display:flex;gap:.45rem;align-items:flex-start;font-size:.82rem;color:#4a5878}.es-box label.es-c input{margin-top:.2rem}' +
      '.es-box button{background:#0f9d6b;color:#fff;border:0;border-radius:10px;padding:.75rem 1rem;font-weight:700;font-size:1rem;cursor:pointer}.es-box button:disabled{opacity:.6}' +
      '.es-box .es-hp{position:absolute;left:-5000px}.es-box .es-msg{font-size:.9rem;margin:.2rem 0 0}.es-box .es-msg.err{color:#b42318}' +
      '@media(max-width:480px){.es-box form{grid-template-columns:1fr}}';
    var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);
    var box = d.createElement('div'); box.className = 'es-box'; box.id = 'es-box';
    box.innerHTML = '<h3>📩 Get the CAP 2027 document checklist + 2027 calendar by email</h3>' +
      '<p>Free. We email you only when the State CET Cell publishes something you must act on (registration, admit card, result, CAP). Unsubscribe in one click.</p>' +
      '<form novalidate><input class="es-full" type="email" name="email" placeholder="Your email" autocomplete="email" required aria-label="Your email">' +
      '<input type="text" name="name" placeholder="Name (optional)" maxlength="60" aria-label="Name (optional)">' +
      '<select name="who" aria-label="Student or parent"><option>Student</option><option>Parent</option></select>' +
      '<input class="es-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<label class="es-c es-full"><input type="checkbox" name="consent"> Yes, email me the checklist and official MHT-CET 2027 updates from Yash Aradhye – MHT CET Saarthi.</label>' +
      '<button class="es-full" type="submit">Email me the checklist</button><p class="es-msg es-full" role="status"></p></form>';
    var anchor = d.getElementById('faq') || d.getElementById('next-step');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
    else { var m = d.querySelector('article, main'); if (!m) return; m.appendChild(box); }
    var f = box.querySelector('form'), msg = box.querySelector('.es-msg'), btn = box.querySelector('button');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); msg.className = 'es-msg es-full'; msg.textContent = '';
      var email = f.email.value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) { msg.className += ' err'; msg.textContent = 'Please enter a valid email.'; return; }
      if (!f.consent.checked) { msg.className += ' err'; msg.textContent = 'Please tick the box so we can email you.'; return; }
      btn.disabled = true; msg.textContent = 'Sending…';
      var data = { action: 'subscribe', email: email, name: f.name.value.trim(), who: f.who.value, consent: true, website: f.website.value, page: location.pathname };
      fetch(SCRIPT, { method: 'POST', body: JSON.stringify(data) }).then(function (r) { return r.json(); }).then(function (j) {
        btn.disabled = false;
        if (j.ok) {
          f.outerHTML = '<p class="es-msg"><b>✅ Done!</b> ' + (j.already ? 'You are already on the list.' : 'Check your inbox (and Promotions/Spam) for the checklist email.') + '</p>';
          try { (w.dataLayer = w.dataLayer || []).push({ event: 'email_signup', page: location.pathname }); } catch (x) {}
        } else { msg.className += ' err'; msg.textContent = j.error || 'Something went wrong. Please try again.'; }
      }).catch(function () { btn.disabled = false; msg.className += ' err'; msg.textContent = 'Network problem. Please try again.'; });
    });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', go); else go();
})(window, document);
