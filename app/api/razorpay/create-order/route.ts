import { NextResponse } from 'next/server';
import { razorpay } from '@/lib/razorpay';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();
    const { amount, items, customerDetails } = body;

    if (!amount || !items || !customerDetails) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Create a new Razorpay Order
    const options = {
      amount: Math.round(amount * 100), // amount in the smallest currency unit (paise for INR)
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Save the pending order to our database
    const newOrder = await prisma.order.create({
      data: {
        customerName: customerDetails.name,
        customerEmail: customerDetails.email,
        customerPhone: customerDetails.phone,
        customerAddress: customerDetails.address,
        totalAmount: amount,
        status: 'Pending Verification',
        paymentMethod: 'Razorpay',
        razorpayOrderId: razorpayOrder.id,
        items: {
          create: items.map((item: any) => ({
            productId: item.id || 1,
            name: item.name,
            price: item.price,
            quantity: item.quantity
          }))
        }
      }
    });

    return NextResponse.json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      dbOrderId: newOrder.id,
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error);
    return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
  }
}
