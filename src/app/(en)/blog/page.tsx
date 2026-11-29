import { BlogIndex, blogIndexMetadata } from "@/components/sites/genghiskhan/blog/routes";

export const metadata = blogIndexMetadata("en");

export default function Page() {
  return <BlogIndex lang="en" />;
}
