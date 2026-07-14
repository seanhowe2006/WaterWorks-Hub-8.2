# WaterWorks Hub Alpha 0.8

WaterWorks Hub Alpha 0.8 is the vanilla HTML, CSS, and JavaScript foundation for an enterprise waterworks catalog import engine, product extraction, knowledge hub, universal search, product intelligence, and workflow platform.

The application is framework-free and runs in Visual Studio Code with Live Server from `index.html`.

## Run Locally

```text
index.html#/dashboard
```

## Platform Scope

Alpha 0.8 includes first-class workspace surfaces for:

- Dashboard
- Universal Search
- Products
- Manufacturers
- Knowledge Center
- Cross References
- Projects
- Quotes
- Customers
- AI Assistant
- Administration

Existing supporting modules remain available for catalogs, municipal standards, specifications, inventory, analytics, companies, and settings.

## Knowledge Pipeline

The administrator-only Knowledge Center provides a catalog extraction Knowledge Pipeline for:

- Catalog Import Center
- Catalog Library
- Manufacturer Library
- Product Explorer
- Spec Sheet Library
- Technical Document Library
- Review Queue
- Import History

Supported import formats are PDF, CSV, XLSX, JSON, XML, and TXT.

Imports are queued, versioned, checked for duplicates, preserved in browser import storage when available, extracted into product records, and tracked through Uploading, Queued, Waiting, Ready for Processing, Processing, Verification, Database Updated, Knowledge Updated, and Completed states.

The Alpha 0.8 import engine reads searchable PDF text streams and table-like rows, detects manufacturer, standards, materials, part numbers, product families, sizes, catalog references, and product records, then stages those products into the existing Products database and search index. Scanned image PDFs that do not contain readable text are failed with an explanation instead of being marked successful.

## Alpha 0.8 Improvements

- Catalog Import Engine rebuild with original-file preservation, text extraction, table detection, product detection, and import summaries
- Immediate Products database growth after successful catalog processing
- Knowledge Hub expansion for manufacturers, catalogs, products, documents, relationships, aliases, keywords, AI metadata, and confidence scores
- Universal Search refresh after import so part numbers, partial numbers, descriptions, product families, manufacturer names, sizes, and industry terms are searchable without restarting
- Product Intelligence integration for imported records with catalog page, catalog source, specifications, related products, compatible products, and WaterWorks Brain context
- Material Builder foundation connected to product workflows and Quote Builder

## Data Boundaries

Shared globally:

- Manufacturers
- Products
- Catalogs
- Spec sheets
- Technical manuals
- Installation guides
- Engineering documents
- Cross references
- Search indexes
- AI retrieval knowledge

Private per organization:

- Pricing
- Quotes
- Customers
- Inventory
- Purchase orders
- Projects
- Internal notes
- Users
- Roles
- Permissions

## Architecture

The codebase is organized for future web deployment, Electron packaging, Microsoft Store compatibility, cloud services, API integrations, CI/CD, and AI retrieval.

```text
/
  index.html
  README.md
  package.json
  css/
  js/
    models/
    services/
  pages/
  assets/
    backgrounds/
    icons/
    images/
      products/
      logos/
  data/
  catalogs/
  outputs/
```

Core service modules:

- `knowledge-service.js`
- `knowledge-center-service.js`
- `search-service.js`
- `catalog-service.js`
- `manufacturer-service.js`
- `cross-reference-service.js`
- `supplier-service.js`
- `municipal-service.js`
- `notification-service.js`
- `theme-service.js`
- `brain-service.js`
- `import-service.js`
- `future-services.js`

## Persistence

Alpha 0.8 uses a local persistent Global Knowledge Database abstraction through browser storage so imported, reviewed, and approved knowledge survives reloads and Live Server restarts on the same machine.

The service boundary is prepared for a production database and object storage adapter when WaterWorks Hub moves to a hosted SaaS backend.

## Compatibility

- VS Code Live Server
- Static web hosting
- GitHub Pages
- Future Electron shell
- Future cloud database and object storage
- No build step
- No external framework
