import { NextRequest, NextResponse } from 'next/server';
import { Webhook } from 'svix';
import { syncUserWithWooCommerce } from '@/lib/woocommerce';

const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET || '';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.text();
    const headers = Object.fromEntries(req.headers.entries());
    
    const wh = new Webhook(WEBHOOK_SECRET);
    const evt = wh.verify(payload, headers) as {
      type: string;
      data: {
        id: string;
        email_addresses: Array<{ email_address: string }>;
        first_name?: string;
        last_name?: string;
        phone_numbers: Array<{ phone_number: string }>;
      };
    };

    const { type, data } = evt;

    switch (type) {
      case 'user.created':
        // Создание пользователя в WooCommerce при регистрации в Clerk
        try {
          const clerkUser = {
            emailAddresses: data.email_addresses.map((email: { email_address: string }) => ({
              emailAddress: email.email_address
            })),
            firstName: data.first_name,
            lastName: data.last_name,
            phoneNumbers: data.phone_numbers.map((phone: { phone_number: string }) => ({
              phoneNumber: phone.phone_number
            }))
          };
          await syncUserWithWooCommerce(clerkUser);
          console.log('User synced with WooCommerce:', data.id);
        } catch (error) {
          console.error('Failed to sync user with WooCommerce:', error);
        }
        break;

      case 'user.updated':
        // Обновление пользователя в WooCommerce
        try {
          const clerkUser = {
            emailAddresses: data.email_addresses.map((email: { email_address: string }) => ({
              emailAddress: email.email_address
            })),
            firstName: data.first_name,
            lastName: data.last_name,
            phoneNumbers: data.phone_numbers.map((phone: { phone_number: string }) => ({
              phoneNumber: phone.phone_number
            }))
          };
          await syncUserWithWooCommerce(clerkUser);
          console.log('User updated in WooCommerce:', data.id);
        } catch (error) {
          console.error('Failed to update user in WooCommerce:', error);
        }
        break;

      case 'user.deleted':
        // Удаление пользователя из WooCommerce (опционально)
        console.log('User deleted from Clerk:', data.id);
        break;

      default:
        console.log('Unhandled webhook event:', type);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook verification failed' },
      { status: 400 }
    );
  }
}
