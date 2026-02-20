import { Article } from '@/payload-types'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import { FieldHook } from 'payload'

export const generateContentSummaryHook: FieldHook<Article, string> = ({ value, data }) => {
  if (value) return value.trim()
  if (!data?.content) return ''
  const text = convertLexicalToPlaintext({ data: data?.content }).trim()
  if (!text) return ''

  return text.length > 160 ? `${text.slice(0, 157)}...` : text
}
