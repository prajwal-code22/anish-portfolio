import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useListBlogPosts } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

export default function Blog() {
  const { data: posts, isLoading } = useListBlogPosts();
  const [, setLocation] = useLocation();

  return (
    <div className="pt-28 pb-20 container mx-auto px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="font-mono text-xs tracking-widest text-primary uppercase mb-4 block">// writing</span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Blog</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Thoughts on engineering, architecture, and the craft of building software that lasts.
        </p>
        <div className="mt-6 mx-auto w-16 h-0.5 bg-primary rounded-full" />
      </motion.div>

      {isLoading ? (
        <div className="max-w-2xl mx-auto space-y-6">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-40 rounded-2xl" />)}
        </div>
      ) : !posts?.length ? (
        <div className="text-center py-20 text-muted-foreground">No posts yet. Check back soon.</div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => setLocation(`/blog/${post.slug}`)}
              className="group cursor-pointer rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden"
            >
              {post.featuredImageUrl && (
                <div className="aspect-video overflow-hidden">
                  <img src={post.featuredImageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground font-mono">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(post.publishedDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  {post.author && <span>by {post.author}</span>}
                </div>
                <h2 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors leading-snug">{post.title}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{post.shortDescription}</p>
                <div className="mt-4 text-primary text-sm font-medium font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                  Read more →
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
