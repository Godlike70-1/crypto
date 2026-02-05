const checkoutForm = document.getElementById('checkoutForm');
checkoutForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const card = document.getElementById('card').value;
  const pin = document.getElementById('pin').value;
  const publicKey = await getPublicKey();
  const encryptedCard = await encryptWithRsa(publicKey, card);
  const response = await fetch('/api/checkout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ name, encryptedCard, pin })
  });
  const data = await response.json();
  if (data.message) {
    alert('Checkout successful');
  } else {
    alert('Checkout failed');
  }
});