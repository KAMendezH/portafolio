// TYPE
type toolType = {
    name: string,
    technologies: string[],
    description: string,
    url: string,
    type: "url" | "download"
}

export const tools:toolType[] = [
    {
        name: "WA.ME generator",
        technologies: ["React", "CSS"],
        description: "A custom whatsapp link generator, I usually use it to generate the whatsapp url for my projects.",
        url: "#",
        type: "url"

    },
    {
        name: "HTML, TXT files generator",
        technologies: ["Go"],
        description: "An executable to generate html and txt files. Yes!!, this is a test project.",
        url: "#",
        type: "download"
    }
]