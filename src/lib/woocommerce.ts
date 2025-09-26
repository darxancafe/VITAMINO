// WooCommerce интеграция с Clerk

const WOOCOMMERCE_URL = process.env.WOOCOMMERCE_URL || 'https://vitamino.local';
const WOOCOMMERCE_CONSUMER_KEY = process.env.WOOCOMMERCE_CONSUMER_KEY || '';
const WOOCOMMERCE_CONSUMER_SECRET = process.env.WOOCOMMERCE_CONSUMER_SECRET || '';

// Создание пользователя в WooCommerce при регистрации в Clerk
export async function createWooCommerceCustomer(userData: {
  email: string;
  firstName: string;
  lastName?: string;
  phone?: string;
}) {
  try {
    const response = await fetch(`${WOOCOMMERCE_URL}/wp-json/wc/v3/customers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(
          `${WOOCOMMERCE_CONSUMER_KEY}:${WOOCOMMERCE_CONSUMER_SECRET}`
        ).toString('base64')}`,
      },
      body: JSON.stringify({
        email: userData.email,
        first_name: userData.firstName,
        last_name: userData.lastName || '',
        billing: {
          first_name: userData.firstName,
          last_name: userData.lastName || '',
          email: userData.email,
          phone: userData.phone || '',
        },
        shipping: {
          first_name: userData.firstName,
          last_name: userData.lastName || '',
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`WooCommerce API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating WooCommerce customer:', error);
    throw error;
  }
}

// Получение заказов пользователя из WooCommerce
export async function getWooCommerceOrders(userEmail: string) {
  try {
    const response = await fetch(
      `${WOOCOMMERCE_URL}/wp-json/wc/v3/orders?customer=${userEmail}`,
      {
        headers: {
          'Authorization': `Basic ${Buffer.from(
            `${WOOCOMMERCE_CONSUMER_KEY}:${WOOCOMMERCE_CONSUMER_SECRET}`
          ).toString('base64')}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`WooCommerce API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching WooCommerce orders:', error);
    throw error;
  }
}

// Создание заказа в WooCommerce
export async function createWooCommerceOrder(orderData: {
  customerId: number;
  lineItems: Array<{
    product_id: number;
    quantity: number;
  }>;
  billing: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
  };
  shipping: {
    first_name: string;
    last_name: string;
  };
}) {
  try {
    const response = await fetch(`${WOOCOMMERCE_URL}/wp-json/wc/v3/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(
          `${WOOCOMMERCE_CONSUMER_KEY}:${WOOCOMMERCE_CONSUMER_SECRET}`
        ).toString('base64')}`,
      },
      body: JSON.stringify({
        customer_id: orderData.customerId,
        line_items: orderData.lineItems,
        billing: orderData.billing,
        shipping: orderData.shipping,
        status: 'pending',
      }),
    });

    if (!response.ok) {
      throw new Error(`WooCommerce API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating WooCommerce order:', error);
    throw error;
  }
}

// Синхронизация пользователя Clerk с WooCommerce
export async function syncUserWithWooCommerce(clerkUser: {
  emailAddresses: Array<{ emailAddress: string }>;
  firstName?: string;
  lastName?: string;
  phoneNumbers?: Array<{ phoneNumber: string }>;
}) {
  try {
    const userData = {
      email: clerkUser.emailAddresses[0].emailAddress,
      firstName: clerkUser.firstName || '',
      lastName: clerkUser.lastName || '',
      phone: clerkUser.phoneNumbers?.[0]?.phoneNumber || '',
    };

    return await createWooCommerceCustomer(userData);
  } catch (error) {
    console.error('Error syncing user with WooCommerce:', error);
    throw error;
  }
}
