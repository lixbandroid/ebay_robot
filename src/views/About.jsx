import React from 'react'
import { LeftOutline } from 'antd-mobile-icons'
import './about.css'
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function About() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    return (
        <div className=''>
            <div className='header'>
                <div className='backIcon' onClick={() => { navigate('/') }}>
                    <LeftOutline />
                </div>
                <p>{t('s3')}</p>
            </div>
            <div className='about_box'>
                <img src="./assets/about/about9.png" alt="About 1" />
				<img src="./assets/about/about10.png" alt="About 2" />
				<img src="./assets/about/about1.png" alt="About 3" />
				<img src="./assets/about/about2.png" alt="About 4" />
				<img src="./assets/about/about3.png" alt="About 6" />
                <img src="./assets/about/about4.png" alt="About 7" />
                <img src="./assets/about/about5.png" alt="About 8" />
                <img src="./assets/about/about6.png" alt="About 9" />
                <img src="./assets/about/about7.png" alt="About 10" />
                <img src="./assets/about/about8.png" alt="About 11" />
            </div>
        </div>
    )
}
