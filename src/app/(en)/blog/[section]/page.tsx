import { sectionMetadataFor, sectionPageFor, sectionParams } from "@/components/sites/genghiskhan/blog/routes";

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sectionParams("en");
export const generateMetadata = ({ params }: Props) => sectionMetadataFor("en", params);

export default function Page({ params }: Props) {
  return sectionPageFor("en", params);
}
