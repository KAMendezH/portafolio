// CSS
import './css/tools.css';

// COMPONENTS
import Titulos from '../components/titulos/titulos';
import ContentCenter from '../components/content_center/content_center';
import { ToolsCard } from '../components/tools__card/tools_card';

// TOOLS
import { tools } from '../tools/tools';

export default function Tools(){
    return(
        <section style={{width: "100%"}}>
            <section className='Tools__presentation'>
                <Titulos text='Tools' textAlign='center' color='var(--carmesi-color)' fontFamily='var(--main-font)'/>
                <p>These are some of my tools, feel free to use them.</p>
            </section>

            <ContentCenter>
                <section className='Tools__cards__container'>
                    {
                        tools?.map((tool, id) => (
                            <ToolsCard key={id} name={tool.name} technologies={tool.technologies} description={tool.description} url={tool.url} type={tool.type}/>
                        ))
                    }
                </section>
            </ContentCenter>
        </section>
    );
};