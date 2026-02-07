---
description: How to scaffold a new project using the ISS Frontend Toolkit
---

# Workflow: Scaffold New ISS Web App

Use this workflow when the user asks to "create a new web app" or "start a new project" using the ISS standards.

## Prerequisites
- Ensure you have the `git` tool available (or ask the user).
- Ensure you are in the directory where the new project should be created.

## Steps

1.  **Ask for Project Name**: If not provided, ask the user for the name of the new application.
2.  **Clone the Toolkit**: Run the git clone command using the ISS Frontend Toolkit repository URL.
    > Note: Since we are in a local environment, we will simulate this by copying the files if the repo URL is local, or assume the remote URL is `https://github.com/your-org/iss-frontend-toolkit.git`. _For now, we will ask the user for the source path if unknown._

    ```bash
    git clone <SOURCE_REPO_URL> <NEW_PROJECT_NAME>
    ```

3.  **Reset Git History**: We want a fresh history for the new project.
    ```bash
    cd <NEW_PROJECT_NAME>
    # Powershell compliant removal
    Remove-Item -Recurse -Force .git
    git init
    ```

4.  **Install Dependencies**:
    ```bash
    npm install
    ```

5.  **Verify Setup**:
    ```bash
    npm run build
    ```

6.  **Notify User**: Inform the user that the project has been scaffolded with the standard ISS toolkit and is ready for custom development.
