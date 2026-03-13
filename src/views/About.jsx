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
                <img src="./assets/about/1.png" ></img>
				<img src="./assets/about/2.png" ></img>
				<img src="./assets/about/3.png" ></img>
				<img src="./assets/about/4.png" ></img>
				<img src="./assets/about/6.png" ></img>
            </div>
        </div>
    )
}
