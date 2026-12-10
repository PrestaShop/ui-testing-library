type MailDevEmail = {
  subject: string
  text: string
  to: {address: string, name?: string}[]
}

export default MailDevEmail;
