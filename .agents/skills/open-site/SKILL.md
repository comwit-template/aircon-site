---
name: open-site
description: Turn the sample air conditioner cleaning homepage into the user's own and make it receive inquiries. Fits the name, text, colour and photos to the company, connects database and storage, copies the sample works, company details, first-screen text and photos into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with company details, asks to connect a database or storage, edit the homepage in the admin, receive real inquiries, or asks why the admin is closed or an inquiry did not arrive.
---

# Open the site

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and an inquiry
stays in the visitor's own browser. This skill moves the same homepage into the database,
so the screens stay as they are and the owner edits them.

Run it from start to finish. "DB 연동해줘" or "스토리지 연동해줘" alone also means all of it:
copying the sample needs both, so say in one sentence that you will connect both.
When the user sent the setup message (이 사이트를 우리 업체에 맞게 바꿔 줘), do "Fit the site to
the company" first. With only a request to connect, skip it and start at the steps.

## Fit the site to the company

1. Read what they filled in: name, work, phone, address and hours, area, unit kinds with
   minutes, colour or mood. **Ask for every blank line in one message**, together with the admin
   login (step 6). When they do not know, keep the sample value and say which ones are left.
2. Change `src/lib/sample-site/content.ts`: company, headline, unit kinds and minutes, steps,
   works. Then menu and form words in `src/lib/site/copy.ts`, colours at the top of
   `src/app/globals.css`, tab and share text in `src/lib/seo/site-config.ts`.
3. Logo letters come from the company name. Replace `src/lib/components/brand-mark.tsx`,
   `src/app/icon.png`, `apple-icon.png`, `favicon.ico`, `public/icon-*.png` and `public/og.png`
   when the mark or the name changed.
4. Use the photos they gave (`node scripts/photos.mjs`). Where there are none, keep the sample
   photo and tell them which places to replace: first screen, works, steps.
5. Never make up years in business, reviews, certificates, rates or prices. Keep the six sample
   works only until real ones arrive, and say so.
6. Run `pnpm test`. It checks the content limits, that the photos exist and the minutes add up.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` succeeds with 0 new works (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Say what will happen.** A database and a public photo storage will be created, the
   sample homepage copied in, and the site switched to receive real inquiries at the end.
   When the user asked for the connection, that request is the approval for steps 2 to 8,
   migration included: start without asking again. When you are the one suggesting it, wait
   for a yes. Ask for the admin login (step 6) and company details (step 7) in one message
   now, and keep working while they answer.
2. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
3. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
4. **Copy the homepage.** Run `pnpm seed:site`. It uploads 36 pictures in two sizes and
   registers 6 works, the 5 unit kinds with their minutes, the company details, first screen,
   cleaning steps and guidance text.
5. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
6. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
7. **Company details.** Ask for what is still a placeholder: company name, phone, owner,
   business number, address, area, hours, email, and how long each kind takes. The owner can
   type all but the tab name in the admin (업체 정보와 화면, 에어컨과 시간) or have you save them
   through `siteRepository.save` in a one-off server script. The tab and share name is code:
   `src/lib/seo/site-config.ts`, `public/og.png`, `src/app/icon.png`. Confirm how long
   inquiries are kept and match `consent` in `src/lib/site/copy.ts`. Until these are given,
   keep the placeholders and say so.
8. **Check, then publish.** Locally compare the home, one work and the contact form with the
   sample. Send one test inquiry with a photo, find it in the admin, then delete it. Run
   `pnpm run validate` and `pnpm test`, commit, push, publish and open the live site.

## If something fails

| Problem | Do |
| --- | --- |
| `seed:site` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any work is registered. |
| "아직 업체 정보를 넣지 않았어요" after switching | Step 4 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 4, then switch again. |
| A rerun did not change something | Intended: saved details and existing works are never overwritten, and deleted works stay deleted. Edit them in the admin. |
| An inquiry arrives without photos | The inquiry is saved before its photos on purpose. Check the storage binding; the visitor was told how many photos failed. |

## Tell the user

- The homepage looks the same. Give the full admin address and say where things are: 문의 for
  inquiries, 세척 사례 for before and after photos, 에어컨과 시간 for the unit
  kinds and their minutes, 업체 정보와 화면 for everything else.
- New inquiries do not send a message anywhere. The owner opens 문의 to see them.
- The six works are made up and the photos are AI-made. Replace or hide them before
  customers visit.

## Do not

- Do not switch to live before step 4 succeeds.
- Do not edit `src/lib/sample-site` to change a live site. Use the admin.
- Do not delete `src/lib/sample-site` or `public/site`: tests, stories and the seed use them.
