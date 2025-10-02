import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-1237c7bc/health", (c) => {
  return c.json({ status: "ok" });
});

// Example endpoint for future profile data handling
app.post("/make-server-1237c7bc/save-profile", async (c) => {
  try {
    const profileData = await c.req.json();
    
    // Store profile data in key-value store
    const profileId = crypto.randomUUID();
    await kv.set(`profile:${profileId}`, profileData);
    
    return c.json({ 
      profileId,
      message: "Profile data saved successfully" 
    });
  } catch (error) {
    console.log(`Save profile error: ${error}`);
    return c.json({ error: "Internal server error while saving profile" }, 500);
  }
});

// Get profile data
app.get("/make-server-1237c7bc/profile/:id", async (c) => {
  try {
    const profileId = c.req.param('id');
    const profileData = await kv.get(`profile:${profileId}`);
    
    if (!profileData) {
      return c.json({ error: "Profile not found" }, 404);
    }
    
    return c.json({ profile: profileData });
  } catch (error) {
    console.log(`Get profile error: ${error}`);
    return c.json({ error: "Internal server error while retrieving profile" }, 500);
  }
});

Deno.serve(app.fetch);