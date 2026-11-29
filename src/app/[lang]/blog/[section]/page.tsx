import type { Lang } from "@/components/sites/genghiskhan/i18n";
import { sectionMetadataFor, sectionPageFor, sectionParams } from "@/components/sites/genghiskhan/blog/routes";

type Props = { params: Promise<{ lang: string; section: string }> };

export const dynamicParams = false;
export const generateStaticParams = async ({ params }: { params: { lang: string } }) => sectionParams(params.lang as Lang);
export const generateMetadata = async ({ params }: Props) => sectionMetadataFor((await params).lang as Lang, params);

export default async function Page({ params }: Props) {
  return sectionPageFor((await params).lang as Lang, params);
}
