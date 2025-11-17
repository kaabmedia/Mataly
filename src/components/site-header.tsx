import Link from "next/link"
import Image from "next/image"
import { IconUser, IconShoppingBag } from "@tabler/icons-react"
import { MainNav, type NavImages } from "@/components/main-nav"
import { wpGraphql } from "@/lib/wp-graphql"

type HeaderNavQueryResult = {
  pageBy: {
    navigatieAcf?: {
      productenAfbeeldingen?: {
        gastronomie?: { node?: { sourceUrl?: string } | null } | null
        geschenkenCadeaupakketten?: { node?: { sourceUrl?: string } | null } | null
        home?: { node?: { sourceUrl?: string } | null } | null
        wijn?: { node?: { sourceUrl?: string } | null } | null
      } | null
      experienceAfbeeldingen?: {
        gastronomie?: { node?: { sourceUrl?: string } | null } | null
        kookworkshop?: { node?: { sourceUrl?: string } | null } | null
        workshopInPuglia?: { node?: { sourceUrl?: string } | null } | null
        tekst?: string | null
      } | null
    } | null
  } | null
}

export async function SiteHeader() {
  let productImages: NavImages | undefined
  let experienceImages: NavImages | undefined
  let experienceText: string | undefined

  try {
    const data = await wpGraphql<HeaderNavQueryResult>({
      query: `
        query NewQuery {
          pageBy(pageId: 62) {
            navigatieAcf {
              productenAfbeeldingen {
                gastronomie {
                  node {
                    sourceUrl
                  }
                }
                geschenkenCadeaupakketten {
                  node {
                    sourceUrl
                  }
                }
                home {
                  node {
                    sourceUrl
                  }
                }
                wijn {
                  node {
                    sourceUrl
                  }
                }
              }
              experienceAfbeeldingen {
                gastronomie {
                  node {
                    sourceUrl
                  }
                }
                kookworkshop {
                  node {
                    sourceUrl
                  }
                }
                workshopInPuglia {
                  node {
                    sourceUrl
                  }
                }
                tekst
              }
            }
          }
        }
      `
    })

    const imgs = data?.pageBy?.navigatieAcf?.productenAfbeeldingen
    if (imgs) {
      productImages = {
        gastronomie: imgs.gastronomie?.node?.sourceUrl,
        geschenkenCadeaupakketten: imgs.geschenkenCadeaupakketten?.node?.sourceUrl,
        home: imgs.home?.node?.sourceUrl,
        wijn: imgs.wijn?.node?.sourceUrl
      }
    }

    const experience = data?.pageBy?.navigatieAcf?.experienceAfbeeldingen
    if (experience) {
      experienceImages = {
        kookworkshop: experience.kookworkshop?.node?.sourceUrl,
        gastronomie: experience.gastronomie?.node?.sourceUrl,
        workshopInPuglia: experience.workshopInPuglia?.node?.sourceUrl
      }
      experienceText = experience.tekst ?? undefined
    }
  } catch {
    // Als de query faalt, tonen we gewoon de navigatie zonder afbeeldingen.
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container flex h-24 items-center gap-6">
        <Link href="/" className="flex items-center gap-2 font-semibold whitespace-nowrap">
          <Image
            src="/img/logo.svg"
            alt="Mataly"
            width={300}
            height={80}
            className="h-20 w-auto"
            priority
          />
          <span className="text-lg sr-only">Mataly</span>
        </Link>
        <div className="ml-auto flex items-center gap-6">
          <MainNav
            productImages={productImages}
            experienceImages={experienceImages}
            experienceText={experienceText}
          />
          <nav className="flex items-center gap-6">
            <Link href="/account" aria-label="Account" className="text-muted-foreground hover:text-foreground">
              <IconUser className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Link>
            <Link href="/cart" aria-label="Winkelmand" className="text-muted-foreground hover:text-foreground">
              <IconShoppingBag className="h-5 w-5" />
              <span className="sr-only">Winkelmand</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
