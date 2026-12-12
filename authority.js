/* Playable authority picker (jumpcloud.html, Fig 2). Fictional data. */
(function () {
  var out = document.getElementById('auth-out');
  if (!out) return;
  var T = {
    cloud: ['The cloud directory', 'Users and passwords are created and changed in the cloud, and synced out to Active Directory.'],
    ad: ['Active Directory', 'Users and passwords stay in Active Directory and are synced to the cloud. Organisations with strict password rules often need this.'],
    both: ['Both', 'Two-way sync: users and passwords can be changed on either side.']
  };
  function show(v) {
    out.textContent = '';
    out.appendChild(document.createTextNode('Source of truth → '));
    var b = document.createElement('b'); b.textContent = T[v][0]; out.appendChild(b);
    var s = document.createElement('span'); s.textContent = T[v][1]; out.appendChild(s);
  }
  var inputs = document.querySelectorAll('.authority input[name="auth"]');
  inputs.forEach(function (i) { i.addEventListener('change', function () { show(i.value); }); });
  var on = document.querySelector('.authority input[name="auth"]:checked');
  show(on ? on.value : 'cloud');
})();
