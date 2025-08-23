// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import Users  from './collections/Users'
import { Media } from './collections/Media'
import { AboutPage } from './collections/AboutPage'
import { AddBlog } from './collections/AddBlog'
import { Metadata } from './collections/Metadata'
import { HomePage } from './collections/HomePage'
import { GlobalTeamPage } from './collections/GlobalTeamPage'
import { SmallBusinessPage } from './collections/SmallBusinessPage'
import { StartupsPage } from './collections/StartupsPage'
import { Solutions } from './collections/Solutions'
import { CaseStudy } from './collections/CaseStudy'
import { BusinessStartup } from './collections/BusinessStartup'
import { ServiceSection } from './collections/ServicesSection'
import { Startups } from './collections/Startups'
import { SmallBusiness } from './collections/SmallBusiness'
import { GlobalTeam } from './collections/GlobalTeam'
import Pages from './collections/Pages'
import { StartupSubpages } from './collections/StartupSubpages'
import { SmallBusinessesSubpages } from './collections/SmallBusinessesSubPages'
import { GlobalTeamSubpages } from './collections/GlobalTeamSubPages'
import { Pricing } from './collections/Pricing'
import { FAQ } from './collections/FAQ'
import { ScrollingCard } from './collections/ScrollingCard'
import {Footer} from './collections/Footer'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    meta: {
      titleSuffix: ' | Carolinas Dev',
    },
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Metadata, AddBlog, HomePage, ServiceSection, ScrollingCard, GlobalTeamPage, SmallBusinessPage, StartupsPage, AboutPage, CaseStudy, BusinessStartup, Solutions, Startups, SmallBusiness, GlobalTeam, StartupSubpages, SmallBusinessesSubpages,GlobalTeamSubpages, Pricing, FAQ, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
})
