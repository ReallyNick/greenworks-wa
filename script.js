(function () {
  var form = document.getElementById('service-form');
  var confirmBox = document.getElementById('confirm');
  var errorBox = document.getElementById('form-error');
  var summary = document.getElementById('confirm-summary');
  var nameOut = document.getElementById('confirm-name');
  var resetBtn = document.getElementById('reset-form');
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  if (!form) return;

  function addRow(label, value) {
    if (!value) return;
    var dt = document.createElement('dt');
    dt.textContent = label;
    var dd = document.createElement('dd');
    dd.textContent = value;
    summary.appendChild(dt);
    summary.appendChild(dd);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var required = ['name', 'phone', 'service'];
    var ok = true;
    required.forEach(function (id) {
      var el = document.getElementById(id);
      var valid = el.value.trim() !== '';
      el.classList.toggle('invalid', !valid);
      el.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (!valid && ok) { el.focus(); }
      if (!valid) ok = false;
    });
    errorBox.hidden = ok;
    if (!ok) return;

    var name = document.getElementById('name').value.trim();
    var first = name.split(/\s+/)[0];
    nameOut.textContent = first ? ', ' + first : '';
    summary.textContent = '';
    addRow('Name', name);
    addRow('Phone', document.getElementById('phone').value.trim());
    addRow('City / Area', document.getElementById('city').value.trim());
    addRow('Service', document.getElementById('service').value);
    addRow('Notes', document.getElementById('notes').value.trim());

    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
  });

  resetBtn.addEventListener('click', function () {
    form.reset();
    confirmBox.hidden = true;
    form.hidden = false;
    document.getElementById('name').focus();
  });
})();
