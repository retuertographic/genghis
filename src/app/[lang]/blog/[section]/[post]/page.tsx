import type { Lang } from "@/components/sites/genghiskhan/i18n";
import { postMetadataFor, postPageFor, postParams } from "@/components/sites/genghiskhan/blog/routes";

type Props = { params: Promise<{ lang: string; section: string; post: string }> };

export const dynamicParams = false;
export const generateStaticParams = async ({ params }: { params: { lang: string } }) => postParams(params.lang as Lang);
export const generateMetadata = async ({ params }: Props) => postMetadataFor((await params).lang as Lang, params);

export default async function Page({ params }: Props) {
  return postPageFor((await params).lang as Lang, params);
}
