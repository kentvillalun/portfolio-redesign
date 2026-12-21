import { writings } from "@/lib/writings";
import { notFound } from "next/navigation";


export default async function WritingsDetailedPage({ params }) {
    const { slug } = await params;


    const isExist = writings.find((item) => item.slug === slug)

    if (!isExist) notFound()
}