import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useListProjects } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Projects() {
  const { data: projects, isLoading } = useListProjects();
  const [, setLocation] = useLocation();
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const filtered = projects?.filter(p => filter === "all" || p.featured) || [];

  return (
    <div className="pt-28 pb-20 container mx-auto px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="font-mono text-xs tracking-widest text-primary uppercase mb-4 block">// portfolio</span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">All Projects</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          A collection of things I've built — from open source tools to production applications.
        </p>
        <div className="mt-6 mx-auto w-16 h-0.5 bg-primary rounded-full" />
      </motion.div>

      {/* Filter */}
      <div className="flex items-center justify-center gap-3 mb-12">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {(["all", "featured"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-1.5 rounded-full font-mono text-xs transition-all border",
              filter === f
                ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                : "border-border/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            {f === "all" ? "All Projects" : "Featured"}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-72 rounded-2xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">No projects found.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              onClick={() => setLocation(`/projects/${project.slug}`)}
              className="group cursor-pointer rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-violet-500/10 relative overflow-hidden">
                {project.thumbnailUrl ? (
                  <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-mono text-4xl font-black text-primary/20 group-hover:text-primary/30 transition-colors">
                      {project.title.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
                {project.featured && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-primary/90 text-white font-mono text-xs rounded-full">Featured</Badge>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4 gap-2">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                      className="p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors">
                      <FaGithub className="h-4 w-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                      className="p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{project.shortDescription}</p>
                <div className="flex flex-wrap gap-2">
                  {(project.technologies || []).slice(0, 5).map(tech => (
                    <Badge key={tech} variant="secondary" className="font-mono text-xs rounded-full">{tech}</Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
