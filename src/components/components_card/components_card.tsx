// CSS
import './components_card.css';

// ICONS
import { FaFileCode } from "react-icons/fa6";
import { FaFolder } from "react-icons/fa";



// TYPES
import type { ComponentsCardProps } from '../../types/types';

export default function ComponentsCard({ type, name, technologies, description, props, link }: ComponentsCardProps) {
    return (
        <section className='ComponentsCard'>
            <div className='ComponentsCard__first__section'>
                <span className='ComponentsCard__icon__content'>
                    {
                        type === "file" ?
                            <>
                                <FaFileCode className='ComponentsCard__icon' />
                                <p>File</p>
                            </>
                            :
                            <>
                                <FaFolder className='ComponentsCard__icon'/>
                                <p>Folder</p>
                            </>
                    }
                </span>
                <div className='ComponentsCard__info'>
                    <h3>{name}</h3>
                    <div className='ComponentsCard__technologies__content'>
                        {technologies?.map(tech => (
                            <span>{tech}</span>
                        ))}
                    </div>
                    <p>{description}</p>
                </div>
            </div>

            <div className="ComponentsCard__line" />

            <div className='ComponentsCard__second__section'>
                <h4>Props and defect value:</h4>

                <div className='ComponentsCard__props__container'>
                    {
                        props.map(object => (
                            <span className='ComponentsCard__props__span'>
                                <p className='ComponentsCard__props'>{`${object[0]}:`}</p>
                                <p className='ComponentsCard__defect'>{object[1]}</p>
                            </span>
                        ))
                    }
                </div>
            </div>
            <a href={`/customs_components/${link ?? '#'}`} download={`kamh_${name}_components${type === "file" ? '.tsx' : ""}`}  className='ComponentsCard__button'>Download component</a>
        </section>
    );
}