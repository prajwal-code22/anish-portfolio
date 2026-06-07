import { motion } from "framer-motion";
import { useParams, useLocation } from "wouter";
import { useGetProject } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, ArrowLeft, Calendar } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ProjectDetail() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const { data: project, isLoading, isError } = useGetProject(params.slug);
  const [activeImg, setActiveImg] = useState(0);

  if (isError) {
    return (
      <div className="pt-28 pb-20 container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Project not found</h2>
        <Button onClick={() => setLocation("/projects")} variant="outline" className="rounded-full gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Button>
      </div>
    );
  }

  const images = project ? [project.thumbnailUrl, ...(project.galleryImages || [])].filter(Boolean) as string[] : [];

  return (
    <div className="pt-28 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Button
          variant="ghost"
          className="mb-8 gap-2 text-muted-foreground hover:text-foreground rounded-full"
          onClick={() => setLocation("/projects")}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Button>

        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="aspect-video w-full rounded-2xl" />
            <Skeleton className="h-32 w-full" />
          </div>
        ) : project ? (
          <>
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">{project.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(project.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </span>
                {project.featured && <Badge className="bg-primary/10 text-primary border-0 rounded-full">Featured</Badge>}
              </div>
            </div>

            {/* Gallery */}
            {images.length > 0 && (
              <div className="mb-10">
                <div className="aspect-video rounded-2xl overflow-hidden border border-border/50 bg-card/30 mb-3">
                  <img src={images[activeImg]} alt={project.title} className="w-full h-full object-cover" />
                </div>
                {images.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={cn(
                          "flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all",
                          i === activeImg ? "border-primary shadow-md shadow-primary/20" : "border-transparent opacity-60 hover:opacity-100"
                        )}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Links */}
            <div className="flex gap-3 mb-10">
              {project.githubUrl && (
                <Button variant="outline" className="rounded-full gap-2 border-border/60" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    <FaGithub className="h-4 w-4" /> Source Code
                  </a>
                </Button>
              )}
              {project.liveUrl && (
                <Button className="rounded-full gap-2 bg-primary hover:bg-primary/90 text-white" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                </Button>
              )}
            </div>

            {/* Description */}
            <div className="prose prose-invert dark:prose-invert max-w-none mb-10">
              <p className="text-muted-foreground leading-relaxed text-lg">{project.shortDescription}</p>
              {project.fullDescription && (
                <div className="mt-6 text-foreground/80 leading-relaxed whitespace-pre-line">{project.fullDescription}</div>
              )}
            </div>

            {/* Technologies */}
            <div>
              <h3 className="font-mono text-xs tracking-widest text-primary uppercase mb-4">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {(project.technologies || []).map(tech => (
                  <Badge key={tech} variant="secondary" className="font-mono text-sm rounded-full px-3 py-1">{tech}</Badge>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </motion.div>
    </div>
  );
}
