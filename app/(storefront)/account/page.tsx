import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  await dbConnect();
  const orders = await Order.find({ userId: (session.user as any).id }).sort({ createdAt: -1 }).lean();

  return (
    <div style={{ paddingTop: '150px', minHeight: '80vh', backgroundColor: 'var(--color-secondary)' }}>
      <div className="container">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--color-primary)' }}>My Account</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '4rem' }}>
          <aside>
            <div style={{ backgroundColor: 'var(--color-white)', padding: '2rem', border: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Profile</h2>
              <p style={{ color: 'var(--color-gray-500)', marginBottom: '0.5rem' }}>{session.user?.name}</p>
              <p style={{ color: 'var(--color-gray-500)' }}>{session.user?.email}</p>
            </div>
          </aside>

          <main>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Order History</h2>
            {orders.length === 0 ? (
              <p style={{ color: 'var(--color-gray-500)' }}>You haven't placed any orders yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {orders.map((order: any) => (
                  <div key={order._id.toString()} style={{ backgroundColor: 'var(--color-white)', padding: '2rem', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginBottom: '0.5rem' }}>ORDER ID: {order.razorpayOrderId || order._id.toString()}</p>
                      <p style={{ fontWeight: 500 }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: 500, marginBottom: '0.5rem' }}>₹{order.totalAmount.toLocaleString('en-IN')}</p>
                      <span style={{ display: 'inline-block', padding: '0.3rem 0.8rem', backgroundColor: order.status === 'Paid' ? 'var(--color-accent)' : 'var(--color-gray-200)', color: order.status === 'Paid' ? 'white' : 'var(--color-primary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
