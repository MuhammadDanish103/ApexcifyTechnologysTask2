const apiBase = '/api/members';
form.addEventListener('submit', async (e) => {
e.preventDefault();
const id = document.getElementById('memberId').value;
const payload = {
name: document.getElementById('name').value.trim(),
age: Number(document.getElementById('age').value) || null,
membership_type: document.getElementById('membership_type').value,
start_date: document.getElementById('start_date').value,
active: document.getElementById('active').checked
};


if (!payload.name) return alert('Name is required');


if (id) {
// update
await fetch(`${apiBase}/${id}`, {
method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)
});
} else {
// create
await fetch(apiBase, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)});
}
resetForm();
await loadAndRender();
});


// Reset
document.getElementById('resetBtn').addEventListener('click', resetForm);
function resetForm(){
document.getElementById('memberId').value = '';
form.reset();
}


// Table actions
document.querySelector('#membersTable tbody').addEventListener('click', async (e) => {
const btn = e.target.closest('button');
if (!btn) return;
const id = btn.getAttribute('data-id');
if (btn.classList.contains('edit')) {
const res = await fetch(`${apiBase}/${id}`);
const m = await res.json();
document.getElementById('memberId').value = m.id;
document.getElementById('name').value = m.name;
document.getElementById('age').value = m.age || '';
document.getElementById('membership_type').value = m.membership_type || 'Monthly';
document.getElementById('start_date').value = m.start_date || '';
document.getElementById('active').checked = !!m.active;
window.scrollTo({top:0,behavior:'smooth'});
}
if (btn.classList.contains('delete')) {
if (!confirm('Delete this member?')) return;
await fetch(`${apiBase}/${id}`, {method:'DELETE'});
await loadAndRender();
}
});


// Search
document.getElementById('search').addEventListener('input', async (e) => {
const q = e.target.value.toLowerCase();
const members = await fetchMembers();
if (!q) return renderTable(members);
const filtered = members.filter(m => (m.name||'').toLowerCase().includes(q));
renderTable(filtered);
});


// Initial load
loadAndRender();