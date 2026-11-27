# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Contact form email

The contact form sends submissions to `c20245518.fuentes@csav.edu.ph` through the Resend API from a server-side Astro endpoint. Before deploying:

1. Create a Resend API key and verify the domain you want to send from.
2. Set these environment variables in **Vercel → Project → Settings → Environment Variables**:
   - `RESEND_API_KEY`: your Resend API key
   - `RESEND_FROM_EMAIL`: a sender address on your verified domain, such as `Tharver Fuentes <contact@example.com>`
3. Add the same variables to a local `.env` file to test locally. `.env` is ignored by Git; never expose these values in client-side code or commit them.
4. Redeploy the Vercel project after adding or changing its environment variables.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
