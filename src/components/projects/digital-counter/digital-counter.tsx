// CSS
import "./digital-counter.css";
// COMPONENTS
import ContentCenter from "../../content_center/content_center";

function DigitalCounterParts({title}:{title:string}) {
    return(
        <div className="digital__counter__parts">
            <h2 style={{color:"#fff"
            }}>{title}</h2>
        </div>
    );
}

export default function DigitalCounter() {
    return(
        <section className="digital__counter">
            <header>
                <h1>Digital Counter</h1>
            </header>
            <ContentCenter>
                <>
                    <div className="digital__counter__description">
                        <h3>Description:</h3>
                        <p>This is a project created for sale, users can add products so their customers can see them from wherever they want and have knowledge of available or out-of-stock items. It also has a roles function, and extra functions such as inventory manager and publishing job board</p>
                    </div>

                    <DigitalCounterParts title="Functions and parts"/>
                    
                    
                </>
            </ContentCenter>
        </section>
    );
};