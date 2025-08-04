const form = document.getElementById('jsonForm');
const output = document.getElementById('jsonOutput');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();

  const res = await fetch('/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ firstName, lastName })
  });

  if (res.ok) {
    form.reset();
    alert('Entry added!');
  } else {
    alert('Error saving entry');
  }
});

document.getElementById('displayBtn').addEventListener('click', async () => {
  const res = await fetch('/data');
  const data = await res.json();
  output.textContent = JSON.stringify(data, null, 2);
});
