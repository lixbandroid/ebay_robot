import { React, useState, useEffect } from 'react'
import { useTranslation } from "react-i18next";
import {get_customer} from "@/request/api";
import { List } from "antd-mobile";
import { useNavigate } from "react-router-dom";
import {LeftOutline} from "antd-mobile-icons";

export default function Customer() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [customer, setcustomer] = useState([])
    useEffect(() => {
        get_customer().then(res =>{
            setcustomer(res.data)
        })
    }, [])
    return (
        <div>
            <div className='header'>
                <div className='backIcon' onClick={() => { navigate(-1) }}>
                    <LeftOutline />
                </div>
                <p>{t('t26')}</p>
            </div>
            <List>
                {customer.map(item =>{
                    return (
                        <List.Item>
                            <div className="" style={{display: "flex", lineHeight: '32px'}}>
                                <img style={{marginRight: 6, width: '32px'}} src={item.img} alt="" />
                                <p style={{flex: 1}}>{item.username}</p>
                                <p>{item.url}</p>
                            </div>
                        </List.Item>
                    )
                })}
            </List>
        </div >
    )
}
