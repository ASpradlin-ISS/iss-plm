# ISS Frontend Toolkit - Developer Guide

This repository serves as the **Standard Frontend Scaffolding** for all new ISS web applications. It is designed to be cloned or used as a template to ensure consistent aesthetics ("Premium" look) and architecture across our products.

## How to Start a New Project

### Option 1: Using this Repo as a Template (New Local Implementation)
1.  **Clone this repository** into your new project folder.
    ```bash
    git clone https://github.com/your-org/iss-frontend-toolkit.git my-new-app
    ```
2.  **Remove the existing git history** to start fresh.
    ```bash
    cd my-new-app
    rm -rf .git
    git init
    ```
3.  **Install Dependencies**.
    ```bash
    npm install
    ```
4.  **Start Developing**.
    ```bash
    npm run dev
    ```

### Option 2: Hydrating an Existing Empty Repository
If you already created a repo on GitHub but haven't written code yet:

1.  **Clone this toolkit** to a temporary folder.
    ```bash
    git clone https://github.com/your-org/iss-frontend-toolkit.git temp-toolkit
    ```
2.  **Copy the files** (excluding `.git`) to your project folder.
    -   *Windows*: Copy all files from `temp-toolkit` to `your-project-folder`.
    -   *Mac/Linux*: `rsync -av --exclude='.git' temp-toolkit/ your-project-folder/`
3.  **Push to your existing remote**:
    ```bash
    cd your-project-folder
    git add .
    git commit -m "feat: Scaffold application using ISS Frontend Toolkit"
    git push origin main
    ```

## Architecture Overview

-   **`src/styles/theme.css`**: The heart of the design system. Modify colors or font variables here to brand the application for specific clients.
-   **`src/layout/DashboardLayout`**: The standard application shell (Sidebar + Header + Outlet).
-   **`src/pages/`**: Contains page templates. `Components.jsx` is the style guide; `Dashboard.jsx` is the landing page.
-   **`src/components/`**: Standard reusable "Atoms".

## Core Components

Use these pre-built components to maintain consistency:

-   **Wrapper Components**:
    -   `Card`: The primary container for content. Supports `title` and `actions` props.
    -   `Table`: Styled data table with `Thead`, `Tbody`, `Tr`, `Th`, `Td` sub-components.

-   **Form Elements**:
    -   `Button`: Variants: `primary`, `secondary`, `success`, `danger`, `ghost`. Supports `isLoading`.
    -   `Input`: Supports `label`, `error`, `icon`, and `fullWidth` props.

-   **Visualizations**:
    -   `EarningsChart`: Example Area Chart (using Recharts).
    -   `RevenuePieChart`: Example Pie Chart (using Recharts).

## Routing

The app uses `react-router-dom` v6+.
-   **Main Layout**: Routes nested under `<DashboardLayout>`.
-   **Auth Layout**: Routes like `/login` are outside the dashboard shell.

## Best Practices

-   **Do not modify `src/components` directly** unless you are fixing a bug that applies to *all* apps.
-   **Extend, don't overwrite**: If you need a specific button style for one app, create a new component wrapping the base `Button` or add a specific class, rather than changing the core toolkit.
-   **Icons**: Use `lucide-react` for all iconography.
