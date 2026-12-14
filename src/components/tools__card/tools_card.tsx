// CSS
import './tools_card.css';
// COMPONENTS
import Titulos from '../titulos/titulos';
import { TargetContainer } from '../target__container/target_container';
import { Target } from '../target/target';

// TYPE
import type { ToolsCardPropsTypes } from '../../types/types';

export function ToolsCard({ name, technologies, description, url, type }:ToolsCardPropsTypes) {
    return (
        <section className='ToolsCard'>
            <Titulos text={name} textAlign='center' fontSize='clamp(1.3rem, 2vw, 1.5rem)' color='var(--main-color)' fontFamily='var(--main-font)'/>

            <TargetContainer marginBottom='1rem' justifyContent='start' gap='5px'>
                {
                    technologies?.map((item, id) => (
                        <Target key={id} text={item} border='solid 1px var(--main-color)' color='var(--main-color)' fontSize='clamp(10px, 2vw, 12px)'/> 
                    ))
                }
            </TargetContainer>

            <div className='ToolsCard__info'>
                <h3>Description:</h3>
                <p>{description}</p>
            </div>
            <span className='ToolsCard__buttom'>
                <a href={url}>Visit Tool</a>
                {
                    type === "download" && <a href={url} download={"#"}>Download Tool</a>
                }
            </span>
        </section>
    )
}