import type React from "react"

// TYPE
type TargetContainerProps = {
    children: React.ReactNode,
    alignItems?: string,
    justifyContent?: string,
    marginBottom?: string,
    gap?: string
}

export function TargetContainer({children, alignItems = "center", justifyContent = "start", marginBottom = "0", gap = "0"}:TargetContainerProps) {
    return(
        <div style={{display: "flex", alignItems, justifyContent, marginBottom, gap}}>
            { children }
        </div>
    )
} 