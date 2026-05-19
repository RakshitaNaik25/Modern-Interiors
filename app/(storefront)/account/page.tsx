import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  const orders = await prisma.order.findMany({
    where: { customerEmail: session.user?.email || '' },
    orderBy: { createdAt: 'desc' },
    include: { items: true }
  });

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
                  <div key={order.id} style={{ backgroundColor: 'var(--color-white)', padding: '2rem', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginBottom: '0.5rem' }}>ORDER ID: ORD-{order.id.toString().padStart(4, '0')}</p>
                      <p style={{ fontWeight: 500, marginBottom: '0.5rem' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                      <div style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)' }}>
                        {order.items?.map((item: any) => (
                          <div key={item.id}>{item.quantity}x {item.name}</div>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                      <p style={{ fontWeight: 500 }}>₹{order.totalAmount.toLocaleString('en-IN')}</p>
                      <span style={{ 
                        display: 'inline-block', 
                        padding: '0.3rem 0.8rem', 
                        backgroundColor: order.status === 'Pending Verification' ? '#fef7e0' : order.status === 'Completed Delivery' ? '#e6f4ea' : '#e8f0fe',
                        color: order.status === 'Pending Verification' ? '#b06000' : order.status === 'Completed Delivery' ? '#137333' : '#1a73e8',
                        fontSize: '0.75rem', 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.1em',
                        borderRadius: '4px'
                      }}>
                        {order.status}
                      </span>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <Link href={`/orders/${order.id}/invoice`} style={{ fontSize: '0.8rem', textDecoration: 'underline', color: 'var(--color-primary)' }}>
                          View Invoice
                        </Link>
                        {order.status === 'Completed Delivery' && (
                          <Link href={`/review/${order.id}`} style={{ fontSize: '0.8rem', textDecoration: 'underline', color: 'var(--color-accent)' }}>
                            Leave Review
                          </Link>
                        )}
                      </div>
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
