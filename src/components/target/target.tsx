// CSS
import './target.css';

// TYPE
type TargetProps = {
    backgroundColor?: string,
    border?: string,
    borderRadius?: string,
    padding?: string,
    text: string,
    color?: string,
    fontSize?: string
}


export function Target({backgroundColor = "transparent", border = "solid 1px #000", borderRadius = "10px", padding = "1px 10px", text, color = "#fff", fontSize = ".8rem"}:TargetProps) {
    return (
        <span className='Target' style={{backgroundColor, border, borderRadius, padding}}>
            <p className='Target__p' style={{fontSize, color}}>{text}</p>
        </span>
    );
};