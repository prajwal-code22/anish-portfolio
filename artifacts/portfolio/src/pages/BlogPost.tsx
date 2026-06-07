import { motion } from "framer-motion";
import { useParams, useLocation } from "wouter";
import { useGetBlogPost } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, User } from "lucide-react";

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const { data: post, isLoading, isError } = useGetBlogPost(params.slug);

  if (isError) {
    return (
      <div className="pt-28 pb-20 container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Post not found</h2>
        <Button onClick={() => setLocation("/blog")} variant="outline" className="rounded-full gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 container mx-auto px-4 md:px-6 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Button
          variant="ghost"
          className="mb-8 gap-2 text-muted-foreground hover:text-foreground rounded-full"
          onClick={() => setLocation("/blog")}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Button>

        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="aspect-video w-full rounded-2xl" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : post ? (
          <>
            <article>
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-mono mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.publishedDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  {post.author && (
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" /> {post.author}
                    </span>
                  )}
                </div>
                <h1 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight mb-6">{post.title}</h1>
                <p className="text-xl text-muted-foreground leading-relaxed border-l-2 border-primary pl-4">{post.shortDescription}</p>
              </div>

              {post.featuredImageUrl && (
                <div className="mb-10 rounded-2xl overflow-hidden border border-border/50">
                  <img src={post.featuredImageUrl} alt={post.title} className="w-full object-cover" />
                </div>
              )}

              {post.content ? (
                <div className="prose prose-neutral dark:prose-invert max-w-none leading-relaxed">
                  <div className="whitespace-pre-line text-foreground/80">{post.content}</div>
                </div>
              ) : (
                <div className="text-muted-foreground italic text-center py-12 border border-dashed border-border/50 rounded-2xl">
                  Full content coming soon.
                </div>
              )}
            </article>
          </>
        ) : null}
      </motion.div>
    </div>
  );
}
