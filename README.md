<p align="center">
  <img src="docs/images/clarityos-documents-banner.png" alt="ClarityOS Documents: send, sign and seal documents, part of the ClarityOS workspace.">
</p>

# ClarityOS Documents

The document-signing module of **ClarityOS**, the AI operations workspace for small and medium businesses. Upload a PDF, place fields, send signing links, and keep the sealed, signed copy with its certificate of completion. It runs on your own Vercel account, with a Neon Postgres database, a private Vercel Blob store and Resend for email.

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyamcru%2FSignuDoc&project-name=clarityos-documents&repository-name=clarityos-documents&stores=%5B%7B%22type%22%3A%22integration%22%2C%22integrationSlug%22%3A%22resend%22%2C%22productSlug%22%3A%22resend-email%22%2C%22protocol%22%3A%22messaging%22%7D%2C%7B%22type%22%3A%22integration%22%2C%22integrationSlug%22%3A%22neon%22%2C%22productSlug%22%3A%22neon%22%2C%22protocol%22%3A%22storage%22%7D%2C%7B%22type%22%3A%22blob%22%2C%22access%22%3A%22private%22%7D%5D&demo-title=ClarityOS%20Documents&demo-description=The%20document-signing%20module%20of%20ClarityOS.%20Upload%20a%20PDF%2C%20place%20fields%2C%20send%20signing%20links%2C%20and%20keep%20the%20sealed%20copy%20with%20its%20certificate%20of%20completion.&demo-url=https%3A%2F%2Fgithub.com%2Fyamcru%2FSignuDoc&demo-image=https%3A%2F%2Fraw.githubusercontent.com%2Fyamcru%2FSignuDoc%2Fmain%2Fdocs%2Fimages%2Fclarityos-documents-banner.png"><img src="docs/images/deploy-to-vercel.svg" alt="Deploy to Vercel" height="32"></a>
</p>

> ClarityOS Documents is based on [SignuDoc](https://github.com/NYLLON-SOFTWARE/SignuDoc) by Nyllon Software, used under the [MIT License](LICENSE).

## What it does

- **Prepare** a PDF for up to 25 signers, in order or at the same time, plus people who only receive the finished copy. Fields: signature, initials, date, name, text, number, checkbox, dropdown and radio buttons.
- **Sign without an account.** Signers open a link from their email, agree to use electronic records, and type or draw a signature on any device. Optional access codes or emailed one-time codes.
- **Track every envelope** with deadlines, automatic and manual reminders, signer corrections, templates and bulk send from a CSV.
- **Seal and verify.** Finished PDFs and their certificate of completion carry a PAdES seal, the audit trail is hash-chained, and anyone can check a copy on the public `/verify` page.
- **Integrate** through an API with keys, signed webhooks and embedded signing (`/api/v1/openapi.json` on your install).
- **Administer** with SSO (OpenID Connect), two-step sign-in, session limits, retention rules, signer data export and erasure, daily backups, and an optional FDA 21 CFR Part 11 mode.

## Branding

The brand lives in one place, [`src/lib/branding.ts`](src/lib/branding.ts):

| Setting                                     | Where                                   | Effect                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product name                                | `NEXT_PUBLIC_PRODUCT_NAME` (build time) | "ClarityOS Documents" when unset. Used for page titles, the web manifest, emails ("Sent by Acme using ClarityOS Documents."), the PDF certificate title and producer, the seal's app name, the API title and the settings pages.                                                                         |
| Hosted or neutral                           | `HOSTED_MODE`                           | `1`: the product runs as a public service under its own name, with the landing page, built-in terms, privacy, accessibility and contact pages, and open sign-up. Unset: an install for one organization, which shows the organization's name (asked for at `/setup`) and falls back to the product name. |
| Organization name, logo, color, legal links | Settings, Organization                  | Neutral installs only. Signers see these on the signing pages and in emails.                                                                                                                                                                                                                             |

The default accent is a neutral blue (`#2b59c3`, in `src/app/globals.css` and `src/lib/brand-color.ts`), and the mark is the SVG in [`src/app/icon.svg`](src/app/icon.svg) and `BrandMark` in `src/components/layout/brand.tsx`. Replace both to use a final logo.

## Deploy to Vercel

1. **Click Deploy to Vercel** above (or, in Vercel, **Add New, Project** and import this repository). The button copies the repository into your GitHub account and asks Vercel to create the three stores below.
2. **Add the stores** on the plans you want: [Resend](https://resend.com) for email, a [Neon](https://neon.com) Postgres database, and a **private** [Vercel Blob](https://vercel.com/docs/vercel-blob) store. When you import by hand, add them from the project's Storage and Integrations tabs instead. Each one sets its own environment variables.
3. **Set the environment variables** in the table below that are marked as recommended, then **Deploy**. The build (`node db/migrate.mjs --optional && next build`, from `vercel.json`) creates the database tables.
4. **Open the site** and complete `/setup`: organization name, support address and the first account, which becomes the administrator. Set `SETUP_TOKEN` first if the URL may be found before you get there.
5. **Set the address you send from** under Settings, Organization. The site lists the DNS records to add at your domain and checks them.

Vercel's Hobby plan is for personal, non-commercial use: a business deployment belongs on Vercel Pro. The daily cron jobs in `vercel.json` (retention, backup, webhook retries) run on either plan.

### Environment variables for a production deploy

Set by Vercel and its integrations (nothing to type):

| Variable                                                                                                   | Set by                  | Purpose                                                                                                  |
| ---------------------------------------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`, `DATABASE_URL_UNPOOLED`                                                                    | Neon integration        | Postgres. The unpooled URL is used for migrations. `POSTGRES_URL` / `POSTGRES_URL_NON_POOLING` work too. |
| `BLOB_READ_WRITE_TOKEN` or `BLOB_STORE_ID`                                                                 | Vercel Blob store       | Private document storage. Its presence switches storage to Blob; it must be a **private** store.         |
| `RESEND_API_KEY`                                                                                           | Resend integration      | Sending email. Required in production: there is no fallback that sends mail.                             |
| `RESEND_EMAIL_DOMAIN`                                                                                      | Resend integration      | Pre-fills the sending domain on `/setup`.                                                                |
| `VERCEL`, `VERCEL_ENV`, `VERCEL_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_BRANCH_URL`, `VERCEL_GIT_*` | Vercel system variables | The public URL when `APP_URL` is unset, and the deploy repository shown in Settings.                     |

Recommended for production:

| Variable                   | Purpose                                                                                                                                                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BETTER_AUTH_SECRET`       | Session signing secret, at least 32 characters (`openssl rand -hex 32`). Unset, it is derived from the database password, so rotating that password signs everyone out and makes the install replace its self-signed seal key (documents sealed earlier still verify). |
| `APP_URL`                  | The public HTTPS URL, such as `https://documents.example.com`. Unset on Vercel, the production domain is used.                                                                                                                                                         |
| `CRON_SECRET`              | Bearer token Vercel sends on its cron calls; closes the internal cron routes to everyone else.                                                                                                                                                                         |
| `SETUP_TOKEN`              | Makes `/setup` ask for this secret, so finding the URL first is not enough to become administrator.                                                                                                                                                                    |
| `HOSTED_MODE`              | `1` for the public-service mode described under Branding. Leave unset for one organization.                                                                                                                                                                            |
| `NEXT_PUBLIC_PRODUCT_NAME` | Product name, "ClarityOS Documents" when unset. Build time: redeploy after changing it.                                                                                                                                                                                |

Optional:

| Variable                                                                                                                                                                | Purpose                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BETTER_AUTH_URL`                                                                                                                                                       | Auth base URL; defaults to `APP_URL`.                                                                                                                                                   |
| `RESEND_FROM_EMAIL`, `SUPPORT_EMAIL`                                                                                                                                    | Fix the sender and support addresses from the environment instead of Settings.                                                                                                          |
| `RESEND_REGION`                                                                                                                                                         | `us-east-1` (default), `eu-west-1`, `sa-east-1` or `ap-northeast-1`, for the sending domain the app creates.                                                                            |
| `SEAL_P12_BASE64`, `SEAL_P12_PASSWORD`                                                                                                                                  | Seal finished PDFs with a CA-issued certificate (base64 PKCS#12). Unset, the install makes a self-signed seal key on first use, encrypted with a key derived from `BETTER_AUTH_SECRET`. |
| `SEAL_TIMESTAMP_URL`                                                                                                                                                    | RFC 3161 timestamp server (for example `http://timestamp.digicert.com`); adds trusted time and long-term validation (PAdES B-LTA).                                                      |
| `NEXT_PUBLIC_DOCS_URL`                                                                                                                                                  | Folder holding `api.md` that the API, webhook and embedding settings link to.                                                                                                           |
| `UPDATE_CHECK_REPOSITORY`                                                                                                                                               | `owner/repo` whose GitHub releases Settings, Software checks against. Unset, release checks are off.                                                                                    |
| `MAX_SIGNERS_PER_ENVELOPE`                                                                                                                                              | 1 to 100; 25 by default.                                                                                                                                                                |
| `SSO_ISSUER`, `SSO_CLIENT_ID`, `SSO_CLIENT_SECRET`, `SSO_NAME`, `PASSWORD_SIGN_IN`, `PASSWORD_SIGN_IN_ALLOWED_EMAILS`                                                   | Single sign-on over OpenID Connect (redirect URI `<site>/api/auth/callback/sso`), and optionally turning password sign-in off.                                                          |
| `EIDEASY_CLIENT_ID`, `EIDEASY_SECRET`, `EIDEASY_API_URL`, `CSC_API_URL`, `CSC_CLIENT_ID`, `CSC_CLIENT_SECRET`, `CSC_PROVIDER_NAME`, `CSC_OAUTH_URL`, `SIGNING_PROVIDER` | Advanced or qualified (eIDAS) signatures through eID Easy or a CSC v2 provider.                                                                                                         |
| `BACKUP_BLOB_READ_WRITE_TOKEN`, `BACKUP_KEEP_DAYS`                                                                                                                      | Daily backup to a second private Blob store, kept 30 days by default. See [Backup and restore](docs/backup-and-restore.md).                                                             |
| `BOTID`                                                                                                                                                                 | `1` turns on Vercel BotID for sign-in, sign-up, password reset, contact and setup. Build time.                                                                                          |
| `AUDIT_LOG`                                                                                                                                                             | `off` keeps audit rows out of the function logs (they are copied there for log drains by default).                                                                                      |
| `PASSWORD_BREACH_CHECK`                                                                                                                                                 | `off` skips the Have I Been Pwned check at sign-up, for networks that cannot reach it.                                                                                                  |
| `RETENTION_JOB_SECRET`                                                                                                                                                  | Like `CRON_SECRET`, for a scheduler of your own outside Vercel.                                                                                                                         |
| `MIGRATE_ON_PREVIEW`                                                                                                                                                    | `1` runs migrations on preview builds too; only when previews have their own database branch.                                                                                           |
| `STORAGE_DRIVER`, `STORAGE_LOCAL_DIR`, `EMAIL_DRIVER`, `EMAIL_CAPTURE_DIR`                                                                                              | Local development only. `EMAIL_DRIVER=capture` is refused on Vercel and in deployed production.                                                                                         |

[`.env.example`](.env.example) has the same settings with comments, and the [self-hosting guide](docs/self-hosting.md) explains each in depth.

### Updates from upstream

The admin **Software** panel always shows the running version. It checks for new releases only when `UPDATE_CHECK_REPOSITORY` is set, so it never offers upstream SignuDoc releases by surprise. The `.github/workflows/update-signudoc.yml` workflow, which merges upstream releases into this repository as a pull request, now runs only when started by hand, or weekly when the repository variable `SIGNUDOC_SCHEDULED_UPDATES` is `1`. `SIGNUDOC_UPSTREAM` changes which repository it pulls from. Review such pull requests carefully: upstream changes to branded files will conflict with this rebrand.

## Run it locally

With Node.js 24 and Docker:

```bash
npm install
cp .env.example .env
npm run db:start   # Postgres in Docker, with the schema applied
npm run dev        # http://localhost:3000
```

Files stay on disk and emails are written to `.data/outbox` instead of being sent. `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` are the checks CI runs; `npm run test:db` and `npm run test:e2e` need Postgres. See [Development](docs/development.md).

## Learn more

The guides below come from the upstream project and still use its name in places; the behavior they describe applies to ClarityOS Documents.

- [Self-hosting guide](docs/self-hosting.md): deploying, first-run setup, your own domain, sign-in security and SSO, the EU, the seal, cleanup, rate limits, bot protection and every optional setting.
- [API guide](docs/api.md): API keys, the `/api/v1` endpoints, webhooks and embedded signing.
- [Backup and restore](docs/backup-and-restore.md), the [SOC 2 pack](docs/soc2/README.md) and the [Part 11 validation pack](docs/part11/README.md).
- [Contributing](CONTRIBUTING.md) and [Security](SECURITY.md).

## Electronic signatures and your responsibilities

ClarityOS Documents is not a law firm and does not give legal advice. It provides what laws such as the US ESIGN Act, UETA and the EU's eIDAS regulation look for in a simple electronic signature: consent to electronic records, a record of who signed, when and how, optional identity checks, and a sealed copy that shows any change. Every install has a page at `/electronic-signatures` saying which documents it is meant for, and senders confirm it before each send. Whether that is enough for a particular document depends on the document, the parties and the law that applies; ask a lawyer when it matters. The organization running an install is responsible for its terms and privacy policy, its support address, retention settings and signers' data requests.

## License and attribution

ClarityOS Documents is based on [SignuDoc](https://github.com/NYLLON-SOFTWARE/SignuDoc), an open source e-signature app by Nyllon Software, and is distributed under the same [MIT License](LICENSE) (Copyright © 2026 Nyllon Software). It redistributes third-party assets, including bundled fonts and PDF.js, under their own licenses: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [LICENSES](LICENSES).

The software is provided "as is", without warranty of any kind, as the MIT License sets out. All product and company names, including Vercel, Neon and Resend, are trademarks of their respective owners.
