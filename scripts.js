function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  html.setAttribute('data-theme', currentTheme === 'light' ? 'dark' : 'light');
}

const reportCounts = JSON.parse(localStorage.getItem('reportCounts') || '{}');

function handleReport(event) {
  event.preventDefault();
  const email = document.getElementById('reportEmail').value.trim().toLowerCase();
  const reason = document.getElementById('reason').value.trim();
  if (!email || !reason) return;

  if (!reportCounts[email]) {
    reportCounts[email] = 1;
  } else {
    reportCounts[email]++;
  }

  localStorage.setItem('reportCounts', JSON.stringify(reportCounts));

  let message = `User ${email} has been reported. Total reports: ${reportCounts[email]}`;
  if (reportCounts[email] >= 3) {
    message += "\n⚠️ This user has reached the report threshold and will receive a warning.";
    // Backend email warning can be added here
  }

  document.getElementById('reportMessage').textContent = message;

  document.getElementById('reportEmail').value = '';
  document.getElementById('reason').value = '';
}
document.getElementById('location').addEventListener('blur', function() {
  const loc = this.value.trim();
  if (!loc) return;
  fetch(`estimate_price.php?location=${encodeURIComponent(loc)}`)
    .then(res => res.json())
    .then(data => {
      if (data && !data.error) {
        const suggestion = `Typical prices in ${loc}: $${Math.round(data.min_price)} - $${Math.round(data.max_price)}, average $${Math.round(data.avg_price)}.`;
        document.getElementById('priceSuggestion').textContent = suggestion;
      } else {
        document.getElementById('priceSuggestion').textContent = 'No data for this location yet.';
      }
    });
});
