import { QRCodeCanvas } from 'qrcode.react';

const QRDownloadDisplay = () => {
  const qrValue = `${window.location.origin}/menu%20card.pdf`;
  return (
    <div style={{ textAlign: 'center', marginTop: 40 }}>
      <h2>Now you can check the Menu</h2>
      <QRCodeCanvas value={qrValue} size={256} />
      <p style={{ marginTop: 20 }}>Scan this QR code with your phone to instantly download the menu PDF.</p>
    </div>
  );
};

export default QRDownloadDisplay;
