
# Majlis Pro (MVP Foundation)

هذا المستودع يحتوي:
- `planning/` — مخطط قاعدة البيانات (schema.ddl.sql) + تعريف API (openapi.mvp.yaml) + ERD/Architecture (Mermaid).
- `apps/` — تطبيق الويب (Next.js) و الـ API (NestJS) ضمن Monorepo + `packages/` لمكوّنات UI/Config.
- `docker-compose.yml` — تشغيل محلي سريع (Postgres + API + Web).
- `.github/workflows/` — CI أساسي (typecheck/build).

## تشغيل محلي
```bash
docker compose up
# Web: http://localhost:3000
# API: http://localhost:3001
```
