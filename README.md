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

