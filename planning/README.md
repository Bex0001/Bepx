
# Majlis Pro — التخطيط التقني (MVP)

## المعمارية (System Architecture)
```mermaid
flowchart LR
  A[Next.js Web (SSR/SPA)] -- HTTP/WS --> B[NestJS API (Modules)]
  B -- ORM --> C[(PostgreSQL)]
  B -- Storage --> D[(S3/MinIO)]
  B -- Payments/Webhooks --> E[Payment Provider]
  B -- *Search --> F[(OpenSearch)]
  B -- *Mail/Push --> G[Email/Push Provider]
  subgraph Bmod[API Modules]
    U[Users/Companies]
    V[Verification]
    Dm[Deals/Applications]
    M[Messages]
    S[Subscriptions/Billing]
    Auh[Auth (JWT+Refresh, RBAC)]
  end
  classDef later fill:#f6f8fa,stroke:#aaa,color:#666;
  F:::later; G:::later
```

## ERD (علاقات الكيانات)
```mermaid
erDiagram
  User ||--o{ CompanyMember : has
  Company ||--o{ CompanyMember : has
  Company ||--o{ Deal : publishes
  Deal ||--o{ DealApplication : receives
  User ||--o{ DealApplication : submits
  Company ||--o{ DealApplication : submits
  User ||--o{ Message : sends
  User ||--o{ Message : receives
  Deal ||--o{ Message : context
  Company ||--o{ VerificationRequest : submits
  User ||--o{ VerificationRequest : requested_by
  Subscription ||--o{ Invoice : generates
  Attachment }o--|| Deal : for
  Attachment }o--|| Message : for
  Attachment }o--|| DealApplication : for
  Attachment }o--|| VerificationRequest : for
```

## المخرجات
- **schema.ddl.sql** — مخطط قاعدة البيانات (PostgreSQL).
- **openapi.mvp.yaml** — تعريف REST API للمزايا الأساسية.
```

