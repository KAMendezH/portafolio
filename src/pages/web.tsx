// CSS
import './css/web.css';
// COMPONENTS
import ContentCenter from "../components/content_center/content_center";
import ProjectCard from "../components/project_card/project_card";

// PROJECTS
import { projects } from '../projects/projects';

export default function Web() {
    return (
        <ContentCenter>
            <div className='Web'>
                {
                    projects.map((item, id) => (
                        <ProjectCard key={id} type={item.type} technologies={item.technologies} project={item.project} description={item.description} url={item.url} buttonText={item.buttonText}/>
                    ))
                }
            </div>
        </ContentCenter>
    );
};