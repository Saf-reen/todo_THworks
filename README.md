# Welcome to my project


**Use your preferred IDE**

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
 
## Additional Notes

- **GitHub Repository**: Make sure this repository is public or otherwise accessible to reviewers. If you prefer to keep it private, add the reviewers as collaborators or provide a temporary access link. A public repo makes it easiest for reviewers to clone and run the project without extra steps.

- **How to run (short)**: the project uses Vite. From the project root run:

```powershell
# install dependencies
npm install

# start development server (Vite)
npm run dev

# build for production
npm run build

# preview a production build locally
npm run preview
```

- **Notes about the API / backend**: This repository may rely on an external API or Supabase (see `supabase/config.toml`). To make testing easier we included a Postman collection at `postman_collection.json` (root). Import it into Postman or a compatible client to see and test example endpoints. The collection uses a `{{baseUrl}}` variable — set it to your running backend URL (for example `http://localhost:3000`) or to your deployed API.

- **API Documentation (Postman)**: Import `postman_collection.json` into Postman (File → Import → choose file). The collection contains example requests for common CRUD operations (tasks, auth). If your backend differs, update the request URLs or collection variables accordingly.

- If your project uses environment variables (for example Supabase keys), add a `.env` file or set them in your environment before running. Do NOT commit secrets to the repository.

- If you want a step-by-step reviewer checklist, consider adding a short CONTRIBUTING.md or a Review.md with the repository URL, expected features, and test credentials (safe demo credentials) if needed.

