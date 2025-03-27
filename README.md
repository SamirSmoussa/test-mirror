I'll add more detail to the Design Pattern section in your guidelines. Here's an expanded version focusing on design patterns used in the project:

# SWA External Website Project

This project is hosted on **Alibaba Cloud (ECS)** and requires the following prerequisites and setup to run successfully.

---

## Prerequisites

Ensure you have the following installed before running the project:

- **Node.js**: Version **20.11.0** or older
- **Angular CLI**: Version **18**
- **npm** (Node Package Manager)

---

## Setting Up the Project

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Running the Website

- **Without Building:**

  ```bash
  ng serve --open
  ```

  This will open the website at `localhost:4200`.

- **Building the Website:**

  - **For Staging:**
    ```bash
    ng build -c staging
    ```
  - **For Production:**
    ```bash
    ng build -c production
    ```

- **Post-Build Steps:**

  1. Navigate to `Files Backup > RevisedV18CompatibleScripts`.
  2. Copy all files from this directory and paste them inside `dist/client` in the root directory.

### 4. Running the Website After Build

```bash
cd dist/client
node proxy-server.mjs
```

The website will be accessible at `localhost:4200`.

---

## Design Pattern & Development Guidelines

### Architecture Overview

This project follows a **Feature-Based Directory Structure** in Angular 18, organizing code around business features rather than technical types.

### Core Design Patterns

1. **Component Pattern**

   - Use small, focused components with single responsibilities
   - Implement smart (container) and presentational (dumb) components
   - Container components manage state and data fetching
   - Presentational components focus purely on UI rendering

2. **Observable Pattern**

   - Utilize RxJS Observables for reactive state management
   - Implement the async pipe in templates to handle subscriptions
   - Use behavior subjects for state that changes over time

3. **Dependency Injection**

   - Leverage Angular's DI system for loose coupling
   - Provide services at the appropriate level (root, feature, component)
   - Use interface segregation principle when designing service APIs

4. **Repository Pattern**

   - Abstract data access behind repository services
   - Each data entity type should have its own repository
   - Repositories handle API calls, caching, and data transformation

5. **Strategy Pattern**
   - Use for interchangeable algorithms or behaviors
   - Implement for features with multiple implementation options

### Directory Structure

```
src/
├── app/
│   ├── _shared/                  # Reusable components across features
│   │   ├── components/
│   │   ├── directives/
│   │   ├── pipes/
│   │   └── services/
│   │
│   ├── core/                     # Application-wide singleton services
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── services/
│   │
│   ├── features/                 # Main feature modules
│   │   ├── news/                 # News feature
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── routes.ts
│   │   │
│   │   ├── static-pages/         # Static content pages
│   │   │   ├── components/
│   │   │   └── routes.ts
│   │   │
│   │   └── ... other features
│   │
│   ├── app.routes.ts             # Main routes configuration
│   ├── app.config.ts             # App configuration
│   └── app.component.ts          # Root component
```

### Feature Development Guidelines

1. **Create a feature folder** for each distinct functionality
2. **Structure components** within feature folders
3. **Keep feature-specific code** within its feature folder
4. **Use proper routing** with feature-specific route files
5. **Implement lazy loading** for performance optimization
6. **Simple static pages** should be placed in `features/static-pages/`

### Routing Best Practices

- Create a dedicated `routes.ts` file for each feature
- Use lazy loading in the main app.routes.ts file:
  ```typescript
  {
    path: 'feature-name',
    loadChildren: () => import('./features/feature-name/routes')
      .then(m => m.FEATURE_NAME_ROUTES)
  }
  ```

---

## How to Raise a Pull Request (PR)

**Branch Workflow:**

```
Feature Branch → Dev → Staging → Master
```

### Steps to Create a PR

```bash
# Create a feature branch from dev
git checkout dev
git pull origin dev
git checkout -b feature/your-feature-name

# Before creating PR
git checkout feature/your-feature-name
git pull origin dev  # Get latest dev changes
git merge dev        # Merge dev into your feature
# Resolve any conflicts
git push origin feature/your-feature-name
```

---

## PR Guidelines

### 1. **Unit Testing**

- Every PR **must include unit tests** covering the new functionality and its impact on existing services.
- Attach **test results/coverage reports** with your PR.

### 2. **System Impact**

- Describe the impact of the PR on the system.
- Include **screenshots** or descriptions of new views or changes to existing ones.
- Document any changes in **user experience or system behavior**.

### 3. **PR Description**

- Provide a **detailed explanation** of what the PR includes.
- Mention any **new features, bug fixes, or improvements**.
- Link to any relevant issues or related PRs.

---

## Pre-PR Checklist

### 1. **Code Integration**

- Merge the latest `dev` branch into your feature branch.
- Resolve any **merge conflicts**.
- If unsure about conflict resolution, contact the **ATIT team**.
- Run all **tests locally** after merging `dev`.

### 2. **Conflict Resolution Process**

- Review conflicts carefully and understand changes in both your branch and `dev`.
- Reach out to **ATIT** if resolution is unclear.
- Document any significant merge decisions in the PR description.

---

## Reporting Issues

If you've found any new issue, please raise a new **Issue** under the **Issues** section in GitHub. Assign it to the relevant person, add necessary tags, include a screenshot, reproducing steps, environment name, and set the priority.

---

**For further support, contact the ATIT team.**
