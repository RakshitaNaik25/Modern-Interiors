import { NextResponse } from 'next/server';
import { razorpay } from '@/lib/razorpay';
import dbConnect from '@/lib/mongodb';
import Order from '@/models/Order';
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

    await dbConnect();

    // Create a new Razorpay Order
    const options = {
      amount: Math.round(amount * 100), // amount in the smallest currency unit (paise for INR)
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Save the pending order to our database
    const newOrder = new Order({
      userId: session?.user ? (session.user as any).id : undefined,
      customerDetails,
      items,
      totalAmount: amount,
      status: 'Pending',
      paymentMethod: 'Razorpay',
      razorpayOrderId: razorpayOrder.id,
    });

    await newOrder.save();

    return NextResponse.json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      dbOrderId: newOrder._id,
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error);
    return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
  }
}
