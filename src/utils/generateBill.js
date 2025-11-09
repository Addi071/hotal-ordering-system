import { formatCurrency } from './formatCurrency';
import { brandConfig } from './brandConfig';

export function generateBill(order) {
  const billHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bill - ${brandConfig.name}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Arial', sans-serif;
      padding: 20px;
      background: #fff;
      color: #1F2937;
    }
    .bill-container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      padding: 30px;
      border: 1px solid #e5e7eb;
    }
    .header {
      text-align: center;
      border-bottom: 2px solid #7C3AED;
      padding-bottom: 20px;
      margin-bottom: 20px;
    }
    .header h1 {
      color: #7C3AED;
      font-size: 28px;
      margin-bottom: 10px;
    }
    .header p {
      color: #6b7280;
      font-size: 14px;
    }
    .section {
      margin-bottom: 20px;
    }
    .section-title {
      font-size: 16px;
      font-weight: bold;
      color: #1F2937;
      margin-bottom: 10px;
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 5px;
    }
    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 5px 0;
      font-size: 14px;
    }
    .info-label {
      color: #6b7280;
      font-weight: 500;
    }
    .info-value {
      color: #1F2937;
      font-weight: 600;
    }
    .items-table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
    }
    .items-table th {
      background: #f9fafb;
      padding: 10px;
      text-align: left;
      font-size: 12px;
      color: #6b7280;
      border-bottom: 2px solid #e5e7eb;
    }
    .items-table td {
      padding: 10px;
      font-size: 14px;
      border-bottom: 1px solid #f3f4f6;
    }
    .items-table tr:last-child td {
      border-bottom: none;
    }
    .text-right {
      text-align: right;
    }
    .summary {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 2px solid #e5e7eb;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      font-size: 14px;
    }
    .summary-row.total {
      font-size: 18px;
      font-weight: bold;
      color: #7C3AED;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 2px solid #e5e7eb;
    }
    .footer {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
    }
    .notes {
      margin-top: 15px;
      padding: 10px;
      background: #f9fafb;
      border-radius: 5px;
      font-size: 13px;
      color: #4b5563;
    }
    @media print {
      body {
        padding: 0;
      }
      .bill-container {
        border: none;
        padding: 20px;
      }
    }
  </style>
</head>
<body>
  <div class="bill-container">
    <div class="header">
      <h1>${brandConfig.name}</h1>
      <p>${brandConfig.address}</p>
      <p>Phone: ${brandConfig.phone} | WhatsApp: ${brandConfig.phone}</p>
    </div>

    <div class="section">
      <div class="section-title">Order Details</div>
      <div class="info-row">
        <span class="info-label">Order Date:</span>
        <span class="info-value">${new Date(order.timestamp).toLocaleString('en-IN', { 
          day: '2-digit', 
          month: 'short', 
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Customer Name:</span>
        <span class="info-value">${order.customer.name}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Phone:</span>
        <span class="info-value">${order.customer.phone}</span>
      </div>
      ${order.customer.address ? `
      <div class="info-row">
        <span class="info-label">Address:</span>
        <span class="info-value">${order.customer.address}</span>
      </div>
      ` : ''}
      <div class="info-row">
        <span class="info-label">Payment Method:</span>
        <span class="info-value">${order.customer.payment}</span>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Order Items</div>
      <table class="items-table">
        <thead>
          <tr>
            <th>Item</th>
            <th class="text-right">Qty</th>
            <th class="text-right">Price</th>
            <th class="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          ${order.cart.items.map((item, idx) => `
            <tr>
              <td>${item.name}</td>
              <td class="text-right">${item.qty}</td>
              <td class="text-right">${formatCurrency(item.price)}</td>
              <td class="text-right">${formatCurrency(item.price * item.qty)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <div class="summary">
      <div class="summary-row">
        <span>Subtotal:</span>
        <span>${formatCurrency(order.cart.subtotal)}</span>
      </div>
      
      ${order.charges.packaging > 0 ? `
      <div class="summary-row">
        <span>Serving:</span>
        <span>${formatCurrency(order.charges.packaging)}</span>
      </div>
      ` : ''}
      <div class="summary-row total">
        <span>Grand Total:</span>
        <span>${formatCurrency(order.grandTotal)}</span>
      </div>
    </div>

    ${order.customer.notes ? `
    <div class="notes">
      <strong>Special Notes:</strong> ${order.customer.notes}
    </div>
    ` : ''}

    <div class="footer">
      <p>Thank you for your order!</p>
      <p>${brandConfig.hours}</p>
      <p style="margin-top: 10px;">This is a computer-generated bill.</p>
    </div>
  </div>
</body>
</html>
  `;

  return billHTML;
}

export function downloadBill(order) {
  const billHTML = generateBill(order);
  const blob = new Blob([billHTML], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Bill_${brandConfig.name}_${new Date(order.timestamp).toISOString().split('T')[0]}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function printBill(order) {
  const billHTML = generateBill(order);
  const printWindow = window.open('', '_blank');
  printWindow.document.write(billHTML);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.print();
  };
}

