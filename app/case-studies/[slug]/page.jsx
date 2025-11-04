import { notFound } from "next/navigation";
import { caseStudiesData } from "../data/caseStudiesData";
import CaseStudyLayout from "../components/CaseStudyLayout";

export async function generateStaticParams() {
  return Object.keys(caseStudiesData).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  const caseStudy = caseStudiesData[slug];

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${caseStudy.title} - Case Study`,
    description: caseStudy.heroDescription,
    keywords: caseStudy.technologies.join(", "),
  };
}

export default function CaseStudyPage({ params }) {
  const { slug } = params;
  const caseStudy = caseStudiesData[slug];

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyLayout caseStudy={caseStudy} currentSlug={slug} />;
}
