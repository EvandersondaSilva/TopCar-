import { getItemBySlug } from '@/utils/actions/get-data'
import styles from './styles.module.scss'
import { PostProps } from '@/utils/actions/post.type';
import { Metadata } from 'next';
import { Content } from './components/content';
import { Suspense } from 'react';
import { LoadingPost } from './components/loading';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {

    try {

        const { slug } = await params
        const { objects }: PostProps = await getItemBySlug(slug)

            .catch(() => {
                return {
                    title: "topCar - sua oficina especializada!",
                    description: "Oficina de carrs em fortaleza"
                }
            })

        return {
            title: `topCar - ${objects[0].title} `,
            description: `${objects[0].metadata.description.text}`,
            keywords: ["topCar", "troca de oleo", "topCar troca de oleo"],
            openGraph: {
                title: `topCar - ${objects[0].title}`,
                images: [objects[0].metadata.banner.url]
            },
            robots: {
                index: true,
                follow: true,
                nocache: true,
                googleBot: {
                    index: true,
                    follow: true,
                    noimageindex: true,
                }
            }
        }

    } catch (err) {
        return {
            title: "topCar - sua oficina especializada!",
            description: "Oficina de carrs em fortaleza"
        }
    }
}

export default async function Page({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params

    const { objects }: PostProps = await getItemBySlug(slug);

    return (
        <>
            <Suspense fallback={<LoadingPost />}>
                <Content slug={slug} />
            </Suspense>

        </>
    )
}