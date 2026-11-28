import type { Lang } from "@/components/sites/genghiskhan/i18n";
import { BlogIndex, blogIndexMetadata } from "@/components/sites/genghiskhan/blog/routes";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => blogIndexMetadata((await params).lang as Lang);

export default async function Page({ params }: Props) {
  return <BlogIndex lang={(await params).lang as Lang} />;
}
