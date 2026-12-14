// TYPE FILES TS

// -- componenCardType
export type componentObjectType = {
    type: "file" | "folder",
    name: string,
    description: string,
    technologies: string[],
    props: string[][],
    link: string
}

// COMPONENTS PROPS

// --- ProjectCard
export type ProjectCardProps = {
    type: 'Mobile' | 'Web' | 'Bot',
    technologies: string[],
    project: string,
    description: string,
    url: string,
    buttonText: string
}

// --- ComponentsCard
export type ComponentsCardProps = {
    type: "file" | "folder",
    name: string,
    technologies: string[],
    props: string[][],
    description: string,
    link: string
}

// --- tools.tsx
export type ToolsCardPropsTypes = {
    name: string,
    technologies: string[],
    description: string,
    url: string,
    type: "url" | "download"
}

// ELEMENTS PROPS


// STORES
export type useModalStoreTypes = {
    state: boolean,
    openModal: () => void,
    closeModal: () => void
}