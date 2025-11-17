"use client"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import * as React from "react"
import { IconChevronDown } from "@tabler/icons-react"

export type NavImages = Record<string, string | undefined>

type NavChildItem = {
  label: string
  href: string
  imageKey?: string
}

type NavItem = {
  label: string
  href?: string
  children?: NavChildItem[]
}

const NAV: NavItem[] = [
  {
    label: "Producten",
    children: [
      {
        label: "Geschenken / cadeaupakketten",
        href: "/producten/geschenken",
        imageKey: "geschenkenCadeaupakketten"
      },
      {
        label: "Gastronomie",
        href: "/producten/gastronomie",
        imageKey: "gastronomie"
      },
      { label: "Home", href: "/producten/home", imageKey: "home" },
      { label: "Wijn", href: "/producten/wijn", imageKey: "wijn" }
    ]
  },
  {
    label: "Experience",
    children: [
      {
        label: "Kookworkshop",
        href: "/experience/kookworkshop",
        imageKey: "kookworkshop"
      },
      {
        label: "Amore & cucina",
        href: "/experience/amore-cucina",
        imageKey: "gastronomie"
      },
      {
        label: "Kookworkshop in puglia",
        href: "/experience/workshop-in-puglia",
        imageKey: "workshopInPuglia"
      }
    ]
  },
  { label: "Recepten", href: "/recepten" },
  {
    label: "Over ons",
    children: [
      { label: "Ons verhaal", href: "/over-ons" },
      { label: "FAQ", href: "/over-ons/faq" }
    ]
  },
  { label: "Contact", href: "/contact" }
]

export function MainNav({
  className,
  productImages,
  experienceImages,
  experienceText
}: {
  className?: string
  productImages?: NavImages
  experienceImages?: NavImages
  experienceText?: string
}) {
  const [openItem, setOpenItem] = React.useState<string | null>(null)

  return (
    <nav className={cn("hidden md:flex items-center gap-6", className)}>
      {NAV.map((item) => {
        const hasChildren = !!item.children && item.children.length > 0
        const isOpen = openItem === item.label

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => {
              if (hasChildren) {
                setOpenItem(item.label)
              }
            }}
          >
            {item.href && (
              <Link
                href={item.href}
                className="text-sm font-semibold tracking-[0.08em] text-muted-foreground hover:text-foreground uppercase"
              >
                {item.label}
              </Link>
            )}
            {!item.href && (
              <button
                className="text-sm font-semibold tracking-[0.08em] text-muted-foreground hover:text-foreground inline-flex items-center gap-1 uppercase"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                type="button"
              >
                {item.label}
                {hasChildren ? (
                  <IconChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      isOpen ? "rotate-180" : ""
                    )}
                  />
                ) : null}
              </button>
            )}

            {hasChildren && (
              <MegaPanel
                items={item.children!}
                open={isOpen}
                onClose={() => setOpenItem(null)}
                images={
                  item.label === "Producten"
                    ? productImages
                    : item.label === "Experience"
                    ? experienceImages
                    : undefined
                }
                experienceText={
                  item.label === "Experience" ? experienceText : undefined
                }
              />
            )}
          </div>
        )
      })}
    </nav>
  )
}

function chunkIntoColumns<T>(items: T[], columns: number): T[][] {
  const perCol = Math.ceil(items.length / columns) || 1
  return new Array(columns).fill(null).map((_, i) =>
    items.slice(i * perCol, (i + 1) * perCol)
  )
}

function MegaPanel({
  items,
  open,
  onClose,
  images,
  experienceText
}: {
  items: NavChildItem[]
  open: boolean
  onClose: () => void
  images?: NavImages
  experienceText?: string
}) {
  if (!open) return null

  const columns = experienceText ? 3 : 4
  const cols = chunkIntoColumns(items, columns)
  return (
    <div
      className="fixed inset-x-0 top-24 z-40 w-screen bg-background shadow rounded-none border-b"
      role="menu"
      onMouseLeave={onClose}
    >
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-6">
          {experienceText && (
            <div className="mt-0 md:mt-0 px-0">
              <div
                className="h-full rounded-sm text-sm text-muted-foreground text-left nav-experience-text"
                dangerouslySetInnerHTML={{ __html: experienceText }}
              />
            </div>
          )}
          {cols.map((col, idx) => (
            <ul key={idx} className="grid gap-2">
              {col.map((child) => (
                <li key={child.href} className="group">
                  <Link
                    href={child.href}
                    className="block rounded-sm px-3 py-2 text-sm font-semibold tracking-[0.08em] text-muted-foreground hover:text-accent-foreground uppercase text-center"
                    role="menuitem"
                  >
                    {child.imageKey &&
                      images &&
                      images[child.imageKey] && (
                        <div className="mb-2">
                          <div className="relative w-full aspect-[2/3] overflow-hidden rounded-sm">
                            <Image
                              src={images[child.imageKey]!}
                              alt={child.label}
                              fill
                              className="object-cover transform transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                        </div>
                      )}
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
