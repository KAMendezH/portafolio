// CSS
import './css/osint.css';

// COMPONENTS
import { InvestigationCard } from '../components/invetigaction__card/investigation__card';
import ContentCenter from '../components/content_center/content_center';

// INVESTIGATIONS
import osintInvestigations from '../osint_investigations.ts/osint_investigations';
import Titulos from '../components/titulos/titulos';

export default function Osint() {
    return (
        <section className="Osint">
            <div className="Osint__presentation">
                {/* color: var(--carmesi-color);
    text-align: center;
    font-size: clamp(1.6rem, 4vw, 2.2rem); #cb3756*/}
                <Titulos text='OSINT' textAlign='center' color='var(--carmesi-color)' fontSize='clamp(1.6rem, 4vw, 2.2rem)' fontFamily='var(--main-font)'/>
                <p>
                    In this section there are some Osint investigations,
                    but they are not available for everyone, if you are a recruiter, you can ask me for the full version of these invetigations.
                </p>
            </div>

            <ContentCenter>
                <section style={{display: "flex", gap: "1rem", flexWrap: "wrap"}}>
                    {
                        osintInvestigations?.map(investigation => (
                            <InvestigationCard title={investigation.title} description={investigation.description} discoveries={investigation.discoveries} />
                        ))
                    }
                </section>
            </ContentCenter>

        </section>
    );
};