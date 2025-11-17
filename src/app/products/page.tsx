import Image from "next/image"
import Link from "next/link"
import { listProducts } from "@/lib/woo"

export const dynamic = "force-dynamic"

export default async function ProductsPage() {
  const hasEnv =
    !!process.env.WOO_BASE_URL &&
    !!process.env.WOO_CONSUMER_KEY &&
    !!process.env.WOO_CONSUMER_SECRET

  let products: Awaited<ReturnType<typeof listProducts>> = []
  let error: string | null = null

  if (hasEnv) {
    try {
      products = await listProducts({ per_page: 12 })
    } catch (e: any) {
      error = e?.message || 'Fout bij laden van producten'
    }
  }

  return (
    <main className="container py-10">
      <h1 className="text-2xl font-semibold mb-4">WooCommerce Producten</h1>

      {!hasEnv && (
        <p className="text-sm text-muted-foreground">
          Stel eerst je WooCommerce variabelen in (.env.local):
          WOO_BASE_URL, WOO_CONSUMER_KEY, WOO_CONSUMER_SECRET
        </p>
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {products.map((p) => (
          <li key={p.id} className="rounded-lg border p-4">
            {p.images?.[0]?.src && (
              <div className="relative aspect-square mb-3 overflow-hidden rounded-md">
                <Image
                  src={p.images[0].src}
                  alt={p.images[0].alt || p.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}
            <h2 className="font-medium leading-tight mb-1">{p.name}</h2>
            <p className="text-sm text-muted-foreground mb-2">€ {p.price}</p>
            {p.permalink && (
              <Link className="text-sm underline" href={p.permalink} target="_blank">
                Bekijk product ↗
              </Link>
            )}
          </li>
        ))}
      </ul>
    </main>
  )
}

