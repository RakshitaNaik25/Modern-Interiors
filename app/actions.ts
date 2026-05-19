'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import prisma from '@/lib/prisma';

// ── DB Health Check ──────────────────────────────────────────
export async function checkDbStatus(): Promise<{ connected: boolean; mode: 'postgresql' | 'json'; latencyMs?: number }> {
  const start = Date.now();
  try {
    await Promise.race([
      prisma.$queryRaw`SELECT 1`,
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000)),
    ]);
    return { connected: true, mode: 'postgresql', latencyMs: Date.now() - start };
  } catch {
    return { connected: false, mode: 'json' };
  }
}

// ── Admin Auth ───────────────────────────────────────────────
export async function adminLogin(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin';
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin';

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set('admin_session', 'true', {
      httpOnly: true, path: '/', maxAge: 60 * 60 * 24,
    });
    redirect('/admin');
  } else {
    return { error: 'Invalid credentials. Access Denied.' };
  }
}

export async function adminLogout() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
  redirect('/admin/login');
}

// ── Categories ───────────────────────────────────────────────
export async function getCategories() {
  try {
    return await prisma.category.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { name: 'asc' },
    });
  } catch (error) {
    console.error('getCategories error:', error);
    return [];
  }
}

export async function getCategoryBySlug(slug: string) {
  try {
    return await prisma.category.findUnique({
      where: { slug },
    });
  } catch (error) {
    return null;
  }
}

// ── Products ─────────────────────────────────────────────────
export async function getProducts(categoryId?: number) {
  try {
    return await prisma.product.findMany({
      where: categoryId ? { categoryId } : {},
      include: {
        category: true,
        images: { orderBy: { id: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    console.error('getProducts error:', error);
    return [];
  }
}

export async function getProductById(id: number) {
  try {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        images: { orderBy: { id: 'asc' } },
        reviews: { orderBy: { createdAt: 'desc' } },
      },
    });
  } catch (error) {
    return null;
  }
}

export async function addProduct(formData: FormData) {
  const name = formData.get('name') as string;
  const categoryId = parseInt(formData.get('categoryId') as string);
  const price = parseInt(formData.get('price') as string);
  const rating = parseInt(formData.get('rating') as string) || 5;
  const description = formData.get('description') as string;
  const longDescription = formData.get('longDescription') as string || description;
  
  // Extract images (comma separated URLs for now in MVP)
  const imageUrlsStr = formData.get('images') as string;
  const imageUrls = imageUrlsStr ? imageUrlsStr.split(',').map(u => u.trim()) : [];

  if (!name || !price || isNaN(categoryId)) return { error: 'Missing required fields.' };

  try {
    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        rating,
        longDescription,
        categoryId,
        images: {
          create: imageUrls.map((url, index) => ({
            imageUrl: url,
            isPrimary: index === 0,
          })),
        },
      },
    });
    revalidatePath('/collections');
    revalidatePath(`/collections/${categoryId}`); // Revalidate category specific path
    revalidatePath('/admin/products');
    return { success: true, productId: product.id };
  } catch (error) {
    console.error('addProduct error:', error);
    return { error: 'Failed to save product.' };
  }
}

export async function deleteProduct(id: number) {
  try {
    await prisma.product.delete({ where: { id } });
    revalidatePath('/collections');
    revalidatePath('/admin/products');
    return { success: true };
  } catch (error) {
    return { error: 'Failed to delete product.' };
  }
}

// ── Orders ───────────────────────────────────────────────────
export async function getOrders() {
  try {
    return await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  } catch {
    return [];
  }
}

export async function updateOrderStatus(formData: FormData) {
  const orderId = parseInt(formData.get('orderId') as string);
  const status = formData.get('status') as string;

  if (isNaN(orderId) || !status) return;

  try {
    await prisma.order.update({
      where: { id: orderId },
      data: { status }
    });
    revalidatePath('/admin/orders');
  } catch (error) {
    console.error('Failed to update order status', error);
  }
}

export async function createOrder(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const address = formData.get('address') as string;
  const transactionId = formData.get('transactionId') as string;
  const cartItemsStr = formData.get('cartItems') as string;
  const cartTotalStr = formData.get('cartTotal') as string;

  if (!name || !email || !phone || !address || !transactionId || !cartItemsStr || !cartTotalStr) {
    return { error: 'Missing required fields.' };
  }

  try {
    const items = JSON.parse(cartItemsStr);
    const totalAmount = parseInt(cartTotalStr, 10);

    const order = await prisma.order.create({
      data: {
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        customerAddress: address,
        totalAmount,
        status: 'Pending Verification',
        paymentMethod: 'UPI QR',
        razorpayPaymentId: transactionId, // Storing UTR here for now
        items: {
          create: items.map((item: any) => ({
            productId: !isNaN(parseInt(item.id, 10)) ? parseInt(item.id, 10) : 1, // Fallback to product ID 1 for static items
            name: item.name,
            price: item.price,
            quantity: item.quantity
          }))
        }
      }
    });

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error('createOrder error:', error);
    return { error: 'Failed to create order.' };
  }
}

// ── Seeding ──────────────────────────────────────────────────
export async function seedInitialData() {
  const categories = [
    { name: 'TV Unit', slug: 'tv-unit' },
    { name: 'Blinds', slug: 'blinds' },
    { name: 'Sofa', slug: 'sofa' },
    { name: 'Curtains', slug: 'curtains' },
    { name: 'Bedroom Interiors', slug: 'bedroom-interiors' },
  ];

  try {
    for (const cat of categories) {
      await prisma.category.upsert({
        where: { slug: cat.slug },
        update: {},
        create: {
          name: cat.name,
          slug: cat.slug,
          image: `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800`,
        },
      });
    }
    return { success: true };
  } catch (error) {
    console.error('Seed error:', error);
    return { error: 'Failed to seed categories.' };
  }
}
// ── Inquiries ────────────────────────────────────────────────
export async function submitInquiry(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const message = formData.get('message') as string;
  const productLink = formData.get('productLink') as string;

  if (!name || !phone || !message) return { error: 'Missing required fields.' };

  try {
    await prisma.inquiry.create({
      data: { name, email, phone, message, productLink },
    });
    revalidatePath('/admin/inquiries');
    return { success: true };
  } catch (error) {
    console.error('submitInquiry error:', error);
    return { error: 'Failed to send inquiry.' };
  }
}

export async function getInquiries() {
  try {
    return await prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });
  } catch {
    return [];
  }
}

export async function submitReview(formData: FormData) {
  const orderId = parseInt(formData.get('orderId') as string);
  const customerName = formData.get('customerName') as string;
  const customerPhone = formData.get('customerPhone') as string;
  const reviewsStr = formData.get('reviews') as string;

  if (isNaN(orderId) || !reviewsStr) return { error: 'Missing required fields.' };

  try {
    const reviews = JSON.parse(reviewsStr);
    
    // Create all reviews
    await Promise.all(reviews.map((rev: any) => 
      prisma.review.create({
        data: {
          rating: rev.rating,
          comment: rev.comment,
          customerName,
          productId: rev.productId,
          orderId
        }
      })
    ));

    return { success: true };
  } catch (error) {
    console.error('submitReview error:', error);
    return { error: 'Failed to submit review.' };
  }
}

export async function sendOtp(formData: FormData) {
  const email = formData.get('email') as string;
  if (!email) return { error: 'Email is required' };

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return { error: 'No account found with this email' };

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Delete any existing OTPs for this email to simulate upsert
    await prisma.passwordResetOtp.deleteMany({ where: { email } });

    // Store in DB
    await prisma.passwordResetOtp.create({
      data: { email, otp, expiresAt }
    });

    // Simulate sending email by logging to console
    console.log(`\n\n=== DEMO OTP ===\nEmail: ${email}\nOTP: ${otp}\n================\n\n`);

    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to send OTP' };
  }
}

import bcrypt from 'bcryptjs';

export async function resetPassword(formData: FormData) {
  const email = formData.get('email') as string;
  const otp = formData.get('otp') as string;
  const newPassword = formData.get('newPassword') as string;

  if (!email || !otp || !newPassword) return { error: 'All fields are required' };

  try {
    const record = await prisma.passwordResetOtp.findFirst({ 
      where: { email },
      orderBy: { createdAt: 'desc' }
    });
    
    if (!record) return { error: 'Invalid or expired OTP' };
    
    if (record.otp !== otp || record.expiresAt < new Date()) {
      return { error: 'Invalid or expired OTP' };
    }

    // Update password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword }
    });

    // Delete OTP record
    await prisma.passwordResetOtp.deleteMany({ where: { email } });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to reset password' };
  }
}
