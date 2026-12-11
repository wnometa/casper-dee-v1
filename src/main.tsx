import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.css";

function StartupScreen({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="startup-screen">
      <section className="startup-card" role="alert">
        <h1 className="startup-title">{title}</h1>
        <div className="startup-message">{children}</div>
      </section>
    </main>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Missing #root element");
}

const root = ReactDOM.createRoot(rootElement);
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();
let validSupabaseUrl = false;

if (supabaseUrl) {
  try {
    const url = new URL(supabaseUrl);
    validSupabaseUrl = url.protocol === "https:" || url.protocol === "http:";
  } catch {
    validSupabaseUrl = false;
  }
}

if (!validSupabaseUrl || !supabaseAnonKey) {
  root.render(
    <StartupScreen title="Supabase configuration is missing">
      <p>
        Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to this
        deployment's Vercel environment variables, then redeploy.
      </p>
    </StartupScreen>
  );
} else {
  import("./App")
    .then(({ default: App }) => {
      root.render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      );
    })
    .catch((error: unknown) => {
      console.error("Failed to load the application", error);
      root.render(
        <StartupScreen title="The application could not be loaded">
          <p>Check the browser console and Vercel deployment logs for details.</p>
        </StartupScreen>
      );
    });
}
