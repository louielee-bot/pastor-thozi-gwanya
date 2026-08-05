(function () {
  function showMessage(form, text, ok) {
    var existing = form.querySelector('.crm-message');
    if (!existing) {
      existing = document.createElement('div');
      existing.className = 'crm-message';
      existing.style.cssText = 'margin-top:10px;font-family:Lora,serif;font-size:13px;line-height:1.5;';
      form.appendChild(existing);
    }
    existing.textContent = text;
    existing.style.color = ok ? '#54724c' : '#a44b3f';
  }
  function submitForm(form) {
    var email = form.querySelector('input[type="email"]');
    var textInputs = form.querySelectorAll('input[type="text"]');
    var textarea = form.querySelector('textarea');
    var contact = Boolean(textarea);
    var emailValue = email ? email.value.trim() : '';
    var name = contact && textInputs[0] ? textInputs[0].value.trim() : '';
    var message = contact && textarea ? textarea.value.trim() : '';
    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      showMessage(form, 'Please enter a valid email address.', false);
      return;
    }
    if (contact && (!name || !message)) {
      showMessage(form, 'Please complete your name and message.', false);
      return;
    }
    var text = contact
      ? 'Hello Pastor Thozi, my name is ' + name + '. My email is ' + emailValue + '. ' + message
      : 'Hello Pastor Thozi, I would like to stay in the story. My email is ' + emailValue + '.';
    window.open('https://wa.me/27726284552?text=' + encodeURIComponent(text), '_blank', 'noopener');
    form.reset();
    showMessage(form, 'This backup page has opened WhatsApp so your enquiry is not lost. The live CRM is on the Zo site.', true);
  }
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      submitForm(form);
    });
  });
})();
