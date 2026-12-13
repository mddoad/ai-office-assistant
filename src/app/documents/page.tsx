import { EmptyState } from "@/components/async-state";

type FileType = "PDF" | "DOCX" | "XLSX" | "PPTX";

type DocumentItem = {
  name: string;
  fileType: FileType;
  category: string;
  modified: string;
  size: string;
  sizeInMb: number;
  owner: string;
  recentlyAdded: boolean;
  shared: boolean;
};

const documents: DocumentItem[] = [
  {
    name: "Q4 Budget Forecast",
    fileType: "XLSX",
    category: "Finance",
    modified: "Dec 11, 2026",
    size: "248 KB",
    sizeInMb: 0.248,
    owner: "Maya Patel",
    recentlyAdded: true,
    shared: true,
  },
  {
    name: "Client Proposal",
    fileType: "DOCX",
    category: "Client Work",
    modified: "Dec 10, 2026",
    size: "1.2 MB",
    sizeInMb: 1.2,
    owner: "Jordan Lee",
    recentlyAdded: true,
    shared: true,
  },
  {
    name: "Employee Onboarding Guide",
    fileType: "PDF",
    category: "HR",
    modified: "Dec 9, 2026",
    size: "860 KB",
    sizeInMb: 0.86,
    owner: "Aisha Rahman",
    recentlyAdded: true,
    shared: false,
  },
  {
    name: "Product Roadmap",
    fileType: "PPTX",
    category: "Planning",
    modified: "Dec 8, 2026",
    size: "3.4 MB",
    sizeInMb: 3.4,
    owner: "Taylor Brooks",
    recentlyAdded: false,
    shared: false,
  },
  {
    name: "Vendor Invoice Summary",
    fileType: "XLSX",
    category: "Operations",
    modified: "Dec 6, 2026",
    size: "420 KB",
    sizeInMb: 0.42,
    owner: "Morgan Reed",
    recentlyAdded: false,
    shared: false,
  },
  {
    name: "Weekly Sync Notes",
    fileType: "DOCX",
    category: "Meetings",
    modified: "Dec 5, 2026",
    size: "128 KB",
    sizeInMb: 0.128,
    owner: "Casey Chen",
    recentlyAdded: false,
    shared: false,
  },
];

const fileTypeClasses: Record<FileType, string> = {
  PDF: "bg-rose-50 text-rose-700",
  DOCX: "bg-primary/10 text-primary",
  XLSX: "bg-emerald-50 text-emerald-700",
  PPTX: "bg-amber-50 text-amber-700",
};

const totalStorageMb = documents.reduce(
  (total, document) => total + document.sizeInMb,
  0,
);

const summaryCards = [
  {
    label: "Total Documents",
    value: String(documents.length),
    detail: "Across your workspace",
  },
  {
    label: "Recently Added",
    value: String(documents.filter((document) => document.recentlyAdded).length),
    detail: "Added this week",
  },
  {
    label: "Shared Documents",
    value: String(documents.filter((document) => document.shared).length),
    detail: "Shared with your team",
  },
  {
    label: "Storage Used",
    value: `${totalStorageMb.toFixed(1)} MB`,
    detail: "Across all documents",
  },
];

function SummaryCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="rounded-card border border-border bg-surface p-5 shadow-sm">
      <h2 className="text-sm font-medium text-muted-foreground">{label}</h2>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
    </article>
  );
}

function FileTypeBadge({ fileType }: { fileType: FileType }) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-control px-2.5 py-1 text-xs font-semibold ${fileTypeClasses[fileType]}`}
    >
      {fileType}
    </span>
  );
}

function DocumentCard({ document }: { document: DocumentItem }) {
  return (
    <li>
      <article className="rounded-card border border-border bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="break-words font-semibold text-foreground">
              {document.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {document.category}
            </p>
          </div>
          <FileTypeBadge fileType={document.fileType} />
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Last modified</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {document.modified}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">File size</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {document.size}
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-xs text-muted-foreground">Owner</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {document.owner}
            </dd>
          </div>
        </dl>
      </article>
    </li>
  );
}

export default function DocumentsPage() {
  return (
    <div className="flex flex-1 flex-col gap-8 bg-background px-5 py-8 sm:px-8 lg:px-10">
      <header>
        <p className="text-sm font-semibold text-primary">LIBRARY</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
          Documents
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Organize and access your office documents.
        </p>
      </header>

      <section
        aria-label="Document summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </section>

      <section
        aria-label="Search and filter documents"
        className="grid gap-3 rounded-card border border-border bg-surface p-4 shadow-sm md:grid-cols-[minmax(0,1fr)_220px] md:items-end"
      >
        <div className="min-w-0">
          <label
            htmlFor="document-search"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            Search
          </label>
          <input
            id="document-search"
            type="search"
            readOnly
            placeholder="Search documents..."
            aria-label="Search documents (preview only)"
            className="h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div>
          <label
            htmlFor="category-filter"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            Category
          </label>
          <select
            id="category-filter"
            disabled
            defaultValue="All categories"
            className="h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground disabled:cursor-default disabled:opacity-100"
          >
            <option>All categories</option>
            <option>Finance</option>
            <option>Client Work</option>
            <option>HR</option>
            <option>Planning</option>
            <option>Operations</option>
            <option>Meetings</option>
          </select>
        </div>
      </section>

      <section aria-labelledby="recent-documents-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            id="recent-documents-heading"
            className="text-lg font-semibold text-foreground"
          >
            Recent Documents
          </h2>
          <p className="text-sm text-muted-foreground">
            {documents.length} documents
          </p>
        </div>
        {documents.length > 0 ? (
          <ul className="grid gap-4 xl:grid-cols-2">
            {documents.map((document) => (
              <DocumentCard key={document.name} document={document} />
            ))}
          </ul>
        ) : (
          <EmptyState
            icon="documents"
            title="No documents yet"
            description="Documents added to your workspace will appear here."
          />
        )}
      </section>
    </div>
  );
}
