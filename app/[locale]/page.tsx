import type {Metadata, ResolvingMetadata} from "next";
import {getTranslations} from "next-intl/server";
import LandingClient from "./landing-client";
import {getLocaleAlternates} from "@/lib/site";

type Props = {
  params: Promise<{locale: "ko" | "en"}>;
};

export async function generateMetadata({params}: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const {locale} = await params;
  const [t, inherited] = await Promise.all([
    getTranslations({locale, namespace: "homeMeta"}),
    parent,
  ]);
  const title = t("title");
  const description = t("description");
  const shareTitle = t("shareTitle");
  const shareDescription = t("shareDescription");
  const shareImage = {
    url: `/og-home-${locale}.jpg`,
    width: 1200,
    height: 630,
    alt: t("shareImageAlt"),
  };

  return {
    title,
    description,
    openGraph: {
      ...inherited.openGraph,
      title: shareTitle,
      description: shareDescription,
      images: [shareImage],
    },
    twitter: {
      ...inherited.twitter,
      title: shareTitle,
      description: shareDescription,
      images: [shareImage],
    },
    alternates: getLocaleAlternates(`/${locale}`),
  };
}

export default function Page() {
  return <LandingClient />;
}
