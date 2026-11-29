import { postMetadataFor, postPageFor, postParams } from "@/components/sites/genghiskhan/blog/routes";

type Props = { params: Promise<{ section: string; post: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => postParams("en");
export const generateMetadata = ({ params }: Props) => postMetadataFor("en", params);

export default function Page({ params }: Props) {
  return postPageFor("en", params);
}
