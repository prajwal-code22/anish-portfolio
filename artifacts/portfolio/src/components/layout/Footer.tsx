import { Link } from "wouter";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { useGetProfile } from "@workspace/api-client-react";

export function Footer() {
  const { data: profile } = useGetProfile();

  return (
    <footer className="border-t border-border/50 bg-background py-12 mt-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="font-mono text-xl font-bold tracking-tighter">
            &lt;{profile?.fullName?.split(" ")[0] || "Dev"} /&gt;
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {profile?.githubUrl && (
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <FaGithub className="h-5 w-5" />
            </a>
          )}
          {profile?.linkedinUrl && (
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <FaLinkedin className="h-5 w-5" />
            </a>
          )}
          {profile?.twitterUrl && (
            <a href={profile.twitterUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <FaTwitter className="h-5 w-5" />
            </a>
          )}
          {profile?.instagramUrl && (
            <a href={profile.instagramUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <FaInstagram className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}