// Sends waitlist signups to Sender's public form endpoint (the same one Sender's own embed script posts to),
// so the page keeps its own coupon design. Without JavaScript the form falls back to Sender's hosted form page.
document.querySelectorAll('form[data-sender-form]').forEach(function (form) {
  var btn = form.querySelector('button[type=submit]');
  var error = form.querySelector('.form-error');
  form.addEventListener('submit', function (e) {
    e.preventDefault(); // runs only after the browser's own checks (valid email, ticked box) pass
    btn.disabled = true;
    error.hidden = true;
    fetch('https://stats.sender.net/forms/' + form.dataset.senderForm + '/subscribe', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: form.email.value, site_visit: true, url: location.href })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data.success) throw new Error(data.message);
        location.href = '/welcome.html';
      })
      .catch(function () {
        error.hidden = false;
        btn.disabled = false;
      });
  });
});
