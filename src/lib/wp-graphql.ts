import "server-only"

type GraphQLRequest = {
  query: string
  variables?: Record<string, any>
  operationName?: string | null
}

type GraphQLError = {
  message: string
}

type GraphQLResponse<T> = {
  data?: T
  errors?: GraphQLError[]
}

function getEndpoint(): string {
  const endpoint = process.env.WP_GRAPHQL_ENDPOINT
  if (!endpoint) {
    throw new Error("Missing WP_GRAPHQL_ENDPOINT environment variable")
  }
  return endpoint
}

export async function wpGraphql<T = any>({
  query,
  variables,
  operationName
}: GraphQLRequest): Promise<T> {
  const endpoint = getEndpoint()

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      query,
      variables,
      operationName
    }),
    cache: "no-store"
  })

  const raw = await res.text()

  let json: GraphQLResponse<T>
  try {
    json = JSON.parse(raw) as GraphQLResponse<T>
  } catch {
    throw new Error(
      `WPGraphQL endpoint returned non-JSON response (status ${res.status}). ` +
        `Controleer WP_GRAPHQL_ENDPOINT en of de WPGraphQL plugin actief is.`
    )
  }

  if (!res.ok || (json.errors && json.errors.length > 0)) {
    const message =
      json.errors?.[0]?.message ||
      `WPGraphQL request failed with status ${res.status}`
    throw new Error(message)
  }

  if (!("data" in json)) {
    throw new Error("WPGraphQL response missing data")
  }

  return json.data as T
}
