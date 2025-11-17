import 'server-only'
import WooCommerceRestApi from '@woocommerce/woocommerce-rest-api'

function createWoo() {
  const url = process.env.WOO_BASE_URL
  const consumerKey = process.env.WOO_CONSUMER_KEY
  const consumerSecret = process.env.WOO_CONSUMER_SECRET

  if (!url || !consumerKey || !consumerSecret) {
    throw new Error('Missing WooCommerce environment variables')
  }

  return new WooCommerceRestApi({
    url,
    consumerKey,
    consumerSecret,
    version: 'wc/v3'
  })
}

export type WooProduct = {
  id: number
  name: string
  price: string
  images?: { src: string; alt?: string }[]
  permalink?: string
}

export async function listProducts(params: Record<string, any> = {}) {
  const woo = createWoo()
  const { data } = await woo.get('products', params)
  return data as WooProduct[]
}

