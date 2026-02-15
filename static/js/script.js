document.getElementById('qr-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = document.getElementById('data').value;
    try {
        const response = await fetch('/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({ data }),
        });
        if (!response.ok) {
            throw new Error('Failed to generate QR code');
        }
        const result = await response.json();
        document.getElementById('qr-image').src = result.image;
        document.getElementById('qr-container').style.display = 'block';
    } catch (error) {
        alert('Error: ' + error.message);
    }
});

document.getElementById('download-btn').addEventListener('click', () => {
    const img = document.getElementById('qr-image');
    const link = document.createElement('a');
    link.href = img.src;
    link.download = 'qrcode.png';
    link.click();
});