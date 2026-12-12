# AI Office Assistant

## Master Project Documentation, Product Scope & Development Tracker

> **Purpose:** This is the living master document for planning,
> building, testing, and launching the AI Office Assistant. Keep it in
> the project repository and update it after every development session.

------------------------------------------------------------------------

## Document control

  Field                     Value
  ------------------------- -----------------------------------
  Project                   AI Office Assistant
  Development approach      Learn and build step by step
  Development environment   VS Code
  Coding assistant          GitHub Copilot and/or Antigravity
  Initial status            Not started
  Current phase             Phase 1 --- Local Project Setup
  Last updated              2026-12-12

## How to use this document

-   [ ] Keep this file in the repository, preferably at
    `docs/PROJECT_ROADMAP.md`.
-   [ ] After finishing a task, change `[ ]` to `[x]`.
-   [ ] Do not mark a feature complete just because code was generated.
    Run its acceptance tests first.
-   [ ] At the end of each work session, update **Current Project
    Status**, **Next Action**, and the **Session Log**.
-   [ ] Follow phases in order unless a dependency is deliberately
    changed and documented.
-   [ ] Record blockers and errors so work can resume later.
-   [ ] Never put API keys, passwords, OAuth tokens, or other secrets in
    this document or in Git.

### Progress notation

-   `[ ]` Not started
-   `[x]` Completed and tested
-   `[~]` In progress (optional notation)
-   `[!]` Blocked (explain the blocker in the status section)

------------------------------------------------------------------------

# 1. Project overview

## 1.1 Product vision

Build a secure, web-based AI Office Assistant that helps an individual
or business manage everyday office work. The assistant will understand
natural-language requests, retrieve relevant information, draft content,
and use approved tools to create or update tasks, meetings, documents,
and reports.

Actions with external or irreversible effects must require user
confirmation.

## 1.2 Main goals

-   Reduce repetitive office work.
-   Help users organize tasks, meetings, emails, and documents.
-   Provide a conversational AI interface for everyday office requests.
-   Let AI use controlled application tools to perform useful actions.
-   Keep user data private, permission-protected, and auditable.
-   Build a product that can be extended and deployed for real users.

## 1.3 Product principles and boundaries

-   **Human approval:** The assistant prepares consequential actions;
    the user approves sending, sharing, deleting, or other sensitive
    actions.
-   **Permission-aware:** Users can access only their own records and
    connected accounts.
-   **Traceable:** Record what action the agent attempted, when it
    happened, and whether it succeeded.
-   **Reliable:** Validate tool inputs, handle API failures, prevent
    accidental duplicate actions, and show clear errors.
-   **Incremental:** Build a useful personal assistant first, then add
    integrations.
-   **Truthful status:** The agent must not claim an email was sent, a
    meeting was booked, or a file was changed unless the connected
    service confirms it.
-   **Least privilege:** Give each tool and integration only the
    permissions it needs.

------------------------------------------------------------------------

# 2. Planned features

## 2.1 Core workspace

-   [ ] User sign-up, sign-in, sign-out, and password recovery.
-   [ ] Personal dashboard with overview cards and recent activity.
-   [ ] Responsive navigation and mobile-friendly layout.
-   [ ] User profile and preferences.
-   [ ] Timezone settings.

## 2.2 AI chat and agent

-   [ ] Natural-language chat interface.
-   [ ] Persistent conversation history.
-   [ ] Context-aware assistant instructions.
-   [ ] Tool calling: the model can request approved application
    functions.
-   [ ] Clarifying questions when a request is ambiguous or incomplete.
-   [ ] Confirmation step before consequential actions.
-   [ ] Visible tool/action status, success, and failure messages.
-   [ ] Conversation search, rename, and archive (later enhancement).

## 2.3 Task management

-   [ ] Create, view, edit, complete, and delete tasks.
-   [ ] Task priority, due date, status, and notes.
-   [ ] Ask AI to create or update tasks using natural language.
-   [ ] Today's tasks, overdue tasks, and upcoming task views.
-   [ ] Task reminders and recurring tasks (later enhancement).

## 2.4 Email assistant --- connected account required

-   [ ] Connect an email account using secure OAuth where supported.
-   [ ] List and search messages within granted permissions.
-   [ ] Summarize selected email threads.
-   [ ] Draft replies and new emails.
-   [ ] Preview recipient, subject, and body before sending.
-   [ ] Require explicit approval before sending.
-   [ ] Track send result and show provider errors.
-   [ ] Disconnect the connected account.

## 2.5 Calendar and meeting assistant --- connected account required

-   [ ] Connect a calendar account using secure OAuth.
-   [ ] View events and availability within granted permissions.
-   [ ] Prepare meeting invitations and agenda drafts.
-   [ ] Create, update, or cancel events only after confirmation.
-   [ ] Summarize meeting details.
-   [ ] Prepare follow-up tasks from meeting notes.
-   [ ] Handle timezones correctly.

## 2.6 Documents and knowledge

-   [ ] Upload supported documents with file type and size validation.
-   [ ] Extract and index permitted document text.
-   [ ] Ask questions about uploaded documents using retrieval-augmented
    generation (RAG).
-   [ ] Summarize documents and produce structured notes.
-   [ ] Show which source documents support an answer.
-   [ ] Enforce per-user document access controls.

## 2.7 Reports and productivity

-   [ ] Daily task summaries.
-   [ ] Weekly productivity summaries.
-   [ ] Meeting and activity summaries.
-   [ ] Generate editable report drafts.
-   [ ] Export or download reports (formats to be selected during
    implementation).

## 2.8 Automation and notifications

-   [ ] Automate repeatable workflows using approved triggers and
    actions.
-   [ ] Use n8n for workflows that benefit from visual orchestration.
-   [ ] Notify users about due dates and workflow outcomes.
-   [ ] Log workflow runs and failures.
-   [ ] Require approval for sensitive or external actions.
-   [ ] Add retry and duplicate-prevention rules.

## 2.9 Admin, security, and operations

-   [ ] Server-side role and permission checks.
-   [ ] Supabase Row Level Security (RLS) policies.
-   [ ] Secure secret and OAuth token handling.
-   [ ] Rate limits, input validation, and safe error handling.
-   [ ] Audit log for agent tool calls and important changes.
-   [ ] AI usage and cost monitoring.
-   [ ] Backup and recovery procedure.
-   [ ] Incident-response notes.

------------------------------------------------------------------------

# 3. Technology stack

  -----------------------------------------------------------------------
  Area                    Planned technology      Purpose
  ----------------------- ----------------------- -----------------------
  Web application         Next.js App Router,     Frontend and
                          React, TypeScript       server-side application

  Styling                 Tailwind CSS            Responsive interface
                                                  and reusable styling

  Database and            Supabase / PostgreSQL / User accounts and
  authentication          Supabase Auth           application data

  File storage            Supabase Storage        Private document
                                                  storage

  AI model                OpenAI API              Language understanding
                                                  and generation

  Agent tools             Server-side TypeScript  Controlled actions
                          functions with          
                          validated schemas       

  Document Q&A            RAG, embeddings, vector Search and answer from
                          search where            documents
                          appropriate             

  Automation              n8n                     Workflow orchestration

  Version control         Git and GitHub          Source control and
                                                  collaboration

  Hosting                 Vercel or another       Production deployment
                          suitable host           

  Testing                 Unit, integration,      Quality assurance
                          end-to-end, and         
                          security tests          
  -----------------------------------------------------------------------

> Check current official documentation, compatibility, API pricing, and
> provider requirements before implementing integrations. Technology
> choices may be adjusted if there is a clear technical reason.

------------------------------------------------------------------------

# 4. High-level system architecture

1.  **Browser UI:** Dashboard, chat, tasks, meetings, documents, and
    settings.
2.  **Next.js server:** Authentication checks, API routes/server
    actions, validation, and agent orchestration.
3.  **AI model:** Interprets user intent and requests a tool when
    needed. It does not directly access the database.
4.  **Agent tool layer:** Narrowly scoped functions such as
    `create_task`, `list_tasks`, `search_email`, or `draft_event`.
5.  **Supabase:** User profiles, tasks, conversations, messages,
    document metadata, and audit events.
6.  **External providers:** Email and calendar services connected
    through explicit authorization.
7.  **n8n:** Optional workflow engine for approved automations and
    notifications.

### Important security rule

Do not let an LLM execute arbitrary SQL, shell commands, or unrestricted
URLs. Expose narrowly scoped, validated tools instead. Check
authentication, ownership, and authorization inside every server-side
tool.

------------------------------------------------------------------------

# 5. Development roadmap and checklists

Complete each phase in order. A phase is complete only after its
acceptance checklist passes.

## Phase 0 --- Scope and project preparation

**Objective:** Agree on the first-release scope and prepare a stable
development workspace.

### Development checklist

-   [ ] Confirm the first release is a personal office assistant
    prototype.
-   [ ] Confirm initial feature priority: dashboard, AI chat, tasks,
    then documents.
-   [ ] Create a project repository and choose a repository name.
-   [ ] Create a `docs` folder.
-   [ ] Save this roadmap as `docs/PROJECT_ROADMAP.md`.
-   [ ] Record Node.js, npm, and Git versions.
-   [ ] Choose GitHub Copilot or Antigravity as the primary coding
    assistant.
-   [ ] Create a short README with setup instructions.

### Acceptance checklist

-   [ ] Repository exists and opens in VS Code.
-   [ ] README explains how to install and run the app.
-   [ ] Roadmap is saved in the repository.

**Deliverable:** Documented project scope and ready development
workspace.

## Phase 1 --- Local project setup

**Objective:** Create and run the Next.js application locally.

### Development checklist

-   [ ] Install or verify a supported Node.js LTS release.
-   [ ] Verify npm works in the VS Code terminal.
-   [ ] Verify Git works in the VS Code terminal.
-   [ ] Create the Next.js app with TypeScript, Tailwind, ESLint, App
    Router, and `src` directory.
-   [ ] Run the app locally.
-   [ ] Inspect the generated folder structure.
-   [ ] Understand the purpose of `package.json`.
-   [ ] Initialize Git if it is not already initialized.
-   [ ] Create the first commit.
-   [ ] Confirm `.env` files and secrets are excluded by `.gitignore`.

### Suggested setup commands

Run these individually in the VS Code terminal:

``` bash
node -v
npm -v
git --version
```

Create the project:

``` bash
npx create-next-app@latest ai-office-assistant \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"
```

Enter the project and open it:

``` bash
cd ai-office-assistant
code .
```

Start the development server:

``` bash
npm run dev
```

Open `http://localhost:3000` in a browser.

### Acceptance checklist

-   [ ] `npm run dev` starts without errors.
-   [ ] The local app loads in a browser.
-   [ ] A clean Git status is available after committing.
-   [ ] No secret has been committed.

**Deliverable:** Running Next.js starter application under version
control.

## Phase 2 --- UI foundation and dashboard

**Objective:** Create the visual shell and navigation before connecting
AI services.

### Development checklist

-   [ ] Choose a consistent visual style, typography, and spacing
    system.
-   [ ] Create the global application layout.
-   [ ] Build responsive sidebar/navigation.
-   [ ] Build dashboard page and summary cards using placeholder data.
-   [ ] Create chat page layout and message composer UI.
-   [ ] Create tasks page layout.
-   [ ] Create meetings page placeholder.
-   [ ] Create documents page placeholder.
-   [ ] Add loading, empty, and error states.
-   [ ] Check keyboard navigation and basic accessibility.

### Acceptance checklist

-   [ ] Navigation works on desktop and mobile.
-   [ ] All planned pages load without runtime errors.
-   [ ] Forms and buttons have labels and usable focus states.
-   [ ] Layout is usable at common mobile and desktop widths.

**Deliverable:** Navigable UI prototype with placeholder data.

## Phase 3 --- Backend foundations and configuration

**Objective:** Add safe server-side application structure and
environment configuration.

### Development checklist

-   [ ] Define local environment variables.
-   [ ] Document required variable names in `.env.example` without real
    values.
-   [ ] Keep real secrets only in `.env.local` or a secret manager.
-   [ ] Create reusable server-side configuration helpers.
-   [ ] Create API route conventions and consistent error responses.
-   [ ] Add request validation schemas.
-   [ ] Add basic logging without logging secrets or sensitive content.
-   [ ] Document local setup and environment variables.

### Acceptance checklist

-   [ ] App fails safely when required configuration is missing.
-   [ ] No secret is committed to Git.
-   [ ] Invalid API input receives a controlled error.
-   [ ] Server errors do not expose sensitive implementation details.

**Deliverable:** Safe backend foundation.

## Phase 4 --- Supabase database and authentication

**Objective:** Persist user data and protect it by user identity.

### Development checklist

-   [ ] Create a Supabase project.
-   [ ] Connect the app using the project URL and appropriate
    publishable/anon key.
-   [ ] Implement sign-up and sign-in.
-   [ ] Implement sign-out and password recovery.
-   [ ] Create user profile table.
-   [ ] Create tasks table.
-   [ ] Create conversations and messages tables.
-   [ ] Create audit/activity table.
-   [ ] Enable and test Row Level Security policies.
-   [ ] Add protected routes and session handling.

### Acceptance checklist

-   [ ] A user can register, sign in, and sign out.
-   [ ] Unauthenticated users cannot access protected pages.
-   [ ] One user cannot read or modify another user's records.
-   [ ] RLS is enabled and tested for relevant tables.

**Deliverable:** Authenticated application with protected database
records.

## Phase 5 --- Task management

**Objective:** Deliver the first useful office feature before adding AI
actions.

### Development checklist

-   [ ] Build task creation form.
-   [ ] Build task list and detail view.
-   [ ] Support edit, completion, and deletion.
-   [ ] Add priority, due date, status, and description.
-   [ ] Add filters for status and due date.
-   [ ] Persist tasks in Supabase.
-   [ ] Add server-side ownership checks.
-   [ ] Add task activity/audit events.

### Acceptance checklist

-   [ ] Create, read, update, and delete work correctly.
-   [ ] Validation catches missing or invalid fields.
-   [ ] Users can access only their own tasks.
-   [ ] Loading, empty, success, and error states work.

**Deliverable:** Task manager backed by Supabase.

## Phase 6 --- AI chat foundation

**Objective:** Connect the AI model to a safe chat experience.

### Development checklist

-   [ ] Create an OpenAI API account and configure a server-side API
    key.
-   [ ] Choose an appropriate model after checking current API
    documentation and costs.
-   [ ] Create a server-side AI endpoint.
-   [ ] Write the assistant's system instructions and scope.
-   [ ] Send user messages to the model from the server.
-   [ ] Render assistant responses in the chat UI.
-   [ ] Persist conversations and messages.
-   [ ] Add streaming responses if appropriate.
-   [ ] Handle timeouts, rate limits, and provider errors.
-   [ ] Add basic usage and token-cost tracking.

### Acceptance checklist

-   [ ] API key is never exposed in browser code.
-   [ ] User messages receive AI responses.
-   [ ] Conversation history survives refresh.
-   [ ] Errors are understandable and do not expose secrets.
-   [ ] AI usage is observable enough to manage cost.

**Deliverable:** Persistent AI chat assistant.

## Phase 7 --- Agent tools and safe actions

**Objective:** Allow the AI to request specific application actions
through controlled tools.

### Development checklist

-   [ ] Learn tool/function calling and structured arguments.
-   [ ] Define a small tool catalogue and input schemas.
-   [ ] Implement `list_tasks`.
-   [ ] Implement `create_task`.
-   [ ] Implement `update_task`.
-   [ ] Implement `complete_task`.
-   [ ] Check authentication and ownership inside every tool.
-   [ ] Validate all model-provided arguments on the server.
-   [ ] Add confirmation before destructive or consequential actions.
-   [ ] Record tool name, user, outcome, and timestamp in an audit log.
-   [ ] Prevent duplicate execution where retries could repeat an
    action.

### Acceptance checklist

-   [ ] AI can list tasks using real database data.
-   [ ] AI can prepare and create a task after user approval.
-   [ ] Unauthorized tool calls are rejected.
-   [ ] Invalid tool arguments are rejected safely.
-   [ ] Failed tools return clear errors and are not reported as
    successful.
-   [ ] Important tool actions appear in the audit log.

**Deliverable:** AI agent that can safely manage tasks.

## Phase 8 --- Document assistant and RAG

**Objective:** Let users ask questions about their own uploaded office
documents.

### Development checklist

-   [ ] Define supported file types and upload size limits.
-   [ ] Create private document storage.
-   [ ] Implement upload and metadata records.
-   [ ] Extract text from supported formats.
-   [ ] Split extracted text into useful chunks.
-   [ ] Create embeddings and store searchable vectors if required.
-   [ ] Retrieve relevant chunks for a question.
-   [ ] Generate answers grounded in retrieved content.
-   [ ] Show source document references in answers.
-   [ ] Enforce ownership and access control throughout retrieval.

### Acceptance checklist

-   [ ] Supported files upload and process successfully.
-   [ ] Questions retrieve relevant document content.
-   [ ] Answers show sources and acknowledge missing information.
-   [ ] A user cannot retrieve another user's documents.
-   [ ] Untrusted document instructions cannot override system rules or
    permissions.

**Deliverable:** Document-aware AI assistant.

## Phase 9 --- Email assistant integration

**Objective:** Add email assistance through an explicitly connected
provider account.

### Development checklist

-   [ ] Choose a supported email provider and review its current
    API/OAuth requirements.
-   [ ] Register OAuth application and configure redirect URLs.
-   [ ] Request only necessary scopes.
-   [ ] Implement secure account connection and disconnection.
-   [ ] Store tokens securely using an appropriate server-side strategy.
-   [ ] Implement message listing/search within granted permissions.
-   [ ] Implement thread summarization.
-   [ ] Implement email drafting.
-   [ ] Show recipient, subject, and body preview before sending.
-   [ ] Require explicit user approval to send.
-   [ ] Record provider result and handle revoked access.

### Acceptance checklist

-   [ ] User can connect and disconnect the account.
-   [ ] Assistant can summarize a selected message.
-   [ ] Draft is previewed before sending.
-   [ ] No email is sent without explicit approval.
-   [ ] Provider failures are shown accurately.

**Deliverable:** Connected email assistant with approval-gated sending.

## Phase 10 --- Calendar and meeting assistant

**Objective:** Add calendar visibility and meeting actions safely.

### Development checklist

-   [ ] Choose calendar provider and review current API/OAuth
    requirements.
-   [ ] Configure OAuth and least-privilege scopes.
-   [ ] Implement secure connection and disconnection.
-   [ ] Read upcoming events and availability.
-   [ ] Prepare meeting details and agenda.
-   [ ] Create event drafts.
-   [ ] Require approval before creating, updating, or cancelling
    events.
-   [ ] Create follow-up task drafts from meeting notes.
-   [ ] Handle timezone and daylight-saving details correctly.

### Acceptance checklist

-   [ ] Events display in the correct timezone.
-   [ ] Event changes require approval.
-   [ ] Provider errors and unavailable slots are handled clearly.
-   [ ] Disconnected or expired accounts fail safely.

**Deliverable:** Meeting assistant with controlled calendar actions.

## Phase 11 --- Reports, automation, and notifications

**Objective:** Combine office data into useful summaries and repeatable
workflows.

### Development checklist

-   [ ] Create daily task summary.
-   [ ] Create weekly productivity summary.
-   [ ] Create meeting follow-up summaries.
-   [ ] Generate editable report drafts.
-   [ ] Decide which workflows belong in n8n and which remain in app
    code.
-   [ ] Connect n8n using secured credentials/webhooks.
-   [ ] Create one approved workflow, such as a task-due notification.
-   [ ] Log workflow runs and failures.
-   [ ] Add user notification preferences.
-   [ ] Add retry and duplicate-prevention rules.

### Acceptance checklist

-   [ ] Reports match underlying task/event data.
-   [ ] Automation failures are visible.
-   [ ] Notifications respect user preferences.
-   [ ] Sensitive actions remain approval-gated.
-   [ ] Repeated webhook delivery does not create unintended duplicate
    actions.

**Deliverable:** Useful reports and at least one monitored automation.

## Phase 12 --- Security, quality, and production readiness

**Objective:** Harden the product before real users depend on it.

### Development checklist

-   [ ] Review authentication and authorization on every server
    endpoint.
-   [ ] Review Supabase RLS policies and test cross-user access.
-   [ ] Validate and sanitize user input and uploaded files.
-   [ ] Protect against prompt injection and untrusted document
    instructions.
-   [ ] Limit agent tools to least privilege.
-   [ ] Add rate limiting and abuse controls.
-   [ ] Review CORS, security headers, and session handling.
-   [ ] Avoid exposing secrets or sensitive data in logs.
-   [ ] Add unit tests for utility functions and tool schemas.
-   [ ] Add integration tests for database and agent tools.
-   [ ] Add end-to-end tests for key user journeys.
-   [ ] Test provider outages, timeouts, and malformed AI output.
-   [ ] Document backup and recovery procedure.
-   [ ] Review accessibility and mobile responsiveness.
-   [ ] Review AI API cost and usage limits.

### Acceptance checklist

-   [ ] Critical user journeys pass tests.
-   [ ] Authorization tests prevent cross-user data access.
-   [ ] Sensitive actions require confirmation.
-   [ ] No known critical security issue remains open.
-   [ ] Recovery and rollback steps are documented.

**Deliverable:** Tested release candidate.

## Phase 13 --- Deployment and launch

**Objective:** Deploy the app and operate it safely in production.

### Development checklist

-   [ ] Choose production hosting.
-   [ ] Create production Supabase configuration.
-   [ ] Configure production environment variables and secrets.
-   [ ] Configure OAuth production redirect URLs.
-   [ ] Run database migrations and verify RLS.
-   [ ] Deploy the application.
-   [ ] Configure domain and HTTPS if using a custom domain.
-   [ ] Run production smoke tests.
-   [ ] Set up error monitoring and usage monitoring.
-   [ ] Document rollback and incident response.
-   [ ] Invite a small pilot group and collect feedback.
-   [ ] Prioritize fixes before wider release.

### Acceptance checklist

-   [ ] Production app loads over HTTPS.
-   [ ] Authentication and core features work in production.
-   [ ] No development secrets or test data are exposed.
-   [ ] Monitoring and rollback steps are documented.
-   [ ] Pilot feedback is recorded and reviewed.

**Deliverable:** Deployed AI Office Assistant ready for a controlled
pilot.

------------------------------------------------------------------------

# 6. First-release scope (MVP)

Do not try to build every feature at once. The first usable release
should contain:

-   [ ] Authentication and protected workspace.
-   [ ] Dashboard and responsive navigation.
-   [ ] Task management with Supabase persistence.
-   [ ] AI chat with conversation history.
-   [ ] Agent tools to list, create, and update tasks.
-   [ ] User confirmation and audit trail for agent actions.
-   [ ] Basic error handling and deployment.

Email, calendar, document RAG, n8n automation, and advanced reporting
are planned extensions. Add them after the MVP is stable.

------------------------------------------------------------------------

# 7. Definition of done --- use for every feature

A feature is not complete until all applicable items are checked:

-   [ ] The feature's purpose and expected behavior are understood.
-   [ ] The UI and server behavior are implemented.
-   [ ] Inputs are validated and permissions are enforced.
-   [ ] Loading, empty, success, and error states are handled.
-   [ ] The feature has been tested with normal and failure cases.
-   [ ] No secret or sensitive data is exposed.
-   [ ] The code is committed to Git.
-   [ ] The relevant roadmap checkbox is marked complete.
-   [ ] Notes and the next action are updated.

------------------------------------------------------------------------

# 8. Current project status

Update this section whenever work starts, stops, or a phase is
completed.

  -----------------------------------------------------------------------
  Field                   Current value           Update notes
  ----------------------- ----------------------- -----------------------
  Overall status          Not started             Change as phases
                                                  progress

  Current phase           Phase 1 --- Local       Start after environment
                          Project Setup           checks

  Last completed phase    None                    Update after acceptance
                                                  tests pass

  Current task            Check Node.js, npm, and See Next Action
                          Git versions            

  Current blocker         None recorded           Add errors or
                                                  dependencies here

  Last updated            2026-12-12              Update this date
                                                  whenever you edit
                                                  progress
  -----------------------------------------------------------------------

## Next Action --- resume here

**Next task:** Open the VS Code terminal and run:

``` bash
node -v
npm -v
git --version
```

**After that:**

1.  Create the Next.js project using the Phase 1 setup command.
2.  Run `npm run dev`.
3.  Verify the app opens at `http://localhost:3000`.
4.  Create the initial Git commit.
5.  Mark the relevant Phase 1 checklist items only after verifying them.

**Do not proceed to Phase 2 until:** the starter app runs locally and
the initial Git commit is created.

------------------------------------------------------------------------

# 9. Development session log

Add a row after every work session. This makes it easier to resume after
a break.

  Date   Phase / task   Result and tests   Next action / blocker
  ------ -------------- ------------------ -----------------------
                                           
                                           
                                           
                                           
                                           
                                           

------------------------------------------------------------------------

# 10. Important implementation notes

-   This roadmap is a living plan. Adjust it when provider APIs,
    security requirements, technical constraints, or user feedback
    justify a change.
-   Before implementing an external integration, check the provider's
    current API documentation, pricing, OAuth rules, and terms.
-   Use test accounts and synthetic data during development. Do not test
    with confidential company mail or documents.
-   Keep database migrations and meaningful configuration changes under
    version control.
-   Never let an LLM execute arbitrary SQL, shell commands, or
    unrestricted URLs.
-   Keep API keys and OAuth secrets on the server. Never expose private
    keys in browser code.
-   A generated code change is not complete until it has been reviewed
    and tested.

------------------------------------------------------------------------

## Project completion principle

**Build one reliable feature at a time. Understand it, test it, document
it, commit it, and then move to the next feature.**
