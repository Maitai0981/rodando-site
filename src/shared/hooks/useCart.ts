import { useState, useCallback } from 'react'
import type { Product } from '@/entities/product/model/types'

export interface CartItem extends Product {
  quantity: number
}

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)

      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [...prevItems, { ...product, quantity }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    )
  }, [removeFromCart])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const getCartTotal = useCallback(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cartItems])

  const getCartItemsCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }, [cartItems])

  const sendCartToWhatsApp = useCallback(() => {
    if (cartItems.length === 0) return

    const message = cartItems
      .map(item => `${item.quantity}x ${item.name}`)
      .join('\n')

    const totalPrice = getCartTotal()
    const finalMessage = `Olá! Gostaria de fazer um pedido:\n\n${message}\n\nTotal: R$ ${totalPrice.toFixed(2)}`

    const whatsappUrl = `https://wa.me/5511940002026?text=${encodeURIComponent(finalMessage)}`
    window.open(whatsappUrl, '_blank')
  }, [cartItems, getCartTotal])

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    sendCartToWhatsApp,
  }
}
