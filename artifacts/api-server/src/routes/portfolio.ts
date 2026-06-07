import { Router } from "express";
import { db } from "@workspace/db";
import {
  profileTable,
  skillsTable,
  projectsTable,
  experiencesTable,
  educationTable,
  servicesTable,
  testimonialsTable,
  blogPostsTable,
  contactMessagesTable,
} from "@workspace/db";
import { eq, desc, count } from "drizzle-orm";
import {
  SubmitContactBody,
  ListProjectsQueryParams,
  GetProjectParams,
  GetBlogPostParams,
} from "@workspace/api-zod";

const router = Router();

// GET /api/profile
router.get("/profile", async (req, res) => {
  try {
    const profiles = await db.select().from(profileTable).limit(1);
    if (profiles.length === 0) {
      return res.status(404).json({ error: "Profile not found" });
    }
    return res.json(profiles[0]);
  } catch (err) {
    req.log.error({ err }, "Error fetching profile");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/skills
router.get("/skills", async (req, res) => {
  try {
    const skills = await db
      .select()
      .from(skillsTable)
      .orderBy(skillsTable.sortOrder, skillsTable.name);
    return res.json(skills);
  } catch (err) {
    req.log.error({ err }, "Error fetching skills");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/projects
router.get("/projects", async (req, res) => {
  try {
    const parsed = ListProjectsQueryParams.safeParse(req.query);
    const featured = parsed.success ? parsed.data.featured : undefined;

    let query = db.select().from(projectsTable).$dynamic();
    if (featured !== undefined) {
      query = query.where(eq(projectsTable.featured, featured));
    }
    const projects = await query.orderBy(projectsTable.sortOrder, desc(projectsTable.createdAt));
    return res.json(projects);
  } catch (err) {
    req.log.error({ err }, "Error fetching projects");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/projects/:slug
router.get("/projects/:slug", async (req, res) => {
  try {
    const parsed = GetProjectParams.safeParse(req.params);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid slug" });
    }
    const projects = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.slug, parsed.data.slug))
      .limit(1);
    if (projects.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    return res.json(projects[0]);
  } catch (err) {
    req.log.error({ err }, "Error fetching project");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/experiences
router.get("/experiences", async (req, res) => {
  try {
    const experiences = await db
      .select()
      .from(experiencesTable)
      .orderBy(desc(experiencesTable.id));
    return res.json(experiences);
  } catch (err) {
    req.log.error({ err }, "Error fetching experiences");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/education
router.get("/education", async (req, res) => {
  try {
    const education = await db
      .select()
      .from(educationTable)
      .orderBy(desc(educationTable.startYear));
    return res.json(education);
  } catch (err) {
    req.log.error({ err }, "Error fetching education");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/services
router.get("/services", async (req, res) => {
  try {
    const services = await db.select().from(servicesTable);
    return res.json(services);
  } catch (err) {
    req.log.error({ err }, "Error fetching services");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/testimonials
router.get("/testimonials", async (req, res) => {
  try {
    const testimonials = await db.select().from(testimonialsTable);
    return res.json(testimonials);
  } catch (err) {
    req.log.error({ err }, "Error fetching testimonials");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/blog
router.get("/blog", async (req, res) => {
  try {
    const posts = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.isPublished, true))
      .orderBy(desc(blogPostsTable.publishedDate));
    return res.json(posts);
  } catch (err) {
    req.log.error({ err }, "Error fetching blog posts");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/blog/:slug
router.get("/blog/:slug", async (req, res) => {
  try {
    const parsed = GetBlogPostParams.safeParse(req.params);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid slug" });
    }
    const posts = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.slug, parsed.data.slug))
      .limit(1);
    if (posts.length === 0) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    return res.json(posts[0]);
  } catch (err) {
    req.log.error({ err }, "Error fetching blog post");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/contact
router.post("/contact", async (req, res) => {
  try {
    const parsed = SubmitContactBody.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid request body" });
    }
    const [message] = await db
      .insert(contactMessagesTable)
      .values(parsed.data)
      .returning();
    return res.status(201).json(message);
  } catch (err) {
    req.log.error({ err }, "Error saving contact message");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/contact/messages
router.get("/contact/messages", async (req, res) => {
  try {
    const messages = await db
      .select()
      .from(contactMessagesTable)
      .orderBy(desc(contactMessagesTable.createdAt));
    return res.json(messages);
  } catch (err) {
    req.log.error({ err }, "Error fetching contact messages");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/stats
router.get("/stats", async (req, res) => {
  try {
    const [projectsCount] = await db.select({ count: count() }).from(projectsTable);
    const [skillsCount] = await db.select({ count: count() }).from(skillsTable);
    const [experiencesCount] = await db.select({ count: count() }).from(experiencesTable);
    const [blogCount] = await db.select({ count: count() }).from(blogPostsTable).where(eq(blogPostsTable.isPublished, true));
    const [testimonialsCount] = await db.select({ count: count() }).from(testimonialsTable);

    // Calculate years of experience from earliest job
    const earliestExp = await db
      .select({ startDate: experiencesTable.startDate })
      .from(experiencesTable)
      .orderBy(experiencesTable.startDate)
      .limit(1);

    let yearsOfExperience = 0;
    if (earliestExp.length > 0) {
      const startYear = parseInt(earliestExp[0].startDate.split("-")[0] || "0", 10);
      if (startYear > 0) {
        yearsOfExperience = new Date().getFullYear() - startYear;
      }
    }

    return res.json({
      totalProjects: Number(projectsCount.count),
      totalSkills: Number(skillsCount.count),
      totalExperiences: Number(experiencesCount.count),
      yearsOfExperience,
      totalBlogPosts: Number(blogCount.count),
      totalTestimonials: Number(testimonialsCount.count),
    });
  } catch (err) {
    req.log.error({ err }, "Error fetching stats");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
