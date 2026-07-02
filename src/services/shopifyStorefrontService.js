const SHOPIFY_STORE = import.meta.env.VITE_SHOPIFY_STORE
const SHOPIFY_TOKEN = import.meta.env.VITE_SHOPIFY_API_TOKEN
const API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2026-04'

function assertConfig() {
  if (!SHOPIFY_STORE) {
    throw new Error('VITE_SHOPIFY_STORE no está definido en .env')
  }
  if (!SHOPIFY_TOKEN) {
    throw new Error('VITE_SHOPIFY_API_TOKEN no está definido en .env')
  }
}

async function shopifyFetch(query, variables = {}) {
  assertConfig()

  const response = await fetch(
    `https://${SHOPIFY_STORE}/api/${API_VERSION}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_TOKEN
      },
      body: JSON.stringify({ query, variables })
    }
  )

  if (!response.ok) {
    throw new Error(`Error de red al llamar a Shopify: ${response.status}`)
  }

  const json = await response.json()
  if (json.errors) {
    throw new Error(`Error de Shopify: ${json.errors.map((e) => e.message).join(', ')}`)
  }

  return json.data
}

export async function getShopifyProducts(first = 20) {
  const query = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            id
            title
            handle
            description
            featuredImage {
              url
              altText
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            totalInventory
            variants(first: 1) {
              edges {
                node {
                  id
                  availableForSale
                  quantityAvailable
                }
              }
            }
          }
        }
      }
    }
  `

  const data = await shopifyFetch(query, { first })
  return data.products.edges.map(({ node }) => ({
    id: node.id,
    nombre: node.title,
    name: node.title,
    description: node.description || '',
    image: node.featuredImage?.url || '/Imagenes/placeholder.jpg',
    imagenAlt: node.featuredImage?.altText || node.title,
    price: Number(node.priceRange?.minVariantPrice?.amount) || 0,
    moneda: node.priceRange?.minVariantPrice?.currencyCode || 'COP',
    stock: node.totalInventory,
    disponible: node.variants?.[0]?.node.availableForSale ?? false,
    variantId: node.variants?.[0]?.node.id ?? null
  }))
}

export async function getShopifyProduct(handle) {
  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        id
        title
        description
        featuredImage {
          url
          altText
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        totalInventory
        variants(first: 1) {
          edges {
            node {
              id
              availableForSale
              quantityAvailable
            }
          }
        }
      }
    }
  `

  const data = await shopifyFetch(query, { handle })
  const node = data.product
  if (!node) return null

  return {
    id: node.id,
    nombre: node.title,
    name: node.title,
    description: node.description || '',
    image: node.featuredImage?.url || '/Imagenes/placeholder.jpg',
    imagenAlt: node.featuredImage?.altText || node.title,
    price: Number(node.priceRange?.minVariantPrice?.amount) || 0,
    moneda: node.priceRange?.minVariantPrice?.currencyCode || 'COP',
    stock: node.totalInventory,
    disponible: node.variants?.[0]?.node.availableForSale ?? false,
    variantId: node.variants?.[0]?.node.id ?? null
  }
}
