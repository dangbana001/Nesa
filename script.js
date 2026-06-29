function updateProgress() {
const checks = document.querySelectorAll(’.decl-check’);
const filled = […checks].filter(c => c.checked).length;
const total = checks.length;
const pct = Math.round((filled / total) * 100);
document.getElementById(‘progressFill’).style.width = pct + ‘%’;
}

function addNominee(btn) {
const card = btn.closest(’.category-card’);
const slots = card.querySelectorAll(’.slot-status’);
for (let s of slots) {
if (s.textContent === ‘Not added’) {
s.textContent = ‘Added ✓’;
s.style.color = ‘#27a85f’;
s.style.fontWeight = ‘600’;
break;
}
}
}

function clearForm() {
if (confirm(‘Clear all form data?’)) {
document.querySelectorAll(’.field-input’).forEach(i => i.value = ‘’);
document.querySelectorAll(’.field-select’).forEach(s => s.selectedIndex = 0);
document.querySelectorAll(’.decl-check’).forEach(c => c.checked = false);
document.querySelectorAll(’.slot-status’).forEach(s => {
s.textContent = ‘Not added’;
s.style.color = ‘’;
s.style.fontWeight = ‘’;
});
updateProgress();
}
}