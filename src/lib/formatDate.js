
export const formatDate = (isoDate) => {
    const date = new Date(isoDate)

    const formatted = date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    })

    return formatted
}