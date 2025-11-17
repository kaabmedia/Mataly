import Image from "next/image"
import { wpGraphql } from "@/lib/wp-graphql"
import { WebhookTestButton } from "@/components/webhook-test-button"
import { listProducts, type WooProduct } from "@/lib/woo"

export const dynamic = "force-dynamic"

type PostsQueryResult = {
  generalSettings: {
    title: string
    description: string
  }
}

export default async function HomePage() {
  let data: PostsQueryResult | null = null
  let error: string | null = null

  let products: WooProduct[] = []
  let productsError: string | null = null

  try {
    data = await wpGraphql<PostsQueryResult>({
      query: `
        query NewQuery {
          generalSettings {
            title
            description
          }
        }
      `
    })
  } catch (e: any) {
    error = e?.message ?? "Kon data niet ophalen van WPGraphQL"
  }

  try {
    products = await listProducts({ per_page: 10 })
  } catch (e: any) {
    const rawMessage = e?.message ?? "Kon producten niet ophalen van WooCommerce"
    productsError = rawMessage.includes("401")
      ? "WooCommerce API geeft een 401 (Unauthorized). Controleer WOO_BASE_URL, WOO_CONSUMER_KEY en WOO_CONSUMER_SECRET in je .env.local en de REST API-sleutels in WooCommerce."
      : rawMessage
  }

  return (
    <>
      <section className="relative w-full h-[calc(100vh-6rem)]">
        <Image
          src="/img/hero-image.jpg"
          alt="Mataly hero"
          fill
          priority
          className="object-cover object-[50%_65%]"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative h-full flex items-center justify-center">
          <div className="container text-center">
            <h1 className="text-4xl md:text-6xl font-normal tracking-[0.08em] text-white font-montecarlo">
              Kook, proef en geniet
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-sm md:text-base text-white/90">
              Authentieke Italiaanse smaken, zorgvuldig geselecteerde wijnen en
              gastronomische producten rechtstreeks uit Puglia.
            </p>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-md mb-4">
              <Image
                src="/img/hero-image.jpg"
                alt="Proef de Italiaanse keuken"
                fill
                className="object-cover"
              />
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-[0.08em] uppercase mb-2">
              Gastronomische producten
            </h2>
            <p className="text-sm text-muted-foreground">
              Ontdek onze selectie delicatessen uit Puglia, samengesteld om jouw gerechten
              net dat beetje extra te geven.
            </p>
          </div>

          <div>
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-md mb-4">
              <Image
                src="/img/hero-image.jpg"
                alt="Geniet van Italiaanse wijnen"
                fill
                className="object-cover"
              />
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-[0.08em] uppercase mb-2">
              Wijnen & cadeaupakketten
            </h2>
            <p className="text-sm text-muted-foreground">
              Kies uit verfijnde wijnen en zorgvuldig samengestelde cadeausets, perfect
              om te delen of te schenken.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="container">
          <h2 className="text-xl md:text-2xl font-semibold tracking-[0.08em] uppercase">
            Ontdek onze producten
          </h2>
          {productsError && (
            <p className="mt-3 text-sm text-red-600">
              {productsError}
            </p>
          )}
          {products.length > 0 ? (
            <div className="mt-6 overflow-x-auto">
              <ul className="flex gap-6 min-w-full snap-x snap-mandatory">
                {products.map((p) => (
                  <li
                    key={p.id}
                    className="min-w-[220px] max-w-xs snap-start rounded-lg border bg-card"
                  >
                    {p.images?.[0]?.src && (
                      <div className="relative aspect-[3/4] overflow-hidden rounded-t-lg">
                        <Image
                          src={p.images[0].src}
                          alt={p.images[0].alt || p.name}
                          fill
                          sizes="(max-width: 768px) 70vw, 25vw"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="text-sm font-medium leading-tight mb-1 line-clamp-2">
                        {p.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        € {p.price}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : !productsError ? (
            <p className="mt-3 text-sm text-muted-foreground">
              Er zijn nog geen producten gevonden.
            </p>
          ) : null}
        </div>
      </section>

      <main className="container py-10">
        <h2 className="text-2xl font-semibold mb-4">Homepage</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Test van WPGraphQL verbinding met <code>NewQuery</code>.
        </p>

        {error && (
          <p className="text-sm text-red-600 mb-4">
            Fout bij ophalen van WordPress data: {error}
          </p>
        )}

        {!error && data && (
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              Site titel vanuit WordPress:{" "}
              <strong>{data.generalSettings.title}</strong>
              <br />
              Beschrijving: {data.generalSettings.description}
            </p>
          </div>
        )}

        <WebhookTestButton />
      </main>
    </>
  )
}
