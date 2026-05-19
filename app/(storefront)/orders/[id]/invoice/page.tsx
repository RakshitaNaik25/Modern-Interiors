import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import React from 'react';

export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const orderId = parseInt(id);
  if (isNaN(orderId)) notFound();

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true }
  });

  if (!order) notFound();

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '40px', backgroundColor: '#fff', boxShadow: '0 0 20px rgba(0,0,0,0.05)', color: '#333', fontFamily: 'sans-serif' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #eaeaea', paddingBottom: '20px', marginBottom: '30px' }}>
        <div>
          <h1 style={{ margin: 0, color: '#1C2B2D', fontSize: '24px', letterSpacing: '2px' }}>MODERN INTERIORS</h1>
          <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>Gokul Rd, near Ganesh Temple,<br/>Ravi Nagar, Basaveshwar Nagar,<br/>Hubli, Karnataka 580030</p>
          <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>Phone: +91 9019843559</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <h2 style={{ margin: 0, color: '#1C2B2D', fontSize: '28px', textTransform: 'uppercase' }}>Invoice</h2>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', fontWeight: 'bold' }}>Order #ORD-{order.id.toString().padStart(4, '0')}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>Status: {order.status}</p>
        </div>
      </div>

      {/* Bill To */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '5px', color: '#1C2B2D', textTransform: 'uppercase', fontSize: '14px' }}>Bill To:</h3>
        <p style={{ margin: '10px 0 5px 0', fontWeight: 'bold', fontSize: '16px' }}>{order.customerName}</p>
        <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#555' }}>{order.customerAddress}</p>
        <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#555' }}>Phone: {order.customerPhone}</p>
        <p style={{ margin: '0', fontSize: '14px', color: '#555' }}>Email: {order.customerEmail}</p>
      </div>

      {/* Items Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f9f9f9', borderBottom: '1px solid #ddd' }}>
            <th style={{ padding: '12px', textAlign: 'left', color: '#1C2B2D', fontSize: '14px' }}>Item Description</th>
            <th style={{ padding: '12px', textAlign: 'center', color: '#1C2B2D', fontSize: '14px' }}>Qty</th>
            <th style={{ padding: '12px', textAlign: 'right', color: '#1C2B2D', fontSize: '14px' }}>Unit Price</th>
            <th style={{ padding: '12px', textAlign: 'right', color: '#1C2B2D', fontSize: '14px' }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item, index) => (
            <tr key={item.id} style={{ borderBottom: '1px solid #eaeaea' }}>
              <td style={{ padding: '12px', fontSize: '14px' }}>{item.name}</td>
              <td style={{ padding: '12px', textAlign: 'center', fontSize: '14px' }}>{item.quantity}</td>
              <td style={{ padding: '12px', textAlign: 'right', fontSize: '14px' }}>₹{item.price.toLocaleString('en-IN')}</td>
              <td style={{ padding: '12px', textAlign: 'right', fontSize: '14px' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <table style={{ width: '300px' }}>
          <tbody>
            <tr>
              <td style={{ padding: '8px', fontSize: '14px', color: '#666', textAlign: 'right' }}>Subtotal:</td>
              <td style={{ padding: '8px', fontSize: '14px', fontWeight: 'bold', textAlign: 'right' }}>₹{order.totalAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', fontSize: '14px', color: '#666', textAlign: 'right', borderBottom: '1px solid #eaeaea' }}>Shipping:</td>
              <td style={{ padding: '8px', fontSize: '14px', fontWeight: 'bold', textAlign: 'right', borderBottom: '1px solid #eaeaea' }}>₹0</td>
            </tr>
            <tr>
              <td style={{ padding: '12px 8px', fontSize: '18px', color: '#1C2B2D', fontWeight: 'bold', textAlign: 'right' }}>Total:</td>
              <td style={{ padding: '12px 8px', fontSize: '18px', color: '#1C2B2D', fontWeight: 'bold', textAlign: 'right' }}>₹{order.totalAmount.toLocaleString('en-IN')}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Print Button (Hides when printing) */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          .no-print { display: none !important; }
          body { background-color: #fff; }
        }
      `}} />
      <div className="no-print" style={{ textAlign: 'center', marginTop: '40px' }}>
        <button 
          onClick={() => window.print()} 
          style={{ padding: '12px 24px', backgroundColor: '#1C2B2D', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase' }}
        >
          Print / Download PDF
        </button>
      </div>

    </div>
  );
}
