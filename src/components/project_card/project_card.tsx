// CSS
import './project_card.css';

// TYPES
import type { ProjectCardProps } from '../../types/types';

// ICONS
import { FaComputer, FaMobileScreenButton } from "react-icons/fa6";
import { RiRobot2Fill } from "react-icons/ri";



export default function ProjectCard({type = 'Web', technologies, project = 'Without name', description = 'Without description', url = '#', buttonText}:ProjectCardProps) {
    return (
        <section className="ProjectCard">
            <div className='ProjectCard__logo__target'>
                <div>
                    <span className='ProjectCard__logo'>
                        {
                            type === 'Web' ? 
                            <FaComputer className='ProjectCard__icon'/>
                            : type === 'Bot' ?
                            <RiRobot2Fill className='ProjectCard__icon' />
                            : <FaMobileScreenButton className='ProjectCard__icon'/>
                        }
                        <p>{type}</p>
                    </span>
                </div>
                <div className='ProjectCard__targets'>
                    {
                        technologies.map((project, id) => (
                            <span key={id} className='ProjectCard__target'>{project}</span>
                        ))
                    }
                </div>
            </div>
            <div className='ProjectCard__line'/>
            <div>
                <span className='ProjectCard__info'>
                    <h4>Project: </h4>
                    <p>{project}</p>
                </span>
                <span className='ProjectCard__info'>
                    <h4>Description: </h4>
                    <p>{description}</p>
                </span>
            </div>
            <div className='ProjectCard__link__container'>
                <a className='ProjectCard__link' href={url} target='_blank'>
                    <p>{buttonText}</p>
                </a>
            </div>
        </section>
    );
}