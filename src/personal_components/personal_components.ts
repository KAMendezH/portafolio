// TYPES 
import type { componentObjectType } from "../types/types"

export const components: componentObjectType[] = [
    {
        type: "file",
        name: "Titles",
        description: "Flex component to create titles",
        technologies: ["JSX", "TypeScript", "Inline-Styles"],
        props: [
            ["text", "any"],
            ["color", "#fff"],
            ["fontFamily", "Playpen Sans, cursive"],
            ["fontSize", "2rem"],
            ["fontWeight", "bold"],
            ["textDecoration", "none"],
            ["textAlign", "start"],
            ["marginBottom", "0"]
        ],
        link: ''
    },
    {
        type: "folder",
        name: "content_center",
        description: "This is a flex component that center the content into it, it use 100% width in phone.",
        technologies: ["JSX", "TypeScript", "CSS"],
        props: [
            ["children", "Content into it"],
            ["maxWidth", "1000px"]
        ],
        link: '/customs_components'
    }
]