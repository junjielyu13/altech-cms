import { withPayload } from '@payloadcms/next/withPayload'
import { buildRedirects } from './src/lib/redirects.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return buildRedirects()
  },
}

export default withPayload(nextConfig)
