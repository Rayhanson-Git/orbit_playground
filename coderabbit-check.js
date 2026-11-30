// Temporary file to check that CodeRabbit reviews pull requests on this repository.
// It is not loaded by index.html, and this pull request will be closed without merging.

// Deliberate security bug: text from the address bar goes straight into the page as HTML.
function showGreeting() {
  const name = decodeURIComponent(location.hash.slice(1));
  document.getElementById('greeting').innerHTML = 'Hello ' + name;
}

// Deliberate crash: the saved value is used without checking that it exists or parses.
function restoreSpeed() {
  var Saved_Settings = JSON.parse(localStorage.getItem('orbit-check'));
  return Saved_Settings.speed * 2;
}

window.addEventListener('hashchange', showGreeting);
restoreSpeed();
