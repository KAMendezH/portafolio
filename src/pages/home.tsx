// CSS
import './css/home.css';

// REACT
import { Link } from 'react-router';

// COMPONENTS
import ContentCenter from '../components/content_center/content_center';
import Titulos from '../components/titulos/titulos';
// ICONS
import { TbAppsFilled, TbBrandWhatsappFilled } from "react-icons/tb";
import { BsTools } from "react-icons/bs";
import { IoIosContact } from "react-icons/io";

export default function Home() {
    return (
        <section className='Home'>
            {/* BIENVENIDA */}
            <div className='Home__black__section Home__welcome'>
                <ContentCenter>
                    <span className='Home__span'>                        
                        <Titulos text='Welcome to my portfolio!!!' fontSize='clamp(1.6rem, 4vw, 2.2rem)' textAlign='center' fontWeight='900' color='#000' fontFamily='var(--main-font)'/>
                    </span>

                    <h3>
                        Feel free to explore my work, hope it gives you a clear picture of what I can do for you.
                    </h3>
                    <h4>Look out my CV in the next link:</h4>
                    <div className='Home__enlace'>
                        <a href="../../public/cv/cv2026.pdf" target='_blank'>Open CV</a>
                    </div>
                </ContentCenter>
            </div>

            {/* EXPLORE */}
            <div className='Home__black__section Home__explore'>
                <h2>What do you want to explore?</h2>
                <ContentCenter>
                    <section className='Home__content'>
                        <div className='Home__content__div Home__content__projects'>
                            <Link className='Home__content__div__enlace' to='/web'>
                                <TbAppsFilled className='Home__icons' />
                                <h4>PROJECTS</h4>
                            </Link>
                        </div>
                        <div className='Home__content__div Home__content__tools'>
                            <Link className='Home__content__div__enlace' to='/tools'>
                                <BsTools className='Home__icons' />
                                <h4>TOOLS</h4>
                            </Link>
                        </div>
                        {/* <div className='Home__content__div Home__content__certificates'>
                            <a>
                                <TbCertificate className='Home__icons'/>
                                <h4>CERTIFICATES</h4>
                            </a>
                        </div> */}
                        <div className='Home__content__div Home__content__contact'>
                            <a className='Home__content__div__enlace' href='#contact'>
                                <IoIosContact className='Home__icons' />
                                <h4>CONTACT</h4>
                            </a>
                        </div>
                    </section>
                </ContentCenter>
            </div>

            {/* CONTACT */}
            <ContentCenter>
                <section className='Home__contact' id='contact'>
                    <h2>Social Media</h2>
                    <p className='Home__contact__message'>Any message without sender will be ignored</p>
                    <div>
                        <a href="https://wa.me/message/WCXZA3GOALI2K1" target="_blank" className='Home__contact__whatsapp'>
                            <TbBrandWhatsappFilled className='Home__contact__icons' />
                            <p>Whatsapp</p>
                        </a>

                    </div>

                </section>
            </ContentCenter>
        </section>
    );
};