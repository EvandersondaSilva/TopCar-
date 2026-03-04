import { redirect } from "next/navigation"
import { MenuProps } from "./menu.type"

export async function getDataHome() {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/objects/698a3f452969b137670cd513` +
            `?pretty=true` +
            `&read_key=${process.env.READ_KEY}` +
            `&depth=1` +
            `&props=slug,title,metadata,type`, { next: { revalidate: 120 } })

        if (!res.ok) {
            throw new Error(`Failed to fetch data: ${res.status}`)
        }

        return res.json()
    } catch (err) {
        throw err
    }
}

export async function getSubmenu() {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL
        const readKey = process.env.READ_KEY

        const res = await fetch(
            `${baseUrl}/objects` +
            `?pretty=true` +
            `&query=${encodeURIComponent(JSON.stringify({ type: "pages" }))}` +
            `&limit=10` +
            `&skip=0` +
            `&read_key=${readKey}` +
            `&depth=1` +
            `&props=slug,title,type`,
            { next: { revalidate: 120 } }
        )

        if (!res.ok) {
            throw new Error(`Failed to fetch menu data: ${res.status}`)
        }

        return res.json()
    } catch (err) {
        throw err
    }
}

export async function getItemBySlug(itemSlug: string) {

    const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/objects`

    const queryParams = new URLSearchParams({
        query: JSON.stringify({
            slug: itemSlug
        }),
        props: 'slug, title, type, metadata',
        read_key: process.env.READ_KEY as string
    })

    const url = `${baseUrl}?${queryParams.toString()}`

    try {

        const res = await fetch(url, { next: { revalidate: 120 } })

        if (!res.ok) {
            throw new Error(`Failed to fetch page data: ${res.status}`)
        }

        return res.json()

    } catch (err) {
        //console.error(err)
        redirect("/")
    }

}






