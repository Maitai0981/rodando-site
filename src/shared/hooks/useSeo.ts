import { useEffect } from 'react'

type UseSeoParams = {
  title: string
  description: string
}

const setMetaContent = (selector: string, content: string) => {
  const element = document.querySelector(selector)
  if (!element) {
    return
  }

  element.setAttribute('content', content)
}

export const useSeo = ({ title, description }: UseSeoParams) => {
  useEffect(() => {
    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', description)
  }, [description, title])
}
