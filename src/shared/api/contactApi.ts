export type ContactPayload = {
  name: string
  email: string
  message: string
}

export type ContactResponse = {
  success: true
  message: string
  endpoint: string
}

const CONTACT_ENDPOINT = '/api/v1/contact'

export const sendContactMessage = async (payload: ContactPayload): Promise<ContactResponse> => {
  await new Promise((resolve) => {
    setTimeout(resolve, 1300)
  })

  return {
    success: true,
    message: `Mensagem recebida, ${payload.name}. Nossa equipe retorna em breve.`,
    endpoint: CONTACT_ENDPOINT,
  }
}
