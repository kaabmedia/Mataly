"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

const WEBHOOK_URL =
  "https://hook.eu2.make.com/ba8sykg2n468l2d7i5fomnn8hsc1rt1c"

export function WebhookTestButton() {
  const [isSending, setIsSending] = React.useState(false)
  const [message, setMessage] = React.useState<string | null>(null)

  async function handleClick() {
    setIsSending(true)
    setMessage(null)

    try {
      const payload = {
        timestamp: new Date().toISOString(),
        orderStatus: "completed"
      }

      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      })

      if (!res.ok) {
        throw new Error(`Webhook responded with status ${res.status}`)
      }

      setMessage("Webhook verstuurd.")
    } catch (error: any) {
      setMessage(error?.message ?? "Versturen van webhook is mislukt.")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="mt-8 space-y-2">
      <Button onClick={handleClick} disabled={isSending}>
        {isSending ? "Versturen..." : "Test webhook"}
      </Button>
      {message && (
        <p className="text-xs text-muted-foreground">
          {message}
        </p>
      )}
    </div>
  )
}

