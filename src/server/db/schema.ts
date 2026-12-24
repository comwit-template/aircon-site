/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { ImageAsset } from '@/lib/image'
import type { InquiryUnits, InquiryStatus, SiteContent, WorkInput } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 업체 정보와 화면 문구. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  owner: text('owner').notNull(),
  businessNumber: text('business_number').notNull(),
  address: text('address').notNull(),
  area: text('area').notNull(),
  hours: text('hours').notNull(),
  /** 첫 화면, 에어컨 종류, 세척 과정, 안내 문구와 사진. */
  page: text('page', { mode: 'json' }).$type<Omit<SiteContent, 'company'>>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 세척 사례. */
export const works = sqliteTable(
  'works',
  {
    id: text('id').primaryKey(),
    title: text('title').notNull(),
    area: text('area').notNull(),
    space: text('space').notNull(),
    /** 걸린 시간(분). */
    minutes: integer('minutes').notNull(),
    summary: text('summary').notNull(),
    picks: text('picks', { mode: 'json' }).$type<WorkInput['picks']>().notNull(),
    photos: text('photos', { mode: 'json' }).$type<WorkInput['photos']>().notNull(),
    published: integer('published', { mode: 'boolean' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
    deletedAt: integer('deleted_at', { mode: 'timestamp_ms' }),
  },
  (t) => [
    index('works_public_idx').on(t.published, t.deletedAt, t.createdAt),
    index('works_created_idx').on(t.deletedAt, t.createdAt),
  ],
)

/** 예약 문의. 개인정보라서 지울 때는 사진과 함께 완전히 지운다. */
export const inquiries = sqliteTable(
  'inquiries',
  {
    id: text('id').primaryKey(),
    area: text('area').notNull(),
    /** 문의한 순간의 종류 이름과 세척 시간을 함께 남긴다. */
    units: text('units', { mode: 'json' }).$type<InquiryUnits>().notNull(),
    note: text('note').notNull(),
    place: text('place').notNull(),
    /** YYYY-MM-DD. 비어 있으면 아직 정하지 않은 것이다. */
    wantedDate: text('wanted_date'),
    /** 오전, 오후, 상관없어요 */
    half: text('half').notNull(),
    phone: text('phone').notNull(),
    photos: text('photos', { mode: 'json' }).$type<ImageAsset[]>().notNull(),
    status: text('status').$type<InquiryStatus>().notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('inquiries_status_idx').on(t.status, t.createdAt),
    index('inquiries_created_idx').on(t.createdAt),
    index('inquiries_phone_idx').on(t.phone, t.createdAt),
  ],
)
