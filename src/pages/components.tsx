// CSS
import './css/components.css';


// COMPONENTS
import ContentCenter from '../components/content_center/content_center';
import ComponentsCard from '../components/components_card/components_card';
import Titulos from '../components/titulos/titulos';
// PERSONAL COMPONENTS
import { components } from '../personal_components/personal_components';


export default function Components() {
    return(
        <section className='Components'>
            <div className='Components__presentation'>
                <Titulos text='Components' fontSize='clamp(1.6rem, 4vw, 2.2rem)' textAlign='center' fontWeight='900' color='var(--carmesi-color)' marginBottom='1rem' fontFamily='var(--main-font)'/>
                <p>
                    In this section there are some personal components I usually use to build my apps. <br />
                    They are very helful to my because I don't need programing everything, I just need copy the file and paste on my new project. <br />
                    So feel free to use them too, I hope they will be useful for you too.
                </p>
            </div>

            <ContentCenter>
                <div className='Components__content__cards'>
                    {
                        components?.map((item, id) => (
                            <ComponentsCard key={id} type={item.type} name={item.name} description={item.description} props={item.props} technologies={item.technologies} link={item.link} />
                        ))
                    }
                </div>
            </ContentCenter>

        </section>
    );
};