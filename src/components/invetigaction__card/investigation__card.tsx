// CSS
import './investigation__card.css';

// COMPONENTS
import Titulos from '../titulos/titulos';

// TYPES
type InvestigationCardProps = {
    title: string,
    description: string,
    discoveries: string
}

export function InvestigationCard({title, description, discoveries}:InvestigationCardProps) {
    return (
        <section className='InvestigationCard'>
            <div className='InvestigationCard__container'>
                <Titulos text={title} color='#ff0138' fontSize='clamp(1.4rem, 4vw, 1.6rem)' textAlign='center' marginBottom='1rem'/>
                <div className='InvestigationCard__div'>
                    <h3>Description:</h3>
                    <p>{description}</p>
                </div>
                <div className='InvestigationCard__div'>
                    <h3>Discoveries:</h3>
                    <p>{discoveries}</p>
                </div>
            </div>
        </section>
    )
}