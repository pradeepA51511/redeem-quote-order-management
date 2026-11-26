import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { formatCurrency, formatDate } from './formatters';

export function generateQuotePDF(quote, settings) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Colors
  const primaryGreen = [21, 128, 61]; // #15803d
  const darkSlate = [30, 41, 59];
  const mutedGray = [100, 116, 139];

  // Header Banner
  doc.setFillColor(...primaryGreen);
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Company Name & Tagline
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(settings.companyName || 'REDEEM INDUSTRY', 14, 12);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(settings.tagline || 'Biodegradable Bag & Eco-Cover Manufacturer', 14, 18);
  doc.text('GSTIN: ' + (settings.gstin || '36AABCR1234F1Z8'), 14, 23);

  // Top Right Contact
  doc.setFontSize(8);
  doc.text('Factory: Plot 186, IDA Rampur, Hanumakonda, TS 506003', pageWidth - 14, 11, { align: 'right' });
  doc.text('Phones: ' + (settings.phones ? settings.phones.join(', ') : '+91 86393 78843'), pageWidth - 14, 16, { align: 'right' });
  doc.text('Email: info@redeemindustry.com | Web: redeemindustry.com', pageWidth - 14, 21, { align: 'right' });

  // Quotation Title
  doc.setTextColor(...darkSlate);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('ESTIMATE / PROFORMA QUOTATION', 14, 40);

  // Quote Info Block (Right)
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(`Quotation No: ${quote.id}`, pageWidth - 14, 38, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...mutedGray);
  doc.text(`Date of Issue: ${formatDate(quote.createdAt)}`, pageWidth - 14, 43, { align: 'right' });

  const validityDays = settings.quoteValidityDays || 15;
  const validUntil = new Date(new Date(quote.createdAt).getTime() + validityDays * 24 * 60 * 60 * 1000);
  doc.text(`Valid Until: ${formatDate(validUntil)} (${validityDays} Days)`, pageWidth - 14, 48, { align: 'right' });

  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.5);
  doc.line(14, 52, pageWidth - 14, 52);

  // Customer / Bill-To Info Block
  doc.setTextColor(...darkSlate);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('BILLED TO / CUSTOMER DETAILS:', 14, 58);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);

  const customerName = quote.customer?.name || 'Customer';
  const customerCompany = quote.customer?.company ? `${quote.customer.company}` : '';
  const customerPhone = quote.customer?.phone ? `Phone: +91 ${quote.customer.phone}` : '';
  const customerEmail = quote.customer?.email ? `Email: ${quote.customer.email}` : '';
  const customerCity = quote.customer?.city ? `City/Region: ${quote.customer.city}, Telangana` : '';

  let currY = 64;
  doc.text(customerName, 14, currY);
  if (customerCompany) {
    currY += 5;
    doc.text(customerCompany, 14, currY);
  }
  if (customerCity) {
    currY += 5;
    doc.text(customerCity, 14, currY);
  }
  if (customerPhone || customerEmail) {
    currY += 5;
    doc.text([customerPhone, customerEmail].filter(Boolean).join('  |  '), 14, currY);
  }

  // Specifications Box (Right side of Customer Details)
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(pageWidth / 2 + 5, 54, pageWidth / 2 - 19, 28, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...darkSlate);
  doc.text('Requirement Specs:', pageWidth / 2 + 8, 60);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Primary Category: ${quote.product || 'Packaging'}`, pageWidth / 2 + 8, 65);
  doc.text(`Size Specification: ${quote.size || 'Standard'}`, pageWidth / 2 + 8, 70);
  doc.text(`Custom Printing: ${quote.customPrinting ? 'Yes (Custom Artwork)' : 'No (Plain Film)'}`, pageWidth / 2 + 8, 75);
  if (quote.neededBy) {
    doc.text(`Delivery Required By: ${formatDate(quote.neededBy)}`, pageWidth / 2 + 8, 80);
  }

  // Items Table
  const tableRows = (quote.items || []).map((item, index) => {
    const rate = Number(item.rate) || 0;
    const qty = Number(item.qty) || 0;
    const total = rate * qty;
    return [
      index + 1,
      item.product || quote.product,
      item.size || quote.size,
      qty,
      `₹${rate.toFixed(2)}`,
      `₹${total.toFixed(2)}`
    ];
  });

  // If no items yet, provide quote requirement as row
  if (tableRows.length === 0) {
    tableRows.push([
      1,
      `${quote.product} (${quote.customPrinting ? 'Printed' : 'Plain'})`,
      quote.size,
      `${quote.quantity} ${quote.unit}`,
      'To be finalized',
      'Pending'
    ]);
  }

  doc.autoTable({
    startY: 88,
    head: [['#', 'Item Description', 'Size / Spec', 'Quantity', 'Unit Rate', 'Amount']],
    body: tableRows,
    theme: 'grid',
    headStyles: {
      fillColor: primaryGreen,
      textColor: 255,
      fontSize: 9,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 8.5,
      cellPadding: 3.5,
      textColor: [30, 41, 59]
    },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center' },
      1: { cellWidth: 65 },
      2: { cellWidth: 40 },
      3: { cellWidth: 20, halign: 'right' },
      4: { cellWidth: 25, halign: 'right' },
      5: { cellWidth: 30, halign: 'right' }
    }
  });

  const finalY = doc.lastAutoTable.finalY + 6;

  // Calculation Summary Box (Right aligned)
  const subtotal = (quote.items || []).reduce((acc, curr) => acc + (curr.qty * curr.rate), 0);
  const discountAmount = (subtotal * (quote.discount || 0)) / 100;
  const taxable = subtotal - discountAmount;
  const gstAmount = (taxable * (quote.gst || 18)) / 100;
  const grandTotal = quote.total || (taxable + gstAmount);

  const calcX = pageWidth - 75;
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');

  doc.text('Subtotal:', calcX, finalY);
  doc.text(formatCurrency(subtotal), pageWidth - 14, finalY, { align: 'right' });

  doc.text(`Discount (${quote.discount || 0}%):`, calcX, finalY + 5);
  doc.text(`- ${formatCurrency(discountAmount)}`, pageWidth - 14, finalY + 5, { align: 'right' });

  doc.text(`GST (${quote.gst || 18}%):`, calcX, finalY + 10);
  doc.text(`+ ${formatCurrency(gstAmount)}`, pageWidth - 14, finalY + 10, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryGreen);
  doc.text('Grand Total:', calcX, finalY + 17);
  doc.text(formatCurrency(grandTotal), pageWidth - 14, finalY + 17, { align: 'right' });

  // Terms and Conditions
  doc.setTextColor(...darkSlate);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Standard Terms & Conditions:', 14, finalY + 28);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...mutedGray);

  const terms = settings.termsAndConditions || [
    "Quotation valid for 15 days from issue date.",
    "50% advance along with confirmed purchase order; balance prior to dispatch.",
    "Delivery timeline: 7 to 10 days from receipt of advance and artwork approval.",
    "Biodegradable certification CPCB compliant batch report will accompany shipment."
  ];

  let termY = finalY + 33;
  terms.forEach((term, i) => {
    doc.text(`${i + 1}. ${term}`, 14, termY);
    termY += 4.5;
  });

  // Authorized Signatory
  const sigY = Math.max(termY + 8, pageHeight - 35);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...darkSlate);
  doc.text('For REDEEM INDUSTRY', pageWidth - 14, sigY, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Authorized Signatory / Plant Sales Head', pageWidth - 14, sigY + 12, { align: 'right' });

  // Footer Note
  doc.setFillColor(241, 245, 249);
  doc.rect(0, pageHeight - 12, pageWidth, 12, 'F');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('This is a computer-generated commercial estimate generated via RQOMS System. CPCB Certified Compostable Plastic Alternative.', pageWidth / 2, pageHeight - 5, { align: 'center' });

  // Save/Download PDF
  doc.save(`Redeem_Quotation_${quote.id}.pdf`);
}
