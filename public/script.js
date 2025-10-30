document.getElementById('paymentForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const phoneNumber = document.getElementById('phoneNumber').value;
    const amount = document.getElementById('amount').value;
    const resultDiv = document.getElementById('result');

    // Basic validation
    if (!phoneNumber.match(/^254\d{9}$/)) {
        showResult('Please enter a valid phone number in format 254XXXXXXXXX', 'error');
        return;
    }

    if (amount < 1) {
        showResult('Amount must be at least 1 KES', 'error');
        return;
    }

    // Show loading
    showResult('Processing payment...', 'success');

    try {
        const response = await fetch('/stkpush', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                phoneNumber: phoneNumber,
                amount: parseInt(amount)
            })
        });

        const data = await response.json();

        if (response.ok) {
            showResult(`Payment initiated successfully! Check your phone for the STK push. Response: ${JSON.stringify(data)}`, 'success');
        } else {
            showResult(`Payment failed: ${data.error}`, 'error');
        }
    } catch (error) {
        showResult('Network error. Please try again.', 'error');
        console.error('Error:', error);
    }
});

function showResult(message, type) {
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = message;
    resultDiv.className = type;
    resultDiv.style.display = 'block';
}