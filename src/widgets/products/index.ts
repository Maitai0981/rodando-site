import { lazy } from 'react'

export default lazy(() => import('./ui/ProductsSection').then(m => ({ default: m.ProductsSection })))
