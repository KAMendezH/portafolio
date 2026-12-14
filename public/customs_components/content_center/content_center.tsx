// CSS
import './content_center.css';
import type * as CSS from 'csstype';


// TYPE
type ContentCenterProps = {
    children: React.ReactNode,
    maxWidth?: CSS.Property.MaxWidth<string | number>
}


// Ey! developer, "children" is not a prop, you need put the content into this component:
// EXAMPLE:
// <ContentCenter maxWidth="560px"> 
//     <div>Your content here</div> 
// </ContentCenter>

export default function ContentCenter({children, maxWidth = "1000px"}:ContentCenterProps){
    return(
        <section className='contentCenter' style={{maxWidth: maxWidth}}>
            {children}
        </section>
    );
};